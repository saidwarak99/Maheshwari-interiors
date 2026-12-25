export * from "./tokens";
export * from "./useReducedMotion";
export * from "./scrollManager";
export * from "./MotionProvider";
export * from "./RouteTransition";
export * from "./RevealMask";

/**
 * Server-safe reduced-motion helper retained from Phase 1.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return true;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
