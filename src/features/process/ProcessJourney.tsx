"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { ProcessStage } from "@content/types";
import { useMotionContext } from "@features/motion";
import { ensureGsapRegistered, gsap, ScrollTrigger, useGSAP } from "@features/motion/gsapSetup";
import { MOTION_EASING, MOTION_MEDIA_QUERIES } from "@features/motion/tokens";
import { cn } from "@lib/cn";

export interface ProcessJourneyProps {
  stages: ProcessStage[];
  brandName: string;
}

const STAGE_EDITORIAL_MAPPING: Record<
  string,
  {
    journeyLabel: string;
    activities: string;
    imageSrc: string;
    imageAlt: string;
    imageCaption: string;
  }
> = {
  "stage-connect": {
    journeyLabel: "Discover",
    activities: "Introductory discussion, space brief, preferences & lifestyle needs",
    imageSrc: "/images/studio/studio-practice-worktable-1152w.webp",
    imageAlt: "Architectural design studio worktable with unrolled floor plans and material samples",
    imageCaption: "Conceptual consultation & planning study.",
  },
  "stage-design-quote": {
    journeyLabel: "Design",
    activities: "Spatial planning, colour palettes, material direction & detailed quotation",
    imageSrc: "/images/editorial/hero-candidate-c-light-material-1344w.webp",
    imageAlt: "Daylight grazing across mineral limewash walls, travertine bench, and oak doorway",
    imageCaption: "Conceptual palette & spatial light study.",
  },
  "stage-execute": {
    journeyLabel: "Craft",
    activities: "Coordinated joinery detailing, site installation & ongoing progress updates",
    imageSrc: "/images/materials/material-02-timber-joinery-864w.webp",
    imageAlt: "Precision oak and walnut mitred joinery detail showing aligned wood grain",
    imageCaption: "Conceptual timber joinery & execution study.",
  },
  "stage-handover": {
    journeyLabel: "Deliver",
    activities: "Final quality checks, spatial handover & agreed post-installation support",
    imageSrc: "/images/catalogue/gallery-01-living-pavilion-1152w.webp",
    imageAlt: "Finished contemporary living pavilion with linen sofa, travertine floor, and walnut console",
    imageCaption: "Conceptual finished residential space study.",
  },
};

const CLARITY_PILLARS = [
  {
    number: "01",
    title: "Clear communication",
    detail: "Direct dialogue across consultation, design review, and on-site installation.",
  },
  {
    number: "02",
    title: "Material transparency",
    detail: "Open discussion of finish selections, textures, and practical sourcing choices.",
  },
  {
    number: "03",
    title: "Coordinated workflow",
    detail: "Structured sequencing connecting drawings, craft trades, and site progress.",
  },
  {
    number: "04",
    title: "Continued support",
    detail: "Post-installation guidance provided according to agreed commission terms.",
  },
] as const;

/**
 * Phase 6D — /process ("From Thought to Form").
 * Visual 4-stage architectural design journey mapping verified repository stages
 * onto Discover / Design / Craft / Deliver with a scroll-linked progress rail.
 */
