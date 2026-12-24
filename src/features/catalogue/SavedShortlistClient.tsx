"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import type { DesignItem, MediaAsset, RoomCategory } from "@content/types";
import {
  buildCatalogueConsultationHref,
  buildCatalogueConsultationMessage,
  buildQuickWhatsAppUrl,
} from "@features/consultation";
import { useSavedDesigns } from "./useSavedDesigns";

export interface SavedShortlistClientProps {
  publishedDesigns: DesignItem[];
  collections: RoomCategory[];
  mediaPool: MediaAsset[];
  whatsappDigits: string | null;
  siteUrl: string;
}

/**
 * Local Shortlist Moodboard (/saved).
 * Reads exclusively from miw:saved:v1 in browser localStorage, strips invalid or
 * unpublished design IDs cleanly, never causes hydration layout jumps, and lets users
 * share selected concepts deliberately through WhatsApp or /consultation.
 */
export function SavedShortlistClient({
  publishedDesigns,
  collections,
  mediaPool,
  whatsappDigits,
  siteUrl,
}: SavedShortlistClientProps) {
  const validIds = useMemo(() => publishedDesigns.map((d) => d.id), [publishedDesigns]);
  const { savedIds, isHydrated, removeSaved, clearSaved } = useSavedDesigns(validIds);

  const savedDesigns = useMemo(() => {
    const byId = new Map(publishedDesigns.map((d) => [d.id, d]));
    return savedIds.map((id) => byId.get(id)).filter((d): d is DesignItem => Boolean(d));
  }, [publishedDesigns, savedIds]);

  const mediaById = useMemo(() => new Map(mediaPool.map((m) => [m.id, m])), [mediaPool]);
  const collectionById = useMemo(() => new Map(collections.map((c) => [c.id, c])), [collections]);

  const consultationHref = useMemo(
    () => buildCatalogueConsultationHref(savedDesigns),
    [savedDesigns]
  );

  const waHref = useMemo(() => {
    if (savedDesigns.length === 0) return null;
    const message = buildCatalogueConsultationMessage({
      designs: savedDesigns,
      siteUrl,
    });
    return buildQuickWhatsAppUrl(whatsappDigits, message);
  }, [savedDesigns, siteUrl, whatsappDigits]);

  return (
    <div>
      {/* Opening Band */}
      <section className="bg-[var(--miw-ivory)] pt-12 pb-10 text-[var(--miw-ink)] md:pt-18 md:pb-14">
        <div className="miw-container space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#151513]/14 pb-4">
            <Link
              href="/designs"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-[#45413B] hover:text-[var(--miw-ink)]"
            >
              &larr; Continue exploring Showroom
            </Link>
            <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#45413B]">
              LOCAL SHORTLIST ({isHydrated ? savedDesigns.length : 0})
            </p>
          </div>

          <div className="miw-grid items-end gap-y-6">
            <div className="col-span-4 space-y-3 md:col-span-8 lg:col-span-7">
              <h1 className="font-serif text-[clamp(2.5rem,5.2vw,4.6rem)] font-normal leading-[1.01] tracking-[-0.025em]">
                Saved <span className="italic text-[#35332F]">Shortlist.</span>
              </h1>
              <p className="miw-measure text-[15px] leading-[1.7] text-[#35332F] md:text-base">
                Your saved showroom studies are stored privately inside this browser&mdash;no
                account required and nothing is shared until you choose to start a conversation.
              </p>
            </div>

            {isHydrated && savedDesigns.length > 0 ? (
              <div className="col-span-4 flex flex-wrap gap-3 md:col-span-8 lg:col-span-5 lg:justify-end">
                <button
                  type="button"
                  onClick={clearSaved}
                  className="inline-flex min-h-[44px] items-center border border-[#151513]/30 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ink)] hover:border-[var(--miw-ink)]"
                >
                  Clear shortlist
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Main Content Band with reserved min-height to prevent hydration layout shift */}
      <section className="min-h-[340px] bg-[var(--miw-ivory)] pb-16 text-[var(--miw-ink)] md:pb-24">
        <div className="miw-container space-y-12">
          {!isHydrated ? (
            <div className="border-y border-[#151513]/14 py-12 text-sm text-[#45413B]">
              Loading your saved showroom concepts...
            </div>
          ) : savedDesigns.length === 0 ? (
            /* Empty Shortlist State */
            <div
              data-empty-shortlist="true"
              className="miw-grid items-center gap-y-6 border-y border-[#151513]/14 py-10 md:py-14"
            >
              <div className="col-span-4 space-y-3 md:col-span-8 lg:col-span-7">
                <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#45413B]">
                  EMPTY SHORTLIST
                </p>
                <h2 className="font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] font-normal leading-[1.1]">
                  No architectural studies saved yet.
                </h2>
                <p className="miw-measure text-[15px] leading-[1.7] text-[#35332F]">
                  Browse our showroom collections and tap &ldquo;Save design&rdquo; on any concept
                  that resonates with your space. Your selections will remain ready here whenever you
                  return.
                </p>
              </div>

              <div className="col-span-4 flex flex-wrap gap-3 md:col-span-8 lg:col-span-5 lg:justify-end">
                <Link
                  href="/designs"
                  className="inline-flex min-h-[44px] items-center justify-center border border-[var(--miw-ink)] bg-[var(--miw-ink)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[var(--miw-ivory)] hover:bg-transparent hover:text-[var(--miw-ink)]"
                >
                  Continue exploring &rarr;
                </Link>
                <Link
                  href="/consultation"
                  className="inline-flex min-h-[44px] items-center justify-center border border-[#151513]/30 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[var(--miw-ink)] hover:border-[var(--miw-ink)]"
                >
                  Book consultation
                </Link>
              </div>
            </div>
          ) : (
            /* Populated Shortlist */
            <>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {savedDesigns.map((design) => {
                  const cover = design.coverMediaId
                    ? mediaById.get(design.coverMediaId) ?? null
                    : null;
                  const collection = collectionById.get(design.collectionId) ?? null;

                  return (
                    <article
                      key={design.id}
                      data-saved-card={design.slug}
                      className="flex flex-col justify-between space-y-4 border-b border-[#151513]/14 pb-6"
                    >
                      <div className="space-y-3">
                        <Link
                          href={`/designs/${design.slug}`}
                          className="group relative block aspect-[4/3] w-full overflow-hidden bg-[var(--miw-mineral)]"
                        >
                          {cover?.src ? (
                            <Image
                              src={cover.src}
                              alt={cover.alt}
                              fill
                              sizes="(max-width: 767px) 92vw, (max-width: 1279px) 44vw, 30vw"
                              style={{ objectPosition: cover.focalPoint }}
                              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                            />
                          ) : null}
                        </Link>
                        <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.14em] text-[#45413B]">
                          <span>{collection?.name ?? "Showroom Study"}</span>
                          <span>Conceptual Reference</span>
                        </div>
                        <h2 className="font-serif text-2xl font-normal text-[var(--miw-ink)]">
                          <Link href={`/designs/${design.slug}`} className="hover:underline">
                            {design.title}
                          </Link>
                        </h2>
                        <p className="text-sm leading-relaxed text-[#35332F]">
                          {design.shortDescription || design.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => removeSaved(design.id)}
                          aria-label={`Remove ${design.title} from shortlist`}
                          className="inline-flex min-h-[44px] items-center border border-[#151513]/30 px-4 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ink)] hover:border-[var(--miw-ink)]"
                        >
                          Remove
                        </button>
                        <Link
                          href={`/designs/${design.slug}`}
                          className="inline-flex min-h-[44px] items-center border-b border-[var(--miw-ink)] text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ink)]"
                        >
                          Explore &rarr;
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Deliberate Consultation Handoff Panel */}
              <div className="miw-grid items-center gap-y-6 border border-[#151513]/16 bg-[var(--miw-mineral)] p-7 md:p-10">
                <div className="col-span-4 space-y-2.5 md:col-span-8 lg:col-span-7">
                  <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#48453E]">
                    SHARE YOUR SHORTLIST
                  </p>
                  <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.1]">
                    Discuss these concepts with our studio.
                  </h2>
                  <p className="miw-measure text-sm leading-[1.7] text-[#2C2A27]">
                    Opening WhatsApp prepares a message with your {savedDesigns.length} selected{" "}
                    {savedDesigns.length === 1 ? "concept" : "concepts"} for your review before
                    sending&mdash;nothing is submitted automatically.
                  </p>
                </div>

                <div className="col-span-4 flex flex-wrap gap-3 md:col-span-8 lg:col-span-5 lg:justify-end">
                  {waHref ? (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center border border-[var(--miw-ink)] bg-[var(--miw-ink)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ivory)] hover:bg-transparent hover:text-[var(--miw-ink)]"
                    >
                      Share Shortlist on WhatsApp &rarr;
                    </a>
                  ) : null}
                  <Link
                    href={consultationHref}
                    className="inline-flex min-h-[44px] items-center justify-center border border-[#151513]/30 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ink)] hover:border-[var(--miw-ink)]"
                  >
                    Consultation Options
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
