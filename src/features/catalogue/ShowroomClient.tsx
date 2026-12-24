"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type {
  DesignItem,
  DesignStyle,
  MaterialSpec,
  MediaAsset,
  RoomCategory,
} from "@content/types";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import { MOTION_DURATION, MOTION_EASING, MOTION_STAGGER } from "@features/motion/tokens";
import { cn } from "@lib/cn";
import { SaveDesignButton } from "./SaveDesignButton";
import {
  DEFAULT_CATALOGUE_FILTERS,
  filterCatalogueDesigns,
  parseCatalogueFiltersFromSearchParams,
  serializeCatalogueFiltersToSearchParams,
  type CatalogueFilterState,
  type CatalogueSortMode,
} from "./discovery";
import {
  deriveAvailableFilterOptions,
  resolveCatalogueDesign,
  resolveCollectionCards,
} from "./showroomHelpers";
import { useSavedDesigns } from "./useSavedDesigns";

export interface ShowroomClientProps {
  collections: RoomCategory[];
  designs: DesignItem[];
  stylesPool: DesignStyle[];
  materialsPool: MaterialSpec[];
  mediaPool: MediaAsset[];
  entranceAsset: MediaAsset;
  initialFilters?: CatalogueFilterState;
}

/**
 * Curated Architectural Showroom (/designs).
 * Connects the Phase 4A deterministic discovery engine to an asymmetric editorial exhibition
 * synchronized cleanly with URL search parameters and miw:saved:v1 localStorage shortlist.
 */
