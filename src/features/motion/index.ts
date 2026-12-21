/**
 * Phase 2 Motion Feature Boundary.
 * GSAP, ScrollTrigger, and optional desktop Lenis will be introduced in Phase 2.
 * Phase 1 provides only reduced-motion awareness without runtime animation deps.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return true;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
