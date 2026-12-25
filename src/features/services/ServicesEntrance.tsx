"use client";

import Link from "next/link";
import { useRef } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import {
  MOTION_DURATION,
  MOTION_EASING,
  MOTION_MEDIA_QUERIES,
  MOTION_STAGGER,
} from "@features/motion/tokens";
import type { ServicesEntranceContent } from "./servicesContent";

export interface ServicesEntranceProps {
  content: ServicesEntranceContent;
}

/**
 * Section 01 — The Architectural Entrance ("Spaces for every way of living.").
 * Asymmetric Warm Ivory editorial opening with masked serif display typography
 * bridging across a fine architectural datum line into an offset daylight frame.
 */
export function ServicesEntrance({ content }: ServicesEntranceProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRowRef = useRef<HTMLDivElement>(null);
  const horizontalRuleRef = useRef<HTMLDivElement>(null);
  const verticalGuideRef = useRef<HTMLDivElement>(null);
  const desktopLine1Ref = useRef<HTMLSpanElement>(null);
  const desktopLine2Ref = useRef<HTMLSpanElement>(null);
  const mobileLine1Ref = useRef<HTMLSpanElement>(null);
  const mobileLine2Ref = useRef<HTMLSpanElement>(null);
  const desktopFrameRef = useRef<HTMLDivElement>(null);
  const desktopImageRef = useRef<HTMLImageElement>(null);
  const desktopSupportRef = useRef<HTMLDivElement>(null);
  const mobileFrameRef = useRef<HTMLDivElement>(null);
  const mobileSupportRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      // Desktop Asymmetric Entrance & Subtle Scroll Depth
      mm.add(MOTION_MEDIA_QUERIES.desktopPin, () => {
        const tl = gsap.timeline({ defaults: { ease: MOTION_EASING.editorialOut } });

        if (horizontalRuleRef.current) {
          tl.fromTo(
            horizontalRuleRef.current,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.45, clearProps: "transform" },
            0
          );
        }

        if (verticalGuideRef.current) {
          tl.fromTo(
            verticalGuideRef.current,
            { scaleY: 0, transformOrigin: "top center" },
            { scaleY: 1, duration: 0.6, clearProps: "transform" },
            0.05
          );
        }

        if (eyebrowRowRef.current) {
          tl.fromTo(
            eyebrowRowRef.current,
            { y: 8, opacity: 0.9 },
            { y: 0, opacity: 1, duration: 0.35, clearProps: "transform,opacity" },
            0.05
          );
        }

        const lines = [desktopLine1Ref.current, desktopLine2Ref.current].filter(Boolean);
        if (lines.length > 0) {
          tl.fromTo(
            lines,
            { yPercent: 48, opacity: 0.9 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.78,
              stagger: MOTION_STAGGER.line,
              clearProps: "transform,opacity",
            },
            0.14
          );
        }

        if (desktopFrameRef.current) {
          tl.fromTo(
            desktopFrameRef.current,
            { clipPath: "inset(8% 0% 8% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.85,
              ease: MOTION_EASING.architecturalInOut,
              clearProps: "clipPath",
            },
            0.24
          );
        }

        if (desktopImageRef.current) {
          tl.fromTo(
            desktopImageRef.current,
            { scale: 1.06 },
            { scale: 1.02, duration: 0.95, ease: MOTION_EASING.gentleOut },
            0.24
          );
        }

        if (desktopSupportRef.current) {
          tl.fromTo(
            desktopSupportRef.current,
            { y: 12, opacity: 0.9 },
            {
              y: 0,
              opacity: 1,
              duration: MOTION_DURATION.entranceSupport,
              clearProps: "transform,opacity",
            },
            0.48
          );
        }

        // Subsequent scroll depth parallax on entrance image
        if (desktopImageRef.current && sectionRef.current) {
          gsap.fromTo(
            desktopImageRef.current,
            { y: 0, scale: 1.02 },
            {
              y: -22,
              scale: 1.06,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }
      });

      // Mobile Independent Vertical Entrance
      mm.add(MOTION_MEDIA_QUERIES.mobileFlow, () => {
        const lines = [mobileLine1Ref.current, mobileLine2Ref.current].filter(Boolean);
        if (lines.length > 0) {
          gsap.fromTo(
            lines,
            { yPercent: 38, opacity: 0.9 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.72,
              stagger: MOTION_STAGGER.line,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
            }
          );
        }

        if (mobileFrameRef.current) {
          gsap.fromTo(
            mobileFrameRef.current,
            { clipPath: "inset(5% 0% 5% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.75,
              delay: 0.14,
              ease: MOTION_EASING.architecturalInOut,
              clearProps: "clipPath",
            }
          );
        }

        if (mobileSupportRef.current) {
          gsap.fromTo(
            mobileSupportRef.current,
            { y: 10, opacity: 0.9 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              delay: 0.25,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
            }
          );
        }
      });

      // Reduced Motion: Static composition immediately settled
      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        const targets = [
          eyebrowRowRef.current,
          horizontalRuleRef.current,
          verticalGuideRef.current,
          desktopLine1Ref.current,
          desktopLine2Ref.current,
          mobileLine1Ref.current,
          mobileLine2Ref.current,
          desktopFrameRef.current,
          desktopImageRef.current,
          desktopSupportRef.current,
          mobileFrameRef.current,
          mobileSupportRef.current,
        ].filter(Boolean);
        gsap.set(targets, { clearProps: "all", opacity: 1 });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="services-entrance"
      data-chapter="services-entrance"
      data-surface="ivory"
      aria-labelledby="services-entrance-heading"
      className="relative w-full overflow-hidden bg-[#F5F3EE] pb-14 pt-8 text-[#151513] md:pb-20 md:pt-12 lg:pb-24 lg:pt-14"
    >
      <div className="miw-container space-y-8 lg:space-y-12">
        {/* Top Architectural Metadata Datum Bar */}
        <div className="relative">
          <div
            ref={horizontalRuleRef}
            aria-hidden="true"
            className="h-px w-full bg-[#CFC8BC]"
          />
          <div
            ref={eyebrowRowRef}
            className="flex flex-wrap items-center justify-between gap-4 pt-4"
          >
            <p className="miw-eyebrow text-[#57554E]">{content.eyebrow}</p>
            <span className="text-xs tracking-[0.1em] text-[#57554E]">
              {content.secondaryLabel}
            </span>
          </div>
        </div>

        {/* Desktop Asymmetric Exhibition Composition (>= lg) */}
        <div className="relative hidden lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Fine Vertical Architectural Guide Line */}
          <div
            ref={verticalGuideRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-[41.6667%] top-0 z-10 w-px bg-[#CFC8BC]"
          />

          {/* Left & Overlapping Headline + Lower Editorial Anchor */}
          <div className="relative z-20 col-span-7 col-start-1 row-start-1 flex flex-col justify-between py-2 pr-6">
            <div className="space-y-6 pt-2">
              <h1
                id="services-entrance-heading"
                className="font-serif text-[clamp(3.35rem,6.1vw,6.2rem)] font-normal leading-[0.98] tracking-[-0.024em] text-[#151513]"
              >
                <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                  <span ref={desktopLine1Ref} className="inline-block bg-[#F5F3EE]/90 pr-4">
                    {content.headingLine1}
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em] pl-12 xl:pl-20">
                  <span
                    ref={desktopLine2Ref}
                    className="inline-block bg-[#F5F3EE]/92 px-3 italic text-[#35332F]"
                  >
                    {content.headingLine2}
                  </span>
                </span>
              </h1>
            </div>

            <div
              ref={desktopSupportRef}
              className="mt-16 max-w-[360px] space-y-5 border-t border-[#CFC8BC] pt-6 xl:mt-24 xl:max-w-[400px]"
            >
              <p className="text-[16px] leading-[1.7] text-[#35332F]">
                {content.supportingCopy}
              </p>

              <div className="flex flex-col items-start gap-3">
                <Link
                  href={content.anchorHref}
                  className="inline-flex min-h-[44px] items-center gap-3 border border-[#151513] bg-[#151513] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:bg-transparent hover:text-[#151513]"
                >
                  <span>{content.anchorLabel}</span>
                  <span aria-hidden="true">&darr;</span>
                </Link>

                <span className="text-[11px] uppercase tracking-[0.16em] text-[#57554E]">
                  {content.coordinateLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Offset Right Architectural Photograph */}
          <figure className="relative z-10 col-span-7 col-start-6 row-start-1 space-y-3 lg:pt-12">
            <div
              ref={desktopFrameRef}
              className="relative aspect-[16/10] w-full overflow-hidden border border-[#CFC8BC] bg-[#DDD8CF]"
            >
              <picture className="block h-full w-full">
                <source
                  srcSet="/images/editorial/hero-candidate-c-light-material-480w.webp 480w, /images/editorial/hero-candidate-c-light-material-768w.webp 768w, /images/editorial/hero-candidate-c-light-material-1080w.webp 1080w, /images/editorial/hero-candidate-c-light-material-1344w.webp 1344w"
                  sizes="(min-width: 1024px) 58vw, 100vw"
                />
                <img
                  ref={desktopImageRef}
                  src={content.desktopImage.src}
                  alt={content.desktopImage.alt}
                  width={content.desktopImage.width}
                  height={content.desktopImage.height}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover will-change-transform"
                  style={{ objectPosition: content.desktopImage.focalPoint }}
                />
              </picture>
              {/* Left-edge warm ivory architectural feather for overlapped serif contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#F5F3EE]/88 via-[#F5F3EE]/38 to-transparent"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 text-xs text-[#57554E]">
              <span>{content.imageCaption}</span>
              <span className="tabular-nums tracking-[0.12em]">17.3850° N · HYDERABAD</span>
            </figcaption>
          </figure>
        </div>

        {/* Independent Mobile & Tablet Composition (< lg) */}
        <div className="space-y-6 lg:hidden">
          <h1
            aria-label={`${content.headingLine1} ${content.headingLine2}`}
            className="font-serif text-[clamp(2.45rem,10vw,3.85rem)] font-normal leading-[1.02] tracking-[-0.02em] text-[#151513]"
          >
            <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <span ref={mobileLine1Ref} className="block">
                {content.headingLine1}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em] pl-6">
              <span ref={mobileLine2Ref} className="block italic text-[#35332F]">
                {content.headingLine2}
              </span>
            </span>
          </h1>

          <figure className="space-y-2.5">
            <div
              ref={mobileFrameRef}
              className="relative aspect-[4/5] w-full overflow-hidden border border-[#CFC8BC] bg-[#DDD8CF] sm:aspect-[4/3]"
            >
              <picture className="block h-full w-full">
                <source
                  srcSet="/images/editorial/hero-candidate-c-mobile-480w.webp 480w, /images/editorial/hero-candidate-c-mobile-567w.webp 567w"
                  sizes="(max-width: 1023px) 92vw, 720px"
                />
                <img
                  src={content.mobileImage.src}
                  alt={content.mobileImage.alt}
                  width={content.mobileImage.width}
                  height={content.mobileImage.height}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: content.mobileImage.focalPoint }}
                />
              </picture>
            </div>
            <figcaption className="text-xs text-[#57554E]">{content.imageCaption}</figcaption>
          </figure>

          <div
            ref={mobileSupportRef}
            className="space-y-4 border-t border-[#CFC8BC] pt-4"
          >
            <p className="text-[15px] leading-[1.68] text-[#35332F]">
              {content.supportingCopy}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href={content.anchorHref}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-3 border border-[#151513] bg-[#151513] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:bg-transparent hover:text-[#151513] sm:w-auto"
              >
                <span>{content.anchorLabel}</span>
                <span aria-hidden="true">&darr;</span>
              </Link>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#57554E]">
                {content.coordinateLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