export function ProcessJourney({ stages, brandName }: ProcessJourneyProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroLineRef = useRef<HTMLSpanElement>(null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const progressRailRef = useRef<HTMLDivElement>(null);
  const diagramSvgRef = useRef<SVGSVGElement>(null);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const { scrollToTarget } = useMotionContext();

  const jumpToStage = (stageId: string, idx: number) => {
    setActiveStageIdx(idx);
    scrollToTarget(`stage-anchor-${stageId}`, { offset: -108 });
  };

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (heroLineRef.current) {
          gsap.fromTo(
            heroLineRef.current,
            { yPercent: 34, opacity: 0.92 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.78,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
            }
          );
        }

        // Scroll-linked vertical progress rail inside the 4-stage journey
        if (progressRailRef.current && timelineWrapRef.current) {
          gsap.fromTo(
            progressRailRef.current,
            { scaleY: 0, transformOrigin: "top center" },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: timelineWrapRef.current,
                start: "top 68%",
                end: "bottom 72%",
                scrub: 0.45,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // Track active stage node progression along the scroll timeline
        const stageEls = Array.from(
          timelineWrapRef.current?.querySelectorAll<HTMLElement>("[data-process-stage]") ?? []
        );
        stageEls.forEach((el, idx) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 62%",
            end: "bottom 42%",
            onEnter: () => setActiveStageIdx(idx),
            onEnterBack: () => setActiveStageIdx(idx),
          });
        });

        // Lightweight SVG architectural linework draw
        if (diagramSvgRef.current) {
          const paths = Array.from(
            diagramSvgRef.current.querySelectorAll<SVGGeometryElement>("[data-proc-line]")
          );
          paths.forEach((el) => {
            const len = typeof el.getTotalLength === "function" ? Math.ceil(el.getTotalLength()) : 260;
            gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
          });

          gsap.to(paths, {
            strokeDashoffset: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: MOTION_EASING.gentleOut,
            scrollTrigger: {
              trigger: diagramSvgRef.current,
              start: "top 82%",
              once: true,
            },
          });
        }
      });

      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        if (progressRailRef.current) {
          gsap.set(progressRailRef.current, { scaleY: 1, clearProps: "transform" });
        }
        if (diagramSvgRef.current) {
          const paths = Array.from(
            diagramSvgRef.current.querySelectorAll<SVGGeometryElement>("[data-proc-line]")
          );
          paths.forEach((el) => {
            gsap.set(el, { strokeDasharray: "none", strokeDashoffset: 0 });
          });
        }
        if (heroLineRef.current) {
          gsap.set(heroLineRef.current, { clearProps: "all", opacity: 1 });
        }
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} data-route-experience="process">
      {/* 01 — Entrance (Warm Ivory) */}
      <section
        id="process-entrance"
        data-surface="ivory"
        aria-labelledby="process-entrance-heading"
        className="w-full bg-[#F5F3EE] pb-16 pt-8 text-[#151513] md:pb-24 md:pt-12 lg:pb-28 lg:pt-14"
      >
        <div className="miw-container space-y-8 lg:space-y-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#CFC8BC] py-3.5">
            <p className="miw-eyebrow text-[#57554E]">01 / {brandName} &middot; Design Journey</p>
            <span className="text-xs tracking-[0.1em] text-[#57554E]">
              Four Structured Stages
            </span>
          </div>

          <div className="miw-grid items-end gap-y-8">
            <div className="col-span-4 space-y-6 md:col-span-8 lg:col-span-7">
              <h1
                id="process-entrance-heading"
                className="overflow-hidden font-serif text-[clamp(3rem,6.8vw,6.4rem)] font-normal leading-[0.96] tracking-[-0.025em] text-[#151513]"
              >
                <span ref={heroLineRef} className="block pb-[0.06em]">
                  From thought to <span className="italic text-[#35332F]">form.</span>
                </span>
              </h1>
              <p className="miw-measure text-[15px] leading-[1.72] text-[#35332F] md:text-base">
                A clear, collaborative workflow translating initial spatial conversations into
                detailed designs, considered materials, and coordinated execution.
              </p>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#CFC8BC] bg-[#DDD8CF]">
                <picture className="block h-full w-full">
                  <source
                    srcSet="/images/studio/studio-practice-worktable-480w.webp 480w, /images/studio/studio-practice-worktable-768w.webp 768w, /images/studio/studio-practice-worktable-1152w.webp 1152w"
                    sizes="(max-width: 1023px) 92vw, 40vw"
                  />
                  <img
                    src="/images/studio/studio-practice-worktable-1152w.webp"
                    alt="Design studio table with unrolled architectural floor plans, stone samples, and timber finishes"
                    width={1152}
                    height={864}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: "50% 54%" }}
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Four-Stage Journey (Mineral Scroll-Linked Timeline) */}
      <section
        id="process-stages"
        data-surface="mineral"
        aria-labelledby="process-stages-heading"
        className="w-full border-t border-[#BEB7A9] bg-[#DDD8CF] py-16 text-[#151513] md:py-24 lg:py-28"
      >
        <div className="miw-container space-y-12 lg:space-y-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#BEB7A9] pt-4">
            <p className="miw-eyebrow text-[#4A4841]">02 / THE FOUR-STAGE JOURNEY</p>
            <span className="text-xs tracking-[0.1em] text-[#4A4841]">
              Discover &middot; Design &middot; Craft &middot; Deliver
            </span>
          </div>

          <h2
            id="process-stages-heading"
            className="max-w-3xl font-serif text-[clamp(2.25rem,4.5vw,4.15rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#151513]"
          >
            Every stage builds calmly on the one before.
          </h2>

          {/* Accessible stage navigation strip */}
          <nav aria-label="Jump to process stage" className="flex flex-wrap gap-2.5 border-y border-[#BEB7A9] py-3">
            {stages.map((stage, idx) => {
              const meta = STAGE_EDITORIAL_MAPPING[stage.id];
              const isCurrent = idx === activeStageIdx;
              return (
                <button
                  key={`nav-${stage.id}`}
                  type="button"
                  data-process-stage-nav={stage.id}
                  aria-current={isCurrent ? "step" : undefined}
                  onClick={() => jumpToStage(stage.id, idx)}
                  className={cn(
                    "inline-flex min-h-[44px] items-center gap-2 border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] tabular-nums transition-colors duration-200",
                    isCurrent
                      ? "border-[#151513] bg-[#151513] text-[#F5F3EE]"
                      : "border-[#BEB7A9] bg-transparent text-[#35332F] hover:border-[#151513] hover:text-[#151513]"
                  )}
                >
                  <span>{stage.stepNumber}</span>
                  <span>{meta?.journeyLabel ?? stage.title}</span>
                </button>
              );
            })}
          </nav>

          {/* Timeline Wrapper with Scroll-Linked Vertical Rail */}
          <div ref={timelineWrapRef} className="relative lg:pl-12">
            {/* Static background guide rail */}
            <div
              aria-hidden="true"
              className="hidden lg:block lg:absolute lg:bottom-0 lg:left-3 lg:top-0 lg:w-px lg:bg-[#BEB7A9]"
            />
            {/* Animated progress rail */}
            <div
              ref={progressRailRef}
              aria-hidden="true"
              className="hidden lg:block lg:absolute lg:bottom-0 lg:left-3 lg:top-0 lg:w-[2px] lg:-translate-x-[0.5px] lg:bg-[#151513]"
            />

            <ol className="space-y-12 lg:space-y-16">
              {stages.map((stage, idx) => {
                const isReached = idx <= activeStageIdx;
                const isCurrent = idx === activeStageIdx;
                const meta = STAGE_EDITORIAL_MAPPING[stage.id] ?? {
                  journeyLabel: stage.title,
                  activities: stage.summary,
                  imageSrc: "/images/studio/studio-practice-worktable-1152w.webp",
                  imageAlt: stage.title,
                  imageCaption: "Conceptual study.",
                };

                return (
                  <li
                    key={stage.id}
                    id={`stage-anchor-${stage.id}`}
                    data-process-stage={stage.id}
                    data-active={isCurrent ? "true" : "false"}
                    className="relative scroll-mt-28 grid grid-cols-1 gap-6 border-t border-[#BEB7A9] pt-8 lg:grid-cols-12 lg:items-center lg:gap-10"
                  >
                    {/* Node dot on desktop timeline */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "hidden transition-colors duration-300 lg:block lg:absolute lg:-left-[39px] lg:top-10 lg:h-2.5 lg:w-2.5 lg:border lg:border-[#151513]",
                        isReached ? "lg:bg-[#151513]" : "lg:bg-[#DDD8CF]"
                      )}
                    />

                    <div className="space-y-4 lg:col-span-6">
                      <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.16em] text-[#4A4841] tabular-nums">
                        <span
                          className={cn(
                            "border px-2.5 py-1 transition-colors duration-300",
                            isCurrent
                              ? "border-[#151513] bg-[#151513] text-[#F5F3EE]"
                              : "border-[#BEB7A9] bg-[#F5F3EE]/60 text-[#151513]"
                          )}
                        >
                          Stage {stage.stepNumber} &middot; {meta.journeyLabel}
                        </span>
                        <span>{stage.title}</span>
                      </div>

                      <h3 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-tight text-[#151513]">
                        {stage.title}
                      </h3>

                      <p className="miw-measure text-[15px] leading-[1.72] text-[#35332F] md:text-base">
                        {stage.summary}
                      </p>

                      <p className="border-t border-[#BEB7A9] pt-3 text-xs uppercase tracking-[0.12em] text-[#4A4841]">
                        Typical focus: <span className="normal-case tracking-normal text-[#151513]">{meta.activities}</span>
                      </p>
                    </div>

                    <figure className="space-y-2 lg:col-span-6">
                      <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#BEB7A9] bg-[#C9C2B6]">
                        <Image
                          src={meta.imageSrc}
                          alt={meta.imageAlt}
                          width={1152}
                          height={864}
                          sizes="(max-width: 1023px) 92vw, 44vw"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <figcaption className="text-xs text-[#4A4841]">{meta.imageCaption}</figcaption>
                    </figure>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* 03 — From Concept to Detail (Warm Ivory Linework + Surface Studies) */}
      <section
        id="process-transition"
        data-surface="ivory"
        aria-labelledby="process-transition-heading"
        className="w-full border-t border-[#CFC8BC] bg-[#F5F3EE] py-16 text-[#151513] md:py-24 lg:py-28"
      >
        <div className="miw-container space-y-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#CFC8BC] pt-4">
            <p className="miw-eyebrow text-[#57554E]">03 / FROM CONCEPT TO DETAIL</p>
            <span className="text-xs text-[#57554E]">
              Conceptual architectural progression — illustrative only
            </span>
          </div>

          <div className="miw-grid items-center gap-y-10">
            <div className="col-span-4 space-y-4 md:col-span-8 lg:col-span-5">
              <h2
                id="process-transition-heading"
                className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] font-normal leading-[1.06] text-[#151513]"
              >
                Measured thinking meets <span className="italic text-[#35332F]">tactile craft.</span>
              </h2>
              <p className="text-[15px] leading-[1.72] text-[#35332F]">
                Before execution begins, spatial concepts are translated into material swatches,
                joinery alignments, and lighting moods so the finished interior feels cohesive.
              </p>
            </div>

            <div className="col-span-4 space-y-4 md:col-span-8 lg:col-span-7">
              <div className="border border-[#CFC8BC] bg-[#ECE8E0]/55 p-4 sm:p-6">
                <svg
                  ref={diagramSvgRef}
                  viewBox="0 0 640 160"
                  role="presentation"
                  aria-hidden="true"
                  className="block h-auto w-full"
                >
                  <line data-proc-line x1="20" y1="80" x2="620" y2="80" stroke="#A49B8C" strokeWidth="1" />
                  <rect data-proc-line x1="36" y1="36" x2="120" y2="124" fill="none" stroke="#35332F" strokeWidth="1.4" />
                  <line data-proc-line x1="36" y1="124" x2="120" y2="36" stroke="#A49B8C" strokeWidth="1" />
                  <rect data-proc-line x1="210" y1="36" x2="320" y2="124" fill="none" stroke="#35332F" strokeWidth="1.4" />
                  <rect data-proc-line x1="230" y1="56" x2="300" y2="104" fill="none" stroke="#77796B" strokeWidth="1.2" />
                  <circle data-proc-line cx="445" cy="80" r="42" fill="none" stroke="#35332F" strokeWidth="1.4" />
                  <rect data-proc-line x1="534" y1="36" x2="604" y2="124" fill="#DDD8CF" stroke="#151513" strokeWidth="1.6" />
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-3 text-[11px] uppercase tracking-[0.14em] text-[#57554E]">
                <span>01 · Concept Lines</span>
                <span className="text-center">02 · Material Layering</span>
                <span className="text-right">03 · Finished Surface</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="relative aspect-[4/3] overflow-hidden border border-[#CFC8BC]">
              <Image
                src="/images/materials/material-01-natural-stone-1152w.webp"
                alt="Honed travertine stone detail"
                width={1152}
                height={864}
                sizes="(max-width: 767px) 92vw, 30vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden border border-[#CFC8BC]">
              <Image
                src="/images/materials/material-03-tactile-fabrics-1152w.webp"
                alt="Woven linen and wool bouclé textiles"
                width={1152}
                height={864}
                sizes="(max-width: 767px) 92vw, 30vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden border border-[#CFC8BC]">
              <Image
                src="/images/materials/detail-recessed-plinth-lighting.webp"
                alt="Warm indirect architectural plinth lighting"
                width={640}
                height={480}
                sizes="(max-width: 767px) 92vw, 30vw"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 04 — Clarity Throughout the Journey (Charcoal) */}
      <section
        id="process-clarity"
        data-surface="charcoal"
        aria-labelledby="process-clarity-heading"
        className="w-full border-t border-[#55524B] bg-[#35332F] py-16 text-[#F5F3EE] md:py-24"
      >
        <div className="miw-container space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#55524B] pt-4">
            <p className="miw-eyebrow text-[#DDD8CF]">04 / CLARITY THROUGHOUT</p>
            <span className="text-xs text-[#DDD8CF]">
              Commercial terms confirmed in writing per commission
            </span>
          </div>

          <h2
            id="process-clarity-heading"
            className="font-serif text-[clamp(2.2rem,4vw,3.75rem)] font-normal leading-[1.06] text-[#F5F3EE]"
          >
            Built on steady communication.
          </h2>

          <ol className="grid grid-cols-1 gap-6 border-t border-[#55524B] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {CLARITY_PILLARS.map((item) => (
              <li key={item.number} className="space-y-2 border-t border-[#55524B]/60 pt-4 sm:border-t-0 sm:pt-0">
                <span className="text-xs font-medium tracking-[0.16em] text-[#A49B8C] tabular-nums">
                  {item.number}
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#F5F3EE]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#DDD8CF]">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 05 — Closing (Architectural Ink) */}
      <section
        id="process-closing"
        data-surface="ink"
        aria-labelledby="process-closing-heading"
        className="w-full border-t border-[#45423D] bg-[#151513] py-16 text-[#F5F3EE] md:py-24"
      >
        <div className="miw-container space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#45423D] pt-4">
            <p className="miw-eyebrow text-[#DDD8CF]">05 / NEXT STEP</p>
            <span className="text-xs text-[#A49B8C]">Free Consultation &middot; Hyderabad</span>
          </div>

          <div className="miw-grid items-end gap-y-8">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <h2
                id="process-closing-heading"
                className="font-serif text-[clamp(2.55rem,5.2vw,5rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#F5F3EE]"
              >
                Let&apos;s begin with <span className="italic text-[#DDD8CF]">your space.</span>
              </h2>
            </div>

            <div className="col-span-4 flex flex-wrap items-center gap-4 md:col-span-8 lg:col-span-5 lg:justify-end">
              <Link
                href="/consultation"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#F5F3EE] bg-[#F5F3EE] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] transition-colors hover:bg-transparent hover:text-[#F5F3EE]"
              >
                Book a consultation &rarr;
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] underline decoration-[#A49B8C] underline-offset-8 hover:decoration-[#F5F3EE]"
              >
                Explore services &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
