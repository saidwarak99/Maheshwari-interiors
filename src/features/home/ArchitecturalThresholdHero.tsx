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

function measureConvergenceDelta(
  stageEl: HTMLElement,
  targetEl: HTMLElement,
  targetCenterYRatio: number
) {
  const prevTransform = targetEl.style.transform;
  targetEl.style.transform = "none";
  const stageRect = stageEl.getBoundingClientRect();
  const elRect = targetEl.getBoundingClientRect();
  targetEl.style.transform = prevTransform;

  const currentCenterX = elRect.left - stageRect.left + elRect.width / 2;
  const currentCenterY = elRect.top - stageRect.top + elRect.height / 2;

  return {
    x: Math.round(stageRect.width * 0.5 - currentCenterX),
    y: Math.round(stageRect.height * targetCenterYRatio - currentCenterY),
  };
}

/**
 * Chapter 01 — The Entrance ("The Architectural Threshold").
 *
 * Phase 2F Corrections:
 * - Hero Typography Convergence: As the portal expands toward full-bleed immersion,
 *   "Beyond spaces." and "Into living." travel smoothly inward from opposing flanks
 *   into a balanced centered editorial composition over the expanded architecture.
 * - Zero Blank White Screen: Eliminates the opaque white fullscreen veil so the
 *   expanded hero and converged headline hand off continuously into Philosophy.
 * - Mobile Motion Parity: Native touch-driven CSS sticky scroll stage (< 1024px)
 *   expanding the portrait arch and converging headlines without scroll trapping.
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
  const mobileEyebrowRef = useRef<HTMLDivElement>(null);
  const leftLineRef = useRef<HTMLSpanElement>(null);
  const rightLineRef = useRef<HTMLSpanElement>(null);
  const supportBlockRef = useRef<HTMLDivElement>(null);
  const mobileSupportRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      // Desktop Pinned Architectural Threshold + Convergence Choreography (>= 1024px)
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

        if (!stage || !aperture || !img || !leftLine || !rightLine) {
          return;
        }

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
            { y: 20, opacity: 0.12 },
            {
              y: 0,
              opacity: 1,
              duration: MOTION_DURATION.entranceHeadline,
              stagger: MOTION_STAGGER.line,
            },
            0.14
          );

        if (support) {
          intro.fromTo(
            support,
            { y: 12, opacity: 0.1 },
            { y: 0, opacity: 1, duration: MOTION_DURATION.entranceSupport },
            0.42
          );
        }

        if (cue) {
          intro.fromTo(
            cue,
            { y: 10, opacity: 0.1 },
            { y: 0, opacity: 1, duration: MOTION_DURATION.entranceSupport },
            0.52
          );
        }

        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: "+=118%",
            pin: true,
            pinSpacing: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // 0 - 15%: Initial architectural portal breath; secondary chrome begins receding
        if (cue) {
          scrollTl.to(cue, { opacity: 0, y: -10, duration: 0.15, ease: "none" }, 0);
        }
        if (hairline) {
          scrollTl.to(hairline, { opacity: 0, duration: 0.16, ease: "none" }, 0.02);
        }
        if (support) {
          scrollTl.to(support, { opacity: 0.35, y: 10, duration: 0.15, ease: "none" }, 0);
        }
        scrollTl.fromTo(
          aperture,
          { "--miw-clip-y": "11.5%", "--miw-clip-x": "34%" },
          { "--miw-clip-y": "8.5%", "--miw-clip-x": "27%", duration: 0.15, ease: "none" },
          0
        );
        scrollTl.fromTo(img, { scale: 1.075 }, { scale: 1.05, duration: 0.15, ease: "none" }, 0);

        // 15 - 50%: Image expands significantly; headlines glide inward toward arch core
        if (eyebrow) {
          scrollTl.to(eyebrow, { opacity: 0, y: -12, duration: 0.22, ease: "power1.out" }, 0.15);
        }
        if (support) {
          scrollTl.to(support, { opacity: 0, y: 18, duration: 0.2, ease: "power1.out" }, 0.15);
        }
        scrollTl.to(
          aperture,
          { "--miw-clip-y": "2%", "--miw-clip-x": "6%", duration: 0.35, ease: "power1.inOut" },
          0.15
        );
        scrollTl.to(img, { scale: 1.022, duration: 0.35, ease: "none" }, 0.15);
        if (scrim) {
          scrollTl.to(scrim, { opacity: 0.44, duration: 0.35, ease: "none" }, 0.15);
        }
        scrollTl.to(
          leftLine,
          {
            x: () => Math.round(measureConvergenceDelta(stage, leftLine, 0.44).x * 0.72),
            y: () => Math.round(measureConvergenceDelta(stage, leftLine, 0.44).y * 0.72),
            scale: 1.04,
            duration: 0.35,
            ease: "power1.inOut",
          },
          0.15
        );
        scrollTl.to(
          rightLine,
          {
            x: () => Math.round(measureConvergenceDelta(stage, rightLine, 0.56).x * 0.72),
            y: () => Math.round(measureConvergenceDelta(stage, rightLine, 0.56).y * 0.72),
            scale: 1.04,
            color: "#F5F3EE",
            duration: 0.35,
            ease: "power1.inOut",
          },
          0.15
        );

        // 50 - 75%: Complete full-bleed immersion & converged balanced center headline lockup
        scrollTl.to(
          aperture,
          { "--miw-clip-y": "0%", "--miw-clip-x": "0%", duration: 0.25, ease: "power1.out" },
          0.5
        );
        scrollTl.to(img, { scale: 1.0, duration: 0.25, ease: "none" }, 0.5);
        if (scrim) {
          scrollTl.to(scrim, { opacity: 0.56, duration: 0.25, ease: "none" }, 0.5);
        }
        scrollTl.to(
          leftLine,
          {
            x: () => measureConvergenceDelta(stage, leftLine, 0.44).x,
            y: () => measureConvergenceDelta(stage, leftLine, 0.44).y,
            scale: 1.06,
            duration: 0.25,
            ease: "power2.out",
          },
          0.5
        );
        scrollTl.to(
          rightLine,
          {
            x: () => measureConvergenceDelta(stage, rightLine, 0.56).x,
            y: () => measureConvergenceDelta(stage, rightLine, 0.56).y,
            scale: 1.06,
            color: "#F5F3EE",
            duration: 0.25,
            ease: "power2.out",
          },
          0.5
        );

        // 75 - 88%: Brief composed full-bleed architectural moment with visible headline
        scrollTl.to(
          [leftLine, rightLine],
          { scale: 1.07, duration: 0.13, ease: "none" },
          0.75
        );

        // 88 - 100%: Continuous unpinned scroll handoff into Warm Ivory Philosophy (no blank white veil)
        scrollTl.to(
          [leftLine, rightLine],
          { y: "-=18", opacity: 0.94, duration: 0.12, ease: "none" },
          0.88
        );
      });

      // Mobile Responsive Motion Variant (< 1024px, native sticky scroll without JS pinning)
      mm.add(MOTION_MEDIA_QUERIES.mobileFlow, () => {
        const root = rootRef.current;
        const stage = stageRef.current;
        const aperture = apertureRef.current;
        const img = imgRef.current;
        const scrim = scrimRef.current;
        const eyebrow = mobileEyebrowRef.current;
        const leftLine = leftLineRef.current;
        const rightLine = rightLineRef.current;
        const support = mobileSupportRef.current;

        if (!root || !stage || !aperture || !img || !leftLine || !rightLine) return;

        gsap.set(aperture, { "--miw-clip-y": "0%", "--miw-clip-x": "0%" });

        const mobTl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });

        // Subtle opposite flank nudge converging onto expanded architectural frame
        if (eyebrow) {
          mobTl.to(eyebrow, { opacity: 0.2, y: -8, duration: 0.45, ease: "none" }, 0);
        }
        if (support) {
          mobTl.to(support, { opacity: 0, y: 12, duration: 0.42, ease: "none" }, 0);
        }
        mobTl.to(
          aperture,
          { scale: 1.72, yPercent: 10, borderColor: "transparent", duration: 0.85, ease: "power1.inOut" },
          0
        );
        mobTl.to(img, { scale: 1.03, duration: 0.85, ease: "none" }, 0);
        if (scrim) {
          mobTl.to(scrim, { opacity: 0.58, duration: 0.75, ease: "none" }, 0.05);
        }
        mobTl.to(
          leftLine,
          {
            x: () => measureConvergenceDelta(stage, leftLine, 0.47).x,
            y: () => measureConvergenceDelta(stage, leftLine, 0.47).y,
            duration: 0.85,
            ease: "power1.inOut",
          },
          0
        );
        mobTl.to(
          rightLine,
          {
            x: () => measureConvergenceDelta(stage, rightLine, 0.56).x,
            y: () => measureConvergenceDelta(stage, rightLine, 0.56).y,
            color: "#F5F3EE",
            duration: 0.85,
            ease: "power1.inOut",
          },
          0
        );
      });

      // Reduced Motion: Static composition, clear typography, zero movement
      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        const targets = [
          apertureRef.current,
          desktopEyebrowRef.current,
          mobileEyebrowRef.current,
          leftLineRef.current,
          rightLineRef.current,
          supportBlockRef.current,
          mobileSupportRef.current,
          scrollCueRef.current,
          imgRef.current,
          scrimRef.current,
        ].filter(Boolean);
        gsap.set(targets, { clearProps: "all" });
        if (apertureRef.current) {
          gsap.set(apertureRef.current, { "--miw-clip-y": "11.5%", "--miw-clip-x": "34%" });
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
      aria-label="Chapter 01 — The Entrance"
      className="relative w-full bg-[#151513] text-[#F5F3EE] h-[134svh] motion-reduce:h-auto lg:h-auto"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden px-5 pb-5 pt-20 motion-reduce:static motion-reduce:h-auto motion-reduce:min-h-[100svh] md:px-10 md:pt-24 lg:relative lg:block lg:min-h-[100svh] lg:px-0 lg:py-0"
      >
        {/* Mobile Header Cue */}
        <div ref={mobileEyebrowRef} className="relative z-20 lg:hidden">
          <p className="miw-eyebrow text-[#A49B8C]">01 / The Entrance · {serviceRegion}</p>
        </div>

        {/* Single Semantic H1: aligned cleanly to --gutter-x on desktop -> centered lockup on scroll */}
        <div className="relative z-20 lg:pointer-events-none lg:mx-auto lg:grid lg:min-h-[100svh] lg:w-full lg:max-w-[var(--container-max)] lg:grid-cols-12 lg:grid-rows-[auto_1fr_auto] lg:gap-y-4 lg:px-[var(--gutter-x)] lg:pb-10 lg:pt-28">
          <p
            ref={desktopEyebrowRef}
            className="hidden miw-eyebrow text-[#A49B8C] lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:block"
          >
            01 / The Entrance · {serviceRegion}
          </p>

          <h1 className="font-serif text-[clamp(2.35rem,8.8vw,3.6rem)] font-normal leading-[0.95] tracking-[-0.02em] text-[#F5F3EE] lg:contents">
            <span
              ref={leftLineRef}
              className="block w-fit self-start will-change-transform lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start lg:whitespace-nowrap lg:text-[clamp(2.55rem,4.05vw,4.5rem)] lg:leading-[0.95]"
            >
              Beyond spaces.
            </span>
            <span
              ref={rightLineRef}
              className="mt-1 ml-auto block w-fit text-right italic text-[#DDD8CF] will-change-transform lg:mt-0 lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:justify-self-end lg:self-end lg:pb-2 lg:whitespace-nowrap lg:text-[clamp(2.55rem,4.05vw,4.5rem)] lg:leading-[0.95]"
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

        {/* Single Art-Directed Hero Frame */}
        <div
          ref={apertureRef}
          className="relative z-10 mx-auto aspect-[3/4] max-h-[48svh] w-auto max-w-full overflow-hidden border border-[#35332F] will-change-transform lg:absolute lg:inset-0 lg:z-0 lg:mx-0 lg:aspect-auto lg:max-h-none lg:w-full lg:border-0 lg:[clip-path:inset(var(--miw-clip-y,11.5%)_var(--miw-clip-x,34%))]"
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
          {/* Scrim stays light at entrance and rises gently when headline converges center */}
          <div
            ref={scrimRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(21,21,19,0.72)_0%,rgba(21,21,19,0.42)_55%,rgba(21,21,19,0.22)_100%)] opacity-25"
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
        <div ref={mobileSupportRef} className="relative z-20 space-y-1.5 lg:hidden">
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
      </div>
    </section>
  );
}
