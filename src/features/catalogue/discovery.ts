import type { DesignItem, MediaAsset, RoomCategory } from "@content/types";

export type CatalogueSortMode = "curated" | "featured" | "title-asc" | "collection";

export interface CatalogueFilterState {
  collection: string | null;
  style: string | null;
  material: string | null;
  colour: string | null;
  search: string;
  sort: CatalogueSortMode;
}

export const DEFAULT_CATALOGUE_FILTERS: CatalogueFilterState = {
  collection: null,
  style: null,
  material: null,
  colour: null,
  search: "",
  sort: "curated",
};

function normalizeText(value: string): string {
  return value.trim().toLowerCase();
}

/**
 * Checks whether a catalogue design item is approved and published for public showroom views.
 * Never conflates conceptual studies with verified client projects.
 */
export function isApprovedPublishedDesign(design: DesignItem): boolean {
  return (
    design.published === true &&
    design.publicationStatus === "published" &&
    design.contentApprovalStatus === "approved"
  );
}

/**
 * Resolves a collection ID, canonical slug, or legacy URL alias (e.g. "living",
 * "wardrobe-designs", "main-doors") into a canonical RoomCategory ID.
 */
export function resolveCollectionId(
  token: string | null | undefined,
  collections: RoomCategory[]
): string | null {
  if (!token) return null;
  const clean = normalizeText(token);
  if (!clean || clean === "all") return null;

  const matched = collections.find(
    (col) =>
      normalizeText(col.id) === clean ||
      normalizeText(col.slug) === clean ||
      col.aliases.some((alias) => normalizeText(alias) === clean)
  );
  return matched ? matched.id : clean;
}

export function matchesCollectionFilter(
  design: DesignItem,
  collectionToken: string | null | undefined,
  collections: RoomCategory[] = []
): boolean {
  if (!collectionToken) return true;
  const clean = normalizeText(collectionToken);
  if (!clean || clean === "all") return true;

  const resolvedId = resolveCollectionId(clean, collections);
  return (
    normalizeText(design.collectionId) === normalizeText(resolvedId ?? clean) ||
    normalizeText(design.roomCategoryId) === normalizeText(resolvedId ?? clean)
  );
}

export function matchesStyleFilter(
  design: DesignItem,
  styleToken: string | null | undefined
): boolean {
  if (!styleToken) return true;
  const clean = normalizeText(styleToken);
  if (!clean || clean === "all") return true;

  return (
    design.styleIds.some((id) => normalizeText(id) === clean) ||
    design.styleTags.some((tag) => normalizeText(tag) === clean)
  );
}

export function matchesMaterialFilter(
  design: DesignItem,
  materialToken: string | null | undefined
): boolean {
  if (!materialToken) return true;
  const clean = normalizeText(materialToken);
  if (!clean || clean === "all") return true;

  return (
    design.materialIds.some((id) => normalizeText(id) === clean) ||
    design.materialTags.some((tag) => normalizeText(tag) === clean)
  );
}

export function matchesColourFilter(
  design: DesignItem,
  colourToken: string | null | undefined
): boolean {
  if (!colourToken) return true;
  const clean = normalizeText(colourToken);
  if (!clean || clean === "all") return true;

  return (
    design.colourPaletteTags.some((tag) => normalizeText(tag) === clean) ||
    design.palette.some((hex) => normalizeText(hex) === clean)
  );
}

export function matchesKeywordSearch(
  design: DesignItem,
  query: string | null | undefined,
  collections: RoomCategory[] = []
): boolean {
  if (!query) return true;
  const needle = normalizeText(query);
  if (!needle) return true;

  const col = collections.find((c) => c.id === design.collectionId);
  const haystack = normalizeText(
    [
      design.title,
      design.shortDescription,
      design.summary,
      design.detailedDescription,
      col?.name ?? "",
      ...design.styleTags,
      ...design.materialTags,
      ...design.colourPaletteTags,
    ].join(" ")
  );

  const tokens = needle.split(/\s+/).filter(Boolean);
  return tokens.every((token) => haystack.includes(token));
}

