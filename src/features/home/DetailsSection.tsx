"use client";

import Link from "next/link";
import { useRef } from "react";
import type { DetailsChapterContent, HomepageAssetConfig, MaterialJournalStudy } from "@content/types";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import {
  MOTION_DURATION,
  MOTION_EASING,
  MOTION_MEDIA_QUERIES,
  MOTION_STAGGER,
} from "@features/motion/tokens";
import { MaterialStudy } from "./MaterialStudy";

export interface ResolvedMaterialStudy extends MaterialJournalStudy {
  asset: HomepageAssetConfig;
}

export interface DetailsSectionProps {
  content: DetailsChapterContent;
  studies: ResolvedMaterialStudy[];
}

const DESKTOP_LAYOUT_CLASSES: Record<string, string> = {
  "material-01-natural-stone": "col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-1",
  "material-02-timber-joinery":
    "col-span-4 md:col-span-6 lg:col-span-4 lg:col-start-9 lg:mt-24 xl:mt-32",
  "material-03-tactile-fabrics":
    "col-span-4 md:col-span-7 lg:col-span-5 lg:col-start-2 lg:mt-14 xl:mt-20",
  "material-04-architectural-finishes":
    "col-span-4 md:col-span-7 lg:col-span-5 lg:col-start-8 lg:mt-36 xl:mt-44",
};

/**
 * Chapter 06 — The Details ("Beauty in the details.").
 * Editorial Material Journal presenting four staggered tactile studies on Warm Ivory (#F5F3EE),
 * paced with restrained quiet motion after Gallery, Rooms, and Atelier.
 */
