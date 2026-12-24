"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useMemo, useRef, useState } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import { MOTION_DURATION, MOTION_EASING } from "@features/motion/tokens";
import { buildCatalogueConsultationMessage, buildQuickWhatsAppUrl } from "@features/consultation";
import { GalleryLightboxModal, type ResolvedPortfolioMedia } from "@features/portfolio";
import { cn } from "@lib/cn";
import { SaveDesignButton } from "./SaveDesignButton";
import type { ResolvedCatalogueDesign } from "./showroomHelpers";
import { useSavedDesigns } from "./useSavedDesigns";

export interface DesignDetailClientProps {
  resolved: ResolvedCatalogueDesign;
  related: ResolvedCatalogueDesign[];
  allPublishedIds: string[];
  whatsappDigits: string | null;
  siteUrl: string;
}

/**
 * Individual Architectural Showroom Concept page (/designs/[slug]).
 * Reuses the accessible GalleryLightboxModal and miw:saved:v1 localStorage shortlist,
 * cleanly hiding optional material/gallery/related blocks when data is absent.
 */
export function DesignDetailClient({
  resolved,
  related,
  allPublishedIds,
  whatsappDigits,
  siteUrl,
}: DesignDetailClientProps) {
  const { design, collection, coverMedia, galleryMedia, materials, styles } = resolved;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const { isSaved, toggleSaved } = useSavedDesigns(allPublishedIds);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const lightboxItems: ResolvedPortfolioMedia[] = useMemo(
    () =>
      galleryMedia.map((entry) => ({
        media: entry.media,
        caption: entry.caption,
      })),
    [galleryMedia]
  );

  const consultationPageHref = `/consultation?design=${encodeURIComponent(design.slug)}`;
  const waHref = useMemo(() => {
    const msg = buildCatalogueConsultationMessage({
      designs: [design],
      publicOrigin: siteUrl || null,
    });
    return buildQuickWhatsAppUrl(whatsappDigits, msg);
  }, [design, siteUrl, whatsappDigits]);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const blocks = rootRef.current?.querySelectorAll("[data-design-reveal]");
        if (!blocks || blocks.length === 0) return;
        blocks.forEach((block) => {
          gsap.fromTo(
            block,
            { y: 18, autoAlpha: 0 },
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

  const saved = isSaved(design.id);

  return (
    <div ref={rootRef}>
      {/* SECTION 01 — Editorial Design Introduction & Architectural Cover (#F5F3EE) */}
      <section className="bg-[var(--miw-ivory)] pt-12 pb-12 text-[var(--miw-ink)] md:pt-18 md:pb-18">
        <div className="miw-container space-y-8 md:space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#151513]/14 pb-4">
            <Link
              href={collection ? `/designs?collection=${collection.slug}` : "/designs"}
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-[#45413B] hover:text-[var(--miw-ink)]"
            >
              &larr; {collection ? collection.name : "All Showroom Concepts"}
            </Link>
            <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#45413B]">
              {collection ? `${collection.name} · ` : ""}Conceptual Reference
            </p>
          </div>

          <div className="miw-grid items-end gap-y-6">
            <div className="col-span-4 space-y-4 md:col-span-8 lg:col-span-7">
              <h1 className="font-serif text-[clamp(2.4rem,5.2vw,4.5rem)] font-normal leading-[1.03] tracking-[-0.025em] text-[var(--miw-ink)]">
                {design.title}
              </h1>
              <p className="miw-measure text-[15px] leading-[1.7] text-[#35332F] md:text-base">
                {design.shortDescription || design.summary}
              </p>
            </div>

            <div className="col-span-4 flex flex-wrap gap-3 md:col-span-8 lg:col-span-5 lg:justify-end">
              <SaveDesignButton
                designId={design.id}
                designTitle={design.title}
                saved={saved}
                onToggle={toggleSaved}
                variant="ink"
              />
              <Link
                href="/saved"
                className="inline-flex min-h-[44px] items-center border border-[#151513]/30 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ink)] hover:border-[var(--miw-ink)]"
              >
                Shortlist
              </Link>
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
                <figcaption className="text-xs text-[#45413B]">{coverMedia.caption}</figcaption>
              ) : null}
            </figure>
          ) : null}
        </div>
      </section>

      {/* SECTION 02 — Design Concept, Material & Colour Characteristics (#DDD8CF Mineral) */}
      <section className="border-y border-[#151513]/14 bg-[var(--miw-mineral)] py-14 text-[var(--miw-ink)] md:py-20">
        <div data-design-reveal className="miw-container miw-grid items-start gap-y-10">
          <div className="col-span-4 space-y-4 md:col-span-8 lg:col-span-6">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#48453E]">
              ARCHITECTURAL CONCEPT
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] font-normal leading-[1.12]">
              Material balance &amp; spatial expression.
            </h2>
            <p className="miw-measure text-[15px] leading-[1.75] text-[#2C2A27] md:text-base">
              {design.detailedDescription}
            </p>
            <p className="pt-2 text-xs text-[#48453E]">
              Conceptual showroom reference — material finishes and dimensions are tailored during
              consultation rather than offered as off-the-shelf SKUs.
            </p>
          </div>

          <div className="col-span-4 space-y-8 md:col-span-8 lg:col-span-5 lg:col-start-8">
            {design.colourPaletteTags.length > 0 || design.palette.length > 0 ? (
              <div className="space-y-3 border-t border-[#151513]/18 pt-4">
                <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#48453E]">
                  Colour Direction
                </p>
                <div className="flex flex-wrap gap-4">
                  {design.palette.map((hex, index) => {
                    const label = design.colourPaletteTags[index] ?? hex;
                    return (
                      <div key={`${hex}-${index}`} className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="inline-block h-6 w-6 border border-[#151513]/25"
                          style={{ backgroundColor: hex }}
                        />
                        <span className="text-xs font-medium text-[var(--miw-ink)]">{label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {materials.length > 0 ? (
              <div className="space-y-3 border-t border-[#151513]/18 pt-4">
                <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#48453E]">
                  Referenced Finishes
                </p>
                <dl className="space-y-3">
                  {materials.map((mat) => (
                    <div key={mat.id} className="space-y-0.5">
                      <dt className="font-serif text-xl text-[var(--miw-ink)]">{mat.name}</dt>
                      <dd className="text-xs text-[#35332F]">{mat.finish}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}

            {styles.length > 0 ? (
              <div className="space-y-2 border-t border-[#151513]/18 pt-4">
                <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#48453E]">
                  Design Direction
                </p>
                <p className="text-sm text-[#2C2A27]">
                  {styles.map((s) => s.name).join(" · ")}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* SECTION 03 — Additional Gallery Imagery (Conditional, Lightbox-Enabled) */}
      {galleryMedia.length > 0 ? (
        <section className="bg-[var(--miw-ivory)] py-14 text-[var(--miw-ink)] md:py-20">
          <div data-design-reveal className="miw-container space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#151513]/14 pb-5">
              <div className="space-y-1.5">
                <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#45413B]">
                  VISUAL SEQUENCE
                </p>
                <h2 className="font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] font-normal leading-[1.1]">
                  Architectural perspectives.
                </h2>
              </div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#45413B]">
                Select any study to inspect fullscreen
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
              {galleryMedia.map((item, idx) => {
                // Keep smaller detail crops (< 800px) in restrained columns so nothing stretches
                const isDetailCrop = item.media.width < 800;
                const colClass = isDetailCrop
                  ? "md:col-span-5"
                  : idx === 0
                    ? "md:col-span-7"
                    : "md:col-span-5";
                return (
                  <figure key={`${item.media.id}-${idx}`} className={cn("space-y-2.5", colClass)}>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Inspect gallery image ${idx + 1} of ${galleryMedia.length}: ${item.media.alt}`}
                      className="group relative block aspect-[4/3] w-full overflow-hidden bg-[var(--miw-mineral)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--miw-ink)]"
                    >
                      {item.media.src ? (
                        <Image
                          src={item.media.src}
                          alt={item.media.alt}
                          fill
                          sizes="(max-width: 767px) 92vw, 48vw"
                          style={{ objectPosition: item.media.focalPoint }}
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      ) : null}
                    </button>
                    {item.caption ? (
                      <figcaption className="text-xs text-[#45413B]">{item.caption}</figcaption>
                    ) : null}
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* SECTION 04 — Deterministic Related Design Recommendations (Conditional) */}
      {related.length > 0 ? (
        <section className="border-t border-[#151513]/14 bg-[var(--miw-mineral)] py-14 text-[var(--miw-ink)] md:py-20">
          <div data-design-reveal className="miw-container space-y-8">
            <div className="space-y-1.5 border-b border-[#151513]/14 pb-5">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#48453E]">
                RELATED SHOWROOM CONCEPTS
              </p>
              <h2 className="font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] font-normal leading-[1.1]">
                Continue exploring.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {related.map((entry) => (
                <article key={entry.design.id} className="flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <Link
                      href={`/designs/${entry.design.slug}`}
                      className="group relative block aspect-[4/3] w-full overflow-hidden bg-[#CFC9BE]"
                    >
                      {entry.coverMedia?.media.src ? (
                        <Image
                          src={entry.coverMedia.media.src}
                          alt={entry.coverMedia.media.alt}
                          fill
                          sizes="(max-width: 767px) 92vw, 30vw"
                          style={{ objectPosition: entry.coverMedia.media.focalPoint }}
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                        />
                      ) : null}
                    </Link>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#48453E]">
                      {entry.collection?.name ?? "Showroom Study"}
                    </p>
                    <h3 className="font-serif text-2xl font-normal text-[var(--miw-ink)]">
                      <Link href={`/designs/${entry.design.slug}`} className="hover:underline">
                        {entry.design.title}
                      </Link>
                    </h3>
                    <p className="text-sm leading-relaxed text-[#35332F]">
                      {entry.design.shortDescription || entry.design.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* SECTION 05 — Consultation Handoff (#151513 Architectural Ink) */}
      <section className="bg-[var(--miw-ink)] py-16 text-[var(--miw-ivory)] md:py-22">
        <div className="miw-container miw-grid items-end gap-y-8">
          <div className="col-span-4 space-y-4 md:col-span-8 lg:col-span-7">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#C7C0B3]">
              CONSULTATION HANDOFF
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4.6vw,3.9rem)] font-normal leading-[1.03] tracking-[-0.02em]">
              Envision this <span className="italic text-[#DDD8CF]">in your space.</span>
            </h2>
            <p className="miw-measure text-[15px] leading-[1.7] text-[#DDD8CF]">
              Share &ldquo;{design.title}&rdquo; directly with our Hyderabad studio to discuss sizing,
              timber and stone samples, and feasibility for your layout.
            </p>
          </div>

          <div className="col-span-4 flex flex-wrap gap-4 md:col-span-8 lg:col-span-5 lg:justify-end">
            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center border border-[#F5F3EE] bg-[#F5F3EE] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#151513] transition-colors hover:bg-transparent hover:text-[#F5F3EE]"
              >
                Share on WhatsApp &rarr;
              </a>
            ) : null}
            <Link
              href={consultationPageHref}
              className="inline-flex min-h-[44px] items-center border border-[#F5F3EE]/35 px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE]"
            >
              Consultation Options
            </Link>
          </div>
        </div>
      </section>

      <GalleryLightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        projectTitle={design.title}
        onChangeIndex={setLightboxIndex}
        onClose={closeLightbox}
      />
    </div>
  );
}
