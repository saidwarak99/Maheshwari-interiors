/**
 * Pure route-navigation scroll classification helpers shared by MotionProvider,
 * RouteTransition, and unit tests.
 */

export const HEADER_CLEARANCE_PX = 96;

export type RouteTransitionKind =
  | "initial"
  | "popstate"
  | "hash-only"
  | "query-only"
  | "forward-route"
  | "forward-route-with-hash";

export interface RouteLocationSnapshot {
  pathname: string;
  search: string;
  hash: string;
}

/**
 * Distinguishes normal forward route transitions from browser history
 * navigation, same-page hash anchors, and query-parameter filter updates.
 */
export function classifyRouteTransition(
  prev: RouteLocationSnapshot | null,
  next: RouteLocationSnapshot,
  isPopState: boolean
): RouteTransitionKind {
  if (!prev) {
    return "initial";
  }

  if (prev.pathname === next.pathname) {
    if (prev.hash !== next.hash) {
      return "hash-only";
    }
    return "query-only";
  }

  if (isPopState) {
    return "popstate";
  }

  if (next.hash) {
    return "forward-route-with-hash";
  }

  return "forward-route";
}

/**
 * Returns the route key used for per-entry scroll position restoration.
 * Hash fragments are excluded so back/forward targets the document scroll offset.
 */
export function buildRouteScrollKey(pathname: string, search = ""): string {
  return `${pathname}${search}`;
}

/**
 * Resolves a safe non-negative scroll restoration offset for Back/Forward navigation.
 */
export function resolveTargetScrollY(
  savedPositions: ReadonlyMap<string, number>,
  routeKey: string,
  fallbackY = 0
): number {
  const saved = savedPositions.get(routeKey);
  if (typeof saved === "number" && Number.isFinite(saved) && saved >= 0) {
    return Math.round(saved);
  }
  if (typeof fallbackY === "number" && Number.isFinite(fallbackY) && fallbackY >= 0) {
    return Math.round(fallbackY);
  }
  return 0;
}

/**
 * Identifies routes whose opening surface is Architectural Ink (#151513) so the
 * restrained architectural curtain matches the arriving page seamlessly.
 */
export function isDarkOpeningRoute(pathname: string): boolean {
  return pathname === "/" || pathname === "/living-studio";
}