export function DetailsSection({ content, studies }: DetailsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const introCopyRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      // Heading masked reveal + restrained editorial copy reveal (no-preference)
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = [line1Ref.current, line2Ref.current].filter(Boolean);
        if (lines.length > 0 && sectionRef.current) {
          gsap.fromTo(
            lines,
            { yPercent: 60, opacity: 0.25 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.95,
              stagger: MOTION_STAGGER.line,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 86%",
                once: true,
              },
            }
          );
        }

        if (introCopyRef.current) {
          gsap.fromTo(
            introCopyRef.current,
            { y: 16, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: MOTION_DURATION.entranceSupport,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: introCopyRef.current,
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        if (closingRef.current) {
          gsap.fromTo(
            closingRef.current,
            { y: 16, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: closingRef.current,
                start: "top 90%",
                once: true,
              },
            }
          );
        }
      });

      // Desktop Specimen Choreography (distinct quiet reveal + subtle 14px parallax)
      mm.add(MOTION_MEDIA_QUERIES.desktopPin, () => {
        const cards = Array.from(
          sectionRef.current?.querySelectorAll<HTMLElement>("[data-material-study]") ?? []
        );

        cards.forEach((card, index) => {
          const frame = card.querySelector<HTMLElement>("[data-material-frame='true']");
          const img = card.querySelector<HTMLElement>("[data-material-img='true']");
          const caption = card.querySelector<HTMLElement>("figcaption");

          if (frame) {
            if (index === 0 || index === 2) {
              // Stone (vertical mask) & Fabrics (soft vertical mask)
              gsap.fromTo(
                frame,
                { clipPath: "inset(12% 0% 0% 0%)", opacity: 0.9 },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  opacity: 1,
                  duration: index === 0 ? 0.95 : 0.85,
                  ease: MOTION_EASING.editorialOut,
                  clearProps: "clipPath,opacity",
                  scrollTrigger: { trigger: frame, start: "top 86%", once: true },
                }
              );
            } else {
              // Timber & Finishes restrained elevation reveals
              gsap.fromTo(
                frame,
                { y: 20, opacity: 0.18 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.85,
                  ease: MOTION_EASING.editorialOut,
                  clearProps: "transform,opacity",
                  scrollTrigger: { trigger: frame, start: "top 86%", once: true },
                }
              );
            }
          }

          if (img && index === 1) {
            // Subtle 14px portrait depth movement on Timber & Joinery
            gsap.fromTo(
              img,
              { y: -8, scale: 1.04 },
              {
                y: 8,
                scale: 1.02,
                ease: "none",
                scrollTrigger: {
                  trigger: frame ?? card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.65,
                },
              }
            );
          }

          if (caption) {
            gsap.fromTo(
              caption,
              { y: 12, opacity: 0.15 },
              {
                y: 0,
                opacity: 1,
                duration: 0.7,
                delay: 0.12,
                ease: MOTION_EASING.editorialOut,
                clearProps: "transform,opacity",
                scrollTrigger: { trigger: caption, start: "top 92%", once: true },
              }
            );
          }
        });
      });

      // Mobile Simple Vertical Reveals (native scroll, zero pinning/carousels)
      mm.add(MOTION_MEDIA_QUERIES.mobileFlow, () => {
        const cards = Array.from(
          sectionRef.current?.querySelectorAll<HTMLElement>("[data-material-study]") ?? []
        );

        cards.forEach((card) => {
          const frame = card.querySelector<HTMLElement>("[data-material-frame='true']");
          const caption = card.querySelector<HTMLElement>("figcaption");

          if (frame) {
            gsap.fromTo(
              frame,
              { y: 16, opacity: 0.2 },
              {
                y: 0,
                opacity: 1,
                duration: 0.75,
                ease: MOTION_EASING.editorialOut,
                clearProps: "transform,opacity",
                scrollTrigger: { trigger: frame, start: "top 90%", once: true },
              }
            );
          }

          if (caption) {
            gsap.fromTo(
              caption,
              { y: 10, opacity: 0.2 },
              {
                y: 0,
                opacity: 1,
                duration: 0.65,
                ease: MOTION_EASING.editorialOut,
                clearProps: "transform,opacity",
                scrollTrigger: { trigger: caption, start: "top 94%", once: true },
              }
            );
          }
        });
      });

      // Reduced Motion: Static composition visible immediately
      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        const targets = [
          line1Ref.current,
          line2Ref.current,
          introCopyRef.current,
          closingRef.current,
          ...Array.from(
            sectionRef.current?.querySelectorAll<HTMLElement>(
              "[data-material-frame='true'], [data-material-img='true'], figcaption"
            ) ?? []
          ),
        ].filter(Boolean);
        gsap.set(targets, { clearProps: "all", opacity: 1 });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="details"
      data-chapter="details"
      data-surface="ivory"
      aria-labelledby="details-heading"
      className="w-full border-t border-[#CFC8BC] bg-[#F5F3EE] py-16 text-[#151513] md:py-24 lg:py-28"
    >
      <div className="miw-container space-y-12 md:space-y-16 lg:space-y-20">
        {/* Chapter Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#CFC8BC] pt-4">
          <p className="miw-eyebrow text-[#57554E]">{content.chapterLabel}</p>
          <span className="text-xs tracking-[0.1em] text-[#57554E]">
            {content.secondaryLabel}
          </span>
        </div>

        {/* Asymmetric Editorial Header */}
        <div className="miw-grid items-end gap-y-6">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <h2
              id="details-heading"
              className="font-serif text-[clamp(2.65rem,5.6vw,5.4rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#151513]"
            >
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span ref={line1Ref} className="block">
                  {content.headingLine1}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em] lg:pl-16 xl:pl-24">
                <span ref={line2Ref} className="block italic text-[#35332F]">
                  {content.headingLine2}
                </span>
              </span>
            </h2>
          </div>

          <div
            ref={introCopyRef}
            className="col-span-4 space-y-4 md:col-span-7 lg:col-span-4 lg:col-start-9"
          >
            <p className="font-serif text-xl leading-snug text-[#151513] lg:text-2xl">
              {content.supportingStatement}
            </p>
            <div className="space-y-3 border-t border-[#CFC8BC] pt-4 text-[15px] leading-[1.7] text-[#35332F]">
              {content.bodyParagraphs.map((paragraph, index) => (
                <p key={index} className="miw-measure">
                  {paragraph}
                </p>
              ))}
            </div>
            <p className="text-xs text-[#57554E]">{content.collectionDisclosure}</p>
          </div>
        </div>

        {/* Staggered Two-Column Desktop / Linear Single-Column Mobile Material Journal */}
        <div className="miw-grid items-start gap-y-12 md:gap-y-16 lg:gap-y-12">
          {studies.map((study) => (
            <MaterialStudy
              key={study.id}
              study={study}
              asset={study.asset}
              className={DESKTOP_LAYOUT_CLASSES[study.id] ?? "col-span-4 lg:col-span-6"}
            />
          ))}
        </div>

        {/* Chapter Closing Statement & Studio Approach CTA */}
        <div
          ref={closingRef}
          className="miw-grid items-end gap-y-6 border-t border-[#CFC8BC] pt-10 md:pt-12"
        >
          <div className="col-span-4 md:col-span-5 lg:col-span-7">
            <p className="font-serif text-[clamp(1.85rem,3.4vw,3rem)] font-normal leading-[1.12] text-[#151513]">
              <span className="block">{content.closingPhrase[0]}</span>
              <span className="block italic text-[#35332F]">{content.closingPhrase[1]}</span>
            </p>
          </div>

          <div className="col-span-4 flex flex-col items-start gap-2 md:col-span-3 lg:col-span-4 lg:col-start-9">
            <Link
              href={content.ctaHref}
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] underline decoration-[#A49B8C] underline-offset-8 transition-colors hover:decoration-[#151513]"
            >
              {content.ctaLabel} &rarr;
            </Link>
            <p className="text-xs text-[#57554E]">
              {content.collectionDisclosure}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
