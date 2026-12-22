"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryChapterContent, GalleryStudy, HomepageAssetConfig } from "@content/types";
import { useMotionContext } from "@features/motion";
import { ensureGsapRegistered, gsap, ScrollTrigger, useGSAP } from "@features/motion/gsapSetup";
import {
  MOTION_DURATION,
  MOTION_EASING,
  MOTION_MEDIA_QUERIES,
  MOTION_STAGGER,
} from "@features/motion/tokens";
import {
  buildUniformStudyStops,
  clampStudyIndex,
  computeActiveStudyIndex,
  computeGalleryProgress,
  computePinnedScrollTargetY,
  computeStudyStopsFromOffsets,
} from "./galleryProgress";

export interface ResolvedGalleryStudy extends GalleryStudy {
  asset: HomepageAssetConfig;
}

export interface GallerySectionProps {
  content: GalleryChapterContent;
  studies: ResolvedGalleryStudy[];
}

/**
 * Chapter 03 — The Gallery ("Spaces with character.").
 *
 * Desktop (>= 1024px, no reduced motion):
 *   Editorial charcoal introduction followed by a single measured GSAP ScrollTrigger
 *   pinned horizontal exhibition track with subtle parallax and synchronized progress.
 *
 * Mobile / Tablet (< 1024px) & Reduced Motion:
 *   Native CSS scroll-snap horizontal swipe track preserving normal vertical page
 *   scrolling alongside accessible Prev/Next navigation controls.
 */
