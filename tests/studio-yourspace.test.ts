import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { DETAILS_CHAPTER_CONTENT } from "@content/data/materials";
import { HOMEPAGE_ASSET_CONFIG } from "@content/data/homepageAssets";
import { MEDIA_ASSETS } from "@content/data/media";
import { YOUR_SPACE_CHAPTER_CONTENT } from "@content/data/yourSpace";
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

describe("Phase 2G Details Copy Refinement & Chapters 07–08 Studio & Your Space", () => {
  it("keeps Details introductory paragraphs concise (~30% shorter than Phase 2G baseline)", async () => {
    const details = await contentRepo.details.getDetailsChapter();
    const totalWords = details.bodyParagraphs
      .join(" ")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
    expect(totalWords).toBeGreaterThanOrEqual(28);
    expect(totalWords).toBeLessThanOrEqual(36);
    expect(DETAILS_CHAPTER_CONTENT.studies).toHaveLength(4);
  });

  it("provides Chapter 07 Studio copy, 4 proposed stages, CTA routes, and conceptual studio asset", async () => {
    const [studio, studioAssets, nav, publishedProjects] = await Promise.all([
      contentRepo.studio.getStudioChapter(),
      contentRepo.media.listHomepageAssets("studio"),
      contentRepo.business.getNavigation(),
      contentRepo.portfolio.listPublishedProjects(),
    ]);

    expect(studio.chapterLabel).toBe("07 / THE STUDIO");
    expect(studio.secondaryLabel).toBe("Practice & Execution");
    expect(studio.headingLine1).toBe("Thoughtfully imagined.");
    expect(studio.headingLine2).toBe("Carefully crafted.");
    expect(studio.processStages.map((s) => `${s.stepNumber}:${s.title}`)).toEqual([
      "01:Connect",
      "02:Design & Quote",
      "03:Execute",
      "04:Handover",
    ]);
    expect(studio.stats.map((s) => `${s.value}:${s.label}`)).toEqual([
      "13+:Years of experience",
      "80+:Completed projects",
      "200+:Happy customers",
      "10+:Design experts",
    ]);
    expect(studio.formerBrandNote).toContain("OM Creative Works");
    expect(studio.primaryCtaHref).toBe("/studio");
    expect(studio.secondaryCtaHref).toBe("/services");
    expect(studio.classification).toBe("conceptual-studio-study");
    expect(studio.isVerifiedCompletedProject).toBe(false);
    expect(studio.imageCaption.toLowerCase()).toContain("conceptual");

    const knownRoutes = new Set([
      ...nav.primary.map((item) => item.href),
      ...nav.footerGroups.flatMap((g) => g.links.map((l) => l.href)),
    ]);
    expect(knownRoutes.has(studio.primaryCtaHref)).toBe(true);
    expect(knownRoutes.has(studio.secondaryCtaHref)).toBe(true);

    const hpAsset = studioAssets.find((item) => item.id === studio.homepageAssetId);
    const media = MEDIA_ASSETS.find((item) => item.id === studio.mediaId);
    expect(hpAsset).toBeDefined();
    expect(media).toBeDefined();
    expect(hpAsset!.isTemporary).toBe(true);
    expect(hpAsset!.mediaKind).not.toBe("photography");

    for (const width of ["480w", "768w", "1152w"]) {
      const p = path.join(ROOT, "public", "images", "studio", `studio-practice-worktable-${width}.webp`);
      expect(fs.existsSync(p), `Missing studio WebP ${p}`).toBe(true);
      expect(hasValidWebpMagic(p), `Invalid WebP header for ${p}`).toBe(true);
    }

    expect(publishedProjects).toEqual([]);
  });

  it("provides Chapter 08 Your Space copy, consultation/contact CTAs, and desktop + mobile WebPs", async () => {
    const [yourSpace, closingAssets, nav] = await Promise.all([
      contentRepo.yourSpace.getYourSpaceChapter(),
      contentRepo.media.listHomepageAssets("your-space"),
      contentRepo.business.getNavigation(),
    ]);

    expect(yourSpace.chapterLabel).toBe("08 / YOUR SPACE");
    expect(yourSpace.headingLine1).toBe("Your vision.");
    expect(yourSpace.headingLine2).toBe("Our canvas.");
    expect(yourSpace.primaryCtaLabel).toBe("Begin your project");
    expect(yourSpace.primaryCtaHref).toBe("/consultation");
    expect(yourSpace.secondaryCtaLabel).toBe("Get in touch");
    expect(yourSpace.secondaryCtaHref).toBe("/contact");
    expect(yourSpace.classification).toBe("conceptual-closing-study");
    expect(yourSpace.isVerifiedCompletedProject).toBe(false);
    expect(YOUR_SPACE_CHAPTER_CONTENT.imageCaption.toLowerCase()).toContain("conceptual");

    const knownRoutes = new Set([
      nav.cta.href,
      ...nav.primary.map((item) => item.href),
      ...nav.footerGroups.flatMap((g) => g.links.map((l) => l.href)),
    ]);
    expect(knownRoutes.has(yourSpace.primaryCtaHref)).toBe(true);
    expect(knownRoutes.has(yourSpace.secondaryCtaHref)).toBe(true);

    const hpAsset = closingAssets.find((item) => item.id === yourSpace.homepageAssetId);
    const allAssetsById = new Map(HOMEPAGE_ASSET_CONFIG.map((i) => [i.id, i]));
    expect(hpAsset).toBeDefined();
    expect(allAssetsById.get("hp-your-space-closing")).toBeDefined();
    expect(hpAsset!.isTemporary).toBe(true);
    expect(hpAsset!.mobileSrc).toBe("/images/editorial/your-space-twilight-sanctuary-mobile-512w.webp");

    const desktopPath = path.join(ROOT, "public", hpAsset!.src.slice(1));
    const mobilePath = path.join(ROOT, "public", hpAsset!.mobileSrc!.slice(1));
    expect(fs.existsSync(desktopPath)).toBe(true);
    expect(fs.existsSync(mobilePath)).toBe(true);
    expect(hasValidWebpMagic(desktopPath)).toBe(true);
    expect(hasValidWebpMagic(mobilePath)).toBe(true);
  });
});
