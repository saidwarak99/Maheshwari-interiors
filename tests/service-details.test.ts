import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ROOM_CATEGORIES } from "@content/data/taxonomy";
import { contentRepo } from "@content/repositories";
import {
  COMMERCIAL_DETAIL_CONTENT,
  getServiceDetailExperienceMeta,
  normalizeProcessStages,
  RESIDENTIAL_DETAIL_CONTENT,
  WORKPLACE_DETAIL_CONTENT,
} from "@features/services/detail";
import sitemap from "../src/app/sitemap";

const ROOT = path.resolve(import.meta.dirname, "..");

function hasValidWebpHeader(filePath: string): boolean {
  const fd = fs.openSync(filePath, "r");
  try {
    const buf = Buffer.alloc(12);
    fs.readSync(fd, buf, 0, 12, 0);
    return (
      buf.subarray(0, 4).toString("ascii") === "RIFF" &&
      buf.subarray(8, 12).toString("ascii") === "WEBP"
    );
  } finally {
    fs.closeSync(fd);
  }
}

describe("Phase 6B — Cinematic Editorial Service Detail Experiences", () => {
  it("provides distinct creative titles, distinct hero photography, and preserves the office slug", async () => {
    const services = await contentRepo.services.listServices();
    expect(services.map((s) => s.slug)).toEqual(["residential", "commercial", "office"]);

    const resMeta = getServiceDetailExperienceMeta("residential");
    const commMeta = getServiceDetailExperienceMeta("commercial");
    const offMeta = getServiceDetailExperienceMeta("office");

    expect(resMeta?.creativeTitle).toBe("The Art of Living");
    expect(commMeta?.creativeTitle).toBe("Spaces with Identity");
    expect(offMeta?.creativeTitle).toBe("Designed Around People");
    expect(WORKPLACE_DETAIL_CONTENT.displayedName).toBe("Workplace Interiors");
    expect(WORKPLACE_DETAIL_CONTENT.slug).toBe("office");

    const heroImages = new Set([resMeta?.heroImage, commMeta?.heroImage, offMeta?.heroImage]);
    expect(heroImages.size).toBe(3);
    expect(getServiceDetailExperienceMeta("invalid-slug")).toBeNull();
  });

  it("verifies every Phase 6B image exists on disk as valid WebP with zero /living-studio/ requests", () => {
    const collectPhoto = (p?: { src: string; mobileSrc?: string }) =>
      p ? (p.mobileSrc ? [p.src, p.mobileSrc] : [p.src]) : [];

    const allPaths = [
      ...collectPhoto(RESIDENTIAL_DETAIL_CONTENT.hero.image),
      ...collectPhoto(RESIDENTIAL_DETAIL_CONTENT.manifesto.primaryImage),
      ...collectPhoto(RESIDENTIAL_DETAIL_CONTENT.manifesto.secondaryImage),
      ...RESIDENTIAL_DETAIL_CONTENT.spacesGallery.items.flatMap((i) => collectPhoto(i.image)),
      ...RESIDENTIAL_DETAIL_CONTENT.detailsContactSheet.frames.flatMap((f) => collectPhoto(f.image)),
      ...collectPhoto(RESIDENTIAL_DETAIL_CONTENT.closing.image),

      ...collectPhoto(COMMERCIAL_DETAIL_CONTENT.hero.image),
      ...collectPhoto(COMMERCIAL_DETAIL_CONTENT.atmosphere.spreadImage),
      ...COMMERCIAL_DETAIL_CONTENT.environments.items.flatMap((i) => collectPhoto(i.image)),
      ...COMMERCIAL_DETAIL_CONTENT.materialCharacter.studies.flatMap((s) => collectPhoto(s.image)),
      ...collectPhoto(COMMERCIAL_DETAIL_CONTENT.closing.image),

      ...collectPhoto(WORKPLACE_DETAIL_CONTENT.hero.primaryImage),
      ...collectPhoto(WORKPLACE_DETAIL_CONTENT.hero.insetImage),
      ...collectPhoto(WORKPLACE_DETAIL_CONTENT.manifesto.image),
      ...WORKPLACE_DETAIL_CONTENT.purposesGrid.spaces.flatMap((s) => collectPhoto(s.image)),
      ...WORKPLACE_DETAIL_CONTENT.everydayArchitecture.studies.flatMap((s) => collectPhoto(s.image)),
      ...collectPhoto(WORKPLACE_DETAIL_CONTENT.closing.image),
    ];

    for (const rel of allPaths) {
      expect(rel).not.toContain("/living-studio/");
      const diskPath = path.join(ROOT, "public", rel.replace(/^\/+/, ""));
      expect(fs.existsSync(diskPath), `Missing 6B asset: ${rel}`).toBe(true);
      expect(fs.statSync(diskPath).size).toBeGreaterThan(0);
      expect(hasValidWebpHeader(diskPath), `Invalid WebP header: ${rel}`).toBe(true);
    }
  });

  it("uses only supported showroom room filter slugs and preserves consultation service context links", () => {
    const validRoomSlugs = new Set([
      ...ROOM_CATEGORIES.map((c) => c.slug),
      ...ROOM_CATEGORIES.flatMap((c) => c.aliases),
    ]);

    for (const item of RESIDENTIAL_DETAIL_CONTENT.spacesGallery.items) {
      if (item.href.startsWith("/designs?room=")) {
        const slug = item.href.replace("/designs?room=", "");
        expect(validRoomSlugs.has(slug), `Unsupported showroom room query: ${item.href}`).toBe(true);
      } else {
        expect(item.href).toBe("/designs");
      }
    }

    expect(RESIDENTIAL_DETAIL_CONTENT.closing.primaryCtaHref).toBe(
      "/consultation?service=residential"
    );
    expect(COMMERCIAL_DETAIL_CONTENT.closing.primaryCtaHref).toBe(
      "/consultation?service=commercial"
    );
    expect(WORKPLACE_DETAIL_CONTENT.closing.primaryCtaHref).toBe(
      "/consultation?service=office"
    );
  });

  it("isolates Three.js and Living Studio runtime modules away from all /services/[slug] files", () => {
    const detailDir = path.join(ROOT, "src", "features", "services", "detail");
    const files = [
      path.join(ROOT, "src", "app", "services", "[slug]", "page.tsx"),
      ...fs.readdirSync(detailDir).map((f) => path.join(detailDir, f)),
    ];

    for (const full of files) {
      const src = fs.readFileSync(full, "utf8");
      expect(src, `Forbidden 3D import in ${full}`).not.toMatch(
        /@react-three|from\s+["']three["']|features\/living-studio|\.glb|\.hdr/i
      );
    }
  });

  it("preserves approved 4-stage process integrity and exposes service detail routes in sitemap", async () => {
    const business = await contentRepo.business.getBusinessInfo();
    const customized = normalizeProcessStages(
      business.processStages,
      COMMERCIAL_DETAIL_CONTENT.process.stageNotes
    );
    expect(customized).toHaveLength(4);
    expect(customized.map((s) => s.title)).toEqual([
      "Connect",
      "Design & Quote",
      "Execute",
      "Handover",
    ]);

    const entries = await sitemap();
    const urls = entries.map((e) => e.url);
    expect(urls.some((u) => u.endsWith("/services/residential"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/services/commercial"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/services/office"))).toBe(true);
  });
});
