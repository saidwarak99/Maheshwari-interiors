"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { BusinessInfo } from "@content/types";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import { MOTION_EASING, MOTION_MEDIA_QUERIES } from "@features/motion/tokens";

export interface StudioExperienceProps {
  business: BusinessInfo;
}

const STUDIO_DIFFERENTIATORS = [
  {
    id: "diff-experience",
    number: "01",
    label: "Experience",
    title: "Established practice lineage",
    summary:
      "Continuing the interior design and execution practice formerly known as OM Creative Works in Hyderabad.",
  },
  {
    id: "diff-personalization",
    number: "02",
    label: "Personalization",
    title: "Personalised design",
    summary:
      "Distinctive interiors shaped around individual preferences, daily routines, and spatial requirements.",
  },
  {
    id: "diff-budget",
    number: "03",
    label: "Value",
    title: "Budget-conscious planning",
    summary:
      "Design and material decisions considered thoughtfully in relation to each client's agreed budget.",
  },
  {
    id: "diff-execution",
    number: "04",
    label: "Execution",
    title: "Coordinated execution",
    summary:
      "A structured approach to planning, detailing, and coordinating project delivery on site.",
  },
  {
    id: "diff-transparency",
    number: "05",
    label: "Transparency",
    title: "Material transparency",
    summary:
      "Clear communication about material choices, surface finishes, and sourcing throughout the commission.",
  },
  {
    id: "diff-support",
    number: "06",
    label: "Aftercare",
    title: "Continued support",
    summary:
      "Guidance through the design and execution journey, with post-installation support per agreed project terms.",
  },
] as const;

/**
 * Phase 6C — /studio ("The People Behind the Spaces").
 * Five-section architectural practice experience using existing conceptual studio
 * and material imagery with zero fabricated team members or unconfirmed stats.
 */
