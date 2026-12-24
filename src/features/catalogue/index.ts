import { contentRepo } from "@content/repositories";
import type { DesignItem } from "@content/types";
import { isApprovedPublishedDesign } from "./discovery";

/**
 * Versioned localStorage shortlist key per docs/ARCHITECTURE.md.
 * Stores design IDs only; no personal data.
 */
export const SAVED_DESIGNS_STORAGE_KEY = "miw:saved:v1";

export function parseSavedDesignIds(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const unique: string[] = [];
    for (const entry of parsed) {
      if (typeof entry === "string") {
        const clean = entry.trim();
        if (clean.length > 0 && !unique.includes(clean)) {
          unique.push(clean);
        }
      }
    }
    return unique;
  } catch {
    return [];
  }
}

export function serializeSavedDesignIds(ids: string[]): string {
  const unique = Array.from(new Set(ids.map((id) => id.trim()).filter(Boolean)));
  return JSON.stringify(unique);
}

export function toggleSavedDesignId(currentIds: string[], targetId: string): string[] {
  const cleanTarget = targetId.trim();
  if (!cleanTarget) return currentIds;
  if (currentIds.includes(cleanTarget)) {
    return currentIds.filter((id) => id !== cleanTarget);
  }
  return [...currentIds, cleanTarget];
}

export function resolveSavedDesigns(savedIds: string[], allDesigns: DesignItem[]): DesignItem[] {
  const byId = new Map(
    allDesigns.filter(isApprovedPublishedDesign).map((design) => [design.id, design])
  );
  return savedIds.map((id) => byId.get(id)).filter((item): item is DesignItem => Boolean(item));
}

export const catalogueService = contentRepo.catalogue;

export {
  DEFAULT_CATALOGUE_FILTERS,
  auditCatalogueAssets,
  filterCatalogueDesigns,
  isApprovedPublishedDesign,
  matchesCollectionFilter,
  matchesColourFilter,
  matchesKeywordSearch,
  matchesMaterialFilter,
  matchesStyleFilter,
  parseCatalogueFiltersFromSearchParams,
  recommendRelatedDesigns,
  resolveCollectionId,
  serializeCatalogueFiltersToSearchParams,
  sortCatalogueDesigns,
  type CatalogueFilterState,
  type CatalogueSortMode,
} from "./discovery";

export { DesignDetailClient } from "./DesignDetailClient";
export { SaveDesignButton } from "./SaveDesignButton";
export { SavedShortlistClient } from "./SavedShortlistClient";
export { ShowroomClient } from "./ShowroomClient";
export {
  deriveAvailableFilterOptions,
  resolveCatalogueDesign,
  resolveCollectionCards,
  type AvailableShowroomFilterOptions,
  type ResolvedCatalogueDesign,
  type ResolvedCollectionCard,
  type ResolvedDesignMedia,
} from "./showroomHelpers";
export { useSavedDesigns } from "./useSavedDesigns";
