import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { HOMEPAGE_ASSET_CONFIG } from "@content/data/homepageAssets";
import { ROOMS_CHAPTER_CONTENT } from "@content/data/rooms";
import { contentRepo } from "@content/repositories";
import {
  buildRoomCatalogueHref,
  getAdjacentRoomSlugs,
  getNextTabIndex,
  resolveSelectedRoomSlug,
} from "@features/home/roomSelection";

const ROOT = path.resolve(import.meta.dirname, "..");

describe("Chapter 04 — The Rooms Explorer Content & Assets", () => {
  it("provides six structured room categories with valid slugs, URLs, and conceptual provenance", async () => {
    const [chapter, rooms, publishedProjects] = await Promise.all([
      contentRepo.rooms.getRoomsChapter(),
      contentRepo.rooms.listExplorerRooms(),
      contentRepo.portfolio.listPublishedProjects(),
    ]);

    expect(chapter.chapterLabel).toBe("04 / THE ROOMS");
    expect(chapter.headingLine1).toBe("Find your");
    expect(chapter.headingLine2).toBe("kind of space.");
    expect(chapter.defaultRoomSlug).toBe("living");

    expect(rooms).toHaveLength(6);
    expect(rooms.map((r) => `${r.displayNumber}:${r.slug}:${r.name}`)).toEqual([
      "01:living:Living rooms",
      "02:kitchens:Modular kitchens",
      "03:bedrooms:Bedrooms",
      "04:dining:Dining spaces",
      "05:workspaces:Workspaces",
      "06:wardrobes:Wardrobes & storage",
    ]);

    const ids = new Set<string>();
    const slugs = new Set<string>();
    for (const room of rooms) {
      expect(ids.has(room.id)).toBe(false);
      expect(slugs.has(room.slug)).toBe(false);
      ids.add(room.id);
      slugs.add(room.slug);

      expect(room.classification).toBe("conceptual-room-direction");
      expect(room.isVerifiedCompletedProject).toBe(false);
      expect(room.catalogueHref).toBe(`/designs?room=${room.slug}`);
    }

    expect(publishedProjects).toEqual([]);
  });

  it("resolves every room category asset cleanly on disk with valid dimensions", () => {
    const assetsById = new Map(HOMEPAGE_ASSET_CONFIG.map((item) => [item.id, item]));

    for (const room of ROOMS_CHAPTER_CONTENT.rooms) {
      const asset = assetsById.get(room.homepageAssetId);
      expect(asset, `Missing homepage asset ${room.homepageAssetId}`).toBeDefined();
      expect(asset!.isTemporary).toBe(true);
      expect(asset!.mediaKind).not.toBe("photography");
      expect(asset!.alt.trim().length).toBeGreaterThan(10);
      expect(asset!.width).toBeGreaterThan(0);
      expect(asset!.height).toBeGreaterThan(0);

      const diskPath = path.join(ROOT, "public", asset!.src.slice(1));
      expect(fs.existsSync(diskPath), `Missing public asset: ${asset!.src}`).toBe(true);
      expect(fs.statSync(diskPath).size).toBeGreaterThan(0);

      if (asset!.mobileSrc) {
        const mobileDisk = path.join(ROOT, "public", asset!.mobileSrc.slice(1));
        expect(fs.existsSync(mobileDisk), `Missing mobile crop: ${asset!.mobileSrc}`).toBe(true);
      }
    }
  });
});

describe("Room Selection State, Keyboard Navigation & URL Helpers", () => {
  it("handles default selection, valid selections, and invalid slugs cleanly", () => {
    const rooms = ROOMS_CHAPTER_CONTENT.rooms;

    expect(resolveSelectedRoomSlug(rooms, null, "living")).toBe("living");
    expect(resolveSelectedRoomSlug(rooms, undefined, "living")).toBe("living");
    expect(resolveSelectedRoomSlug(rooms, "bedrooms", "living")).toBe("bedrooms");
    expect(resolveSelectedRoomSlug(rooms, "non-existent-category", "living")).toBe("living");
    expect(buildRoomCatalogueHref("wardrobes")).toBe("/designs?room=wardrobes");
  });

  it("implements wrapping WAI-ARIA tablist keyboard indices and selective adjacency prefetching", () => {
    expect(getNextTabIndex(0, 6, "ArrowDown")).toBe(1);
    expect(getNextTabIndex(5, 6, "ArrowDown")).toBe(0);
    expect(getNextTabIndex(0, 6, "ArrowUp")).toBe(5);
    expect(getNextTabIndex(2, 6, "ArrowRight")).toBe(3);
    expect(getNextTabIndex(2, 6, "ArrowLeft")).toBe(1);
    expect(getNextTabIndex(3, 6, "Home")).toBe(0);
    expect(getNextTabIndex(3, 6, "End")).toBe(5);
    expect(getNextTabIndex(3, 6, "Enter")).toBeNull();

    const adjacent = getAdjacentRoomSlugs(ROOMS_CHAPTER_CONTENT.rooms, "living");
    expect(adjacent).toEqual(["kitchens", "wardrobes"]);
  });
});
