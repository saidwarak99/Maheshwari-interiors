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

const ATELIER_KEYFRAMES = [
  {
    id: "kf-01-entrance",
    label: "01 · Entrance Portal",
    base: "/images/studio/atelier-studio-01-entrance",
    alt: "Rendered Living Studio 3D view — smoked walnut pivot doorway set in travertine",
  },
  {
    id: "kf-02-living",
    label: "02 · Living Pavilion",
    base: "/images/studio/atelier-studio-02-living",
    alt: "Rendered Living Studio 3D view — open living pavilion with sculpted oatmeal-linen sofa and fluted wall",
  },
  {
    id: "kf-03-dining",
    label: "03 · Dining Transition",
    base: "/images/studio/atelier-studio-03-dining",
    alt: "Rendered Living Studio 3D view — chamfered natural oak dining ensemble beneath opal pendant",
  },
  {
    id: "kf-04-overview",
    label: "04 · The Living Studio",
    base: "/images/studio/atelier-studio-04-overview",
    alt: "Rendered Living Studio 3D view — complete four-zone conceptual residential overview",
  },
] as const;

/**
 * Chapter 05 — The Atelier ("Don't just imagine it. Step inside.")
 * Previews genuine rendered camera stops from the interactive 3D Living Studio
 * through scroll-driven expansion and subtle spatial sequence dissolves, loading zero
 * Three.js / GLB runtime bundles on the homepage.
 */
