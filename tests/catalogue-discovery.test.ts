import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { DESIGNS_DATA } from "@content/data/designs";
import { MEDIA_ASSETS } from "@content/data/media";
import { ROOM_CATEGORIES } from "@content/data/taxonomy";
import { contentRepo, isPublicCatalogueDesign } from "@content/repositories";
import {
  SAVED_DESIGNS_STORAGE_KEY,
  auditCatalogueAssets,
  filterCatalogueDesigns,
  isApprovedPublishedDesign,
  parseCatalogueFiltersFromSearchParams,
  parseSavedDesignIds,
  recommendRelatedDesigns,
  resolveCollectionId,
  resolveSavedDesigns,
  serializeCatalogueFiltersToSearchParams,
  serializeSavedDesignIds,
  sortCatalogueDesigns,
  toggleSavedDesignId,
} from "@features/catalogue";

const ROOT = path.resolve(import.meta.dirname, "..");

describe("Phase 4A — Architectural Showroom Catalogue & Discovery Engine", () => {
  it("supports all 8 canonical collections in sequence and preserves route aliases", async () => {
    const collections = await contentRepo.catalogue.listRoomCategories();
    expect(collections.map((c) => c.name)).toEqual([
      "Living spaces",
      "Main doors",
      "Profile lighting",
      "Glass profiles",
      "Modular kitchens",
      "Home theatres",
      "TV cabinets",
      "Wardrobe designs",
    ]);

    expect(resolveCollectionId("living", collections)).toBe("room-living-rooms");
    expect(resolveCollectionId("main-doors", collections)).toBe("room-entrance-doors");
    expect(resolveCollectionId("profile-lighting", collections)).toBe("room-architectural-lighting");
    expect(resolveCollectionId("glass-profiles", collections)).toBe("room-glass-profiles");
    expect(resolveCollectionId("kitchens", collections)).toBe("room-modular-kitchens");
    expect(resolveCollectionId("home-theatres", collections)).toBe("room-home-theatres");
    expect(resolveCollectionId("tv-cabinets", collections)).toBe("room-tv-units");
    expect(resolveCollectionId("wardrobe-designs", collections)).toBe("room-wardrobes");
    expect(resolveCollectionId("all", collections)).toBeNull();
  });

  it("enforces publication and contentApprovalStatus safeguards on designs", async () => {
    expect(DESIGNS_DATA.every(isPublicCatalogueDesign)).toBe(true);

    const draftItem = {
      ...DESIGNS_DATA[0]!,
      id: "draft-hidden-01",
      slug: "draft-hidden-concept",
      publicationStatus: "draft" as const,
      published: false,
    };
    const pendingItem = {
      ...DESIGNS_DATA[0]!,
      id: "pending-hidden-02",
      slug: "pending-hidden-concept",
      contentApprovalStatus: "pending" as const,
    };

    expect(isApprovedPublishedDesign(draftItem)).toBe(false);
    expect(isApprovedPublishedDesign(pendingItem)).toBe(false);

    const filtered = filterCatalogueDesigns(
      [...DESIGNS_DATA, draftItem, pendingItem],
      {},
      ROOM_CATEGORIES
    );
    expect(filtered.some((d) => d.id === "draft-hidden-01")).toBe(false);
    expect(filtered.some((d) => d.id === "pending-hidden-02")).toBe(false);

    const missingSlug = await contentRepo.catalogue.getDesignBySlug("unknown-design-slug");
    expect(missingSlug).toBeNull();
  });

  it("filters deterministically by collection, style, material, colour, and multi-token search", () => {
    const livingByAlias = filterCatalogueDesigns(
      DESIGNS_DATA,
      { collection: "living" },
      ROOM_CATEGORIES
    );
    expect(livingByAlias.map((d) => d.slug)).toEqual([
      "ivory-travertine-living-concept",
      "courtyard-daylight-living-concept",
    ]);

    const warmMinimalLiving = filterCatalogueDesigns(
      DESIGNS_DATA,
      {
        collection: "room-living-rooms",
        style: "style-architectural-minimal",
        material: "mat-taupe-travertine",
        colour: "Warm Ivory",
      },
      ROOM_CATEGORIES
    );
    expect(warmMinimalLiving.map((d) => d.slug)).toEqual(["ivory-travertine-living-concept"]);

    const hexFiltered = filterCatalogueDesigns(
      DESIGNS_DATA,
      { colour: "#77796B" },
      ROOM_CATEGORIES
    );
    expect(hexFiltered.map((d) => d.slug)).toEqual([
      "fluted-bronze-glass-partition-concept",
      "courtyard-daylight-living-concept",
    ]);

    const searchCombined = filterCatalogueDesigns(
      DESIGNS_DATA,
      { search: "fluted bronze glass" },
      ROOM_CATEGORIES
    );
    expect(searchCombined.map((d) => d.slug)).toEqual([
      "smoked-oak-walkin-wardrobe-concept",
      "fluted-bronze-glass-partition-concept",
    ]);

    const noMatches = filterCatalogueDesigns(
      DESIGNS_DATA,
      { search: "unobtanium neon crystal" },
      ROOM_CATEGORIES
    );
    expect(noMatches).toEqual([]);
  });

  it("sorts deterministically across curated, featured, alphabetical, and collection modes", () => {
    const featuredSorted = sortCatalogueDesigns(DESIGNS_DATA, "featured", ROOM_CATEGORIES);
    expect(featuredSorted.slice(0, 3).every((d) => d.featured)).toBe(true);

    const alphaSorted = sortCatalogueDesigns(DESIGNS_DATA, "title-asc", ROOM_CATEGORIES);
    expect(alphaSorted[0]?.title.startsWith("Courtyard")).toBe(true);

    const collectionSorted = sortCatalogueDesigns(DESIGNS_DATA, "collection", ROOM_CATEGORIES);
    expect(collectionSorted[0]?.collectionId).toBe("room-living-rooms");
    expect(collectionSorted[collectionSorted.length - 1]?.collectionId).toBe("room-wardrobes");
  });

  it("produces deterministic related designs without LLMs and audits missing collection assets", () => {
    const target = DESIGNS_DATA[0]!;
    const related = recommendRelatedDesigns(target, DESIGNS_DATA, 3);
    expect(related).toHaveLength(3);
    expect(related.map((r) => r.id)).toEqual([
      "design-concept-05",
      "design-concept-02",
      "design-concept-06",
    ]);
    expect(related.some((r) => r.id === target.id)).toBe(false);

    const assetAudit = auditCatalogueAssets(DESIGNS_DATA, ROOM_CATEGORIES, MEDIA_ASSETS);
    expect(assetAudit.designsWithMissingCover).toEqual([]);
    expect(assetAudit.collectionsWithoutDesigns).toEqual([
      "entrance-doors",
      "home-theatres",
      "tv-units",
    ]);
    expect(assetAudit.collectionsMissingCoverAsset).toEqual([
      "entrance-doors",
      "home-theatres",
      "tv-units",
    ]);
  });

  it("synchronizes URL search params and localStorage shortlist helpers safely", () => {
    const parsed = parseCatalogueFiltersFromSearchParams(
      {
        room: "wardrobe-designs",
        style: "style-warm-editorial",
        colour: "Charcoal",
        q: "  walnut ",
        sort: "featured",
      },
      ROOM_CATEGORIES
    );

    expect(parsed).toEqual({
      collection: "room-wardrobes",
      style: "style-warm-editorial",
      material: null,
      colour: "Charcoal",
      search: "walnut",
      sort: "featured",
    });

    const serialized = serializeCatalogueFiltersToSearchParams(parsed, ROOM_CATEGORIES).toString();
    expect(serialized).toContain("collection=wardrobes");
    expect(serialized).toContain("sort=featured");

    expect(SAVED_DESIGNS_STORAGE_KEY).toBe("miw:saved:v1");
    expect(parseSavedDesignIds("invalid-json")).toEqual([]);
    expect(parseSavedDesignIds('["design-concept-01", "design-concept-01", " "]')).toEqual([
      "design-concept-01",
    ]);

    const toggledAdd = toggleSavedDesignId(["design-concept-01"], "design-concept-02");
    expect(toggledAdd).toEqual(["design-concept-01", "design-concept-02"]);
    const toggledRemove = toggleSavedDesignId(toggledAdd, "design-concept-01");
    expect(toggledRemove).toEqual(["design-concept-02"]);
    expect(serializeSavedDesignIds(toggledRemove)).toBe('["design-concept-02"]');

    const resolved = resolveSavedDesigns(["design-concept-02", "unknown-id"], DESIGNS_DATA);
    expect(resolved.map((d) => d.slug)).toEqual(["charcoal-oak-kitchen-concept"]);
  });

  it("verifies Phase 3B refinement contracts: empty-state copy, hidden zero-count filters, 404 actions, and scroll lock", () => {
    const exhibitionSrc = fs.readFileSync(
      path.join(ROOT, "src/features/portfolio/ProjectsExhibitionClient.tsx"),
      "utf8"
    );
    const notFoundSrc = fs.readFileSync(path.join(ROOT, "src/app/not-found.tsx"), "utf8");
    const motionSrc = fs.readFileSync(
      path.join(ROOT, "src/features/motion/MotionProvider.tsx"),
      "utf8"
    );

    expect(exhibitionSrc).toContain("projects.length > 0 ?");
    expect(exhibitionSrc).toContain("More spaces.");
    expect(exhibitionSrc).toContain(
      "Our completed project gallery is being updated. In the meantime, explore our"
    );
    expect(notFoundSrc).toContain("This page could not be found.");
    expect(notFoundSrc).toContain('href="/projects"');
    expect(notFoundSrc).toContain('href="/"');
    expect(notFoundSrc).toContain("Explore projects");
    expect(notFoundSrc).toContain("Return home");
    expect(motionSrc).toContain('htmlEl.style.overflow = "hidden"');
    expect(motionSrc).toContain('bodyEl.style.overflow = "hidden"');
  });
});
