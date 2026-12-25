"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import {
  MOTION_DURATION,
  MOTION_EASING,
  MOTION_MEDIA_QUERIES,
  MOTION_STAGGER,
} from "@features/motion/tokens";
import type { ServicesClosingContent } from "./servicesContent";

export interface ServicesClosingProps {
  content: ServicesClosingContent;
}

/**
 * Section 05 — Your Space, Your Story ("Every great space begins with a conversation.").
 * Atmospheric closing arrival on Architectural Ink (#151513) with controlled visual
 * expansion, staggered editorial headline, and consultation / showroom navigation.
 */
export function ServicesClosing({ content }: ServicesClosingProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopBgRef = useRef<HTMLImageElement>(null);
  const desktopLine1Ref = useRef<HTMLSpanElement>(null);
  const desktopLine2Ref = useRef<HTMLSpanElement>(null);
  const desktopCopyRef = useRef<HTMLDivElement>(null);
  const mobileImgRef = useRef<HTMLImageElement>(null);
  const mobileLine1Ref = useRef<HTMLSpanElement>(null);
  const mobileLine2Ref = useRef<HTMLSpanElement>(null);
  const mobileCopyRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add(MOTION_MEDIA_QUERIES.desktopPin, () => {
        if (desktopBgRef.current && sectionRef.current) {
          gsap.fromTo(
            desktopBgRef.current,
            { scale: 1.07, opacity: 0.72 },
            {
              scale: 1,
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
            { yPercent: 48, opacity: 0.9 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.9,
              stagger: MOTION_STAGGER.line,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 82%",
                once: true,
              },
            }
          );
        }

        if (desktopCopyRef.current && sectionRef.current) {
          gsap.fromTo(
            desktopCopyRef.current,
            { y: 14, opacity: 0.9 },
            {
              y: 0,
              opacity: 1,
              duration: MOTION_DURATION.entranceSupport,
              delay: 0.12,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 78%",
                once: true,
              },
            }
          );
        }
      });

      mm.add(MOTION_MEDIA_QUERIES.mobileFlow, () => {
        if (mobileImgRef.current) {
          gsap.fromTo(
            mobileImgRef.current,
            { scale: 1.05, opacity: 0.7 },
            {
              scale: 1,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: mobileImgRef.current,
                start: "top 90%",
                end: "center 45%",
                scrub: 0.5,
              },
            }
          );
        }

        const lines = [mobileLine1Ref.current, mobileLine2Ref.current].filter(Boolean);
        if (lines.length > 0) {
          gsap.fromTo(
            lines,
            { yPercent: 38, opacity: 0.9 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.8,
              stagger: MOTION_STAGGER.line,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: lines[0],
                start: "top 92%",
                once: true,
              },
            }
          );
        }

        if (mobileCopyRef.current) {
          gsap.fromTo(
            mobileCopyRef.current,
            { y: 12, opacity: 0.9 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: mobileCopyRef.current,
                start: "top 94%",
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
          mobileImgRef.current,
          mobileLine1Ref.current,
          mobileLine2Ref.current,
          mobileCopyRef.current,
        ].filter(Boolean);
        gsap.set(targets, { clearProps: "all", opacity: 1 });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="services-closing"
      data-chapter="services-closing"
      data-surface="ink"
      aria-labelledby="services-closing-heading"
      className="relative w-full overflow-hidden border-t border-[#F5F3EE]/12 bg-[#151513] text-[#F5F3EE]"
    >
      {/* Desktop Immersive Closing Stage (>= lg) */}
      <div className="relative hidden min-h-[82svh] w-full flex-col justify-between lg:flex">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            ref={desktopBgRef}
            src={content.desktopImage.src}
            alt={content.desktopImage.alt}
            width={content.desktopImage.width}
            height={content.desktopImage.height}
            sizes="100vw"
            className="h-full w-full object-cover will-change-transform"
            style={{ objectPosition: content.desktopImage.focalPoint }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#151513]/72 via-[#151513]/34 to-[#151513]/82"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_24%_65%,rgba(21,21,19,0.62)_0%,rgba(21,21,19,0.22)_50%,transparent_76%)]"
          />
        </div>

        <div className="miw-container relative z-10 pt-20 xl:pt-24">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F3EE]/24 pt-4">
            <p className="miw-eyebrow text-[#DDD8CF]">{content.sectionLabel}</p>
            <span className="text-xs tracking-[0.1em] text-[#DDD8CF]">
              {content.secondaryLabel}
            </span>
          </div>
        </div>

        <div className="miw-container relative z-10 my-auto py-16">
          <div className="miw-grid items-end gap-y-8">
            <div className="col-span-4 lg:col-span-7">
              <h2
                id="services-closing-heading"
                className="font-serif text-[clamp(2.95rem,5.8vw,5.6rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#F5F3EE] drop-shadow-[0_2px_18px_rgba(21,21,19,0.52)]"
              >
                <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                  <span ref={desktopLine1Ref} className="block">
                    {content.headingLine1}
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em] pl-10 xl:pl-16">
                  <span ref={desktopLine2Ref} className="block italic text-[#F5F3EE]">
                    {content.headingLine2}
                  </span>
                </span>
              </h2>
            </div>

            <div
              ref={desktopCopyRef}
              className="col-span-4 space-y-6 border-t border-[#F5F3EE]/28 pt-5 lg:col-span-4 lg:col-start-9"
            >
              <p className="text-[15px] leading-[1.72] text-[#F5F3EE]/94">
                {content.supportingCopy}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {/* Stationary outer button hit target; inner span handles subtle arrow glide */}
                <Link
                  href={content.primaryCtaHref}
                  className="group inline-flex min-h-[44px] items-center border border-[#F5F3EE] bg-[#F5F3EE] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] transition-colors hover:bg-transparent hover:text-[#F5F3EE]"
                >
                  <span className="inline-flex items-center gap-2 transition-transform duration-300 group-hover:translate-x-0.5">
                    <span>{content.primaryCtaLabel}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </span>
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

        <div className="miw-container relative z-10 pb-8">
          <p className="text-xs text-[#C7C0B3]">{content.imageCaption}</p>
        </div>
      </div>

      {/* Independent Mobile & Tablet Layout (< lg) */}
      <div className="miw-container space-y-6 py-12 md:py-16 lg:hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F3EE]/20 pt-3.5">
          <p className="miw-eyebrow text-[#DDD8CF]">{content.sectionLabel}</p>
          <span className="text-xs tracking-[0.1em] text-[#DDD8CF]">
            {content.secondaryLabel}
          </span>
        </div>

        <h2
          aria-label={`${content.headingLine1} ${content.headingLine2}`}
          className="font-serif text-[clamp(2.35rem,9.2vw,3.45rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#F5F3EE]"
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

        <figure className="space-y-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#F5F3EE]/16 bg-[#1C1B18] sm:aspect-[16/10]">
            <Image
              ref={mobileImgRef}
              src={content.mobileImage.src}
              alt={content.mobileImage.alt}
              width={content.mobileImage.width}
              height={content.mobileImage.height}
              sizes="(max-width: 1023px) 92vw, 720px"
              className="h-full w-full object-cover will-change-transform"
              style={{ objectPosition: content.mobileImage.focalPoint }}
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
