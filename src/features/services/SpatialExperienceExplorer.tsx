"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import { useMotionContext } from "@features/motion/MotionProvider";
import { MOTION_EASING, MOTION_MEDIA_QUERIES } from "@features/motion/tokens";
import { cn } from "@lib/cn";
import type { SpatialDisciplineEntry, SpatialExperiencesContent } from "./servicesContent";
import { animateMaskedLines, getNextServiceTabIndex } from "./servicesMotion";

export interface SpatialExperienceExplorerProps {
  header: SpatialExperiencesContent;
  disciplines: SpatialDisciplineEntry[];
}

/**
 * Section 02 — Spatial Experiences.
 * Signature interactive architectural service explorer on Architectural Ink (#151513)
 * with WAI-ARIA tablist semantics, deterministic image mask reveals, and mobile-first
 * vertical discipline selection.
 */
export function SpatialExperienceExplorer({
  header,
  disciplines,
}: SpatialExperienceExplorerProps) {
  const { isReducedMotion } = useMotionContext();
  const sectionRef = useRef<HTMLElement>(null);
  const headingLine1Ref = useRef<HTMLSpanElement>(null);
  const headingLine2Ref = useRef<HTMLSpanElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const maskWrapRef = useRef<HTMLDivElement>(null);
  const incomingImgRef = useRef<HTMLImageElement>(null);
  const detailCopyRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const preloadedRef = useRef<Set<string>>(new Set());

  const defaultSlug =
    disciplines.find((d) => d.slug === header.defaultSlug)?.slug ??
    disciplines[0]?.slug ??
    "residential";

  const [activeSlug, setActiveSlug] = useState<string>(defaultSlug);
  const activeDiscipline =
    disciplines.find((d) => d.slug === activeSlug) ?? disciplines[0];

  const lastDisciplineRef = useRef<SpatialDisciplineEntry | undefined>(activeDiscipline);
  const [outgoingDiscipline, setOutgoingDiscipline] = useState<SpatialDisciplineEntry | null>(
    null
  );
  const hasInteractedRef = useRef(false);

  const preloadDisciplineImage = useCallback(
    (slug: string) => {
      if (typeof window === "undefined") return;
      const item = disciplines.find((d) => d.slug === slug);
      if (!item) return;
      const src =
        window.innerWidth < 1024 && item.image.mobileSrc
          ? item.image.mobileSrc
          : item.image.src;
      if (preloadedRef.current.has(src)) return;
      preloadedRef.current.add(src);
      const img = new window.Image();
      img.src = src;
    },
    [disciplines]
  );

  const handleSelect = useCallback(
    (slug: string) => {
      if (slug === activeSlug) return;
      hasInteractedRef.current = true;
      if (lastDisciplineRef.current && lastDisciplineRef.current.slug !== slug) {
        setOutgoingDiscipline(lastDisciplineRef.current);
      }
      const next = disciplines.find((d) => d.slug === slug) ?? disciplines[0];
      lastDisciplineRef.current = next;
      setActiveSlug(next?.slug ?? slug);
    },
    [activeSlug, disciplines]
  );

  // Warm adjacent discipline frames cleanly after first user interaction
  useEffect(() => {
    if (!hasInteractedRef.current) return;
    for (const d of disciplines) {
      if (d.slug !== activeSlug) {
        preloadDisciplineImage(d.slug);
      }
    }
  }, [activeSlug, disciplines, preloadDisciplineImage]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      const nextIndex = getNextServiceTabIndex(index, disciplines.length, event.key);
      if (nextIndex === null) return;
      event.preventDefault();
      const target = disciplines[nextIndex];
      if (!target) return;
      tabRefs.current[nextIndex]?.focus();
      handleSelect(target.slug);
    },
    [disciplines, handleSelect]
  );

  // Section entrance choreography
  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        animateMaskedLines([headingLine1Ref.current, headingLine2Ref.current], {
          trigger: sectionRef.current,
          start: "top 86%",
        });
      });

      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        const els = [headingLine1Ref.current, headingLine2Ref.current].filter(Boolean);
        gsap.set(els, { clearProps: "all", opacity: 1 });
      });
    },
    { scope: sectionRef }
  );

  // Selection change transition choreography (rapid-click safe)
  useGSAP(
    () => {
      if (!hasInteractedRef.current || !activeDiscipline) return;
      ensureGsapRegistered();

      const maskEl = maskWrapRef.current;
      const imgEl = incomingImgRef.current;
      const copyEl = detailCopyRef.current;

      if (isReducedMotion) {
        if (maskEl) gsap.set(maskEl, { clearProps: "clipPath,opacity" });
        if (imgEl) gsap.set(imgEl, { clearProps: "transform" });
        if (copyEl) gsap.set(copyEl.children, { clearProps: "transform,opacity" });
        setOutgoingDiscipline(null);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          setOutgoingDiscipline(null);
        },
      });

      if (maskEl) {
        tl.fromTo(
          maskEl,
          { clipPath: "inset(0% 0% 0% 100%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.58,
            ease: MOTION_EASING.architecturalInOut,
            clearProps: "clipPath",
          },
          0
        );
      }

      if (imgEl) {
        tl.fromTo(
          imgEl,
          { scale: 1.04 },
          {
            scale: 1,
            duration: 0.68,
            ease: MOTION_EASING.gentleOut,
            clearProps: "transform",
          },
          0
        );
      }

      if (copyEl) {
        tl.fromTo(
          Array.from(copyEl.children),
          { y: 12, opacity: 0.14 },
          {
            y: 0,
            opacity: 1,
            duration: 0.36,
            stagger: 0.045,
            ease: MOTION_EASING.editorialOut,
            clearProps: "transform,opacity",
          },
          0.08
        );
      }

      return () => {
        tl.kill();
      };
    },
    { scope: panelRef, dependencies: [activeSlug, isReducedMotion] }
  );

  if (!activeDiscipline) return null;

  const activeIndexDisplay = `${activeDiscipline.displayNumber} / ${String(disciplines.length).padStart(2, "0")}`;

  return (
    <section
      ref={sectionRef}
      id="spatial-experiences"
      data-chapter="spatial-experiences"
      data-surface="ink"
      aria-labelledby="spatial-experiences-heading"
      className="w-full scroll-mt-16 border-t border-[#45423D] bg-[#151513] py-16 text-[#F5F3EE] md:py-24 lg:scroll-mt-20 lg:py-28"
    >
      <div className="miw-container space-y-10 lg:space-y-14">
        {/* Section Metadata Datum Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#45423D] pt-4">
          <p className="miw-eyebrow text-[#DDD8CF]">{header.sectionLabel}</p>
          <div className="flex items-center gap-6 text-xs tracking-[0.12em] text-[#A49B8C]">
            <span>{header.secondaryLabel}</span>
            <span
              data-testid="active-service-index"
              className="border border-[#45423D] px-2.5 py-1 font-medium text-[#F5F3EE] tabular-nums"
            >
              {activeIndexDisplay}
            </span>
          </div>
        </div>

        {/* Section Editorial Header */}
        <div className="miw-grid items-end gap-y-5">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <h2
              id="spatial-experiences-heading"
              className="font-serif text-[clamp(2.45rem,5.2vw,5rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#F5F3EE]"
            >
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span ref={headingLine1Ref} className="block">
                  {header.headingLine1}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em] lg:pl-14 xl:pl-20">
                <span ref={headingLine2Ref} className="block italic text-[#DDD8CF]">
                  {header.headingLine2}
                </span>
              </span>
            </h2>
          </div>

          <div className="col-span-4 space-y-2.5 md:col-span-7 lg:col-span-4 lg:col-start-9">
            <p className="miw-measure text-[15px] leading-[1.7] text-[#DDD8CF] md:text-base">
              {header.supportingCopy}
            </p>
            <p className="text-xs text-[#A49B8C]">{header.disclosure}</p>
          </div>
        </div>

        {/* Screen-reader announcement for service switches */}
        <div aria-live="polite" className="sr-only">
          Selected discipline {activeDiscipline.displayNumber}: {activeDiscipline.tabLabel}.{" "}
          {activeDiscipline.headline}
        </div>

        {/* Asymmetric Interactive Explorer */}
        <div className="miw-grid items-start gap-y-8 lg:gap-y-0">
          {/* Left Navigation (Mobile vertical numbered selector -> Desktop architectural index) */}
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <div
              role="tablist"
              aria-label="Service disciplines"
              className="flex flex-col gap-2.5 lg:gap-0 lg:border-t lg:border-[#45423D]"
            >
              {disciplines.map((discipline, index) => {
                const isSelected = discipline.slug === activeDiscipline.slug;
                return (
                  <button
                    key={discipline.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`service-tab-${discipline.slug}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="service-explorer-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => handleSelect(discipline.slug)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onMouseEnter={() => preloadDisciplineImage(discipline.slug)}
                    onFocus={() => preloadDisciplineImage(discipline.slug)}
                    onPointerDown={() => preloadDisciplineImage(discipline.slug)}
                    className={cn(
                      "group relative flex min-h-[54px] w-full items-start justify-between gap-4 border px-4 py-3.5 text-left transition-colors duration-200 lg:border-0 lg:border-b lg:border-[#45423D] lg:px-0 lg:py-7",
                      isSelected
                        ? "border-[#F5F3EE] bg-[#201F1C] text-[#F5F3EE] lg:bg-transparent"
                        : "border-[#45423D] bg-transparent text-[#A49B8C] hover:border-[#A49B8C] hover:text-[#DDD8CF]"
                    )}
                  >
                    {/* Desktop left active hairline bar */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "hidden lg:block lg:absolute lg:left-0 lg:top-7 lg:bottom-7 lg:w-[2px] lg:transition-opacity lg:duration-200",
                        isSelected ? "bg-[#F5F3EE] opacity-100" : "bg-[#A49B8C] opacity-0 group-hover:opacity-35"
                      )}
                    />

                    <div className="space-y-1.5 lg:pl-5">
                      <div className="flex items-baseline gap-3.5 lg:gap-5">
                        <span
                          className={cn(
                            "font-sans text-[11px] font-medium tracking-[0.16em] tabular-nums transition-colors",
                            isSelected ? "text-[#F5F3EE]" : "text-[#A49B8C] group-hover:text-[#DDD8CF]"
                          )}
                        >
                          {discipline.displayNumber}
                        </span>
                        <span
                          className={cn(
                            "font-serif text-[1.45rem] leading-tight transition-colors lg:text-[clamp(1.65rem,2.3vw,2.35rem)]",
                            isSelected
                              ? "italic text-[#F5F3EE]"
                              : "text-[#DDD8CF] group-hover:text-[#F5F3EE]"
                          )}
                        >
                          {discipline.tabLabel}
                        </span>
                      </div>

                      <p
                        className={cn(
                          "pl-7 text-xs leading-relaxed transition-colors lg:pl-9",
                          isSelected ? "text-[#DDD8CF]" : "text-[#A49B8C]"
                        )}
                      >
                        {discipline.subcategories.join(" · ")}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-1 shrink-0 text-sm transition-all duration-200",
                        isSelected
                          ? "translate-x-0 text-[#F5F3EE] opacity-100"
                          : "-translate-x-1 text-[#A49B8C] opacity-40 group-hover:translate-x-0 group-hover:opacity-85"
                      )}
                    >
                      &rarr;
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Cinematic Showcase Panel */}
          <div
            ref={panelRef}
            id="service-explorer-panel"
            role="tabpanel"
            aria-labelledby={`service-tab-${activeDiscipline.slug}`}
            className="col-span-4 space-y-6 md:col-span-8 lg:col-span-7 lg:pl-6"
          >
            <figure className="space-y-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#45423D] bg-[#201F1C] lg:aspect-[16/10]">
                {/* Outgoing frame stays mounted underneath to eliminate blink during rapid clicks */}
                {outgoingDiscipline ? (
                  <div aria-hidden="true" className="absolute inset-0 z-0">
                    <Image
                      src={outgoingDiscipline.image.src}
                      alt=""
                      width={outgoingDiscipline.image.width}
                      height={outgoingDiscipline.image.height}
                      sizes="(max-width: 1023px) 92vw, 56vw"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: outgoingDiscipline.image.focalPoint }}
                    />
                  </div>
                ) : null}

                {/* Incoming Active Frame */}
                <div
                  key={activeDiscipline.slug}
                  ref={maskWrapRef}
                  data-service-mask="true"
                  className="relative z-10 h-full w-full overflow-hidden"
                >
                  <Image
                    ref={incomingImgRef}
                    src={activeDiscipline.image.src}
                    alt={activeDiscipline.image.alt}
                    width={activeDiscipline.image.width}
                    height={activeDiscipline.image.height}
                    sizes="(max-width: 1023px) 92vw, 56vw"
                    className="h-full w-full object-cover will-change-transform"
                    style={{ objectPosition: activeDiscipline.image.focalPoint }}
                  />
                </div>
              </div>

              <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A49B8C]">
                <span className="font-medium uppercase tracking-[0.14em] text-[#DDD8CF] tabular-nums">
                  {activeDiscipline.displayNumber} &middot; {activeDiscipline.title}
                </span>
                <span>{activeDiscipline.imageDisclosure}</span>
              </figcaption>
            </figure>

            {/* Editorial Headline, Description & Routes */}
            <div
              key={`detail-${activeDiscipline.slug}`}
              ref={detailCopyRef}
              className="space-y-5 border-t border-[#45423D] pt-6"
            >
              <div className="space-y-2">
                <h3 className="font-serif text-[clamp(1.85rem,2.8vw,2.65rem)] font-normal leading-[1.08] text-[#F5F3EE]">
                  {activeDiscipline.headline}
                </h3>
                <p className="miw-measure text-[15px] leading-[1.72] text-[#DDD8CF] md:text-base">
                  {activeDiscipline.detailedDescription}
                </p>
              </div>

              <div className="space-y-2 border-t border-[#45423D]/70 pt-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A49B8C]">
                  Typical Environments
                </p>
                <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-[#F5F3EE]">
                  {activeDiscipline.subcategories.map((sub) => (
                    <li key={sub} className="inline-flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 bg-[#A49B8C]" />
                      <span>{sub}</span>
                    </li>
                  ))}
                </ul>
                <p className="pt-1 text-xs text-[#A49B8C]">{activeDiscipline.deliverablesNote}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href={activeDiscipline.detailHref}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#F5F3EE] bg-[#F5F3EE] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] transition-colors hover:bg-transparent hover:text-[#F5F3EE]"
                >
                  {activeDiscipline.detailCtaLabel} &rarr;
                </Link>
                <Link
                  href={activeDiscipline.consultationHref}
                  className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] underline decoration-[#A49B8C] underline-offset-8 transition-colors hover:decoration-[#F5F3EE]"
                >
                  {activeDiscipline.consultationCtaLabel} &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
