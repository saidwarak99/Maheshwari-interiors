"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import { MOTION_DURATION, MOTION_EASING, MOTION_STAGGER } from "@features/motion/tokens";
import { cn } from "@lib/cn";
import {
  PORTFOLIO_FILTER_TABS,
  countProjectsByFilter,
  filterProjectsByCategory,
  formatProjectCategoryLabel,
  getVerifiedProjectSpecifications,
  type PortfolioFilterValue,
  type ResolvedConceptualStudy,
  type ResolvedExhibitionProject,
} from "./galleryHelpers";

export interface ProjectsExhibitionClientProps {
  projects: ResolvedExhibitionProject[];
  conceptualStudies: ResolvedConceptualStudy[];
  collectionDisclosure: string;
  isFixturePreview?: boolean;
}

/**
 * Architectural Portfolio Exhibition (/projects).
 * Maintains strict visual and structural separation between verified client work,
 * the honest curated empty portfolio state when zero completed works are published,
 * and a separately labeled Conceptual Architectural Studies showcase.
 */
export function ProjectsExhibitionClient({
  projects,
  conceptualStudies,
  collectionDisclosure,
  isFixturePreview = false,
}: ProjectsExhibitionClientProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilterValue>("all");
  const rootRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const supportRef = useRef<HTMLDivElement>(null);
  const exhibitionListRef = useRef<HTMLDivElement>(null);
  const studiesGridRef = useRef<HTMLDivElement>(null);

  const counts = countProjectsByFilter(projects.map((p) => p.project));
  const filteredProjects = filterProjectsByCategory(
    projects.map((item) => ({ ...item, category: item.project.category })),
    activeFilter
  );

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = [line1Ref.current, line2Ref.current].filter(Boolean);
        if (lines.length > 0) {
          gsap.fromTo(
            lines,
            { yPercent: 18, autoAlpha: 0 },
            {
              yPercent: 0,
              autoAlpha: 1,
              duration: MOTION_DURATION.reveal,
              stagger: MOTION_STAGGER.line,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform",
            }
          );
        }

        if (supportRef.current) {
          gsap.fromTo(
            supportRef.current,
            { y: 16, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: MOTION_DURATION.reveal,
              delay: 0.14,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform",
            }
          );
        }

        if (studiesGridRef.current) {
          const studyCards = studiesGridRef.current.querySelectorAll("[data-conceptual-study]");
          if (studyCards.length > 0) {
            gsap.fromTo(
              studyCards,
              { y: 24, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: MOTION_DURATION.reveal,
                stagger: 0.08,
                ease: MOTION_EASING.editorialOut,
                clearProps: "transform",
                scrollTrigger: {
                  trigger: studiesGridRef.current,
                  start: "top 84%",
                  once: true,
                },
              }
            );
          }
        }
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!exhibitionListRef.current) return;
        const rows = exhibitionListRef.current.querySelectorAll("[data-project-row]");
        if (rows.length > 0) {
          gsap.fromTo(
            rows,
            { y: 16, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.28,
              stagger: 0.06,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform",
            }
          );
        }
      });
      return () => mm.revert();
    },
    { scope: exhibitionListRef, dependencies: [activeFilter] }
  );

  return (
    <div ref={rootRef}>
      {/* SECTION 01 — Editorial Entrance (#F5F3EE Warm Ivory) */}
      <section className="bg-[var(--miw-ivory)] pt-14 pb-10 text-[var(--miw-ink)] md:pt-20 md:pb-14">
        <div className="miw-container space-y-10 md:space-y-12">
          {isFixturePreview ? (
            <div className="inline-flex border border-[var(--miw-ink)]/30 bg-[var(--miw-mineral)] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--miw-ink)]">
              Development Template Fixture Preview · Not Published Client Projects
            </div>
          ) : null}

          <div className="miw-grid items-end gap-y-6 border-b border-[#151513]/14 pb-10 md:pb-12">
            <div className="col-span-4 space-y-4 md:col-span-8 lg:col-span-7">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#57534C]">
                MAHESHWARI INTERIORS / PORTFOLIO
              </p>
              <h1 className="font-serif text-[clamp(2.85rem,6.4vw,5.6rem)] font-normal leading-[0.98] tracking-[-0.025em] text-[var(--miw-ink)]">
                <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                  <span ref={line1Ref} className="block">
                    Spaces with
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em] lg:pl-12">
                  <span ref={line2Ref} className="block italic text-[#35332F]">
                    character.
                  </span>
                </span>
              </h1>
            </div>

            <div
              ref={supportRef}
              className="col-span-4 space-y-3 md:col-span-7 lg:col-span-4 lg:col-start-9"
            >
              <p className="miw-measure text-[15px] leading-[1.72] text-[#45413B] md:text-base">
                Explore the relationship between thoughtful design, material expression and the way we
                experience spaces.
              </p>
            </div>
          </div>

          {/* SECTION 02 — Accessible Category Filters (Completed Projects Only) */}
          <nav
            aria-label="Filter completed projects by category"
            className="flex flex-wrap items-center justify-between gap-4 border-b border-[#151513]/14 pb-4"
          >
            <div role="tablist" aria-label="Project categories" className="flex flex-wrap gap-x-6 gap-y-2 sm:gap-x-8">
              {PORTFOLIO_FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.value;
                const count = counts[tab.value];
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.value)}
                    className={cn(
                      "inline-flex min-h-[44px] items-center gap-2 border-b-2 pb-1 text-xs font-medium uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--miw-ink)]",
                      isActive
                        ? "border-[var(--miw-ink)] text-[var(--miw-ink)]"
                        : "border-transparent text-[#57534C] hover:text-[var(--miw-ink)]"
                    )}
                  >
                    <span>{tab.label}</span>
                    <span className="text-[11px] tabular-nums opacity-75">({count})</span>
                  </button>
                );
              })}
            </div>

            <p className="font-sans text-[11px] tracking-[0.06em] text-[#57534C]">
              Filters apply strictly to verified completed works
            </p>
          </nav>
        </div>
      </section>

      {/* SECTION 03 & EMPTY PORTFOLIO STATE (#F5F3EE Warm Ivory) */}
      <section className="bg-[var(--miw-ivory)] pb-16 text-[var(--miw-ink)] md:pb-24">
        <div ref={exhibitionListRef} className="miw-container">
          {projects.length === 0 ? (
            /* Honest, refined Empty Portfolio State */
            <div className="miw-grid items-center gap-y-8 border border-[#151513]/16 bg-[#EAE6DE] p-7 md:p-12 lg:p-16">
              <div className="col-span-4 space-y-5 md:col-span-8 lg:col-span-8">
                <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#57534C]">
                  COMPLETED WORKS ARCHIVE · CURATING
                </p>
                <h2 className="font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[var(--miw-ink)]">
                  Authentic completed project photography is currently being prepared.
                </h2>
                <p className="miw-measure text-[15px] leading-[1.72] text-[#45413B] md:text-base">
                  Our completed project collection is being curated. We are currently preparing
                  authentic photography from completed Maheshwari Interiors residential, commercial and
                  office projects.
                </p>
              </div>

              <div className="col-span-4 flex flex-col gap-3 md:col-span-8 lg:col-span-4 lg:items-end">
                <Link
                  href="/designs"
                  className="inline-flex min-h-[44px] w-full items-center justify-center border border-[var(--miw-ink)] bg-[var(--miw-ink)] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[var(--miw-ivory)] transition-colors hover:bg-transparent hover:text-[var(--miw-ink)] sm:w-auto"
                >
                  Explore Conceptual Spaces &rarr;
                </Link>
                <Link
                  href="/consultation"
                  className="inline-flex min-h-[44px] w-full items-center justify-center border border-[#151513]/30 px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[var(--miw-ink)] transition-colors hover:border-[var(--miw-ink)] sm:w-auto"
                >
                  Book a Free Consultation
                </Link>
              </div>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="border border-[#151513]/14 p-8 md:p-12">
              <p className="font-serif text-2xl text-[var(--miw-ink)]">
                No published {formatProjectCategoryLabel(activeFilter as never).toLowerCase()} projects
                in the current selection.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                className="mt-4 inline-flex min-h-[44px] items-center border-b border-[var(--miw-ink)] text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ink)]"
              >
                Show all published projects &rarr;
              </button>
            </div>
          ) : (
            /* Alternating Asymmetric Architectural Exhibition */
            <div className="space-y-16 md:space-y-24 lg:space-y-28">
              {filteredProjects.map((entry, idx) => {
                const { project, coverMedia } = entry;
                const specs = getVerifiedProjectSpecifications(project);
                const locationValue =
                  specs.find((s) => s.label === "Location")?.value ?? null;
                const isEven = idx % 2 === 0;
                const detailHref = isFixturePreview
                  ? `/projects/${project.slug}?__dev_fixture=phase3b`
                  : `/projects/${project.slug}`;

                return (
                  <article
                    key={project.id}
                    data-project-row={project.slug}
                    className="miw-grid items-center gap-y-6 border-b border-[#151513]/12 pb-14 last:border-b-0 last:pb-0 md:gap-y-8 md:pb-20"
                  >
                    {/* Dominant Architectural Photograph */}
                    <div
                      className={cn(
                        "col-span-4 md:col-span-8 lg:col-span-7",
                        isEven ? "lg:order-1 lg:col-start-1" : "lg:order-2 lg:col-start-6"
                      )}
                    >
                      <Link
                        href={detailHref}
                        className="group relative block aspect-[4/3] w-full overflow-hidden bg-[var(--miw-mineral)]"
                      >
                        {coverMedia?.media.src ? (
                          <Image
                            src={coverMedia.media.src}
                            alt={coverMedia.media.alt}
                            fill
                            priority={idx === 0}
                            sizes="(max-width: 767px) 92vw, (max-width: 1279px) 84vw, 56vw"
                            style={{ objectPosition: coverMedia.media.focalPoint }}
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                          />
                        ) : null}
                      </Link>
                    </div>

                    {/* Editorial Metadata & Summary */}
                    <div
                      className={cn(
                        "col-span-4 space-y-4 md:col-span-7 lg:col-span-4",
                        isEven ? "lg:order-2 lg:col-start-9" : "lg:order-1 lg:col-start-1"
                      )}
                    >
                      <div className="flex items-center gap-3 font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#57534C]">
                        <span className="tabular-nums">{String(idx + 1).padStart(2, "0")}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{formatProjectCategoryLabel(project.category)}</span>
                        {locationValue ? (
                          <>
                            <span aria-hidden="true">&middot;</span>
                            <span>{locationValue}</span>
                          </>
                        ) : null}
                      </div>

                      <h2 className="font-serif text-[clamp(1.95rem,3.4vw,3rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[var(--miw-ink)]">
                        <Link
                          href={detailHref}
                          className="transition-colors hover:text-[#35332F] focus-visible:underline"
                        >
                          {project.title}
                        </Link>
                      </h2>

                      <p className="miw-measure text-[15px] leading-[1.7] text-[#45413B]">
                        {project.shortDescription || project.summary}
                      </p>

                      {coverMedia?.caption ? (
                        <p className="text-[11px] leading-relaxed tracking-[0.04em] text-[#57534C]">
                          {coverMedia.caption}
                        </p>
                      ) : null}

                      <div className="pt-2">
                        <Link
                          href={detailHref}
                          className="inline-flex min-h-[44px] items-center gap-2 border-b border-[var(--miw-ink)] pb-1 text-xs font-medium uppercase tracking-[0.16em] text-[var(--miw-ink)] transition-colors hover:border-[#57534C] hover:text-[#35332F]"
                        >
                          Explore Project &rarr;
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 04 — Separate Conceptual Exhibition: Architectural Studies (#DDD8CF Mineral) */}
      <section
        aria-labelledby="architectural-studies-heading"
        className="border-t border-[#151513]/14 bg-[var(--miw-mineral)] py-16 text-[var(--miw-ink)] md:py-24"
      >
        <div className="miw-container space-y-12 md:space-y-14">
          <div className="miw-grid items-end gap-y-6 border-b border-[#151513]/14 pb-8">
            <div className="col-span-4 space-y-3 md:col-span-8 lg:col-span-7">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#48453E]">
                CONCEPTUAL INSPIRATION / ARCHIVE
              </p>
              <h2
                id="architectural-studies-heading"
                className="font-serif text-[clamp(2.25rem,4.5vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[var(--miw-ink)]"
              >
                Architectural <span className="italic">Studies</span>
              </h2>
            </div>

            <div className="col-span-4 space-y-2 md:col-span-7 lg:col-span-4 lg:col-start-9">
              <p className="miw-measure text-[14px] leading-[1.68] text-[#35332F] md:text-[15px]">
                {collectionDisclosure}
              </p>
              <p className="text-xs font-medium tracking-[0.04em] text-[#48453E]">
                Illustrative design concepts only — not completed client residences or commissions.
              </p>
            </div>
          </div>

          <div
            ref={studiesGridRef}
            className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-12"
          >
            {conceptualStudies.map(({ study, asset }, index) => {
              const spanClass =
                index === 0
                  ? "lg:col-span-7"
                  : index === 1
                    ? "lg:col-span-5"
                    : "lg:col-span-4";
              const desktopRatio = index < 2 ? "aspect-[4/3]" : "aspect-[4/3]";

              return (
                <article
                  key={study.id}
                  data-conceptual-study={study.slug}
                  className={cn("space-y-4", spanClass)}
                >
                  <div className={cn("relative w-full overflow-hidden bg-[#CFC9BE]", desktopRatio)}>
                    <Image
                      src={asset.src}
                      alt={asset.alt}
                      fill
                      sizes={
                        index < 2
                          ? "(max-width: 767px) 92vw, (max-width: 1279px) 46vw, 48vw"
                          : "(max-width: 767px) 92vw, (max-width: 1279px) 46vw, 31vw"
                      }
                      style={{ objectPosition: asset.desktopFocalPoint }}
                      className="object-cover"
                    />
                  </div>

                  <div className="space-y-1.5 border-t border-[#151513]/14 pt-3">
                    <div className="flex items-center justify-between gap-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#48453E]">
                      <span>
                        {study.studyNumber} &middot; {study.category}
                      </span>
                      <span>Conceptual Study</span>
                    </div>
                    <h3 className="font-serif text-2xl font-normal text-[var(--miw-ink)]">
                      {study.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#35332F]">{study.direction}</p>
                    <p className="text-[11px] text-[#48453E]">{study.disclosure}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#151513]/14 pt-6">
            <p className="text-sm text-[#35332F]">
              Looking for room-by-room inspiration before starting your interior plan?
            </p>
            <Link
              href="/designs"
              className="inline-flex min-h-[44px] items-center gap-2 border-b border-[var(--miw-ink)] pb-1 text-xs font-medium uppercase tracking-[0.15em] text-[var(--miw-ink)] hover:text-[#35332F]"
            >
              Visit Design Catalogue &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 05 — Closing Consultation Band (#151513 Architectural Ink) */}
      <section className="bg-[var(--miw-ink)] py-16 text-[var(--miw-ivory)] md:py-24">
        <div className="miw-container miw-grid items-end gap-y-8">
          <div className="col-span-4 space-y-4 md:col-span-8 lg:col-span-7">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#C7C0B3]">
              MAHESHWARI INTERIORS / HYDERABAD
            </p>
            <h2 className="font-serif text-[clamp(2.4rem,5vw,4.35rem)] font-normal leading-[1.02] tracking-[-0.025em] text-[#F5F3EE]">
              Your space.{" "}
              <span className="italic text-[#DDD8CF]">Your story.</span>
            </h2>
            <p className="miw-measure text-[15px] leading-[1.7] text-[#DDD8CF] md:text-base">
              Share your architectural plans, apartment timeline, or workspace goals for a personal
              consultation with our Hyderabad studio.
            </p>
          </div>

          <div className="col-span-4 flex flex-wrap gap-4 md:col-span-8 lg:col-span-5 lg:justify-end">
            <Link
              href="/consultation"
              className="inline-flex min-h-[44px] items-center border border-[#F5F3EE] bg-[#F5F3EE] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#151513] transition-colors hover:bg-transparent hover:text-[#F5F3EE]"
            >
              Begin your project &rarr;
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center border border-[#F5F3EE]/35 px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE]"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
