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
 * Phase 2C Refinements:
 * - Scaled editorial headline (+22-28%) without collisions at 1024px/1280px/1440px/1920px.
 * - Lighter natural scrim preserving travertine, plaster, and daylight details.
 * - Redistributed scroll choreography (0-15% / 15-60% / 60-80% / 80-90% / 90-100%)
 *   removing inactive dwell while preserving reverse-scroll and reduced-motion fidelity.
 * - Single semantic <h1> and single art-directed <picture> avoiding duplicate downloads.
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
            { "--miw-clip-y": "14%", "--miw-clip-x": "35.5%", opacity: 0.92 },
            {
              "--miw-clip-y": "11.5%",
              "--miw-clip-x": "34%",
              opacity: 1,
              duration: MOTION_DURATION.entranceImage,
            },
            0.05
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
            0.16
          );

        if (support) {
          intro.fromTo(
            support,
            { y: 14, opacity: 0.08 },
            { y: 0, opacity: 1, duration: MOTION_DURATION.entranceSupport },
            0.46
          );
        }

        if (cue) {
          intro.fromTo(
            cue,
            { y: 10, opacity: 0.08 },
            { y: 0, opacity: 1, duration: MOTION_DURATION.entranceSupport },
            0.58
          );
        }

        // Redistributed 5-Stage Scroll-Driven Threshold Choreography
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: "+=120%",
            pin: true,
            pinSpacing: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Stage 1 (0 - 15%): Opening breath, subtle depth, scroll cue & hairline fade
        if (cue) {
          scrollTl.to(cue, { opacity: 0, y: -12, duration: 0.14, ease: "none" }, 0);
        }
        if (hairline) {
          scrollTl.to(hairline, { opacity: 0, duration: 0.16, ease: "none" }, 0.02);
        }
        scrollTl.fromTo(
          aperture,
          { "--miw-clip-y": "11.5%", "--miw-clip-x": "34%" },
          { "--miw-clip-y": "9.5%", "--miw-clip-x": "29.5%", duration: 0.15, ease: "none" },
          0
        );
        scrollTl.fromTo(img, { scale: 1.075 }, { scale: 1.055, duration: 0.15, ease: "none" }, 0);

        // Stage 2 (15 - 60%): Progressive architectural frame expansion & typography separation
        scrollTl.to(
          aperture,
          { "--miw-clip-y": "2.2%", "--miw-clip-x": "8%", duration: 0.45, ease: "power1.inOut" },
          0.15
        );
        scrollTl.to(
          [eyebrow, leftLine].filter(Boolean),
          { x: -64, y: -24, opacity: 0, duration: 0.36, ease: "power1.out" },
          0.15
        );
        scrollTl.to(
          [rightLine, support].filter(Boolean),
          { x: 64, y: 24, opacity: 0, duration: 0.36, ease: "power1.out" },
          0.15
        );
        scrollTl.to(img, { scale: 1.025, duration: 0.45, ease: "none" }, 0.15);

        // Stage 3 (60 - 80%): Complete expansion to full-bleed immersion & lighten scrim
        scrollTl.to(
          aperture,
          { "--miw-clip-y": "0%", "--miw-clip-x": "0%", duration: 0.2, ease: "power1.out" },
          0.6
        );
        scrollTl.to(img, { scale: 1.008, duration: 0.2, ease: "none" }, 0.6);
        if (scrim) {
          scrollTl.to(scrim, { opacity: 0.15, duration: 0.2, ease: "none" }, 0.6);
        }

        // Stage 4 (80 - 90%): Brief luminous architectural moment at full bleed
        scrollTl.to(img, { scale: 1.0, duration: 0.1, ease: "none" }, 0.8);

        // Stage 5 (90 - 100%): Brisk continuous dissolve into Warm Ivory (#F5F3EE) Philosophy chapter
        scrollTl.to(ivoryVeil, { opacity: 1, duration: 0.1, ease: "power1.inOut" }, 0.9);
      });

      // Mobile Natural-Flow Choreography (< 1024px, no pinning)
      mm.add(MOTION_MEDIA_QUERIES.mobileFlow, () => {
        const aperture = apertureRef.current;
        const img = imgRef.current;
        if (!aperture || !img) return;

        gsap.set(aperture, { "--miw-clip-y": "0%", "--miw-clip-x": "0%" });

        gsap.fromTo(
          aperture,
          { scale: 0.96 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: aperture,
              start: "top 88%",
              end: "bottom 28%",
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
              start: "top 88%",
              end: "bottom 22%",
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
          gsap.set(apertureRef.current, { "--miw-clip-y": "11.5%", "--miw-clip-x": "34%" });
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
        className="miw-container relative flex min-h-[100svh] flex-col justify-between gap-4 pb-7 pt-20 lg:block lg:max-w-none lg:px-0 lg:py-0"
      >
        {/* Eyebrow (mobile flows top; desktop sits above left headline) */}
        <div className="relative z-10 lg:hidden">
          <p className="miw-eyebrow text-[#A49B8C]">01 / The Entrance · {serviceRegion}</p>
        </div>

        {/* Single Semantic H1: stacked on mobile, asymmetric flanking portal on desktop */}
        <div className="relative z-10 lg:pointer-events-none lg:miw-container lg:grid lg:min-h-[100svh] lg:grid-cols-12 lg:grid-rows-[auto_1fr_auto] lg:gap-y-4 lg:pb-10 lg:pt-28">
          <p
            ref={desktopEyebrowRef}
            className="hidden miw-eyebrow text-[#A49B8C] lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:block"
          >
            01 / The Entrance · {serviceRegion}
          </p>

          <h1 className="font-serif text-[clamp(2.5rem,9.5vw,3.85rem)] font-normal leading-[0.95] tracking-[-0.02em] text-[#F5F3EE] lg:contents">
            <span
              ref={leftLineRef}
              className="block lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:max-w-[21.5vw] lg:self-start lg:text-[clamp(3.25rem,5.15vw,5.85rem)] lg:leading-[0.95]"
            >
              Beyond spaces.{" "}
            </span>
            <span
              ref={rightLineRef}
              className="block italic text-[#DDD8CF] lg:col-span-4 lg:col-start-9 lg:row-start-2 lg:ml-auto lg:max-w-[21.5vw] lg:self-end lg:pb-2 lg:text-right lg:text-[clamp(3.25rem,5.15vw,5.85rem)] lg:leading-[0.95]"
            >
              Into living.
            </span>
          </h1>

          {/* Desktop lower row: scroll cue left, supporting copy + CTA right */}
          <div
            ref={scrollCueRef}
            className="hidden items-center gap-3 pb-2 text-[#A49B8C] lg:col-span-4 lg:col-start-1 lg:row-start-3 lg:flex lg:self-end"
          >
            <span className="block h-8 w-px bg-[#A49B8C]/60" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.18em]">
              Scroll to enter
            </span>
          </div>

          <div
            ref={supportBlockRef}
            className="pointer-events-auto hidden space-y-3 text-right lg:col-span-4 lg:col-start-9 lg:row-start-3 lg:block lg:self-end"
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
            <p className="text-[11px] tracking-[0.06em] text-[#A49B8C]">
              Conceptual architectural study · Illustrative reference
            </p>
          </div>
        </div>

        {/* Single Art-Directed Hero Frame (3:4 mobile flow -> 16:9 symmetrical expanding aperture on desktop) */}
        <div
          ref={apertureRef}
          className="relative mx-auto aspect-[3/4] max-h-[46svh] w-auto max-w-full overflow-hidden border border-[#35332F] lg:absolute lg:inset-0 lg:z-0 lg:mx-0 lg:aspect-auto lg:max-h-none lg:w-full lg:border-0 lg:[clip-path:inset(var(--miw-clip-y,11.5%)_var(--miw-clip-x,34%))]"
        >
          <picture className="block h-full w-full">
            <source
              media="(max-width: 1023px)"
              srcSet="/images/editorial/hero-candidate-a-mobile-480w.webp 480w, /images/editorial/hero-candidate-a-mobile-567w.webp 567w"
              sizes="(max-width: 480px) 88vw, 380px"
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
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#151513]/22 via-transparent to-[#151513]/18"
          />
        </div>

        {/* Desktop Subtle Portal Hairline */}
        <div
          ref={hairlineRef}
          aria-hidden="true"
          className="pointer-events-none hidden lg:block lg:absolute lg:z-[1] lg:border lg:border-[#A49B8C]/35"
          style={{
            top: "11.5%",
            right: "34%",
            bottom: "11.5%",
            left: "34%",
          }}
        />

        {/* Mobile Supporting Copy & Consultation CTA */}
        <div className="relative z-10 space-y-2.5 lg:hidden">
          <p className="text-center text-[11px] tracking-[0.06em] text-[#A49B8C]">
            Conceptual architectural study · Illustrative reference
          </p>
          <p className="max-w-[38ch] text-sm leading-relaxed text-[#DDD8CF]">
            {supportingHeadline}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/consultation"
              className="inline-flex min-h-[44px] items-center border border-[#F5F3EE]/80 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] hover:bg-[#F5F3EE] hover:text-[#151513]"
            >
              Begin a conversation
            </Link>
            <a
              href="#philosophy"
              className="inline-flex min-h-[44px] items-center text-xs uppercase tracking-[0.16em] text-[#A49B8C] hover:text-[#F5F3EE]"
            >
              Our Philosophy &darr;
            </a>
          </div>
        </div>

        {/* Desktop Exit Veil into Warm Ivory (#F5F3EE) */}
        <div
          ref={ivoryVeilRef}
          data-hero-veil="true"
          aria-hidden="true"
          className="pointer-events-none hidden lg:block lg:absolute lg:inset-0 lg:z-20 lg:bg-[#F5F3EE] lg:opacity-0"
        />
      </div>
    </section>
  );
}
