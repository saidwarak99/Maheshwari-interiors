"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@lib/cn";
import { ensureGsapRegistered, gsap, useGSAP } from "./gsapSetup";
import { MOTION_DURATION, MOTION_EASING, MOTION_MEDIA_QUERIES } from "./tokens";

export interface RevealMaskProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  scrollTriggered?: boolean;
}

/**
 * Reusable masked editorial reveal primitive.
 * Content remains visible in SSR HTML without JS; GSAP animates cleanly from
 * subtle offset within the overflow mask and stays static for reduced motion.
 */
export function RevealMask({
  children,
  delay = 0,
  className,
  scrollTriggered = true,
}: RevealMaskProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const target = innerRef.current;
      const triggerEl = containerRef.current;
      if (!target || !triggerEl) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(target, {
          yPercent: 18,
          opacity: 0,
          duration: MOTION_DURATION.reveal,
          delay,
          ease: MOTION_EASING.editorialOut,
          clearProps: "transform,opacity",
          ...(scrollTriggered
            ? {
                scrollTrigger: {
                  trigger: triggerEl,
                  start: "top 88%",
                  once: true,
                },
              }
            : {}),
        });
      });

      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        gsap.set(target, { yPercent: 0, opacity: 1 });
      });
    },
    { scope: containerRef, dependencies: [delay, scrollTriggered] }
  );

  return (
    <div ref={containerRef} className={cn("overflow-hidden", className)}>
      <div ref={innerRef}>{children}</div>
    </div>
  );
}