export function AtelierSection({ content, asset }: AtelierSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const portalFrameRef = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<Array<HTMLDivElement | null>>([]);
  const labelRefs = useRef<Array<HTMLSpanElement | null>>([]);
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
                start: "top 86%",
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
              duration: 0.7,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: copyRowRef.current,
                start: "top 92%",
                once: true,
              },
            }
          );
        }
      });

      // Desktop Scroll-Driven Portal Expansion + 4-Frame 3D Sequence Scrub
      mm.add(MOTION_MEDIA_QUERIES.desktopPin, () => {
        const frame = portalFrameRef.current;
        if (!frame) return;

        // Frame opens smoothly as chapter enters viewport center
        gsap.fromTo(
          frame,
          { clipPath: "inset(4% 11% 4% 11%)", scale: 0.93 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top 88%",
              end: "top 30%",
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          }
        );

        // Scrub through genuine 3D studio renders across the viewing arc before settling on 04
        const [, l1, l2, l3] = frameRefs.current;
        const [lb0, lb1, lb2, lb3] = labelRefs.current;
        if (l1 && l2 && l3) {
          gsap.set([l1, l2, l3], { opacity: 0 });
          gsap.set([lb1, lb2, lb3].filter((el): el is HTMLSpanElement => Boolean(el)), { opacity: 0 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: frame,
              start: "top 75%",
              end: "bottom 25%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          });

          // Crisp transitions aligned with scroll checkpoints so every frame settles cleanly
          tl.to(l1, { opacity: 1, duration: 0.05, ease: "power1.inOut" }, 0.10)
            .to(lb0 ?? {}, { opacity: 0, duration: 0.04 }, 0.10)
            .to(lb1 ?? {}, { opacity: 1, duration: 0.04 }, 0.12)
            .to(l2, { opacity: 1, duration: 0.05, ease: "power1.inOut" }, 0.38)
            .to(lb1 ?? {}, { opacity: 0, duration: 0.04 }, 0.38)
            .to(lb2 ?? {}, { opacity: 1, duration: 0.04 }, 0.40)
            .to(l3, { opacity: 1, duration: 0.05, ease: "power1.inOut" }, 0.53)
            .to(lb2 ?? {}, { opacity: 0, duration: 0.04 }, 0.53)
            .to(lb3 ?? {}, { opacity: 1, duration: 0.04 }, 0.55);
        }
      });

      // Mobile Independent Compact Flow: Gentle frame expansion + 02 Living -> 04 Overview dissolve
      mm.add(MOTION_MEDIA_QUERIES.mobileFlow, () => {
        const frame = portalFrameRef.current;
        if (!frame) return;

        gsap.fromTo(
          frame,
          { clipPath: "inset(2% 5% 2% 5%)", scale: 0.94 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top 92%",
              end: "center 48%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          }
        );

        const [, l1, l2, l3] = frameRefs.current;
        const [lb0, lb1, lb2, lb3] = labelRefs.current;
        if (l1 && l3) {
          gsap.set([l2, l3].filter((el): el is HTMLDivElement => Boolean(el)), { opacity: 0 });
          gsap.set(l1, { opacity: 1 });
          gsap.set([lb0, lb2, lb3].filter((el): el is HTMLSpanElement => Boolean(el)), { opacity: 0 });
          if (lb1) gsap.set(lb1, { opacity: 1 });

          gsap
            .timeline({
              scrollTrigger: {
                trigger: frame,
                start: "top 75%",
                end: "bottom 35%",
                scrub: 0.35,
              },
            })
            .to(l3, { opacity: 1, duration: 0.14, ease: "power1.inOut" }, 0.22)
            .to(lb1 ?? {}, { opacity: 0, duration: 0.10 }, 0.22)
            .to(lb3 ?? {}, { opacity: 1, duration: 0.10 }, 0.26);
        }
      });

      // Reduced Motion Static Settled Studio Viewpoint (04 Overview)
      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        const layers = frameRefs.current;
        const labels = labelRefs.current;
        gsap.set(
          [line1Ref.current, line2Ref.current, statementRef.current, portalFrameRef.current, copyRowRef.current].filter(
            Boolean
          ),
          { clearProps: "all", opacity: 1 }
        );
        if (layers[3]) {
          gsap.set([layers[0], layers[1], layers[2]].filter(Boolean), { opacity: 0 });
          gsap.set(layers[3], { opacity: 1 });
        }
        if (labels[3]) {
          gsap.set([labels[0], labels[1], labels[2]].filter(Boolean), { opacity: 0 });
          gsap.set(labels[3], { opacity: 1 });
        }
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

        {/* Editorial Headline + Brief Supporting Statement */}
        <div className="miw-grid items-end gap-y-5">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <h2
              id="atelier-heading"
              className="font-serif text-[clamp(2.45rem,5.4vw,5.4rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#151513]"
            >
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span ref={line1Ref} className="block">
                  {content.headingLine1}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em] pl-8 md:pl-14 lg:pl-20">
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

        {/* Dominant Real 3D Architectural Preview Sequence */}
        <div
          ref={portalFrameRef}
          data-atelier-portal="true"
          className="relative aspect-[16/10] w-full overflow-hidden rounded-none border border-[#BEB7A9] bg-[#201F1C] will-change-transform lg:aspect-[16/9]"
        >
          {ATELIER_KEYFRAMES.map((kf, idx) => (
            <div
              key={kf.id}
              ref={(el) => {
                frameRefs.current[idx] = el;
              }}
              data-atelier-frame={kf.id}
              className="absolute inset-0 h-full w-full"
              style={{ zIndex: idx + 1, opacity: idx === 0 ? 1 : 0 }}
            >
              <picture className="block h-full w-full">
                <source
                  srcSet={`${kf.base}-480w.webp 480w, ${kf.base}-768w.webp 768w, ${kf.base}-1080w.webp 1080w, ${kf.base}-1344w.webp 1344w`}
                  sizes="(max-width: 767px) 92vw, (max-width: 1279px) 90vw, 88vw"
                />
                <img
                  src={`${kf.base}-1344w.webp`}
                  alt={idx === 3 ? asset.alt : kf.alt}
                  width={1344}
                  height={756}
                  loading={idx === 0 || idx === 3 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </picture>
            </div>
          ))}

          {/* Discreet Corner Spatial Marker */}
          <div className="pointer-events-none absolute bottom-3 left-3 z-10 sm:bottom-5 sm:left-5">
            {ATELIER_KEYFRAMES.map((kf, idx) => (
              <span
                key={kf.id}
                ref={(el) => {
                  labelRefs.current[idx] = el;
                }}
                className={`${
                  idx === 0 ? "relative opacity-100" : "absolute left-0 top-0 opacity-0"
                } inline-block whitespace-nowrap border border-[#45423D] bg-[#151513]/88 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F5F3EE]`}
              >
                {kf.label}
              </span>
            ))}
          </div>
        </div>

        {/* Concise Status Caption & Prominent Living Studio Entry CTA */}
        <div
          ref={copyRowRef}
          className="miw-grid items-center gap-y-5 border-t border-[#BEB7A9] pt-6 md:pt-8"
        >
          <div className="col-span-4 space-y-1.5 md:col-span-5 lg:col-span-6">
            <p className="text-xs font-medium leading-relaxed text-[#35332F]">
              {content.previewStatusNote}
            </p>
            <p className="text-xs leading-relaxed text-[#4A4841]">
              {content.imageCaption}
            </p>
          </div>

          <div className="col-span-4 flex md:col-span-3 md:justify-end lg:col-span-4 lg:col-start-9">
            <Link
              href={content.ctaHref}
              data-atelier-cta="true"
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#151513] bg-[#151513] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:bg-transparent hover:text-[#151513]"
            >
              {content.ctaLabel} &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
