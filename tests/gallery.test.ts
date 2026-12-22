import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { GALLERY_CHAPTER_CONTENT } from "@content/data/gallery";
import { HOMEPAGE_ASSET_CONFIG } from "@content/data/homepageAssets";
import { contentRepo } from "@content/repositories";
import {
  buildUniformStudyStops,
  clampStudyIndex,
  computeActiveStudyIndex,
  computeGalleryProgress,
  computePinnedScrollTargetY,
  computeStudyStopsFromOffsets,
} from "@features/home/galleryProgress";

const ROOT = path.resolve(import.meta.dirname, "..");

describe("Chapter 03 — The Gallery Content & Classification", () => {
  it("provides five structured conceptual studies strictly separated from verified completed projects", async () => {
    const [chapter, studies, publishedProjects] = await Promise.all([
      contentRepo.gallery.getGalleryChapter(),
      contentRepo.gallery.listGalleryStudies(),
      contentRepo.portfolio.listPublishedProjects(),
    ]);

    expect(chapter.chapterLabel).toBe("03 / THE GALLERY");
    expect(chapter.headingLine1).toBe("Spaces with");
    expect(chapter.headingLine2).toBe("character.");
    expect(chapter.exitHeadline).toBe("Find a space that feels like you.");
    expect(chapter.exitCtaHref).toBe("/designs");

    expect(studies).toHaveLength(5);
    expect(studies.map((s) => `${s.studyNumber}:${s.title}:${s.category}`)).toEqual([
      "01:The Quiet Residence:Living",
      "02:Material & Form:Kitchen",
      "03:A Softer Retreat:Bedroom",
      "04:Spaces to Think:Workspace",
      "05:The Art of Gathering:Dining",
    ]);

    for (const study of studies) {
      expect(study.classification).toBe("conceptual-study");
      expect(study.isVerifiedCompletedProject).toBe(false);
    }

    expect(publishedProjects).toEqual([]);
  });

  it("resolves every gallery study asset cleanly on disk without photography mislabeling", () => {
    const assetsById = new Map(HOMEPAGE_ASSET_CONFIG.map((item) => [item.id, item]));

    for (const study of GALLERY_CHAPTER_CONTENT.studies) {
      const asset = assetsById.get(study.homepageAssetId);
      expect(asset, `Missing asset config for ${study.homepageAssetId}`).toBeDefined();
      expect(asset!.isTemporary).toBe(true);
      expect(asset!.mediaKind).not.toBe("photography");

      const diskPath = path.join(ROOT, "public", asset!.src.slice(1));
      expect(fs.existsSync(diskPath), `Missing public file: ${asset!.src}`).toBe(true);
      expect(fs.statSync(diskPath).size).toBeGreaterThan(0);
    }
  });
});

describe("Gallery Navigation & Progress Calculations", () => {
  it("clamps study indices and normalizes scroll progress cleanly", () => {
    expect(clampStudyIndex(-3, 5)).toBe(0);
    expect(clampStudyIndex(2.8, 5)).toBe(2);
    expect(clampStudyIndex(12, 5)).toBe(4);
    expect(clampStudyIndex(1, 0)).toBe(0);

    expect(computeGalleryProgress(-50, 1000)).toBe(0);
    expect(computeGalleryProgress(500, 1000)).toBe(0.5);
    expect(computeGalleryProgress(1400, 1000)).toBe(1);
    expect(computeGalleryProgress(100, 0)).toBe(0);
  });

  it("computes stops and active indices accurately for both uniform and measured card offsets", () => {
    const uniformStops = buildUniformStudyStops(5);
    expect(uniformStops).toEqual([0, 0.25, 0.5, 0.75, 1]);

    expect(computeActiveStudyIndex(0, 5, uniformStops)).toBe(0);
    expect(computeActiveStudyIndex(0.13, 5, uniformStops)).toBe(1);
    expect(computeActiveStudyIndex(0.5, 5, uniformStops)).toBe(2);
    expect(computeActiveStudyIndex(0.88, 5, uniformStops)).toBe(4);
    expect(computeActiveStudyIndex(1, 5, uniformStops)).toBe(4);

    const measuredStops = computeStudyStopsFromOffsets([0, 900, 1800, 2700, 3600], 3100);
    expect(measuredStops[0]).toBe(0);
    expect(measuredStops[measuredStops.length - 1]).toBe(1);
    expect(measuredStops[1]).toBeCloseTo(900 / 3100, 4);

    expect(computePinnedScrollTargetY(1500, 4500, 0)).toBe(1500);
    expect(computePinnedScrollTargetY(1500, 4500, 0.5)).toBe(3000);
    expect(computePinnedScrollTargetY(1500, 4500, 1)).toBe(4500);
  });
});