/**
 * Deterministically sorts catalogue designs across approved modes without mutating input arrays.
 */
export function sortCatalogueDesigns(
  designs: DesignItem[],
  mode: CatalogueSortMode = "curated",
  collections: RoomCategory[] = []
): DesignItem[] {
  const collectionOrderById = new Map(collections.map((c) => [c.id, c.displayOrder]));

  return [...designs].sort((a, b) => {
    if (mode === "featured") {
      const featDiff = Number(b.featured) - Number(a.featured);
      if (featDiff !== 0) return featDiff;
    }
    if (mode === "title-asc") {
      const titleDiff = a.title.localeCompare(b.title);
      if (titleDiff !== 0) return titleDiff;
    }
    if (mode === "collection") {
      const colA = collectionOrderById.get(a.collectionId) ?? Number.MAX_SAFE_INTEGER;
      const colB = collectionOrderById.get(b.collectionId) ?? Number.MAX_SAFE_INTEGER;
      if (colA !== colB) return colA - colB;
    }

    const orderDiff = a.sortOrder - b.sortOrder;
    if (orderDiff !== 0) return orderDiff;
    return a.id.localeCompare(b.id);
  });
}

/**
 * Combined deterministic catalogue filtering + publication gate + sorting.
 */
export function filterCatalogueDesigns(
  designs: DesignItem[],
  filters: Partial<CatalogueFilterState>,
  collections: RoomCategory[] = []
): DesignItem[] {
  const merged: CatalogueFilterState = {
    ...DEFAULT_CATALOGUE_FILTERS,
    ...filters,
  };

  const filtered = designs.filter((design) => {
    if (!isApprovedPublishedDesign(design)) return false;
    if (!matchesCollectionFilter(design, merged.collection, collections)) return false;
    if (!matchesStyleFilter(design, merged.style)) return false;
    if (!matchesMaterialFilter(design, merged.material)) return false;
    if (!matchesColourFilter(design, merged.colour)) return false;
    if (!matchesKeywordSearch(design, merged.search, collections)) return false;
    return true;
  });

  return sortCatalogueDesigns(filtered, merged.sort, collections);
}

/**
 * Deterministic related-design recommendation engine (non-AI).
 * Prioritizes curated relatedDesignIds that pass publication checks, then scores
 * remaining designs by shared collection, styles, materials, and colour palette tags.
 */
export function recommendRelatedDesigns(
  target: DesignItem,
  catalogue: DesignItem[],
  limit = 3
): DesignItem[] {
  if (limit <= 0) return [];

  const publishedPool = catalogue.filter(
    (item) => item.id !== target.id && isApprovedPublishedDesign(item)
  );
  if (publishedPool.length === 0) return [];

  const byId = new Map(publishedPool.map((item) => [item.id, item]));
  const explicit: DesignItem[] = [];
  for (const relId of target.relatedDesignIds) {
    const found = byId.get(relId);
    if (found && !explicit.some((e) => e.id === found.id)) {
      explicit.push(found);
    }
  }
  if (explicit.length >= limit) {
    return explicit.slice(0, limit);
  }

  const targetStyles = new Set(target.styleIds);
  const targetMaterials = new Set(target.materialIds);
  const targetColours = new Set(target.colourPaletteTags.map(normalizeText));

  const remaining = publishedPool
    .filter((candidate) => !explicit.some((e) => e.id === candidate.id))
    .map((candidate) => {
      let score = 0;
      if (candidate.collectionId === target.collectionId) score += 4;
      for (const sId of candidate.styleIds) {
        if (targetStyles.has(sId)) score += 2;
      }
      for (const mId of candidate.materialIds) {
        if (targetMaterials.has(mId)) score += 2;
      }
      for (const colour of candidate.colourPaletteTags) {
        if (targetColours.has(normalizeText(colour))) score += 1;
      }
      return { candidate, score };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      const featDiff = Number(b.candidate.featured) - Number(a.candidate.featured);
      if (featDiff !== 0) return featDiff;
      const orderDiff = a.candidate.sortOrder - b.candidate.sortOrder;
      if (orderDiff !== 0) return orderDiff;
      return a.candidate.id.localeCompare(b.candidate.id);
    })
    .map((entry) => entry.candidate);

  return [...explicit, ...remaining].slice(0, limit);
}

