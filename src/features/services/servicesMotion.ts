"use client";

import { ensureGsapRegistered, gsap } from "@features/motion/gsapSetup";
import { MOTION_EASING, MOTION_STAGGER } from "@features/motion/tokens";

/**
 * Shared architectural line reveal helper for Services exhibition headings.
 * Content remains visible in SSR HTML; animates cleanly via fromTo when reduced motion is off.
 */
export function animateMaskedLines(
  lines: Array<HTMLElement | null>,
  options: {
    delay?: number;
    duration?: number;
    yPercent?: number;
    trigger?: HTMLElement | null;
    start?: string;
  } = {}
) {
  const validLines = lines.filter((el): el is HTMLElement => Boolean(el));
  if (validLines.length === 0) return null;

  ensureGsapRegistered();
  return gsap.fromTo(
    validLines,
    { yPercent: options.yPercent ?? 48, opacity: 0.9 },
    {
      yPercent: 0,
      opacity: 1,
      duration: options.duration ?? 0.85,
      delay: options.delay ?? 0,
      stagger: MOTION_STAGGER.line,
      ease: MOTION_EASING.editorialOut,
      clearProps: "transform,opacity",
      ...(options.trigger
        ? {
            scrollTrigger: {
              trigger: options.trigger,
              start: options.start ?? "top 86%",
              once: true,
            },
          }
        : {}),
    }
  );
}

/**
 * Wraps keyboard tablist index calculation with clean circular Arrow/Home/End navigation.
 */
export function getNextServiceTabIndex(
  currentIndex: number,
  total: number,
  key: string
): number | null {
  if (total <= 0) return null;
  if (key === "ArrowDown" || key === "ArrowRight") {
    return (currentIndex + 1) % total;
  }
  if (key === "ArrowUp" || key === "ArrowLeft") {
    return (currentIndex - 1 + total) % total;
  }
  if (key === "Home") {
    return 0;
  }
  if (key === "End") {
    return total - 1;
  }
  return null;
}