export function GallerySection({ content, studies }: GallerySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const introLine1Ref = useRef<HTMLSpanElement>(null);
  const introLine2Ref = useRef<HTMLSpanElement>(null);
  const introCopyRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const studyStopsRef = useRef<number[]>(buildUniformStudyStops(studies.length));
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktopPinned, setIsDesktopPinned] = useState(false);

  const { isReducedMotion: reducedMotion } = useMotionContext();

  const updateProgressBar = useCallback((progress: number) => {
    const bar = progressBarRef.current;
    if (!bar) return;
    const clamped = Math.max(0, Math.min(1, progress));
    bar.style.transform = `scaleX(${clamped})`;
  }, []);

  const measureStops = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return 0;

    const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-gallery-card='true']"));
    const maxTravel = Math.max(0, track.scrollWidth - viewport.clientWidth);
    if (cards.length > 0 && maxTravel > 0) {
      const firstLeft = cards[0]!.offsetLeft;
      const offsets = cards.map((card) => Math.max(0, card.offsetLeft - firstLeft));
      studyStopsRef.current = computeStudyStopsFromOffsets(offsets, maxTravel);
    } else {
      studyStopsRef.current = buildUniformStudyStops(studies.length);
    }
    return maxTravel;
  }, [studies.length]);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      // Introductory masked headline reveal (kept visible immediately in reduced motion)
      mm.add(
        `(prefers-reduced-motion: no-preference)`,
        () => {
          const line1 = introLine1Ref.current;
          const line2 = introLine2Ref.current;
          const copy = introCopyRef.current;
          const section = sectionRef.current;
          if (!section || !line1 || !line2) return;

          gsap.fromTo(
            [line1, line2],
            { yPercent: 105, opacity: 0.9 },
            {
              yPercent: 0,
              opacity: 1,
              duration: MOTION_DURATION.entranceHeadline,
              ease: MOTION_EASING.editorialOut,
              stagger: MOTION_STAGGER.line,
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                once: true,
              },
            }
          );

          if (copy) {
            gsap.fromTo(
              copy,
              { y: 18, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: MOTION_DURATION.entranceSupport,
                ease: MOTION_EASING.editorialOut,
                scrollTrigger: {
                  trigger: section,
                  start: "top 78%",
                  once: true,
                },
              }
            );
          }
        }
      );

      // Desktop-Only Pinned Horizontal Exhibition
      mm.add(MOTION_MEDIA_QUERIES.desktopPin, () => {
        const stage = stageRef.current;
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!stage || !viewport || !track) return;

        setIsDesktopPinned(true);

        const getTravel = () => measureStops();
        const getEndDistance = () => {
          const travel = getTravel();
          return `+=${Math.max(480, Math.round(travel * 1.05))}`;
        };

        const parallaxImages = Array.from(
          track.querySelectorAll<HTMLElement>("[data-gallery-parallax='true']")
        );

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: getEndDistance,
            pin: true,
            pinSpacing: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: () => {
              getTravel();
            },
            onUpdate: (self) => {
              updateProgressBar(self.progress);
              const nextIndex = computeActiveStudyIndex(
                self.progress,
                studies.length,
                studyStopsRef.current
              );
              setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
            },
          },
        });

        tl.to(
          track,
          {
            x: () => -getTravel(),
            ease: "none",
          },
          0
        );

        if (parallaxImages.length > 0) {
          tl.fromTo(
            parallaxImages,
            { xPercent: -3.5 },
            { xPercent: 3.5, ease: "none" },
            0
          );
        }

        scrollTriggerRef.current = tl.scrollTrigger ?? null;

        return () => {
          scrollTriggerRef.current = null;
          setIsDesktopPinned(false);
        };
      });

      // Mobile / Tablet Native Scroll Mode + Subtle Depth Reveal (preserves horizontal touch swipe)
      mm.add(MOTION_MEDIA_QUERIES.mobileFlow, () => {
        scrollTriggerRef.current = null;
        setIsDesktopPinned(false);
        const track = trackRef.current;
        const parallaxImages = Array.from(
          document.querySelectorAll<HTMLElement>("[data-gallery-parallax='true']")
        );
        if (track) gsap.set(track, { clearProps: "transform" });
        if (parallaxImages.length > 0) {
          gsap.fromTo(
            parallaxImages,
            { scale: 1.08, opacity: 0.9 },
            {
              scale: 1.0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.08,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: stageRef.current,
                start: "top 88%",
                once: true,
              },
            }
          );
        }
      });

      // Reduced Motion: Static / Manually Scrollable
      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        scrollTriggerRef.current = null;
        setIsDesktopPinned(false);
        const targets = [
          introLine1Ref.current,
          introLine2Ref.current,
          introCopyRef.current,
          trackRef.current,
        ].filter(Boolean);
        gsap.set(targets, { clearProps: "all", opacity: 1 });
        const parallaxImages = Array.from(
          document.querySelectorAll<HTMLElement>("[data-gallery-parallax='true']")
        );
        if (parallaxImages.length > 0) {
          gsap.set(parallaxImages, { clearProps: "transform" });
        }
      });
    },
    { scope: sectionRef, dependencies: [studies.length] }
  );

  // Sync progress & active index in native horizontal scroll mode (mobile/tablet/reduced-motion)
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || (isDesktopPinned && !reducedMotion)) {
      return;
    }

    const handleNativeScroll = () => {
      const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      const progress = computeGalleryProgress(viewport.scrollLeft, maxScroll);
      updateProgressBar(progress);
      measureStops();
      const nextIndex = computeActiveStudyIndex(progress, studies.length, studyStopsRef.current);
      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
    };

    handleNativeScroll();
    viewport.addEventListener("scroll", handleNativeScroll, { passive: true });
    window.addEventListener("resize", handleNativeScroll, { passive: true });
    return () => {
      viewport.removeEventListener("scroll", handleNativeScroll);
      window.removeEventListener("resize", handleNativeScroll);
    };
  }, [isDesktopPinned, measureStops, reducedMotion, studies.length, updateProgressBar]);

  const navigateToStudy = useCallback(
    (targetIndex: number) => {
      const clampedIndex = clampStudyIndex(targetIndex, studies.length);
      const trigger = scrollTriggerRef.current;

      if (trigger && isDesktopPinned && !reducedMotion) {
        measureStops();
        const stop = studyStopsRef.current[clampedIndex] ?? 0;
        const targetY = computePinnedScrollTargetY(trigger.start, trigger.end, stop);
        window.scrollTo({ top: targetY, behavior: "smooth" });
        return;
      }

      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;

      const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-gallery-card='true']"));
      const firstCard = cards[0];
      const targetCard = cards[clampedIndex];
      const left =
        firstCard && targetCard
          ? Math.min(maxScroll, Math.max(0, targetCard.offsetLeft - firstCard.offsetLeft))
          : Math.round((clampedIndex / Math.max(1, studies.length - 1)) * maxScroll);

      viewport.scrollTo({
        left,
        behavior: reducedMotion ? "auto" : "smooth",
      });
      setActiveIndex(clampedIndex);
      updateProgressBar(computeGalleryProgress(left, maxScroll));
    },
    [isDesktopPinned, measureStops, reducedMotion, studies.length, updateProgressBar]
  );

  const activeStudy = studies[activeIndex] ?? studies[0];

  return (
    <section
      ref={sectionRef}
      id="gallery"
      data-chapter="gallery"
      data-surface="charcoal"
      aria-labelledby="gallery-heading"
      className="w-full bg-[#35332F] text-[#F5F3EE]"
    >
      {/* Gallery Editorial Introduction */}
      <div className="miw-container pt-14 pb-8 md:pt-20 md:pb-10 lg:pt-20 lg:pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F3EE]/18 pt-4">
          <p className="miw-eyebrow text-[#DDD8CF]">{content.chapterLabel}</p>
          <span className="text-xs tracking-[0.1em] text-[#DDD8CF]">
            Conceptual Interior Studies
          </span>
        </div>

        <div className="miw-grid mt-6 items-end gap-y-5 lg:mt-8">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <h2
              id="gallery-heading"
              className="font-serif text-[clamp(2.5rem,5.4vw,5.25rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#F5F3EE]"
            >
              <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                <span ref={introLine1Ref} className="block">
                  {content.headingLine1}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em] lg:pl-16 xl:pl-24">
                <span ref={introLine2Ref} className="block italic text-[#DDD8CF]">
                  {content.headingLine2}
                </span>
              </span>
            </h2>
          </div>

          <div
            ref={introCopyRef}
            className="col-span-4 space-y-2.5 md:col-span-7 lg:col-span-4 lg:col-start-9"
          >
            <p className="miw-measure text-[15px] leading-[1.7] text-[#F5F3EE] md:text-base">
              {content.supportingCopy}
            </p>
            <p className="text-xs leading-relaxed text-[#DDD8CF]">
              {content.collectionDisclosure}
            </p>
          </div>
        </div>
      </div>

      {/* Exhibition Stage (Pinned Horizontal Scroll on Desktop; Native Swipe on Mobile/Reduced Motion) */}
      <div
        ref={stageRef}
        className="w-full pb-10 pt-2 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-between lg:pt-[86px] lg:pb-8"
      >
        {/* Synchronized Exhibition Top Bar & Accessible Controls */}
        <div className="miw-container">
          <div className="flex items-center justify-between gap-3 border-y border-[#F5F3EE]/16 py-2.5 md:py-3">
            <div className="min-w-0 flex-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <span className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#F5F3EE] tabular-nums">
                {activeStudy?.studyNumber ?? "01"} / {String(studies.length).padStart(2, "0")}
              </span>
              <span className="text-[#DDD8CF]" aria-hidden="true">
                &mdash;
              </span>
              <span className="truncate font-serif text-base text-[#F5F3EE] sm:text-lg md:text-xl">
                {activeStudy?.title}
              </span>
              <span className="hidden text-xs uppercase tracking-[0.14em] text-[#DDD8CF] sm:inline">
                {activeStudy?.category}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 md:gap-2" role="group" aria-label="Exhibition study controls">
              <button
                type="button"
                onClick={() => navigateToStudy(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous conceptual study"
                className="inline-flex h-11 min-w-[44px] items-center justify-center border border-[#F5F3EE]/28 px-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE] hover:bg-[#F5F3EE] hover:text-[#151513] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#F5F3EE] md:px-3.5"
              >
                &larr;<span className="sr-only md:not-sr-only md:ml-2">Prev</span>
              </button>
              <button
                type="button"
                onClick={() => navigateToStudy(activeIndex + 1)}
                disabled={activeIndex === studies.length - 1}
                aria-label="Next conceptual study"
                className="inline-flex h-11 min-w-[44px] items-center justify-center border border-[#F5F3EE]/28 px-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE] hover:bg-[#F5F3EE] hover:text-[#151513] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#F5F3EE] md:px-3.5"
              >
                <span className="sr-only md:not-sr-only md:mr-2">Next</span>&rarr;
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Exhibition Track */}
        <div
          ref={viewportRef}
          tabIndex={0}
          aria-label="Conceptual architectural studies exhibition track"
          className="miw-no-scrollbar mt-6 w-full overflow-x-auto snap-x snap-mandatory scroll-pl-[var(--gutter-x)] lg:mt-4 lg:overflow-hidden motion-reduce:lg:overflow-x-auto"
        >
          <div
            ref={trackRef}
            className="flex w-max items-start gap-5 pl-[var(--gutter-x)] pr-[var(--gutter-x)] md:gap-8 lg:gap-[5vw] will-change-transform"
          >
            {studies.map((study, index) => (
              <article
                key={study.id}
                data-gallery-card="true"
                data-study-number={study.studyNumber}
                className="w-[86vw] sm:w-[82vw] md:w-[66vw] lg:w-[58vw] xl:w-[56vw] lg:max-w-[880px] shrink-0 snap-start"
              >
                <figure className="space-y-4">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none border border-[#F5F3EE]/16 bg-[#2A2825] lg:aspect-auto lg:h-[clamp(290px,49svh,520px)]">
                    <Image
                      data-gallery-parallax="true"
                      src={study.asset.src}
                      alt={study.asset.alt}
                      width={study.asset.width}
                      height={study.asset.height}
                      sizes="(max-width: 767px) 86vw, (max-width: 1023px) 66vw, 58vw"
                      loading={index === 0 ? "eager" : "lazy"}
                      className="h-full w-full scale-[1.06] object-cover will-change-transform motion-reduce:scale-100"
                      style={{ objectPosition: study.asset.desktopFocalPoint }}
                    />
                  </div>

                  <figcaption className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#F5F3EE]/12 pb-2">
                      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em]">
                        <span className="font-medium text-[#F5F3EE] tabular-nums">
                          {study.studyNumber}
                        </span>
                        <span className="text-[#DDD8CF]" aria-hidden="true">
                          /
                        </span>
                        <span className="text-[#DDD8CF]">{study.category}</span>
                      </div>
                      <span className="text-[11px] tracking-[0.06em] text-[#DDD8CF]">
                        {study.disclosure}
                      </span>
                    </div>

                    <h3 className="pt-1 font-serif text-[clamp(1.45rem,2.1vw,2.1rem)] font-normal leading-tight text-[#F5F3EE]">
                      {study.title}
                    </h3>
                    <p className="max-w-[56ch] text-sm leading-relaxed text-[#DDD8CF]">
                      {study.direction}
                    </p>
                  </figcaption>
                </figure>
              </article>
            ))}
          </div>
        </div>

        {/* Synchronized Exhibition Progress Indicator */}
        <div className="miw-container mt-6 lg:mt-4">
          <div className="space-y-2.5">
            <div
              className="relative h-px w-full overflow-hidden bg-[#F5F3EE]/20"
              aria-hidden="true"
            >
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-[#F5F3EE] will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] tracking-[0.12em] text-[#DDD8CF]">
              <span className="tabular-nums">
                Study {activeStudy?.studyNumber ?? "01"} of{" "}
                {String(studies.length).padStart(2, "0")}
              </span>
              <span className="hidden uppercase lg:inline">
                {reducedMotion ? "Use controls or horizontal scroll" : "Scroll to traverse exhibition"}
              </span>
              <span className="uppercase lg:hidden">Swipe or use controls</span>
            </div>
          </div>
        </div>
      </div>

      {/* Exhibition Exit Band */}
      <div className="miw-container border-t border-[#F5F3EE]/16 py-12 md:py-18 lg:py-20">
        <div className="miw-grid items-end gap-y-6">
          <div className="col-span-4 space-y-4 md:col-span-6 lg:col-span-7">
            <p className="miw-eyebrow text-[#DDD8CF]">Concept Discovery</p>
            <p className="font-serif text-[clamp(2rem,3.8vw,3.35rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#F5F3EE]">
              {content.exitHeadline}
            </p>
          </div>

          <div className="col-span-4 space-y-4 md:col-span-4 lg:col-span-4 lg:col-start-9">
            <Link
              href={content.exitCtaHref}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#F5F3EE]/70 px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:bg-[#F5F3EE] hover:text-[#151513]"
            >
              {content.exitCtaLabel} &rarr;
            </Link>
            <p className="text-xs leading-relaxed text-[#DDD8CF]">
              {content.exitDisclosure}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
