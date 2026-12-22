/**
 * Shared motion timing, easing, and responsive condition tokens.
 * Follows "Minimal when still. Cinematic when moving."
 */

export const MOTION_EASING = {
  editorialOut: "power3.out",
  architecturalInOut: "power2.inOut",
  gentleOut: "power2.out",
} as const;

export const MOTION_DURATION = {
  fast: 0.35,
  entranceImage: 0.85,
  entranceHeadline: 0.8,
  entranceSupport: 0.6,
  reveal: 0.65,
} as const;

export const MOTION_STAGGER = {
  line: 0.08,
} as const;

export const MOTION_MEDIA_QUERIES = {
  desktopPin: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobileFlow: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
  desktopFinePointer: "(min-width: 1024px) and (pointer: fine) and (hover: hover)",
  reducedMotion: "(prefers-reduced-motion: reduce)",
} as const;
