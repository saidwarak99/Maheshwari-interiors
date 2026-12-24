"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import { MOTION_DURATION, MOTION_EASING } from "@features/motion/tokens";
import { cn } from "@lib/cn";
import { GalleryLightboxModal } from "./GalleryLightboxModal";
import {
  buildProjectConsultationHref,
  formatProjectCategoryLabel,
  getVerifiedProjectSpecifications,
  type ResolvedExhibitionProject,
} from "./galleryHelpers";

export interface ProjectDetailViewProps {
  resolvedProject: ResolvedExhibitionProject;
  relatedProjects: ResolvedExhibitionProject[];
  isFixturePreview?: boolean;
}

/**
 * Reusable 7-chapter architectural case-study experience for /projects/[slug]:
 * 01 Arrival -> 02 Vision -> 03 Spatial Journey -> 04 Material Expression (conditional) ->
 * 05 Photographic Gallery + Lightbox -> 06 Continue Exploring (conditional) -> 07 Consultation.
 */
export function ProjectDetailView({
  resolvedProject,
  relatedProjects,
  isFixturePreview = false,
}: ProjectDetailViewProps) {
  const { project, coverMedia, galleryMedia, materials, spatialChapters } = resolvedProject;
  const specifications = getVerifiedProjectSpecifications(project);
  const locationSpec = specifications.find((s) => s.label === "Location")?.value ?? null;
  const consultationHref = buildProjectConsultationHref(project.slug);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const blocks = rootRef.current?.querySelectorAll("[data-chapter-reveal]");
        if (!blocks || blocks.length === 0) return;

        blocks.forEach((block) => {
          gsap.fromTo(
            block,
            { y: 20, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: MOTION_DURATION.reveal,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform",
              scrollTrigger: {
                trigger: block,
                start: "top 86%",
                once: true,
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const openLightboxForMediaId = (mediaId: string) => {
    const matched = galleryMedia.findIndex((item) => item.media.id === mediaId);
    if (matched >= 0) {
      setLightboxIndex(matched);
    } else if (galleryMedia.length > 0) {
      setLightboxIndex(0);
    }
  };

  return (
    <div ref={rootRef}>
      {/* CHAPTER 01 — ARRIVAL (#F5F3EE Warm Ivory) */}
      <section className="bg-[var(--miw-ivory)] pt-12 pb-12 text-[var(--miw-ink)] md:pt-18 md:pb-18">
        <div className="miw-container space-y-8 md:space-y-12">
          {isFixturePreview ? (
            <div className="inline-flex border border-[var(--miw-ink)]/30 bg-[var(--miw-mineral)] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--miw-ink)]">
              Development Template Fixture Preview · Illustrative Layout Verification Only
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#151513]/14 pb-4">
            <Link
              href={isFixturePreview ? "/projects?__dev_fixture=phase3b" : "/projects"}
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-[#45413B] hover:text-[var(--miw-ink)]"
            >
              &larr; All Projects
            </Link>
            <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#57534C]">
              {formatProjectCategoryLabel(project.category)}
              {locationSpec ? ` · ${locationSpec}` : ""}
            </p>
          </div>

          <div className="miw-grid items-end gap-y-6">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <h1 className="font-serif text-[clamp(2.6rem,5.8vw,5.1rem)] font-normal leading-[1.01] tracking-[-0.025em] text-[var(--miw-ink)]">
                {project.title}
              </h1>
            </div>
            <div className="col-span-4 md:col-span-7 lg:col-span-4 lg:col-start-9">
              <p className="miw-measure text-[15px] leading-[1.7] text-[#45413B] md:text-base">
                {project.shortDescription || project.summary}
              </p>
            </div>
          </div>

          {coverMedia?.media.src ? (
            <figure className="space-y-2.5">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--miw-mineral)] lg:aspect-[16/9]">
                <Image
                  src={coverMedia.media.src}
                  alt={coverMedia.media.alt}
                  fill
                  priority
                  sizes="(max-width: 767px) 94vw, 90vw"
                  style={{ objectPosition: coverMedia.media.focalPoint }}
                  className="object-cover"
                />
              </div>
              {coverMedia.caption ? (
                <figcaption className="text-xs tracking-[0.04em] text-[#57534C]">
                  {coverMedia.caption}
                </figcaption>
              ) : null}
            </figure>
          ) : null}
        </div>
      </section>

      {/* CHAPTER 02 — VISION (#DDD8CF Mineral) */}
      <section className="border-y border-[#151513]/14 bg-[var(--miw-mineral)] py-14 text-[var(--miw-ink)] md:py-22">
        <div data-chapter-reveal className="miw-container miw-grid items-start gap-y-10">
          <div className="col-span-4 space-y-5 md:col-span-8 lg:col-span-7">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#48453E]">
              01 / THE VISION
            </p>
            <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.85rem)] font-normal leading-[1.12] tracking-[-0.02em]">
              Spatial intent &amp; architectural narrative.
            </h2>
            <div className="space-y-4">
              {project.editorialNarrative.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="miw-measure text-[15px] leading-[1.75] text-[#35332F] md:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {specifications.length > 0 ? (
            <div className="col-span-4 md:col-span-7 lg:col-span-4 lg:col-start-9">
              <div className="border-t border-[#151513]/20 pt-5">
                <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#48453E]">
                  Project Specifications
                </p>
                <dl className="divide-y divide-[#151513]/14 border-b border-[#151513]/14">
                  {specifications.map((row) => (
                    <div key={row.label} className="flex items-baseline justify-between gap-4 py-3.5">
                      <dt className="text-xs uppercase tracking-[0.14em] text-[#48453E]">
                        {row.label}
                      </dt>
                      <dd className="text-right text-sm font-medium text-[var(--miw-ink)]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* CHAPTER 03 — SPATIAL JOURNEY (#F5F3EE Warm Ivory) */}
      {spatialChapters.length > 0 ? (
        <section className="bg-[var(--miw-ivory)] py-16 text-[var(--miw-ink)] md:py-24">
          <div className="miw-container space-y-14 md:space-y-20">
            <div className="space-y-3 border-b border-[#151513]/14 pb-6">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#57534C]">
                02 / SPATIAL JOURNEY
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.8vw,3.15rem)] font-normal leading-[1.08] tracking-[-0.02em]">
                Room-by-room <span className="italic">progression.</span>
              </h2>
            </div>

            <div className="space-y-16 md:space-y-24">
              {spatialChapters.map(({ chapter, media }, index) => {
                const leadMedia = media[0];
                const isEven = index % 2 === 0;

                return (
                  <article
                    key={chapter.id}
                    data-chapter-reveal
                    className="miw-grid items-center gap-y-6 md:gap-y-8"
                  >
                    <div
                      className={cn(
                        "col-span-4 space-y-4 md:col-span-7 lg:col-span-4",
                        isEven ? "lg:order-1 lg:col-start-1" : "lg:order-2 lg:col-start-9"
                      )}
                    >
                      <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#57534C] tabular-nums">
                        Chapter {chapter.chapterNumber}
                      </p>
                      <h3 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.12] text-[var(--miw-ink)]">
                        {chapter.title}
                      </h3>
                      <p className="miw-measure text-[15px] leading-[1.72] text-[#45413B]">
                        {chapter.narrative}
                      </p>
                      {leadMedia?.caption ? (
                        <p className="border-l border-[#151513]/25 pl-3 text-xs text-[#57534C]">
                          {leadMedia.caption}
                        </p>
                      ) : null}
                    </div>

                    {leadMedia?.media.src ? (
                      <div
                        className={cn(
                          "col-span-4 md:col-span-8 lg:col-span-7",
                          isEven ? "lg:order-2 lg:col-start-6" : "lg:order-1 lg:col-start-1"
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => openLightboxForMediaId(leadMedia.media.id)}
                          aria-label={`Inspect ${chapter.title} photograph in fullscreen gallery`}
                          className="group relative block aspect-[4/3] w-full overflow-hidden bg-[var(--miw-mineral)] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--miw-ink)]"
                        >
                          <Image
                            src={leadMedia.media.src}
                            alt={leadMedia.media.alt}
                            fill
                            sizes="(max-width: 767px) 92vw, (max-width: 1279px) 84vw, 56vw"
                            style={{ objectPosition: leadMedia.media.focalPoint }}
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                          />
                        </button>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* CHAPTER 04 — MATERIAL EXPRESSION (Conditional, #35332F Charcoal) */}
      {materials.length > 0 ? (
        <section className="bg-[var(--miw-charcoal)] py-16 text-[var(--miw-ivory)] md:py-22">
          <div data-chapter-reveal className="miw-container space-y-10">
            <div className="space-y-3 border-b border-[#F5F3EE]/16 pb-6">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#C7C0B3]">
                03 / MATERIAL EXPRESSION
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.8vw,3.15rem)] font-normal leading-[1.08] tracking-[-0.02em]">
                Surfaces &amp; finishes.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {materials.map((mat) => (
                <article
                  key={mat.id}
                  className="space-y-3 border-t border-[#F5F3EE]/18 pt-5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-block h-7 w-7 shrink-0 border border-[#F5F3EE]/25"
                      style={{ backgroundColor: mat.paletteHex }}
                    />
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#C7C0B3]">
                      {mat.paletteHex}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-normal text-[#F5F3EE]">{mat.name}</h3>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#DDD8CF]">
                    {mat.finish}
                  </p>
                  <p className="text-sm leading-relaxed text-[#DDD8CF]/90">{mat.notes}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* CHAPTER 05 — PHOTOGRAPHIC GALLERY + LIGHTBOX (#F5F3EE Warm Ivory) */}
      {galleryMedia.length > 0 ? (
        <section className="bg-[var(--miw-ivory)] py-16 text-[var(--miw-ink)] md:py-24">
          <div data-chapter-reveal className="miw-container space-y-10">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#151513]/14 pb-6">
              <div className="space-y-2">
                <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#57534C]">
                  04 / PHOTOGRAPHIC GALLERY
                </p>
                <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-normal leading-[1.08] tracking-[-0.02em]">
                  Curated sequence.
                </h2>
              </div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#57534C]">
                Select any plate to inspect fullscreen
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
              {galleryMedia.map((item, idx) => {
                const colClass = idx % 3 === 0 ? "md:col-span-7" : "md:col-span-5";
                return (
                  <figure key={`${item.media.id}-${idx}`} className={cn("space-y-2.5", colClass)}>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Open gallery image ${idx + 1} of ${galleryMedia.length}: ${item.media.alt}`}
                      className="group relative block aspect-[4/3] w-full overflow-hidden bg-[var(--miw-mineral)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--miw-ink)]"
                    >
                      {item.media.src ? (
                        <Image
                          src={item.media.src}
                          alt={item.media.alt}
                          fill
                          sizes="(max-width: 767px) 92vw, (max-width: 1279px) 52vw, 48vw"
                          style={{ objectPosition: item.media.focalPoint }}
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      ) : null}
                      <span className="sr-only">Open fullscreen gallery</span>
                    </button>
                    {item.caption ? (
                      <figcaption className="text-xs tracking-[0.04em] text-[#57534C]">
                        {item.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* CHAPTER 06 — CONTINUE EXPLORING (Conditional, #DDD8CF Mineral) */}
      {relatedProjects.length > 0 ? (
        <section className="border-t border-[#151513]/14 bg-[var(--miw-mineral)] py-16 text-[var(--miw-ink)] md:py-22">
          <div data-chapter-reveal className="miw-container space-y-10">
            <div className="space-y-2 border-b border-[#151513]/14 pb-5">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#48453E]">
                05 / CONTINUE EXPLORING
              </p>
              <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.85rem)] font-normal leading-[1.1]">
                Related architectural works.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedProjects.slice(0, 2).map((rel) => {
                const relHref = isFixturePreview
                  ? `/projects/${rel.project.slug}?__dev_fixture=phase3b`
                  : `/projects/${rel.project.slug}`;
                return (
                  <article key={rel.project.id} className="space-y-4">
                    <Link
                      href={relHref}
                      className="group relative block aspect-[4/3] w-full overflow-hidden bg-[#CFC9BE]"
                    >
                      {rel.coverMedia?.media.src ? (
                        <Image
                          src={rel.coverMedia.media.src}
                          alt={rel.coverMedia.media.alt}
                          fill
                          sizes="(max-width: 767px) 92vw, 44vw"
                          style={{ objectPosition: rel.coverMedia.media.focalPoint }}
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      ) : null}
                    </Link>
                    <div className="space-y-1.5">
                      <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#48453E]">
                        {formatProjectCategoryLabel(rel.project.category)}
                      </p>
                      <h3 className="font-serif text-2xl font-normal text-[var(--miw-ink)]">
                        <Link href={relHref} className="hover:underline">
                          {rel.project.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-[#35332F]">
                        {rel.project.shortDescription || rel.project.summary}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* CHAPTER 07 — CONSULTATION (#151513 Architectural Ink) */}
      <section className="bg-[var(--miw-ink)] py-16 text-[var(--miw-ivory)] md:py-24">
        <div className="miw-container miw-grid items-end gap-y-8">
          <div className="col-span-4 space-y-4 md:col-span-8 lg:col-span-7">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#C7C0B3]">
              BEGIN YOUR CONSULTATION
            </p>
            <h2 className="font-serif text-[clamp(2.25rem,4.6vw,3.9rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#F5F3EE]">
              Ready to reimagine <span className="italic text-[#DDD8CF]">your space?</span>
            </h2>
            <p className="miw-measure text-[15px] leading-[1.7] text-[#DDD8CF] md:text-base">
              Discuss how similar material restraint, custom joinery, and spatial planning can shape
              your project in Hyderabad.
            </p>
          </div>

          <div className="col-span-4 flex flex-wrap gap-4 md:col-span-8 lg:col-span-5 lg:justify-end">
            <Link
              href={consultationHref}
              className="inline-flex min-h-[44px] items-center border border-[#F5F3EE] bg-[#F5F3EE] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#151513] transition-colors hover:bg-transparent hover:text-[#F5F3EE]"
            >
              Discuss a similar project &rarr;
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center border border-[#F5F3EE]/35 px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE]"
            >
              Contact studio
            </Link>
          </div>
        </div>
      </section>

      <GalleryLightboxModal
        items={galleryMedia}
        activeIndex={lightboxIndex}
        projectTitle={project.title}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  );
}