export function ShowroomClient({
  collections,
  designs,
  stylesPool,
  materialsPool,
  mediaPool,
  entranceAsset,
  initialFilters = DEFAULT_CATALOGUE_FILTERS,
}: ShowroomClientProps) {
  const pathname = usePathname();
  const [filters, setFilters] = useState<CatalogueFilterState>(initialFilters);
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
  const [mobileDraft, setMobileDraft] = useState<CatalogueFilterState>(initialFilters);
  const [searchDraft, setSearchDraft] = useState(initialFilters.search);

  useEffect(() => {
    const onPopState = () => {
      const next = parseCatalogueFiltersFromSearchParams(
        new URLSearchParams(window.location.search),
        collections
      );
      setFilters(next);
      setSearchDraft(next.search);
      setMobileDraft(next);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [collections]);

  const rootRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const supportRef = useRef<HTMLDivElement>(null);
  const entranceMediaRef = useRef<HTMLDivElement>(null);
  const exhibitionGridRef = useRef<HTMLDivElement>(null);

  const validIds = useMemo(() => designs.map((d) => d.id), [designs]);
  const { savedIds, isHydrated, isSaved, toggleSaved } = useSavedDesigns(validIds);

  const collectionCards = useMemo(
    () => resolveCollectionCards(collections, designs, mediaPool),
    [collections, designs, mediaPool]
  );

  const availableOptions = useMemo(
    () => deriveAvailableFilterOptions(designs, stylesPool, materialsPool),
    [designs, stylesPool, materialsPool]
  );

  const filteredDesigns = useMemo(
    () => filterCatalogueDesigns(designs, filters, collections),
    [designs, filters, collections]
  );

  const resolvedDesigns = useMemo(
    () =>
      filteredDesigns.map((d) =>
        resolveCatalogueDesign(d, collections, stylesPool, materialsPool, mediaPool)
      ),
    [filteredDesigns, collections, stylesPool, materialsPool, mediaPool]
  );

  const activeCollection = useMemo(
    () => collections.find((c) => c.id === filters.collection) ?? null,
    [collections, filters.collection]
  );

  const activeCollectionCard = useMemo(
    () =>
      activeCollection
        ? collectionCards.find((card) => card.collection.id === activeCollection.id) ?? null
        : null,
    [activeCollection, collectionCards]
  );

  const commitFilters = useCallback(
    (next: Partial<CatalogueFilterState>, replaceUrl = false) => {
      const merged: CatalogueFilterState = {
        ...filters,
        ...next,
      };
      setFilters(merged);
      const params = serializeCatalogueFiltersToSearchParams(merged, collections);
      const qs = params.toString();
      const targetUrl = qs ? `${pathname}?${qs}` : pathname;
      if (typeof window !== "undefined") {
        if (replaceUrl) {
          window.history.replaceState(null, "", targetUrl);
        } else {
          window.history.pushState(null, "", targetUrl);
        }
      }
    },
    [collections, filters, pathname]
  );

  const resetAllFilters = useCallback(() => {
    setFilters(DEFAULT_CATALOGUE_FILTERS);
    setSearchDraft("");
    setMobileDraft(DEFAULT_CATALOGUE_FILTERS);
    setMobilePanelOpen(false);
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", pathname);
    }
  }, [pathname]);

  const handleCollectionSelect = useCallback(
    (collectionId: string | null) => {
      const nextCollection = filters.collection === collectionId ? null : collectionId;
      commitFilters({ collection: nextCollection });
      if (nextCollection && typeof document !== "undefined") {
        requestAnimationFrame(() => {
          document.getElementById("showroom-exhibition")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }
    },
    [commitFilters, filters.collection]
  );

  // Sync mobile draft when opening panel
  const openMobileFilters = useCallback(() => {
    setMobileDraft(filters);
    setMobilePanelOpen(true);
  }, [filters]);

  const applyMobileFilters = useCallback(() => {
    setSearchDraft(mobileDraft.search);
    commitFilters(mobileDraft);
    setMobilePanelOpen(false);
  }, [commitFilters, mobileDraft]);

  // Entrance animations (prefers-reduced-motion safe)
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
            { y: 14, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: MOTION_DURATION.reveal,
              delay: 0.12,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform",
            }
          );
        }

        if (entranceMediaRef.current) {
          gsap.fromTo(
            entranceMediaRef.current,
            { clipPath: "inset(6% 0% 0% 0%)", autoAlpha: 0.2 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              autoAlpha: 1,
              duration: 0.85,
              ease: MOTION_EASING.editorialOut,
              clearProps: "clipPath",
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  // Subtle filter result transition
  const filterKey = serializeCatalogueFiltersToSearchParams(filters, collections).toString();
  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!exhibitionGridRef.current) return;
        const cards = exhibitionGridRef.current.querySelectorAll("[data-showroom-card]");
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 12, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.26,
              stagger: 0.04,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform",
            }
          );
        }
      });
      return () => mm.revert();
    },
    { scope: exhibitionGridRef, dependencies: [filterKey] }
  );

  // Active chips list
  const activeChips: Array<{ key: string; label: string; onClear: () => void }> = [];
  if (activeCollection) {
    activeChips.push({
      key: "collection",
      label: `Collection: ${activeCollection.name}`,
      onClear: () => commitFilters({ collection: null }),
    });
  }
  if (filters.style) {
    const st = stylesPool.find((s) => s.id === filters.style);
    activeChips.push({
      key: "style",
      label: `Style: ${st?.name ?? filters.style}`,
      onClear: () => commitFilters({ style: null }),
    });
  }
  if (filters.material) {
    const mat = materialsPool.find((m) => m.id === filters.material);
    activeChips.push({
      key: "material",
      label: `Material: ${mat?.name ?? filters.material}`,
      onClear: () => commitFilters({ material: null }),
    });
  }
  if (filters.colour) {
    activeChips.push({
      key: "colour",
      label: `Colour: ${filters.colour}`,
      onClear: () => commitFilters({ colour: null }),
    });
  }
  if (filters.search.trim()) {
    activeChips.push({
      key: "search",
      label: `Search: "${filters.search.trim()}"`,
      onClear: () => {
        setSearchDraft("");
        commitFilters({ search: "" });
      },
    });
  }

  const activeFilterCount =
    Number(Boolean(filters.collection)) +
    Number(Boolean(filters.style)) +
    Number(Boolean(filters.material)) +
    Number(Boolean(filters.colour)) +
    Number(Boolean(filters.search.trim())) +
    Number(filters.sort !== "curated");

  const isSelectedCollectionEmpty =
    Boolean(activeCollectionCard) && activeCollectionCard!.designCount === 0;

  return (
    <div ref={rootRef}>
      {/* SECTION 01 — Compact Showroom Entrance (#F5F3EE Warm Ivory) */}
      <section className="bg-[var(--miw-ivory)] pt-6 pb-8 text-[var(--miw-ink)] md:pt-14 md:pb-14">
        <div className="miw-container space-y-5 md:space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#151513]/14 pb-3 md:pb-4">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#45413B]">
              THE SHOWROOM / MAHESHWARI INTERIORS
            </p>
            <Link
              href="/saved"
              className="inline-flex min-h-[44px] min-w-[148px] items-center justify-end gap-2 text-xs font-medium uppercase tracking-[0.15em] text-[var(--miw-ink)] underline decoration-[#A49B8C] underline-offset-4 hover:decoration-[var(--miw-ink)]"
            >
              <span>Saved Shortlist</span>
              <span className="tabular-nums">({isHydrated ? savedIds.length : 0})</span>
            </Link>
          </div>

          <div className="miw-grid items-center gap-y-5 md:gap-y-8">
            <div className="col-span-4 space-y-3.5 md:col-span-8 md:space-y-5 lg:col-span-6">
              <h1 className="font-serif text-[clamp(2.75rem,5.8vw,5.25rem)] font-normal leading-[0.98] tracking-[-0.025em] text-[var(--miw-ink)]">
                <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                  <span ref={line1Ref} className="block">
                    Discover your
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em] lg:pl-10">
                  <span ref={line2Ref} className="block italic text-[#35332F]">
                    possibilities.
                  </span>
                </span>
              </h1>

              <div ref={supportRef} className="space-y-3 pt-0.5 md:pt-1">
                <p className="miw-measure text-[15px] leading-[1.68] text-[#35332F] md:text-base md:leading-[1.7]">
                  Explore thoughtfully curated interior concepts, architectural details and material
                  expressions to discover what feels right for your space.
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-0.5">
                  <a
                    href="#collections-heading"
                    className="inline-flex min-h-[44px] items-center border-b border-[var(--miw-ink)] text-xs font-medium uppercase tracking-[0.15em] text-[var(--miw-ink)] hover:text-[#35332F]"
                  >
                    Browse 8 collections &darr;
                  </a>
                  <a
                    href="#showroom-exhibition"
                    className="inline-flex min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.15em] text-[#45413B] hover:text-[var(--miw-ink)]"
                  >
                    Jump to concepts
                  </a>
                </div>
              </div>
            </div>

            {entranceAsset.src ? (
              <div
                ref={entranceMediaRef}
                className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8"
              >
                <figure className="space-y-2">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--miw-mineral)]">
                    <Image
                      src={entranceAsset.src}
                      alt={entranceAsset.alt}
                      fill
                      priority
                      sizes="(max-width: 767px) 92vw, (max-width: 1279px) 84vw, 40vw"
                      style={{ objectPosition: entranceAsset.focalPoint }}
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-xs text-[#45413B]">
                    Conceptual light &amp; material study — architectural reference.
                  </figcaption>
                </figure>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* SECTION 02 — Eight-Collection Editorial Navigator (#DDD8CF Mineral) */}
      <section
        aria-labelledby="collections-heading"
        className="border-y border-[#151513]/14 bg-[var(--miw-mineral)] py-12 text-[var(--miw-ink)] md:py-16"
      >
        <div className="miw-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#151513]/14 pb-5">
            <div className="space-y-1.5">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#48453E]">
                01 / CURATED COLLECTIONS
              </p>
              <h2
                id="collections-heading"
                className="font-serif text-[clamp(1.85rem,3.4vw,2.85rem)] font-normal leading-[1.08]"
              >
                Browse by <span className="italic">architectural focus.</span>
              </h2>
            </div>

            {filters.collection ? (
              <button
                type="button"
                onClick={() => commitFilters({ collection: null })}
                className="inline-flex min-h-[44px] items-center border-b border-[var(--miw-ink)] text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ink)] hover:text-[#35332F]"
              >
                View all eight collections
              </button>
            ) : (
              <p className="text-xs text-[#35332F]">Select a collection to refine concepts below</p>
            )}
          </div>

          <div
            role="group"
            aria-label="Architectural showroom collections"
            className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4 lg:gap-6"
          >
            {collectionCards.map(({ collection, coverMedia, designCount }) => {
              const isSelected = filters.collection === collection.id;
              return (
                <button
                  key={collection.id}
                  type="button"
                  data-collection-card={collection.slug}
                  aria-pressed={isSelected}
                  onClick={() => handleCollectionSelect(collection.id)}
                  className={cn(
                    "group flex h-full min-h-[44px] flex-col border text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--miw-ink)]",
                    isSelected
                      ? "border-[var(--miw-ink)] bg-[#F5F3EE] ring-1 ring-[var(--miw-ink)]"
                      : "border-[#151513]/18 bg-[#EAE6DE]/75 hover:border-[var(--miw-ink)] hover:bg-[#F5F3EE]"
                  )}
                >
                  {coverMedia?.src ? (
                    <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#CFC9BE]">
                      <Image
                        src={coverMedia.src}
                        alt={coverMedia.alt}
                        fill
                        sizes="(max-width: 767px) 44vw, 22vw"
                        style={{ objectPosition: coverMedia.focalPoint }}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    /* Consistent 4:3 typographic fallback tile matching photo height */
                    <div
                      data-missing-collection-tile={collection.slug}
                      className="flex aspect-[4/3] w-full shrink-0 flex-col justify-between bg-[#35332F] p-4 text-[#F5F3EE]"
                    >
                      <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#C7C0B3] tabular-nums">
                        {String(collection.displayOrder).padStart(2, "0")} &middot;{" "}
                        {collection.collectionTitle}
                      </span>
                      <span className="font-serif text-lg italic leading-snug text-[#DDD8CF] sm:text-xl">
                        Concepts being curated
                      </span>
                    </div>
                  )}

                  <div className="flex w-full flex-1 flex-col justify-between gap-2 p-3.5 sm:p-4">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#48453E]">
                      <span className="tabular-nums">
                        {String(collection.displayOrder).padStart(2, "0")}
                      </span>
                      <span>
                        {isSelected
                          ? "Selected"
                          : designCount > 0
                            ? `${designCount} ${designCount === 1 ? "study" : "studies"}`
                            : "On consultation"}
                      </span>
                    </div>
                    <p className="font-serif text-lg leading-tight text-[var(--miw-ink)] sm:text-2xl">
                      {collection.name}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03 — Discovery Controls & Curated Exhibition (#F5F3EE Warm Ivory) */}
      <section
        id="showroom-exhibition"
        className="bg-[var(--miw-ivory)] py-12 text-[var(--miw-ink)] md:py-16"
      >
        <div className="miw-container space-y-10">
          {/* Desktop Discovery Bar (Collection + Keyword + Style + Material + Colour + Sort) */}
          <div className="hidden border-y border-[#151513]/14 py-5 lg:block">
            <div className="grid grid-cols-[minmax(210px,1.4fr)_repeat(5,minmax(0,1fr))] items-end gap-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="showroom-search-desktop"
                  className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#45413B]"
                >
                  Keyword Search
                </label>
                <div className="flex items-center border border-[#151513]/25 bg-transparent focus-within:border-[var(--miw-ink)]">
                  <input
                    id="showroom-search-desktop"
                    type="search"
                    value={searchDraft}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSearchDraft(val);
                      commitFilters({ search: val }, true);
                    }}
                    placeholder="Search oak, stone, bronze..."
                    className="min-h-[44px] w-full bg-transparent px-3 text-sm text-[var(--miw-ink)] placeholder:text-[#57554E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="showroom-collection-desktop"
                  className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#45413B]"
                >
                  Collection
                </label>
                <select
                  id="showroom-collection-desktop"
                  value={filters.collection ?? ""}
                  onChange={(e) => commitFilters({ collection: e.target.value || null })}
                  className="min-h-[44px] w-full border border-[#151513]/25 bg-[var(--miw-ivory)] px-2.5 text-sm text-[var(--miw-ink)]"
                >
                  <option value="">All collections</option>
                  {collections.map((col) => (
                    <option key={col.id} value={col.id}>
                      {col.name}
                    </option>
                  ))}
                </select>
              </div>

              {availableOptions.styles.length > 0 ? (
                <div className="space-y-1.5">
                  <label
                    htmlFor="showroom-style-desktop"
                    className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#45413B]"
                  >
                    Style
                  </label>
                  <select
                    id="showroom-style-desktop"
                    value={filters.style ?? ""}
                    onChange={(e) => commitFilters({ style: e.target.value || null })}
                    className="min-h-[44px] w-full border border-[#151513]/25 bg-[var(--miw-ivory)] px-2.5 text-sm text-[var(--miw-ink)]"
                  >
                    <option value="">All styles</option>
                    {availableOptions.styles.map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.name}
                      </option>
                    ))}
                  </select>
                </div>
              ) : null}

              {availableOptions.materials.length > 0 ? (
                <div className="space-y-1.5">
                  <label
                    htmlFor="showroom-material-desktop"
                    className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#45413B]"
                  >
                    Material
                  </label>
                  <select
                    id="showroom-material-desktop"
                    value={filters.material ?? ""}
                    onChange={(e) => commitFilters({ material: e.target.value || null })}
                    className="min-h-[44px] w-full border border-[#151513]/25 bg-[var(--miw-ivory)] px-2.5 text-sm text-[var(--miw-ink)]"
                  >
                    <option value="">All materials</option>
                    {availableOptions.materials.map((mat) => (
                      <option key={mat.id} value={mat.id}>
                        {mat.name}
                      </option>
                    ))}
                  </select>
                </div>
              ) : null}

              {availableOptions.colours.length > 0 ? (
                <div className="space-y-1.5">
                  <label
                    htmlFor="showroom-colour-desktop"
                    className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#45413B]"
                  >
                    Colour Tone
                  </label>
                  <select
                    id="showroom-colour-desktop"
                    value={filters.colour ?? ""}
                    onChange={(e) => commitFilters({ colour: e.target.value || null })}
                    className="min-h-[44px] w-full border border-[#151513]/25 bg-[var(--miw-ivory)] px-2.5 text-sm text-[var(--miw-ink)]"
                  >
                    <option value="">All colours</option>
                    {availableOptions.colours.map((col) => (
                      <option key={col} value={col}>
                        {col}
                      </option>
                    ))}
                  </select>
                </div>
              ) : null}

              <div className="space-y-1.5">
                <label
                  htmlFor="showroom-sort-desktop"
                  className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#45413B]"
                >
                  Sort
                </label>
                <select
                  id="showroom-sort-desktop"
                  value={filters.sort}
                  onChange={(e) =>
                    commitFilters({ sort: e.target.value as CatalogueSortMode })
                  }
                  className="min-h-[44px] w-full border border-[#151513]/25 bg-[var(--miw-ivory)] px-2.5 text-sm text-[var(--miw-ink)]"
                >
                  <option value="curated">Curated Order</option>
                  <option value="featured">Featured First</option>
                  <option value="title-asc">Title (A–Z)</option>
                  <option value="collection">By Collection</option>
                </select>
              </div>
            </div>
          </div>

          {/* Mobile Search + Filter Panel Toggle */}
          <div className="space-y-4 border-y border-[#151513]/14 py-4 lg:hidden">
            <div className="flex items-stretch gap-2.5">
              <label htmlFor="showroom-search-mobile" className="sr-only">
                Search showroom designs
              </label>
              <input
                id="showroom-search-mobile"
                type="search"
                value={searchDraft}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchDraft(val);
                  commitFilters({ search: val }, true);
                }}
                placeholder="Search materials, concepts..."
                className="min-h-[44px] flex-1 border border-[#151513]/25 bg-transparent px-3.5 text-sm text-[var(--miw-ink)] placeholder:text-[#57554E]"
              />

              <button
                type="button"
                aria-expanded={mobilePanelOpen}
                aria-controls="mobile-showroom-filters"
                onClick={() => (mobilePanelOpen ? setMobilePanelOpen(false) : openMobileFilters())}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--miw-ink)] px-4 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ink)]"
              >
                <span>Filters</span>
                {activeFilterCount > 0 ? (
                  <span className="tabular-nums">({activeFilterCount})</span>
                ) : null}
              </button>
            </div>

            {mobilePanelOpen ? (
              <div
                id="mobile-showroom-filters"
                role="region"
                aria-label="Mobile catalogue filters"
                className="space-y-4 border border-[#151513]/18 bg-[#EAE6DE] p-4"
              >
                <div className="space-y-1.5">
                  <label
                    htmlFor="mobile-filter-collection"
                    className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#45413B]"
                  >
                    Collection
                  </label>
                  <select
                    id="mobile-filter-collection"
                    value={mobileDraft.collection ?? ""}
                    onChange={(e) =>
                      setMobileDraft((prev) => ({ ...prev, collection: e.target.value || null }))
                    }
                    className="min-h-[44px] w-full border border-[#151513]/25 bg-[var(--miw-ivory)] px-3 text-sm"
                  >
                    <option value="">All collections</option>
                    {collections.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                {availableOptions.styles.length > 0 ? (
                  <div className="space-y-1.5">
                    <label
                      htmlFor="mobile-filter-style"
                      className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#45413B]"
                    >
                      Style
                    </label>
                    <select
                      id="mobile-filter-style"
                      value={mobileDraft.style ?? ""}
                      onChange={(e) =>
                        setMobileDraft((prev) => ({ ...prev, style: e.target.value || null }))
                      }
                      className="min-h-[44px] w-full border border-[#151513]/25 bg-[var(--miw-ivory)] px-3 text-sm"
                    >
                      <option value="">All styles</option>
                      {availableOptions.styles.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : null}

                {availableOptions.materials.length > 0 ? (
                  <div className="space-y-1.5">
                    <label
                      htmlFor="mobile-filter-material"
                      className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#45413B]"
                    >
                      Material
                    </label>
                    <select
                      id="mobile-filter-material"
                      value={mobileDraft.material ?? ""}
                      onChange={(e) =>
                        setMobileDraft((prev) => ({ ...prev, material: e.target.value || null }))
                      }
                      className="min-h-[44px] w-full border border-[#151513]/25 bg-[var(--miw-ivory)] px-3 text-sm"
                    >
                      <option value="">All materials</option>
                      {availableOptions.materials.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : null}

                {availableOptions.colours.length > 0 ? (
                  <div className="space-y-1.5">
                    <label
                      htmlFor="mobile-filter-colour"
                      className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#45413B]"
                    >
                      Colour Tone
                    </label>
                    <select
                      id="mobile-filter-colour"
                      value={mobileDraft.colour ?? ""}
                      onChange={(e) =>
                        setMobileDraft((prev) => ({ ...prev, colour: e.target.value || null }))
                      }
                      className="min-h-[44px] w-full border border-[#151513]/25 bg-[var(--miw-ivory)] px-3 text-sm"
                    >
                      <option value="">All colours</option>
                      {availableOptions.colours.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : null}

                <div className="space-y-1.5">
                  <label
                    htmlFor="mobile-filter-sort"
                    className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#45413B]"
                  >
                    Sort
                  </label>
                  <select
                    id="mobile-filter-sort"
                    value={mobileDraft.sort}
                    onChange={(e) =>
                      setMobileDraft((prev) => ({
                        ...prev,
                        sort: e.target.value as CatalogueSortMode,
                      }))
                    }
                    className="min-h-[44px] w-full border border-[#151513]/25 bg-[var(--miw-ivory)] px-3 text-sm"
                  >
                    <option value="curated">Curated Order</option>
                    <option value="featured">Featured First</option>
                    <option value="title-asc">Title (A–Z)</option>
                    <option value="collection">By Collection</option>
                  </select>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={applyMobileFilters}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center border border-[var(--miw-ink)] bg-[var(--miw-ink)] px-4 text-xs font-medium uppercase tracking-[0.15em] text-[var(--miw-ivory)]"
                  >
                    Apply filters
                  </button>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="inline-flex min-h-[44px] items-center justify-center border border-[#151513]/30 px-4 text-xs font-medium uppercase tracking-[0.15em] text-[var(--miw-ink)]"
                  >
                    Reset
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          {/* Result Count + Active Filter Indicators */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p
              aria-live="polite"
              className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#45413B]"
            >
              Showing {resolvedDesigns.length}{" "}
              {resolvedDesigns.length === 1 ? "conceptual design" : "conceptual designs"}
            </p>

            {activeChips.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onClear}
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#151513]/25 bg-[#EAE6DE] px-3 py-1 text-xs text-[var(--miw-ink)] hover:border-[var(--miw-ink)]"
                  >
                    <span>{chip.label}</span>
                    <span aria-hidden="true">&times;</span>
                    <span className="sr-only">Remove filter</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex min-h-[38px] items-center px-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ink)] underline underline-offset-4"
                >
                  Reset all
                </button>
              </div>
            ) : null}
          </div>

          {/* Exhibition Output vs Honest Empty Collection / No-Result States */}
          <div ref={exhibitionGridRef}>
            {isSelectedCollectionEmpty && !filters.search.trim() ? (
              /* Dedicated Honest Collection Availability State (e.g. Home theatres, Main doors, TV cabinets) */
              <div
                data-empty-collection={activeCollection?.slug}
                className="miw-grid items-center gap-y-6 border-y border-[#151513]/14 py-10 md:py-14"
              >
                <div className="col-span-4 space-y-3 md:col-span-8 lg:col-span-7">
                  <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#45413B]">
                    {String(activeCollection?.displayOrder ?? "").padStart(2, "0")} /{" "}
                    {activeCollection?.name}
                  </p>
                  <h3 className="font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] font-normal leading-[1.1] text-[var(--miw-ink)]">
                    Our {activeCollection?.name.toLowerCase()} concepts are being curated.
                  </h3>
                  <p className="miw-measure text-[15px] leading-[1.72] text-[#35332F]">
                    {activeCollection?.summary} Visual concepts for this collection are currently
                    being curated. Share your spatial dimensions or architectural plan with our
                    Hyderabad team for tailored joinery and material recommendations.
                  </p>
                </div>

                <div className="col-span-4 flex flex-wrap gap-3 md:col-span-8 lg:col-span-5 lg:justify-end">
                  <Link
                    href={`/consultation?collection=${encodeURIComponent(activeCollection?.slug ?? "")}`}
                    className="inline-flex min-h-[44px] items-center justify-center border border-[var(--miw-ink)] bg-[var(--miw-ink)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ivory)] transition-colors hover:bg-transparent hover:text-[var(--miw-ink)]"
                  >
                    Consult on {activeCollection?.name} &rarr;
                  </Link>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="inline-flex min-h-[44px] items-center justify-center border border-[#151513]/30 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ink)] hover:border-[var(--miw-ink)]"
                  >
                    View all collections
                  </button>
                </div>
              </div>
            ) : resolvedDesigns.length === 0 ? (
              /* Helpful Search / Filter No-Results State */
              <div
                data-showroom-no-results="true"
                className="miw-grid items-center gap-y-6 border-y border-[#151513]/14 py-10 md:py-14"
              >
                <div className="col-span-4 space-y-2.5 md:col-span-8 lg:col-span-7">
                  <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#45413B]">
                    NO MATCHING STUDIES
                  </p>
                  <h3 className="font-serif text-[clamp(1.75rem,3vw,2.45rem)] font-normal leading-[1.12]">
                    No conceptual designs match your current filters.
                  </h3>
                  <p className="miw-measure text-[15px] leading-[1.7] text-[#35332F]">
                    Try clearing one or more active filters, searching by a broader material keyword,
                    or browsing our complete curated collection.
                  </p>
                </div>

                <div className="col-span-4 flex flex-wrap gap-3 md:col-span-8 lg:col-span-5 lg:justify-end">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="inline-flex min-h-[44px] items-center justify-center border border-[var(--miw-ink)] bg-[var(--miw-ink)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ivory)] hover:bg-transparent hover:text-[var(--miw-ink)]"
                  >
                    Reset all filters
                  </button>
                  <Link
                    href="/consultation"
                    className="inline-flex min-h-[44px] items-center justify-center border border-[#151513]/30 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ink)] hover:border-[var(--miw-ink)]"
                  >
                    Discuss bespoke brief
                  </Link>
                </div>
              </div>
            ) : (
              /* Asymmetric Architectural Design Exhibition Grid */
              <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-12 md:gap-y-16">
                {resolvedDesigns.map((entry, idx) => {
                  const { design, collection, coverMedia, materials, styles } = entry;
                  const colSpan =
                    idx % 4 === 0
                      ? "md:col-span-7"
                      : idx % 4 === 1
                        ? "md:col-span-5"
                        : "md:col-span-6";
                  const saved = isSaved(design.id);

                  return (
                    <article
                      key={design.id}
                      data-showroom-card={design.slug}
                      className={cn("flex flex-col justify-between space-y-5 border-b border-[#151513]/12 pb-8", colSpan)}
                    >
                      <div className="space-y-4">
                        <Link
                          href={`/designs/${design.slug}`}
                          className="group relative block aspect-[4/3] w-full overflow-hidden bg-[var(--miw-mineral)]"
                        >
                          {coverMedia?.media.src ? (
                            <Image
                              src={coverMedia.media.src}
                              alt={coverMedia.media.alt}
                              fill
                              sizes={
                                idx % 4 === 0
                                  ? "(max-width: 767px) 92vw, 55vw"
                                  : "(max-width: 767px) 92vw, 44vw"
                              }
                              style={{ objectPosition: coverMedia.media.focalPoint }}
                              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                            />
                          ) : null}
                        </Link>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#45413B]">
                          <span>{collection?.name ?? "Showroom Study"}</span>
                          <span>Conceptual Reference</span>
                        </div>

                        <div className="space-y-2">
                          <h3 className="font-serif text-[clamp(1.65rem,2.6vw,2.25rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[var(--miw-ink)]">
                            <Link href={`/designs/${design.slug}`} className="hover:underline">
                              {design.title}
                            </Link>
                          </h3>
                          <p className="miw-measure text-sm leading-[1.7] text-[#35332F] sm:text-[15px]">
                            {design.shortDescription || design.summary}
                          </p>
                        </div>

                        {(materials.length > 0 || styles.length > 0) ? (
                          <p className="text-xs leading-relaxed text-[#45413B]">
                            {[...styles.map((s) => s.name), ...materials.map((m) => m.name)].join(
                              " · "
                            )}
                          </p>
                        ) : null}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <SaveDesignButton
                          designId={design.id}
                          designTitle={design.title}
                          saved={saved}
                          onToggle={toggleSaved}
                        />
                        <Link
                          href={`/designs/${design.slug}`}
                          className="inline-flex min-h-[44px] items-center gap-2 border-b border-[var(--miw-ink)] pb-0.5 text-xs font-medium uppercase tracking-[0.15em] text-[var(--miw-ink)] hover:text-[#35332F]"
                        >
                          Explore design &rarr;
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 04 — Consultation Closing Band (#151513 Architectural Ink) */}
      <section className="bg-[var(--miw-ink)] py-16 text-[var(--miw-ivory)] md:py-22">
        <div className="miw-container miw-grid items-end gap-y-8">
          <div className="col-span-4 space-y-4 md:col-span-8 lg:col-span-7">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#C7C0B3]">
              SHORTLIST &amp; PERSONAL CONSULTATION
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4.6vw,3.9rem)] font-normal leading-[1.03] tracking-[-0.02em]">
              Carry your inspiration{" "}
              <span className="italic text-[#DDD8CF]">into conversation.</span>
            </h2>
            <p className="miw-measure text-[15px] leading-[1.7] text-[#DDD8CF]">
              Review your saved architectural studies together on your shortlist page or connect with
              our Hyderabad studio to adapt finishes and proportions for your home or workspace.
            </p>
          </div>

          <div className="col-span-4 flex flex-wrap gap-4 md:col-span-8 lg:col-span-5 lg:justify-end">
            <Link
              href="/saved"
              className="inline-flex min-h-[44px] items-center border border-[#F5F3EE] bg-[#F5F3EE] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#151513] transition-colors hover:bg-transparent hover:text-[#F5F3EE]"
            >
              View Saved Shortlist ({isHydrated ? savedIds.length : 0})
            </Link>
            <Link
              href="/consultation"
              className="inline-flex min-h-[44px] items-center border border-[#F5F3EE]/35 px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE]"
            >
              Book consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
