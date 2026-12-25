"use client";

import { ensureGsapRegistered, gsap } from "@features/motion/gsapSetup";
import { MOTION_EASING } from "@features/motion/tokens";

export type ServiceMotionIdentity = "residential" | "commercial" | "office";

/**
 * Distinct motion helpers per service identity while sharing clean GSAP lifecycle
 * discipline and preserving visibility without JS or under reduced-motion.
 */
export function runEditorialLineReveal(
  elements: Array<HTMLElement | null>,
  identity: ServiceMotionIdentity,
  trigger?: HTMLElement | null
) {
  const valid = elements.filter((el): el is HTMLElement => Boolean(el));
  if (valid.length === 0) return null;

  ensureGsapRegistered();

  const duration =
    identity === "residential" ? 0.85 : identity === "commercial" ? 0.72 : 0.58;
  const yPercent =
    identity === "residential" ? 36 : identity === "commercial" ? 48 : 28;
  const ease =
    identity === "residential"
      ? MOTION_EASING.editorialOut
      : identity === "commercial"
        ? MOTION_EASING.architecturalInOut
        : MOTION_EASING.gentleOut;

  return gsap.fromTo(
    valid,
    { yPercent, opacity: 0.92 },
    {
      yPercent: 0,
      opacity: 1,
      duration,
      stagger: identity === "office" ? 0.05 : 0.08,
      ease,
      clearProps: "transform,opacity",
      ...(trigger
        ? {
            scrollTrigger: {
              trigger,
              start: "top 86%",
              once: true,
            },
          }
        : {}),
    }
  );
}

/**
 * Reveals an image container using a directional architectural clip-path
 * tailored to each service's visual cadence.
 */
export function runArchitecturalMaskReveal(
  element: HTMLElement | null,
  options: {
    direction?: "bottom" | "left" | "right" | "center";
    duration?: number;
    delay?: number;
    trigger?: HTMLElement | null;
    start?: string;
  } = {}
) {
  if (!element) return null;
  ensureGsapRegistered();

  const fromClip =
    options.direction === "left"
      ? "inset(0% 100% 0% 0%)"
      : options.direction === "right"
        ? "inset(0% 0% 0% 100%)"
        : options.direction === "center"
          ? "inset(8% 10% 8% 10%)"
          : "inset(10% 0% 0% 0%)";

  return gsap.fromTo(
    element,
    { clipPath: fromClip },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: options.duration ?? 0.85,
      delay: options.delay ?? 0,
      ease: MOTION_EASING.architecturalInOut,
      clearProps: "clipPath",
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