export function StudioExperience({ business }: StudioExperienceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroHeadlineRef = useRef<HTMLSpanElement>(null);
  const heroImageWrapRef = useRef<HTMLDivElement>(null);
  const practiceLineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (heroHeadlineRef.current) {
          gsap.fromTo(
            heroHeadlineRef.current,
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

        if (heroImageWrapRef.current) {
          gsap.fromTo(
            heroImageWrapRef.current,
            { clipPath: "inset(6% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.88,
              delay: 0.1,
              ease: MOTION_EASING.architecturalInOut,
              clearProps: "clipPath",
            }
          );
        }

        if (practiceLineRef.current) {
          gsap.fromTo(
            practiceLineRef.current,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.75,
              ease: MOTION_EASING.architecturalInOut,
              clearProps: "transform",
              scrollTrigger: {
                trigger: practiceLineRef.current,
                start: "top 86%",
                once: true,
              },
            }
          );
        }

        const revealCards = Array.from(
          rootRef.current?.querySelectorAll<HTMLElement>("[data-studio-reveal]") ?? []
        );
        revealCards.forEach((el, idx) => {
          gsap.fromTo(
            el,
            { y: 16, opacity: 0.92 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              delay: (idx % 3) * 0.05,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                once: true,
              },
            }
          );
        });
      });

      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        const els = Array.from(
          rootRef.current?.querySelectorAll<HTMLElement>("[data-studio-reveal]") ?? []
        );
        gsap.set(
          [heroHeadlineRef.current, heroImageWrapRef.current, practiceLineRef.current, ...els].filter(
            Boolean
          ),
          { clearProps: "all", opacity: 1 }
        );
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} data-route-experience="studio">
      {/* 01 — Studio Entrance (Warm Ivory Asymmetric Spread) */}
      <section
        id="studio-entrance"
        data-surface="ivory"
        aria-labelledby="studio-entrance-heading"
        className="w-full bg-[#F5F3EE] pb-16 pt-8 text-[#151513] md:pb-24 md:pt-12 lg:pb-28 lg:pt-14"
      >
        <div className="miw-container space-y-8 lg:space-y-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#CFC8BC] py-3.5">
            <p className="miw-eyebrow text-[#57554E]">
              01 / {business.brandName} &middot; Formerly {business.formerBrandName}
            </p>
            <span className="text-xs tracking-[0.1em] text-[#57554E]">
              {business.locationScope}
            </span>
          </div>

          <div className="miw-grid items-center gap-y-10 lg:gap-y-0">
            <div className="col-span-4 space-y-6 md:col-span-8 lg:col-span-5 lg:pr-6">
              <h1
                id="studio-entrance-heading"
                className="overflow-hidden font-serif text-[clamp(2.9rem,6vw,5.6rem)] font-normal leading-[0.98] tracking-[-0.025em] text-[#151513]"
              >
                <span ref={heroHeadlineRef} className="block pb-[0.06em]">
                  Spaces designed <span className="italic text-[#35332F]">around life.</span>
                </span>
              </h1>
              <p className="miw-measure text-[15px] leading-[1.72] text-[#35332F] md:text-base">
                {business.brandIntroduction[0]}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/process"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#151513] bg-[#151513] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:bg-transparent hover:text-[#151513]"
                >
                  Explore our process &rarr;
                </Link>
                <Link
                  href="/consultation"
                  className="inline-flex min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.14em] text-[#151513] underline decoration-[#A49B8C] underline-offset-8 hover:decoration-[#151513]"
                >
                  Book a free consultation &rarr;
                </Link>
              </div>
            </div>

            <figure className="col-span-4 space-y-2.5 md:col-span-8 lg:col-span-7">
              <div
                ref={heroImageWrapRef}
                className="relative aspect-[4/3] w-full overflow-hidden border border-[#CFC8BC] bg-[#DDD8CF]"
              >
                <picture className="block h-full w-full">
                  <source
                    srcSet="/images/studio/studio-practice-worktable-480w.webp 480w, /images/studio/studio-practice-worktable-768w.webp 768w, /images/studio/studio-practice-worktable-1152w.webp 1152w"
                    sizes="(max-width: 1023px) 92vw, 56vw"
                  />
                  <img
                    src="/images/studio/studio-practice-worktable-1152w.webp"
                    alt="Minimalist architectural design studio worktable with unrolled floor plans, natural travertine and walnut samples, linen swatches, and brass scale ruler"
                    width={1152}
                    height={864}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: "50% 54%" }}
                  />
                </picture>
              </div>
              <figcaption className="text-xs text-[#57554E]">
                Conceptual architectural studio study — illustrative visual reference.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 02 — Our Philosophy (Mineral Editorial Spread) */}
      <section
        id="studio-philosophy"
        data-surface="mineral"
        aria-labelledby="studio-philosophy-heading"
        className="w-full border-t border-[#BEB7A9] bg-[#DDD8CF] py-16 text-[#151513] md:py-24 lg:py-28"
      >
        <div className="miw-container space-y-12 lg:space-y-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#BEB7A9] pt-4">
            <p className="miw-eyebrow text-[#4A4841]">02 / OUR PHILOSOPHY</p>
            <span className="text-xs tracking-[0.1em] text-[#4A4841]">
              Personalization &middot; Material Honesty
            </span>
          </div>

          <div className="miw-grid items-center gap-y-10">
            <figure
              data-studio-reveal
              className="col-span-4 space-y-2.5 md:col-span-8 lg:col-span-6"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#BEB7A9] bg-[#C9C2B6]">
                <Image
                  src="/images/editorial/philosophy-01-dining-threshold-1152w.webp"
                  alt="Sunlit travertine dining table and smoked oak chairs framed beside an interior portal"
                  width={1152}
                  height={864}
                  sizes="(max-width: 1023px) 92vw, 46vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="text-xs text-[#4A4841]">
                Conceptual dining threshold study — proportion, light, and natural stone.
              </figcaption>
            </figure>

            <div className="col-span-4 space-y-6 md:col-span-8 lg:col-span-5 lg:col-start-8">
              <h2
                id="studio-philosophy-heading"
                className="font-serif text-[clamp(2.2rem,4.2vw,3.85rem)] font-normal leading-[1.06] tracking-[-0.018em] text-[#151513]"
              >
                Thoughtful planning paired with calm material discipline.
              </h2>
              <div className="space-y-4 border-t border-[#BEB7A9] pt-5 text-[15px] leading-[1.74] text-[#35332F]">
                {business.brandIntroduction.slice(1).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <blockquote className="border-l-2 border-[#77796B] pl-5 font-serif text-xl italic text-[#151513]">
                {business.missionStatement}
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — What Defines Our Work (Warm Ivory Numbered Editorial Grid) */}
      <section
        id="studio-values"
        data-surface="ivory"
        aria-labelledby="studio-values-heading"
        className="w-full border-t border-[#CFC8BC] bg-[#F5F3EE] py-16 text-[#151513] md:py-24 lg:py-28"
      >
        <div className="miw-container space-y-12 lg:space-y-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#CFC8BC] pt-4">
            <p className="miw-eyebrow text-[#57554E]">03 / WHAT DEFINES OUR WORK</p>
            <span className="text-xs tracking-[0.1em] text-[#57554E]">
              Six Practice Principles
            </span>
          </div>

          <h2
            id="studio-values-heading"
            className="max-w-3xl font-serif text-[clamp(2.3rem,4.6vw,4.3rem)] font-normal leading-[1.05] tracking-[-0.02em] text-[#151513]"
          >
            Clarity in every decision from <span className="italic text-[#35332F]">brief to handover.</span>
          </h2>

          <ol className="grid grid-cols-1 gap-x-8 gap-y-0 border-t border-[#CFC8BC] md:grid-cols-2 lg:grid-cols-3">
            {STUDIO_DIFFERENTIATORS.map((item) => (
              <li
                key={item.id}
                data-studio-reveal
                className="group relative space-y-3 border-b border-[#CFC8BC] py-8 transition-colors after:absolute after:bottom-[-1px] after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#151513] after:transition-transform after:duration-300 hover:after:scale-x-100 focus-within:after:scale-x-100"
              >
                <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.16em] text-[#57554E] tabular-nums">
                  <span className="transition-colors group-hover:text-[#151513]">{item.number}</span>
                  <span>{item.label}</span>
                </div>
                <h3 className="font-serif text-2xl font-normal text-[#151513]">{item.title}</h3>
                <p className="text-sm leading-[1.72] text-[#35332F]">{item.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 — The Studio Practice (Charcoal Craft & Planning) */}
      <section
        id="studio-practice"
        data-surface="charcoal"
        aria-labelledby="studio-practice-heading"
        className="w-full border-t border-[#55524B] bg-[#35332F] py-16 text-[#F5F3EE] md:py-24 lg:py-28"
      >
        <div className="miw-container space-y-12 lg:space-y-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#55524B] pt-4">
            <p className="miw-eyebrow text-[#DDD8CF]">04 / THE STUDIO PRACTICE</p>
            <span className="text-xs tracking-[0.1em] text-[#DDD8CF]">
              Conceptual Material &amp; Planning Studies
            </span>
          </div>

          <div className="miw-grid items-end gap-y-5">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <h2
                id="studio-practice-heading"
                className="font-serif text-[clamp(2.35rem,4.6vw,4.35rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#F5F3EE]"
              >
                Ideas tested against <span className="italic text-[#DDD8CF]">texture and light.</span>
              </h2>
            </div>
            <div className="col-span-4 md:col-span-7 lg:col-span-4 lg:col-start-9">
              <p className="text-[15px] leading-[1.72] text-[#DDD8CF]">
                Every spatial proposal is reviewed alongside physical stone, timber, linen, and
                finish references so drawings translate honestly into lived environments.
              </p>
            </div>
          </div>

          <div ref={practiceLineRef} aria-hidden="true" className="h-px w-full bg-[#A49B8C]/60" />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 lg:gap-8">
            <figure data-studio-reveal className="group space-y-2.5 md:col-span-5">
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#55524B] bg-[#201F1C]">
                <Image
                  src="/images/materials/material-02-timber-joinery-864w.webp"
                  alt="Warm natural oak and walnut joinery showing precision-cut grain alignment and beveled mitre edges"
                  width={864}
                  height={1152}
                  sizes="(max-width: 1023px) 92vw, 38vw"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="text-xs text-[#DDD8CF]">
                Joinery proportion &amp; grain continuity study.
              </figcaption>
            </figure>

            <div className="flex flex-col justify-between gap-6 md:col-span-7">
              <figure data-studio-reveal className="group space-y-2.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#55524B] bg-[#201F1C]">
                  <Image
                    src="/images/materials/material-01-natural-stone-1152w.webp"
                    alt="Close-up of natural honed travertine stone surface with visible mineral pores"
                    width={1152}
                    height={864}
                    sizes="(max-width: 1023px) 92vw, 52vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="text-xs text-[#DDD8CF]">
                  Open-pore natural stone and edge detailing.
                </figcaption>
              </figure>

              <figure data-studio-reveal className="group space-y-2.5">
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#55524B] bg-[#201F1C]">
                  <Image
                    src="/images/materials/detail-honed-travertine-plaster.webp"
                    alt="Honed travertine stone bench against troweled mineral limewash plaster"
                    width={680}
                    height={510}
                    sizes="(max-width: 1023px) 92vw, 52vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="text-xs text-[#DDD8CF]">
                  Daylight interaction across mineral limewash and matte stone.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — Closing (Architectural Ink) */}
      <section
        id="studio-closing"
        data-surface="ink"
        aria-labelledby="studio-closing-heading"
        className="w-full border-t border-[#45423D] bg-[#151513] py-16 text-[#F5F3EE] md:py-24 lg:py-28"
      >
        <div className="miw-container space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#45423D] pt-4">
            <p className="miw-eyebrow text-[#DDD8CF]">05 / BEGIN A CONVERSATION</p>
            <span className="text-xs tracking-[0.1em] text-[#A49B8C]">
              Hyderabad, Telangana
            </span>
          </div>

          <div className="miw-grid items-end gap-y-8">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <h2
                id="studio-closing-heading"
                className="font-serif text-[clamp(2.55rem,5.2vw,5rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#F5F3EE]"
              >
                Good spaces begin with <span className="italic text-[#DDD8CF]">understanding.</span>
              </h2>
            </div>

            <div className="col-span-4 flex flex-wrap items-center gap-4 md:col-span-8 lg:col-span-5 lg:justify-end">
              <Link
                href="/consultation"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#F5F3EE] bg-[#F5F3EE] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] transition-colors hover:bg-transparent hover:text-[#F5F3EE]"
              >
                Start a project &rarr;
              </Link>
              <Link
                href="/process"
                className="inline-flex min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] underline decoration-[#A49B8C] underline-offset-8 hover:decoration-[#F5F3EE]"
              >
                Process &rarr;
              </Link>
              <Link
                href="/projects"
                className="inline-flex min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.14em] text-[#DDD8CF] underline decoration-[#A49B8C]/60 underline-offset-8 hover:text-[#F5F3EE]"
              >
                Projects &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
