"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { HomepageAssetConfig, YourSpaceChapterContent } from "@content/types";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import {
  MOTION_DURATION,
  MOTION_EASING,
  MOTION_MEDIA_QUERIES,
  MOTION_STAGGER,
} from "@features/motion/tokens";

export interface YourSpaceSectionProps {
  content: YourSpaceChapterContent;
  asset: HomepageAssetConfig;
}

/**
 * Chapter 08 — Your Space ("Your vision. Our canvas.").
 * Calm atmospheric closing arrival chapter on Architectural Ink (#151513),
 * transitioning seamlessly into SiteFooter.
 */
export function YourSpaceSection({ content, asset }: YourSpaceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopBgRef = useRef<HTMLImageElement>(null);
  const desktopLine1Ref = useRef<HTMLSpanElement>(null);
  const desktopLine2Ref = useRef<HTMLSpanElement>(null);
  const desktopCopyRef = useRef<HTMLDivElement>(null);
  const mobileImageRef = useRef<HTMLImageElement>(null);
  const mobileLine1Ref = useRef<HTMLSpanElement>(null);
  const mobileLine2Ref = useRef<HTMLSpanElement>(null);
  const mobileCopyRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      // Desktop calm immersion: gentle image settle + masked headline & CTA reveal
      mm.add(MOTION_MEDIA_QUERIES.desktopPin, () => {
        const bg = desktopBgRef.current;
        if (bg && sectionRef.current) {
          gsap.fromTo(
            bg,
            { scale: 1.07, opacity: 0.72 },
            {
              scale: 1.0,
              opacity: 0.94,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 90%",
                end: "center 45%",
                scrub: 0.65,
              },
            }
          );
        }

        const lines = [desktopLine1Ref.current, desktopLine2Ref.current].filter(Boolean);
        if (lines.length > 0 && sectionRef.current) {
          gsap.fromTo(
            lines,
            { yPercent: 54, opacity: 0.2 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.95,
              stagger: MOTION_STAGGER.line,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 72%",
                once: true,
              },
            }
          );
        }

        if (desktopCopyRef.current && sectionRef.current) {
          gsap.fromTo(
            desktopCopyRef.current,
            { y: 18, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: MOTION_DURATION.entranceSupport,
              delay: 0.12,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 68%",
                once: true,
              },
            }
          );
        }
      });

      // Mobile native flow: dedicated portrait reveal & headline entry
      mm.add(MOTION_MEDIA_QUERIES.mobileFlow, () => {
        const img = mobileImageRef.current;
        if (img && sectionRef.current) {
          gsap.fromTo(
            img,
            { scale: 1.05, opacity: 0.65 },
            {
              scale: 1.0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: img,
                start: "top 90%",
                end: "center 42%",
                scrub: 0.5,
              },
            }
          );
        }

        const lines = [mobileLine1Ref.current, mobileLine2Ref.current].filter(Boolean);
        if (lines.length > 0) {
          gsap.fromTo(
            lines,
            { yPercent: 48, opacity: 0.2 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.85,
              stagger: MOTION_STAGGER.line,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: lines[0],
                start: "top 90%",
                once: true,
              },
            }
          );
        }

        if (mobileCopyRef.current) {
          gsap.fromTo(
            mobileCopyRef.current,
            { y: 14, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: mobileCopyRef.current,
                start: "top 92%",
                once: true,
              },
            }
          );
        }
      });

      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        const targets = [
          desktopBgRef.current,
          desktopLine1Ref.current,
          desktopLine2Ref.current,
          desktopCopyRef.current,
          mobileImageRef.current,
          mobileLine1Ref.current,
          mobileLine2Ref.current,
          mobileCopyRef.current,
        ].filter(Boolean);
        gsap.set(targets, { clearProps: "all", opacity: 1 });
      });
    },
    { scope: sectionRef }
  );

  const mobileImageSrc = asset.mobileSrc ?? asset.src;
  const mobileImageWidth = asset.mobileWidth ?? asset.width;
  const mobileImageHeight = asset.mobileHeight ?? asset.height;

  return (
    <section
      ref={sectionRef}
      id="your-space"
      data-chapter="your-space"
      data-surface="ink"
      aria-labelledby="your-space-heading"
      className="relative w-full overflow-hidden border-t border-[#F5F3EE]/12 bg-[#151513] text-[#F5F3EE]"
    >
      {/* Desktop Immersive Closing Stage (>= lg) */}
      <div className="relative hidden min-h-[90svh] w-full flex-col justify-between lg:flex">
        {/* Background Atmospheric Photograph & Readability Scrim */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            ref={desktopBgRef}
            src={asset.src}
            alt={asset.alt}
            width={asset.width}
            height={asset.height}
            sizes="100vw"
            loading="lazy"
            className="h-full w-full object-cover will-change-transform"
            style={{ objectPosition: asset.desktopFocalPoint }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#151513]/68 via-[#151513]/28 to-[#151513]/78"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_24%_65%,rgba(21,21,19,0.58)_0%,rgba(21,21,19,0.18)_48%,transparent_75%)]"
          />
        </div>

        {/* Top Chapter Metadata Row */}
        <div className="miw-container relative z-10 lg:pt-24 xl:pt-28">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F3EE]/24 pt-4">
            <p className="miw-eyebrow text-[#DDD8CF]">{content.chapterLabel}</p>
            <span className="text-xs tracking-[0.1em] text-[#DDD8CF]">
              {content.secondaryLabel}
            </span>
          </div>
        </div>

        {/* Center / Lower Editorial Closing Composition */}
        <div className="miw-container relative z-10 my-auto py-16">
          <div className="miw-grid items-end gap-y-8">
            <div className="col-span-4 lg:col-span-7">
              <h2
                id="your-space-heading"
                className="font-serif text-[clamp(3.15rem,6.4vw,6.2rem)] font-normal leading-[1.02] tracking-[-0.02em] text-[#F5F3EE] drop-shadow-[0_2px_18px_rgba(21,21,19,0.5)]"
              >
                <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                  <span ref={desktopLine1Ref} className="block">
                    {content.headingLine1}
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em] pl-12 xl:pl-20">
                  <span ref={desktopLine2Ref} className="block italic text-[#F5F3EE]">
                    {content.headingLine2}
                  </span>
                </span>
              </h2>
            </div>

            <div
              ref={desktopCopyRef}
              className="col-span-4 space-y-6 border-t border-[#F5F3EE]/26 pt-5 lg:col-span-4 lg:col-start-9"
            >
              <p className="text-[15px] leading-[1.72] text-[#F5F3EE]/92">
                {content.supportingCopy}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href={content.primaryCtaHref}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#F5F3EE] bg-[#F5F3EE] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] transition-colors hover:bg-transparent hover:text-[#F5F3EE]"
                >
                  {content.primaryCtaLabel} &rarr;
                </Link>
                <Link
                  href={content.secondaryCtaHref}
                  className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] underline decoration-[#A49B8C] underline-offset-8 transition-colors hover:decoration-[#F5F3EE]"
                >
                  {content.secondaryCtaLabel} &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Discreet Bottom Conceptual Caption */}
        <div className="miw-container relative z-10 pb-8">
          <p className="text-xs text-[#C7C0B3]">{content.imageCaption}</p>
        </div>
      </div>

      {/* Independently Composed Mobile & Tablet Closing Layout (< lg) */}
      <div className="miw-container space-y-5 py-12 md:space-y-7 md:py-16 lg:hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F3EE]/20 pt-3.5">
          <p className="miw-eyebrow text-[#DDD8CF]">{content.chapterLabel}</p>
          <span className="text-xs tracking-[0.1em] text-[#DDD8CF]">
            {content.secondaryLabel}
          </span>
        </div>

        <div>
          <h2
            aria-label={`${content.headingLine1} ${content.headingLine2}`}
            className="font-serif text-[clamp(2.35rem,9.2vw,3.4rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#F5F3EE]"
          >
            <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <span ref={mobileLine1Ref} className="block">
                {content.headingLine1}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em] pl-6">
              <span ref={mobileLine2Ref} className="block italic text-[#DDD8CF]">
                {content.headingLine2}
              </span>
            </span>
          </h2>
        </div>

        <figure className="space-y-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-none border border-[#F5F3EE]/16 bg-[#1C1B18] sm:aspect-[4/3]">
            <Image
              ref={mobileImageRef}
              src={mobileImageSrc}
              alt={asset.alt}
              width={mobileImageWidth}
              height={mobileImageHeight}
              sizes="(max-width: 1023px) 92vw, 720px"
              loading="lazy"
              className="h-full w-full object-cover will-change-transform"
              style={{ objectPosition: asset.mobileFocalPoint }}
            />
          </div>
          <figcaption className="text-xs text-[#C7C0B3]">{content.imageCaption}</figcaption>
        </figure>

        <div ref={mobileCopyRef} className="space-y-4 border-t border-[#F5F3EE]/18 pt-4">
          <p className="text-[15px] leading-[1.68] text-[#DDD8CF]">
            {content.supportingCopy}
          </p>
          <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-6">
            <Link
              href={content.primaryCtaHref}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#F5F3EE] bg-[#F5F3EE] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] transition-colors hover:bg-transparent hover:text-[#F5F3EE] sm:w-auto"
            >
              {content.primaryCtaLabel} &rarr;
            </Link>
            <Link
              href={content.secondaryCtaHref}
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] underline decoration-[#A49B8C] underline-offset-8 transition-colors hover:decoration-[#F5F3EE]"
            >
              {content.secondaryCtaLabel} &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
