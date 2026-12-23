import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { DETAILS_CHAPTER_CONTENT } from "@content/data/materials";
import { HOMEPAGE_ASSET_CONFIG } from "@content/data/homepageAssets";
import { MEDIA_ASSETS } from "@content/data/media";
import { contentRepo } from "@content/repositories";

const ROOT = path.resolve(import.meta.dirname, "..");

function hasValidWebpMagic(filePath: string): boolean {
  const fd = fs.openSync(filePath, "r");
  try {
    const buf = Buffer.alloc(12);
    fs.readSync(fd, buf, 0, 12, 0);
    return buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP";
  } finally {
    fs.closeSync(fd);
  }
}

describe("Chapter 06 — The Details Material Journal Content & Assets", () => {
  it("provides four structured material studies with valid provenance, copy, and /studio CTA", async () => {
    const [chapter, studies, publishedProjects, nav] = await Promise.all([
      contentRepo.details.getDetailsChapter(),
      contentRepo.details.listMaterialStudies(),
      contentRepo.portfolio.listPublishedProjects(),
      contentRepo.business.getNavigation(),
    ]);

    expect(chapter.chapterLabel).toBe("06 / THE DETAILS");
    expect(chapter.secondaryLabel).toBe("Materials & Craftsmanship");
    expect(chapter.headingLine1).toBe("Beauty in the");
    expect(chapter.headingLine2).toBe("details.");
    expect(chapter.supportingStatement).toBe("Every texture tells a story.");
    expect(chapter.closingPhrase).toEqual(["Thoughtful materials.", "Meaningful spaces."]);
    expect(chapter.ctaLabel).toBe("Discover our approach");
    expect(chapter.ctaHref).toBe("/studio");

    const knownRoutes = new Set([
      ...nav.primary.map((item) => item.href),
      ...nav.footerGroups.flatMap((g) => g.links.map((l) => l.href)),
    ]);
    expect(knownRoutes.has(chapter.ctaHref)).toBe(true);

    expect(studies).toHaveLength(4);
    expect(studies.map((s) => `${s.studyNumber}:${s.slug}:${s.title}:${s.aspectRatio}`)).toEqual([
      "01:natural-stone:Natural Stone:4/3",
      "02:timber-joinery:Timber & Joinery:3/4",
      "03:tactile-fabrics:Tactile Fabrics:4/3",
      "04:architectural-finishes:Architectural Finishes:4/3",
    ]);

    const ids = new Set<string>();
    const slugs = new Set<string>();
    for (const study of studies) {
      expect(ids.has(study.id)).toBe(false);
      expect(slugs.has(study.slug)).toBe(false);
      ids.add(study.id);
      slugs.add(study.slug);

      expect(study.classification).toBe("conceptual-material-study");
      expect(study.isVerifiedCompletedProject).toBe(false);
      expect(study.disclosure.toLowerCase()).toContain("conceptual");
    }

    expect(publishedProjects).toEqual([]);
  });

  it("resolves every material study media asset and responsive WebP derivative on disk", () => {
    const assetsById = new Map(HOMEPAGE_ASSET_CONFIG.map((item) => [item.id, item]));
    const mediaById = new Map(MEDIA_ASSETS.map((item) => [item.id, item]));

    for (const study of DETAILS_CHAPTER_CONTENT.studies) {
      const asset = assetsById.get(study.homepageAssetId);
      const media = mediaById.get(study.mediaId);

      expect(asset, `Missing homepage asset ${study.homepageAssetId}`).toBeDefined();
      expect(media, `Missing media entry ${study.mediaId}`).toBeDefined();
      expect(asset!.mediaId).toBe(media!.id);
      expect(asset!.isTemporary).toBe(true);
      expect(asset!.mediaKind).not.toBe("photography");
      expect(asset!.alt.trim().length).toBeGreaterThan(20);
      expect(asset!.width).toBeGreaterThan(0);
      expect(asset!.height).toBeGreaterThan(0);

      const expectedWidths =
        study.aspectRatio === "3/4" ? ["480w", "768w", "864w"] : ["480w", "768w", "1152w"];
      for (const widthLabel of expectedWidths) {
        const variantPath = path.join(ROOT, "public", "images", "materials", `${study.id}-${widthLabel}.webp`);
        expect(fs.existsSync(variantPath), `Missing variant ${variantPath}`).toBe(true);
        expect(fs.statSync(variantPath).size).toBeGreaterThan(0);
        expect(hasValidWebpMagic(variantPath), `Invalid WebP header for ${variantPath}`).toBe(true);
      }
    }
  });

  it("maintains the sequential homepage chapter structure in src/app/page.tsx", () => {
    const pageSource = fs.readFileSync(path.join(ROOT, "src/app/page.tsx"), "utf8");
    const tags = [
      "<ArchitecturalThresholdHero",
      "<PhilosophySection",
      "<GallerySection",
      "<RoomsSection",
      "<AtelierSection",
      "<DetailsSection",
      "<StudioSection",
      "<YourSpaceSection",
    ];

    let lastIndex = -1;
    for (const tag of tags) {
      const idx = pageSource.indexOf(tag);
      expect(idx, `Missing homepage chapter ${tag}`).toBeGreaterThan(lastIndex);
      lastIndex = idx;
    }
  });
});