/**
 * Computes publication and missing-asset diagnostics for catalogue curation QA.
 */
export function auditCatalogueAssets(
  designs: DesignItem[],
  collections: RoomCategory[],
  mediaPool: MediaAsset[]
): {
  designsWithMissingCover: string[];
  collectionsWithoutDesigns: string[];
  collectionsMissingCoverAsset: string[];
} {
  const mediaWithSrc = new Set(mediaPool.filter((m) => Boolean(m.src)).map((m) => m.id));
  const publishedDesigns = designs.filter(isApprovedPublishedDesign);

  const designsWithMissingCover = designs
    .filter((d) => !d.coverMediaId || !mediaWithSrc.has(d.coverMediaId))
    .map((d) => d.slug);

  const collectionsWithoutDesigns = collections
    .filter((col) => !publishedDesigns.some((d) => d.collectionId === col.id))
    .map((col) => col.slug);

  const collectionsMissingCoverAsset = collections
    .filter((col) => !col.coverMediaId || !mediaWithSrc.has(col.coverMediaId))
    .map((col) => col.slug);

  return {
    designsWithMissingCover,
    collectionsWithoutDesigns,
    collectionsMissingCoverAsset,
  };
}

/**
 * Parses URL search parameters into normalized discovery filters for Phase 4B route state.
 * Accepts both `?collection=` and legacy `?room=` params cleanly.
 */
export function parseCatalogueFiltersFromSearchParams(
  searchParams: URLSearchParams | Record<string, string | string[] | undefined>,
  collections: RoomCategory[] = []
): CatalogueFilterState {
  const readParam = (key: string): string | null => {
    if (searchParams instanceof URLSearchParams) {
      const val = searchParams.get(key);
      return val && val.trim() ? val.trim() : null;
    }
    const raw = searchParams[key];
    if (Array.isArray(raw)) return raw[0]?.trim() || null;
    return typeof raw === "string" && raw.trim() ? raw.trim() : null;
  };

  const rawCollection = readParam("collection") ?? readParam("room");
  const resolvedCollection = rawCollection ? resolveCollectionId(rawCollection, collections) : null;
  const sortParam = readParam("sort");
  const validSort: CatalogueSortMode =
    sortParam === "featured" || sortParam === "title-asc" || sortParam === "collection"
      ? sortParam
      : "curated";

  return {
    collection: resolvedCollection,
    style: readParam("style"),
    material: readParam("material"),
    colour: readParam("colour"),
    search: readParam("q") ?? "",
    sort: validSort,
  };
}

/**
 * Serializes active discovery filters into concise deterministic URL query strings.
 */
export function serializeCatalogueFiltersToSearchParams(
  filters: Partial<CatalogueFilterState>,
  collections: RoomCategory[] = []
): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.collection) {
    const col = collections.find(
      (c) => c.id === filters.collection || c.slug === filters.collection
    );
    params.set("collection", col ? col.slug : filters.collection);
  }
  if (filters.style) params.set("style", filters.style);
  if (filters.material) params.set("material", filters.material);
  if (filters.colour) params.set("colour", filters.colour);
  if (filters.search && filters.search.trim()) params.set("q", filters.search.trim());
  if (filters.sort && filters.sort !== "curated") params.set("sort", filters.sort);
  return params;
}
