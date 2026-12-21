import { contentRepo } from "@content/repositories";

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
    return parsed.filter((entry): entry is string => typeof entry === "string" && entry.trim().length > 0);
  } catch {
    return [];
  }
}

export const catalogueService = contentRepo.catalogue;
