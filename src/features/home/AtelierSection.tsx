"use client";

import Link from "next/link";
import { useRef } from "react";
import type { AtelierChapterContent, HomepageAssetConfig } from "@content/types";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import {
  MOTION_DURATION,
  MOTION_EASING,
  MOTION_MEDIA_QUERIES,
  MOTION_STAGGER,
} from "@features/motion/tokens";

export interface AtelierSectionProps {
  content: AtelierChapterContent;
  asset: HomepageAssetConfig;
}

/**
 * Chapter 05 — The Atelier ("Step inside.").
 * Introduces the conceptual Living Studio spatial experience on Mineral (#DDD8CF)
 * with scroll-linked portal expansion and internal spatial depth across desktop & mobile.
 */
export function AtelierSection({ content, asset }: AtelierSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const portalFrameRef = useRef<HTMLDivElement>(null);
  const portalImgRef = useRef<HTMLImageElement>(null);
  const copyRowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      // Shared masked editorial entrance (Desktop & Mobile when reduced motion is off)
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = [line1Ref.current, line2Ref.current].filter(Boolean);
        if (lines.length > 0 && sectionRef.current) {
          gsap.fromTo(
            lines,
            { yPercent: 60, opacity: 0.2 },
            {
              yPercent: 0,
              opacity: 1,
              duration: MOTION_DURATION.entranceHeadline,
              stagger: MOTION_STAGGER.line,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        if (statementRef.current) {
          gsap.fromTo(
            statementRef.current,
            { y: 14, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: statementRef.current,
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        if (copyRowRef.current) {
          gsap.fromTo(
            copyRowRef.current,
            { y: 16, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: copyRowRef.current,
                start: "top 90%",
                once: true,
              },
            }
          );
        }
      });

      // Desktop Scroll-Linked Portal Expansion & Depth
      mm.add(MOTION_MEDIA_QUERIES.desktopPin, () => {
        const frame = portalFrameRef.current;
        const img = portalImgRef.current;
        if (!frame || !img) return;

        gsap.fromTo(
          frame,
          { clipPath: "inset(3.5% 11% 3.5% 11%)", scale: 0.94 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top 86%",
              end: "center 38%",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          }
        );

        gsap.fromTo(
          img,
          { scale: 1.07, yPercent: -2.5 },
          {
            scale: 1.0,
            yPercent: 2.5,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
            },
          }
        );
      });

      // Mobile Native Scroll Expansion & Depth
      mm.add(MOTION_MEDIA_QUERIES.mobileFlow, () => {
        const frame = portalFrameRef.current;
        const img = portalImgRef.current;
        if (!frame || !img) return;

        gsap.fromTo(
          frame,
          { clipPath: "inset(2% 6% 2% 6%)", scale: 0.92 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top 90%",
              end: "center 42%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          }
        );

        gsap.fromTo(
          img,
          { scale: 1.06, yPercent: -2 },
          {
            scale: 1.0,
            yPercent: 2,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top 94%",
              end: "bottom 15%",
              scrub: 0.45,
            },
          }
        );
      });

      // Reduced Motion Fallback: Clear clips, transforms & reveal immediately
      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        const targets = [
          line1Ref.current,
          line2Ref.current,
          statementRef.current,
          portalFrameRef.current,
          portalImgRef.current,
          copyRowRef.current,
        ].filter(Boolean);
        gsap.set(targets, { clearProps: "all", opacity: 1 });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="atelier"
      data-chapter="atelier"
      data-surface="mineral"
      aria-labelledby="atelier-heading"
      className="w-full border-t border-[#BEB7A9] bg-[#DDD8CF] py-16 text-[#151513] md:py-24 lg:py-28"
    >
      <div className="miw-container space-y-8 md:space-y-12 lg:space-y-14">
        {/* Chapter Metadata & Divider */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#BEB7A9] pt-4">
          <p className="miw-eyebrow text-[#4A4841]">{content.chapterLabel}</p>
          <span className="text-xs tracking-[0.1em] text-[#4A4841]">
            {content.secondaryLabel}
          </span>
        </div>

        {/* Asymmetric Editorial Introduction */}
        <div className="miw-grid items-end gap-y-5">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <h2
              id="atelier-heading"
              className="font-serif text-[clamp(2.85rem,6.2vw,6.1rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#151513]"
            >
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span ref={line1Ref} className="block">
                  {content.headingLine1}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em] pl-10 md:pl-16 lg:pl-24">
                <span ref={line2Ref} className="block italic text-[#35332F]">
                  {content.headingLine2}
                </span>
              </span>
            </h2>
          </div>

          <div
            ref={statementRef}
            className="col-span-4 md:col-span-6 lg:col-span-4 lg:col-start-9"
          >
            <div className="border-t border-[#BEB7A9] pt-4">
              <p className="font-serif text-xl leading-snug text-[#151513] lg:text-2xl">
                {content.supportingStatement}
              </p>
            </div>
          </div>
        </div>

        {/* Dominant Architectural Portal */}
        <div
          ref={portalFrameRef}
          data-atelier-portal="true"
          className="relative aspect-[16/10] w-full overflow-hidden rounded-none border border-[#BEB7A9] bg-[#262522] will-change-transform lg:aspect-[16/9]"
        >
          <picture className="block h-full w-full">
            <source
              srcSet="/images/studio/atelier-living-studio-teaser-480w.webp 480w, /images/studio/atelier-living-studio-teaser-768w.webp 768w, /images/studio/atelier-living-studio-teaser-1080w.webp 1080w, /images/studio/atelier-living-studio-teaser-1344w.webp 1344w"
              sizes="(max-width: 767px) 92vw, (max-width: 1279px) 90vw, 88vw"
            />
            <img
              ref={portalImgRef}
              src={asset.src}
              alt={asset.alt}
              width={asset.width}
              height={asset.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover will-change-transform"
              style={{ objectPosition: asset.desktopFocalPoint }}
            />
          </picture>
        </div>

        {/* Supporting Editorial Copy, Preview Status & Living Studio CTA */}
        <div
          ref={copyRowRef}
          className="miw-grid items-start gap-y-6 border-t border-[#BEB7A9] pt-6 md:pt-8"
        >
          <div className="col-span-4 space-y-2 md:col-span-4 lg:col-span-5">
            <p className="text-xs leading-relaxed text-[#4A4841]">
              {content.imageCaption}
            </p>
            <p className="text-xs font-medium leading-relaxed text-[#35332F]">
              {content.previewStatusNote}
            </p>
          </div>

          <div className="col-span-4 space-y-5 md:col-span-4 lg:col-span-5 lg:col-start-8">
            <p className="miw-measure text-[15px] leading-[1.7] text-[#35332F] md:text-base">
              {content.bodyCopy}
            </p>
            <div>
              <Link
                href={content.ctaHref}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#151513] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] transition-colors hover:bg-[#151513] hover:text-[#F5F3EE]"
              >
                {content.ctaLabel} &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
