"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type MouseEvent } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import { useMotionContext } from "@features/motion/MotionProvider";
import { MOTION_EASING, MOTION_MEDIA_QUERIES } from "@features/motion/tokens";
import { cn } from "@lib/cn";
import type { MaterialAtelierContent } from "./servicesContent";
import { animateMaskedLines } from "./servicesMotion";

export interface MaterialAtelierProps {
  content: MaterialAtelierContent;
}

/**
 * Section 03 — The Material Atelier ("Every detail has a purpose.").
 * Mineral (#DDD8CF) asymmetric material moodboard paired with an interactive
 * tactile inspection desk and lightweight CSS surface grain magnification.
 */
export function MaterialAtelier({ content }: MaterialAtelierProps) {
  const { isReducedMotion } = useMotionContext();
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const previewFrameRef = useRef<HTMLDivElement>(null);

  const [selectedSlug, setSelectedSlug] = useState<string>(
    content.categories[0]?.slug ?? "natural-wood"
  );
  const [inspectZoom, setInspectZoom] = useState<boolean>(false);
  const [pointerOrigin, setPointerOrigin] = useState<string>("50% 50%");
  const [pointerHovering, setPointerHovering] = useState<boolean>(false);

  const activeCategory =
    content.categories.find((c) => c.slug === selectedSlug) ?? content.categories[0];

  const handleSelectMaterial = useCallback((slug: string) => {
    setSelectedSlug(slug);
    setPointerOrigin("50% 50%");
  }, []);

  const handlePreviewMouseMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const x = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((event.clientY - rect.top) / rect.height) * 100));
    setPointerOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  }, []);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        animateMaskedLines([line1Ref.current, line2Ref.current], {
          trigger: sectionRef.current,
          start: "top 86%",
        });

        const annotationLines = Array.from(
          sectionRef.current?.querySelectorAll<HTMLElement>("[data-atelier-rule='true']") ?? []
        );
        if (annotationLines.length > 0) {
          gsap.fromTo(
            annotationLines,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 78%",
                once: true,
              },
            }
          );
        }
      });

      mm.add(MOTION_MEDIA_QUERIES.desktopPin, () => {
        const tiles = Array.from(
          sectionRef.current?.querySelectorAll<HTMLElement>("[data-moodboard-tile]") ?? []
        );

        tiles.forEach((tile, index) => {
          gsap.fromTo(
            tile,
            { y: 18, opacity: 0.92 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              delay: index * 0.05,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: tile,
                start: "top 92%",
                once: true,
              },
            }
          );
        });
      });

      mm.add(MOTION_MEDIA_QUERIES.mobileFlow, () => {
        const tiles = Array.from(
          sectionRef.current?.querySelectorAll<HTMLElement>("[data-moodboard-tile]") ?? []
        );

        tiles.forEach((tile, index) => {
          gsap.fromTo(
            tile,
            { y: 12, opacity: 0.92 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              delay: index * 0.04,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: tile,
                start: "top 94%",
                once: true,
              },
            }
          );
        });
      });

      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        const all = [
          line1Ref.current,
          line2Ref.current,
          ...Array.from(
            sectionRef.current?.querySelectorAll<HTMLElement>(
              "[data-atelier-rule='true'], [data-moodboard-tile]"
            ) ?? []
          ),
        ].filter(Boolean);
        gsap.set(all, { clearProps: "all", opacity: 1 });
      });
    },
    { scope: sectionRef }
  );

  // Subtle crossfade when selected material changes
  useGSAP(
    () => {
      if (isReducedMotion || !previewFrameRef.current) return;
      ensureGsapRegistered();
      gsap.fromTo(
        previewFrameRef.current,
        { opacity: 0.45 },
        { opacity: 1, duration: 0.35, ease: MOTION_EASING.gentleOut, clearProps: "opacity" }
      );
    },
    { scope: sectionRef, dependencies: [selectedSlug, isReducedMotion] }
  );

  if (!activeCategory) return null;

  const isMagnified = inspectZoom || pointerHovering;

  return (
    <section
      ref={sectionRef}
      id="material-atelier"
      data-chapter="material-atelier"
      data-surface="mineral"
      aria-labelledby="material-atelier-heading"
      className="w-full border-t border-[#BEB7A9] bg-[#DDD8CF] py-16 text-[#151513] md:py-24 lg:py-28"
    >
      <div className="miw-container space-y-10 lg:space-y-16">
        {/* Section Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#BEB7A9] pt-4">
          <p className="miw-eyebrow text-[#4A4841]">{content.sectionLabel}</p>
          <span className="text-xs tracking-[0.1em] text-[#4A4841]">
            {content.secondaryLabel}
          </span>
        </div>

        {/* Asymmetric Section Heading */}
        <div className="miw-grid items-end gap-y-5">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <h2
              id="material-atelier-heading"
              className="font-serif text-[clamp(2.45rem,5.2vw,5rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#151513]"
            >
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span ref={line1Ref} className="block">
                  {content.headingLine1}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em] lg:pl-14 xl:pl-20">
                <span ref={line2Ref} className="block italic text-[#35332F]">
                  {content.headingLine2}
                </span>
              </span>
            </h2>
          </div>

          <div className="col-span-4 space-y-2.5 md:col-span-7 lg:col-span-4 lg:col-start-9">
            <p className="font-serif text-xl leading-snug text-[#151513] lg:text-2xl">
              {content.supportingCopy}
            </p>
            <p className="text-xs leading-relaxed text-[#4A4841]">{content.disclosure}</p>
          </div>
        </div>

        {/* Screen-reader live state */}
        <div aria-live="polite" className="sr-only">
          Material sample {activeCategory.indexNumber}: {activeCategory.name} —{" "}
          {activeCategory.tactileClass}
        </div>

        {/* Asymmetric Moodboard + Sticky Material Inspection Desk */}
        <div className="miw-grid items-start gap-y-10 lg:gap-y-0">
          {/* Left: Asymmetric Staggered Moodboard Samples */}
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <div
              role="group"
              aria-label="Material moodboard samples"
              className="grid grid-cols-2 items-start gap-x-4 gap-y-6 sm:gap-x-6 lg:gap-x-8 lg:gap-y-10"
            >
              {content.categories.map((category, idx) => {
                const isSelected = category.slug === activeCategory.slug;
                const isSecondCol = idx % 2 === 1;
                return (
                  <button
                    key={category.id}
                    type="button"
                    data-moodboard-tile={category.slug}
                    aria-pressed={isSelected}
                    onClick={() => handleSelectMaterial(category.slug)}
                    className={cn(
                      "group relative flex w-full flex-col text-left transition-colors focus-visible:outline-2",
                      isSecondCol ? "mt-5 sm:mt-8 lg:mt-14" : "",
                      idx === 2 ? "lg:ml-6 lg:w-[92%]" : "",
                      idx === 4 ? "lg:mr-4" : ""
                    )}
                  >
                    {/* Fine Annotation Hairline & Index */}
                    <div className="mb-2.5 flex w-full items-center gap-2.5">
                      <span
                        className={cn(
                          "font-sans text-[11px] font-medium tracking-[0.16em] tabular-nums transition-colors",
                          isSelected ? "text-[#151513]" : "text-[#4A4841]"
                        )}
                      >
                        {category.indexNumber}
                      </span>
                      <span
                        data-atelier-rule="true"
                        aria-hidden="true"
                        className={cn(
                          "h-px flex-1 transition-colors",
                          isSelected ? "bg-[#151513]" : "bg-[#A49B8C] group-hover:bg-[#35332F]"
                        )}
                      />
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 shrink-0 border border-[#35332F]/35"
                        style={{ backgroundColor: category.swatchHex }}
                      />
                    </div>

                    {/* Staggered Sample Image */}
                    <div
                      className={cn(
                        "relative w-full overflow-hidden border bg-[#C9C2B6] transition-colors",
                        category.ratioClass,
                        isSelected
                          ? "border-[#151513] ring-1 ring-[#151513]"
                          : "border-[#BEB7A9] group-hover:border-[#35332F]"
                      )}
                    >
                      <Image
                        src={(category.tileImage ?? category.previewImage).src}
                        alt={(category.tileImage ?? category.previewImage).alt}
                        width={(category.tileImage ?? category.previewImage).width}
                        height={(category.tileImage ?? category.previewImage).height}
                        sizes="(max-width: 1023px) 44vw, 24vw"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        style={{ objectPosition: (category.tileImage ?? category.previewImage).focalPoint }}
                      />
                      {isSelected ? (
                        <span className="absolute bottom-2 left-2 border border-[#151513] bg-[#151513] px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F5F3EE]">
                          Selected
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-2.5 flex items-baseline justify-between gap-2">
                      <span
                        className={cn(
                          "font-serif text-lg leading-snug sm:text-xl",
                          isSelected ? "italic text-[#151513]" : "text-[#35332F] group-hover:text-[#151513]"
                        )}
                      >
                        {category.name}
                      </span>
                    </div>
                    <span className="text-xs text-[#4A4841]">{category.tactileClass}</span>
                  </button>
                );
              })}
            </div>

            {/* Mobile-only jump link so users immediately discover updated sample inspection desk */}
            <div className="mt-6 flex items-center justify-between gap-3 border border-[#BEB7A9] bg-[#F5F3EE]/70 px-4 py-3 lg:hidden">
              <div className="flex items-center gap-2.5 text-xs text-[#151513]">
                <span
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 border border-[#35332F]/40"
                  style={{ backgroundColor: activeCategory.swatchHex }}
                />
                <span className="font-medium">
                  {activeCategory.indexNumber} · {activeCategory.name}
                </span>
              </div>
              <a
                href="#material-inspection-desk"
                className="inline-flex min-h-[44px] shrink-0 items-center text-[11px] font-medium uppercase tracking-[0.14em] text-[#151513] underline underline-offset-4"
              >
                Inspect &darr;
              </a>
            </div>
          </div>

          {/* Right: Sticky Material Inspection Desk */}
          <div
            id="material-inspection-desk"
            className="col-span-4 scroll-mt-20 md:col-span-8 lg:col-span-5 lg:pl-8"
          >
            <div className="space-y-5 border border-[#BEB7A9] bg-[#F5F3EE]/65 p-5 sm:p-6 lg:sticky lg:top-28">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CFC8BC] pb-3.5">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 border border-[#35332F]/40"
                    style={{ backgroundColor: activeCategory.swatchHex }}
                  />
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#4A4841] tabular-nums">
                    {activeCategory.indexNumber} / {String(content.categories.length).padStart(2, "0")} &middot;{" "}
                    {activeCategory.tactileClass}
                  </span>
                </div>

                <button
                  type="button"
                  aria-pressed={inspectZoom}
                  onClick={() => setInspectZoom((prev) => !prev)}
                  className={cn(
                    "inline-flex min-h-[44px] items-center gap-2 border px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors",
                    inspectZoom
                      ? "border-[#151513] bg-[#151513] text-[#F5F3EE]"
                      : "border-[#BEB7A9] bg-transparent text-[#151513] hover:border-[#151513]"
                  )}
                >
                  <span>{inspectZoom ? "Zoom active" : content.inspectHint}</span>
                </button>
              </div>

              {/* Large Selected Material Preview with Lightweight CSS Magnification */}
              <div
                ref={previewFrameRef}
                onMouseEnter={() => {
                  if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) {
                    setPointerHovering(true);
                  }
                }}
                onMouseLeave={() => {
                  setPointerHovering(false);
                  setPointerOrigin("50% 50%");
                }}
                onMouseMove={handlePreviewMouseMove}
                className="relative aspect-[4/3] w-full overflow-hidden border border-[#BEB7A9] bg-[#C9C2B6]"
              >
                <Image
                  key={activeCategory.slug}
                  src={activeCategory.previewImage.src}
                  alt={activeCategory.previewImage.alt}
                  width={activeCategory.previewImage.width}
                  height={activeCategory.previewImage.height}
                  sizes="(max-width: 1023px) 92vw, 36vw"
                  className="h-full w-full object-cover transition-transform duration-300 ease-out will-change-transform"
                  style={{
                    objectPosition: activeCategory.previewImage.focalPoint,
                    transformOrigin: pointerOrigin,
                    transform: isMagnified && !isReducedMotion ? "scale(1.58)" : "scale(1)",
                  }}
                />
                <span className="pointer-events-none absolute bottom-2.5 right-2.5 border border-[#CFC8BC] bg-[#F5F3EE]/92 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#151513]">
                  {isMagnified ? "Surface Detail 1.6×" : "Hover or tap Inspect"}
                </span>
              </div>

              {/* Selected Material Characteristics + Detail Inset */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-serif text-3xl font-normal leading-tight text-[#151513]">
                    {activeCategory.name}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.68] text-[#35332F]">
                    {activeCategory.characteristics}
                  </p>
                </div>

                <div className="flex flex-col gap-4 border-t border-[#CFC8BC] pt-4 sm:flex-row sm:items-center">
                  <div className="relative h-24 w-28 shrink-0 overflow-hidden border border-[#BEB7A9] bg-[#C9C2B6]">
                    <Image
                      src={activeCategory.detailPlate.src}
                      alt={activeCategory.detailPlate.alt}
                      width={activeCategory.detailPlate.width}
                      height={activeCategory.detailPlate.height}
                      sizes="112px"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <dl className="space-y-2 text-xs">
                    <div>
                      <dt className="font-medium uppercase tracking-[0.14em] text-[#57554E]">
                        Spatial Application
                      </dt>
                      <dd className="mt-0.5 text-sm text-[#151513]">{activeCategory.application}</dd>
                    </div>
                    <div>
                      <dt className="font-medium uppercase tracking-[0.14em] text-[#57554E]">
                        Surface Character
                      </dt>
                      <dd className="mt-0.5 text-sm text-[#35332F]">{activeCategory.finishTone}</dd>
                    </div>
                  </dl>
                </div>

                <p className="border-t border-[#CFC8BC] pt-3 text-[11px] leading-relaxed text-[#57554E]">
                  Conceptual material study ({activeCategory.detailPlate.label}) — shared for
                  inspiration rather than fixed stock availability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
