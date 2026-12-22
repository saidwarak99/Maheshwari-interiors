"use client";

import Link from "next/link";
import { useRef } from "react";
import type { HomepageAssetConfig } from "@content/types";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import {
  MOTION_DURATION,
  MOTION_EASING,
  MOTION_MEDIA_QUERIES,
  MOTION_STAGGER,
} from "@features/motion/tokens";

export interface ArchitecturalThresholdHeroProps {
  heroAsset: HomepageAssetConfig;
  supportingHeadline: string;
  serviceRegion: string;
}

/**
 * Chapter 01 — The Entrance ("The Architectural Threshold").
 *
 * Uses a single semantic <h1> and a single art-directed <picture> element:
 * - Mobile (< 1024px): requests only the 3:4 portrait WebP with natural scroll flow.
 * - Desktop (>= 1024px): requests only the 16:9 landscape WebP inside a centered
 *   portrait portal driven symmetrically via CSS variables (--miw-clip-y / --miw-clip-x).
 * - Reduced motion: immediate static composition without scroll-linked transforms.
 */
export function ArchitecturalThresholdHero({
  heroAsset,
  supportingHeadline,
  serviceRegion,
}: ArchitecturalThresholdHeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const apertureRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const desktopEyebrowRef = useRef<HTMLParagraphElement>(null);
  const leftLineRef = useRef<HTMLSpanElement>(null);
  const rightLineRef = useRef<HTMLSpanElement>(null);
  const supportBlockRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const ivoryVeilRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      // Desktop Pinned Architectural Threshold Choreography (>= 1024px)
      mm.add(MOTION_MEDIA_QUERIES.desktopPin, () => {
        const stage = stageRef.current;
        const aperture = apertureRef.current;
        const hairline = hairlineRef.current;
        const img = imgRef.current;
        const scrim = scrimRef.current;
        const eyebrow = desktopEyebrowRef.current;
        const leftLine = leftLineRef.current;
        const rightLine = rightLineRef.current;
        const support = supportBlockRef.current;
        const cue = scrollCueRef.current;
        const ivoryVeil = ivoryVeilRef.current;

        if (!stage || !aperture || !img || !leftLine || !rightLine || !ivoryVeil) {
          return;
        }

        // Initial entrance choreography (SSR content remains legible without JS)
        const intro = gsap.timeline({ defaults: { ease: MOTION_EASING.editorialOut } });
        intro
          .fromTo(
            aperture,
            { "--miw-clip-y": "14.5%", "--miw-clip-x": "35%", opacity: 0.92 },
            {
              "--miw-clip-y": "11.5%",
              "--miw-clip-x": "33%",
              opacity: 1,
              duration: MOTION_DURATION.entranceImage,
            },
            0.06
          )
          .fromTo(
            [eyebrow, leftLine, rightLine].filter(Boolean),
            { y: 24, opacity: 0.08 },
            {
              y: 0,
              opacity: 1,
              duration: MOTION_DURATION.entranceHeadline,
              stagger: MOTION_STAGGER.line,
            },
            0.18
          );

        if (support) {
          intro.fromTo(
            support,
            { y: 14, opacity: 0.08 },
            { y: 0, opacity: 1, duration: MOTION_DURATION.entranceSupport },
            0.48
          );
        }

        if (cue) {
          intro.fromTo(
            cue,
            { y: 10, opacity: 0.08 },
            { y: 0, opacity: 1, duration: MOTION_DURATION.entranceSupport },
            0.6
          );
        }

        // 4-Stage Symmetrical Scroll-Driven Threshold Expansion
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: "+=150%",
            pin: true,
            pinSpacing: true,
            scrub: 0.75,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Stage A (0 - 15%): Fade scroll cue & hairline; begin subtle symmetrical aperture opening
        if (cue) {
          scrollTl.to(cue, { opacity: 0, y: -12, duration: 0.15, ease: "none" }, 0);
        }
        if (hairline) {
          scrollTl.to(hairline, { opacity: 0, duration: 0.16, ease: "none" }, 0.03);
        }
        scrollTl.fromTo(
          aperture,
          { "--miw-clip-y": "11.5%", "--miw-clip-x": "33%" },
          { "--miw-clip-y": "9%", "--miw-clip-x": "25.5%", duration: 0.15, ease: "none" },
          0
        );

        // Stage B (15 - 55%): Expand horizontally & vertically to full bleed; part typography outward
        scrollTl.to(
          aperture,
          { "--miw-clip-y": "0%", "--miw-clip-x": "0%", duration: 0.4, ease: "power1.inOut" },
          0.15
        );
        scrollTl.to(
          [eyebrow, leftLine].filter(Boolean),
          { x: -56, y: -24, opacity: 0, duration: 0.32, ease: "power1.out" },
          0.15
        );
        scrollTl.to(
          [rightLine, support].filter(Boolean),
          { x: 56, y: 24, opacity: 0, duration: 0.32, ease: "power1.out" },
          0.15
        );

        // Stage C (55 - 80%): Full-bleed immersion with gentle internal depth
        scrollTl.fromTo(img, { scale: 1.07 }, { scale: 1.0, duration: 0.8, ease: "none" }, 0);
        if (scrim) {
          scrollTl.to(scrim, { opacity: 0.25, duration: 0.25, ease: "none" }, 0.55);
        }

        // Stage D (80 - 100%): Smooth dissolve into Warm Ivory (#F5F3EE) Philosophy canvas
        scrollTl.to(ivoryVeil, { opacity: 1, duration: 0.2, ease: "power1.inOut" }, 0.8);
      });

      // Mobile Natural-Flow Choreography (< 1024px, no pinning)
      mm.add(MOTION_MEDIA_QUERIES.mobileFlow, () => {
        const aperture = apertureRef.current;
        const img = imgRef.current;
        if (!aperture || !img) return;

        gsap.set(aperture, { "--miw-clip-y": "0%", "--miw-clip-x": "0%" });

        gsap.fromTo(
          aperture,
          { scale: 0.94 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: aperture,
              start: "top 85%",
              end: "bottom 25%",
              scrub: 0.45,
            },
          }
        );

        gsap.fromTo(
          img,
          { scale: 1.06 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: aperture,
              start: "top 85%",
              end: "bottom 20%",
              scrub: 0.45,
            },
          }
        );
      });

      // Reduced Motion: Static composition, instant legibility, zero scroll-linked transforms
      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        const targets = [
          apertureRef.current,
          desktopEyebrowRef.current,
          leftLineRef.current,
          rightLineRef.current,
          supportBlockRef.current,
          scrollCueRef.current,
          imgRef.current,
        ].filter(Boolean);
        gsap.set(targets, { clearProps: "transform,opacity" });
        if (apertureRef.current) {
          gsap.set(apertureRef.current, { "--miw-clip-y": "11.5%", "--miw-clip-x": "33%" });
        }
        if (ivoryVeilRef.current) {
          gsap.set(ivoryVeilRef.current, { opacity: 0 });
        }
      });
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      id="entrance-threshold"
      data-chapter="entrance"
      data-surface="ink"
      aria-label="The Entrance — Architectural Threshold"
      className="relative w-full overflow-x-clip bg-[#151513] text-[#F5F3EE]"
    >
      <div
        ref={stageRef}
        className="miw-container relative flex min-h-[100svh] flex-col justify-between gap-5 pb-8 pt-24 lg:block lg:max-w-none lg:px-0 lg:py-0"
      >
        {/* Eyebrow (mobile flows top; desktop sits above left headline) */}
        <div className="relative z-10 lg:hidden">
          <p className="miw-eyebrow text-[#A49B8C]">The Entrance · {serviceRegion}</p>
        </div>

        {/* Single Semantic H1: stacked on mobile, 12-col asymmetric flanking portal on desktop */}
        <div className="relative z-10 lg:pointer-events-none lg:miw-container lg:grid lg:min-h-[100svh] lg:grid-cols-12 lg:grid-rows-[auto_1fr_auto] lg:gap-y-4 lg:pb-10 lg:pt-28">
          <p
            ref={desktopEyebrowRef}
            className="hidden miw-eyebrow text-[#A49B8C] lg:col-span-3 lg:col-start-1 lg:row-start-1 lg:block"
          >
            The Entrance · {serviceRegion}
          </p>

          <h1 className="font-serif text-[clamp(2.5rem,10vw,4rem)] font-normal leading-[0.95] tracking-[-0.02em] text-[#F5F3EE] lg:contents">
            <span
              ref={leftLineRef}
              className="block lg:col-span-3 lg:col-start-1 lg:row-start-2 lg:self-start lg:text-[clamp(2.75rem,4.3vw,5.25rem)] lg:leading-[0.96]"
            >
              Beyond spaces.{" "}
            </span>
            <span
              ref={rightLineRef}
              className="block italic text-[#DDD8CF] lg:col-span-3 lg:col-start-10 lg:row-start-2 lg:self-end lg:pb-2 lg:text-right lg:text-[clamp(2.75rem,4.3vw,5.25rem)] lg:leading-[0.96]"
            >
              Into living.
            </span>
          </h1>

          {/* Desktop lower row: scroll cue left, supporting copy + CTA right */}
          <div
            ref={scrollCueRef}
            className="hidden items-center gap-3 pb-2 text-[#A49B8C] lg:col-span-3 lg:col-start-1 lg:row-start-3 lg:flex lg:self-end"
          >
            <span className="block h-8 w-px bg-[#A49B8C]/60" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.18em]">
              Scroll to enter
            </span>
          </div>

          <div
            ref={supportBlockRef}
            className="pointer-events-auto hidden space-y-3 text-right lg:col-span-3 lg:col-start-10 lg:row-start-3 lg:block lg:self-end"
          >
            <p className="ml-auto max-w-[28ch] text-sm leading-relaxed text-[#DDD8CF]">
              {supportingHeadline}
            </p>
            <Link
              href="/consultation"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] underline decoration-[#A49B8C] underline-offset-8 transition-colors hover:decoration-[#F5F3EE]"
            >
              Begin a conversation &rarr;
            </Link>
          </div>
        </div>

        {/* Single Art-Directed Hero Frame (3:4 mobile flow -> 16:9 symmetrical expanding aperture on desktop) */}
        <div
          ref={apertureRef}
          className="relative mx-auto aspect-[3/4] w-full max-w-[400px] overflow-hidden border border-[#35332F] lg:absolute lg:inset-0 lg:z-0 lg:mx-0 lg:aspect-auto lg:max-w-none lg:border-0 lg:[clip-path:inset(var(--miw-clip-y,11.5%)_var(--miw-clip-x,33%))]"
        >
          <picture className="block h-full w-full">
            <source
              media="(max-width: 1023px)"
              srcSet="/images/editorial/hero-candidate-a-mobile-480w.webp 480w, /images/editorial/hero-candidate-a-mobile-567w.webp 567w"
              sizes="(max-width: 480px) 90vw, 400px"
            />
            <source
              media="(min-width: 1024px)"
              srcSet="/images/editorial/hero-candidate-a-threshold-768w.webp 768w, /images/editorial/hero-candidate-a-threshold-1080w.webp 1080w, /images/editorial/hero-candidate-a-threshold-1344w.webp 1344w"
              sizes="100vw"
            />
            <img
              ref={imgRef}
              src={heroAsset.src}
              alt={heroAsset.alt}
              width={heroAsset.width}
              height={heroAsset.height}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover will-change-transform"
              style={{ objectPosition: heroAsset.desktopFocalPoint }}
            />
          </picture>
          <div
            ref={scrimRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#151513]/35 via-transparent to-[#151513]/45"
          />
        </div>

        {/* Desktop Subtle Portal Hairline */}
        <div
          ref={hairlineRef}
          aria-hidden="true"
          className="pointer-events-none hidden lg:block lg:absolute lg:z-[1] lg:border lg:border-[#A49B8C]/35"
          style={{
            top: "11.5%",
            right: "33%",
            bottom: "11.5%",
            left: "33%",
          }}
        />

        {/* Mobile Supporting Copy & Consultation CTA */}
        <div className="relative z-10 space-y-3 lg:hidden">
          <p className="max-w-[38ch] text-sm leading-relaxed text-[#DDD8CF]">
            {supportingHeadline}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/consultation"
              className="inline-flex min-h-[44px] items-center border border-[#F5F3EE] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] hover:bg-[#F5F3EE] hover:text-[#151513]"
            >
              Begin a conversation
            </Link>
            <a
              href="#philosophy-boundary"
              className="inline-flex min-h-[44px] items-center text-xs uppercase tracking-[0.16em] text-[#A49B8C] hover:text-[#F5F3EE]"
            >
              Our Philosophy &darr;
            </a>
          </div>
        </div>

        {/* Desktop Exit Veil into Warm Ivory (#F5F3EE) */}
        <div
          ref={ivoryVeilRef}
          aria-hidden="true"
          className="pointer-events-none hidden lg:block lg:absolute lg:inset-0 lg:z-20 lg:bg-[#F5F3EE] lg:opacity-0"
        />
      </div>
    </section>
  );
}
