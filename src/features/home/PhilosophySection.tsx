"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { HomepageAssetConfig, PhilosophyChapterContent } from "@content/types";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import {
  MOTION_EASING,
  MOTION_MEDIA_QUERIES,
} from "@features/motion/tokens";

export interface PhilosophySectionProps {
  content: PhilosophyChapterContent;
  asset: HomepageAssetConfig;
}

/**
 * Chapter 02 — The Philosophy.
 *
 * Desktop: 12-column asymmetric architectural editorial layout pairing a large
 * offset Instrument Serif heading with a vertical-offset 4:3 dining-threshold
 * study, restrained hairline dividers, body copy, and underlined studio CTA.
 *
 * Mobile: Independent vertical art direction (label -> headline -> statement ->
 * image -> body -> phrase -> CTA) without awkward desktop grid shrinking.
 */
export function PhilosophySection({ content, asset }: PhilosophySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const imageElRef = useRef<HTMLImageElement>(null);
  const bodyBlockRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      // Desktop & Mobile Shared Reveal Choreography (no-preference)
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = [line1Ref.current, line2Ref.current].filter(Boolean);
        if (lines.length > 0 && sectionRef.current) {
          gsap.fromTo(
            lines,
            { yPercent: 52, opacity: 0.25 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 95%",
                once: true,
              },
            }
          );
        }

        if (statementRef.current) {
          gsap.fromTo(
            statementRef.current,
            { y: 14, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: statementRef.current,
                start: "top 92%",
                once: true,
              },
            }
          );
        }

        if (imageFrameRef.current) {
          gsap.fromTo(
            imageFrameRef.current,
            { clipPath: "inset(10% 0% 0% 0%)", opacity: 0.9 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.9,
              ease: MOTION_EASING.editorialOut,
              clearProps: "clipPath,opacity",
              scrollTrigger: {
                trigger: imageFrameRef.current,
                start: "top 90%",
                once: true,
              },
            }
          );
        }

        if (bodyBlockRef.current) {
          gsap.fromTo(
            bodyBlockRef.current,
            { y: 18, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: bodyBlockRef.current,
                start: "top 90%",
                once: true,
              },
            }
          );
        }
      });

      // Desktop Subtle Internal Image Parallax
      mm.add(MOTION_MEDIA_QUERIES.desktopPin, () => {
        if (!imageFrameRef.current || !imageElRef.current) return;

        gsap.fromTo(
          imageElRef.current,
          { scale: 1.08, yPercent: -4 },
          {
            scale: 1.05,
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: imageFrameRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });

      // Mobile Responsive Image Depth Choreography
      mm.add(MOTION_MEDIA_QUERIES.mobileFlow, () => {
        if (!imageFrameRef.current || !imageElRef.current) return;

        gsap.fromTo(
          imageElRef.current,
          { scale: 1.07, yPercent: -2.5 },
          {
            scale: 1.0,
            yPercent: 2.5,
            ease: "none",
            scrollTrigger: {
              trigger: imageFrameRef.current,
              start: "top 92%",
              end: "bottom 18%",
              scrub: 0.45,
            },
          }
        );
      });

      // Reduced Motion: Render everything immediately with zero motion
      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        const targets = [
          line1Ref.current,
          line2Ref.current,
          statementRef.current,
          imageFrameRef.current,
          imageElRef.current,
          bodyBlockRef.current,
        ].filter(Boolean);
        gsap.set(targets, { clearProps: "all", opacity: 1 });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      data-chapter="philosophy"
      data-surface="ivory"
      aria-labelledby="philosophy-heading"
      className="w-full bg-[#F5F3EE] pt-12 pb-14 text-[#151513] md:pt-16 md:pb-22 lg:pt-20 lg:pb-28"
    >
      <div className="miw-container space-y-8 md:space-y-12 lg:space-y-20">
        {/* Top Index & Architectural Hairline */}
        <div className="flex items-center justify-between gap-4 border-t border-[#CFC8BC] pt-4 md:pt-5">
          <p className="miw-eyebrow text-[#57554E]">{content.chapterLabel}</p>
          <span className="hidden text-xs tracking-[0.12em] text-[#57554E] sm:inline">
            Maheshwari Interior Works
          </span>
        </div>

        {/* Row 1: Asymmetric Large Headline + Supporting Statement */}
        <div className="miw-grid items-end gap-y-4 md:gap-y-6">
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <h2
              id="philosophy-heading"
              className="font-serif text-[clamp(2.5rem,5.8vw,5.75rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#151513]"
            >
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <span ref={line1Ref} className="block">
                  {content.headingLine1}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em] lg:pl-20 xl:pl-28">
                <span ref={line2Ref} className="block italic text-[#35332F]">
                  {content.headingLine2}
                </span>
              </span>
            </h2>
          </div>

          <div
            ref={statementRef}
            className="col-span-4 md:col-span-5 lg:col-span-3 lg:col-start-10"
          >
            <div className="border-t border-[#CFC8BC] pt-4">
              <p className="font-serif text-xl leading-snug text-[#35332F] lg:text-2xl">
                {content.supportingStatement}
              </p>
            </div>
          </div>
        </div>

        {/* Row 2: Large Architectural Study (7 cols) + Offset Editorial Body & CTA (4 cols) */}
        <div className="miw-grid items-start gap-y-7 md:gap-y-10 lg:gap-y-0">
          <figure className="col-span-4 space-y-3 md:col-span-8 lg:col-span-7">
            <div
              ref={imageFrameRef}
              className="relative aspect-[4/3] w-full overflow-hidden border border-[#CFC8BC] bg-[#DDD8CF]"
            >
              <Image
                ref={imageElRef}
                src={asset.src}
                sizes="(max-width: 1023px) 92vw, 56vw"
                alt={asset.alt}
                width={asset.width}
                height={asset.height}
                className="h-full w-full object-cover will-change-transform"
                style={{ objectPosition: asset.desktopFocalPoint }}
              />
            </div>
            <figcaption className="text-xs leading-relaxed text-[#57554E]">
              {content.imageCaption}
            </figcaption>
          </figure>

          <div
            ref={bodyBlockRef}
            className="col-span-4 space-y-6 md:col-span-7 md:space-y-8 lg:col-span-4 lg:col-start-9 lg:pt-16 xl:pt-24"
          >
            <div className="space-y-4 text-[15px] leading-[1.7] text-[#35332F] md:space-y-5 md:text-base md:leading-[1.75]">
              {content.bodyParagraphs.map((paragraph, index) => (
                <p key={index} className="miw-measure">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="border-t border-[#CFC8BC] pt-6">
              <p className="font-serif text-2xl leading-snug text-[#151513]">
                <span className="block">{content.editorialPhrase[0]}</span>
                <span className="block italic text-[#57554E]">
                  {content.editorialPhrase[1]}
                </span>
              </p>
            </div>

            <div>
              <Link
                href={content.ctaHref}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium tracking-[0.04em] text-[#151513] underline decoration-[#A49B8C] underline-offset-8 transition-colors hover:decoration-[#151513]"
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
