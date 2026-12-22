import type { HomepageAssetConfig, RoomExplorerItem } from "@content/types";

export interface ResolvedExplorerRoom extends RoomExplorerItem {
  asset: HomepageAssetConfig;
}

/**
 * Resolves a requested room slug safely against the configured rooms list,
 * falling back cleanly to the default slug (or first item) for invalid slugs.
 */
export function resolveSelectedRoomSlug<T extends { slug: string }>(
  rooms: T[],
  requestedSlug: string | null | undefined,
  defaultSlug = "living"
): string {
  if (rooms.length === 0) return "";
  if (requestedSlug) {
    const exact = rooms.find((room) => room.slug === requestedSlug);
    if (exact) return exact.slug;
  }
  const fallback = rooms.find((room) => room.slug === defaultSlug);
  return fallback?.slug ?? rooms[0]!.slug;
}

/**
 * WAI-ARIA Tabs keyboard navigation index resolver supporting Up/Down/Left/Right
 * wrapping plus Home and End keys. Returns null when key is unrelated.
 */
export function getNextTabIndex(
  currentIndex: number,
  total: number,
  key: string
): number | null {
  if (total <= 0) return null;

  switch (key) {
    case "ArrowDown":
    case "ArrowRight":
      return (currentIndex + 1) % total;
    case "ArrowUp":
    case "ArrowLeft":
      return (currentIndex - 1 + total) % total;
    case "Home":
      return 0;
    case "End":
      return total - 1;
    default:
      return null;
  }
}

export function buildRoomCatalogueHref(slug: string): string {
  return `/designs?room=${encodeURIComponent(slug.trim())}`;
}

/**
 * Returns at most two adjacent room slugs (next and previous) for selective
 * post-interaction preloading without eagerly loading all rooms at page boot.
 */
export function getAdjacentRoomSlugs<T extends { slug: string }>(
  rooms: T[],
  activeSlug: string
): string[] {
  if (rooms.length <= 1) return [];
  const idx = rooms.findIndex((r) => r.slug === activeSlug);
  if (idx === -1) return [];

  const next = rooms[(idx + 1) % rooms.length]?.slug;
  const prev = rooms[(idx - 1 + rooms.length) % rooms.length]?.slug;
  return Array.from(new Set([next, prev].filter((s): s is string => Boolean(s) && s !== activeSlug)));
}
