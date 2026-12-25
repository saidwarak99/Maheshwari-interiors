"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { ProcessStage, ServiceItem } from "@content/types";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import { MOTION_EASING, MOTION_MEDIA_QUERIES } from "@features/motion/tokens";
import { EditorialImage } from "./EditorialImage";
import { ServiceClosing } from "./ServiceClosing";
import { ServiceProcessPreview } from "./ServiceProcessPreview";
import { RESIDENTIAL_DETAIL_CONTENT } from "./serviceDetailContent";
import {
  runArchitecturalMaskReveal,
  runEditorialLineReveal,
} from "./serviceDetailMotion";

export interface ResidentialExperienceProps {
  service: ServiceItem;
  processStages: ProcessStage[];
}

/**
 * Part A — Residential Interiors ("The Art of Living").
 * Warm, intimate architectural publication celebrating daylight, natural materials,
 * and everyday domestic rhythm with soft masked reveals and organic parallax.
 */
export function ResidentialExperience({
  service,
  processStages,
}: ResidentialExperienceProps) {
  const data = RESIDENTIAL_DETAIL_CONTENT;
  const rootRef = useRef<HTMLDivElement>(null);
  const heroLineRef = useRef<HTMLSpanElement>(null);
  const heroFrameRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const manifestoPrimaryRef = useRef<HTMLDivElement>(null);
  const manifestoSecondaryRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      // Desktop organic editorial motion
      mm.add(MOTION_MEDIA_QUERIES.desktopPin, () => {
        runEditorialLineReveal([heroLineRef.current], "residential");

        if (heroFrameRef.current) {
          runArchitecturalMaskReveal(heroFrameRef.current, {
            direction: "bottom",
            duration: 0.95,
            delay: 0.12,
          });
        }

        if (heroImgRef.current) {
          gsap.fromTo(
            heroImgRef.current,
            { scale: 1.05, y: 0 },
            {
              scale: 1.0,
              y: -18,
              ease: "none",
              scrollTrigger: {
                trigger: heroFrameRef.current,
                start: "top 20%",
                end: "bottom top",
                scrub: 0.65,
              },
            }
          );
        }

        // Differential parallax on two-scale manifesto spread
        if (manifestoPrimaryRef.current && manifestoSecondaryRef.current) {
          runArchitecturalMaskReveal(manifestoPrimaryRef.current, {
            direction: "bottom",
            duration: 0.9,
            trigger: manifestoPrimaryRef.current,
          });

          gsap.fromTo(
            manifestoSecondaryRef.current,
            { y: 26 },
            {
              y: -22,
              ease: "none",
              scrollTrigger: {
                trigger: manifestoPrimaryRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        }

        // Alternating-edge clip-path gallery openings
        const galleryCards = Array.from(
          rootRef.current?.querySelectorAll<HTMLElement>("[data-res-gallery-frame]") ?? []
        );
        galleryCards.forEach((card, index) => {
          runArchitecturalMaskReveal(card, {
            direction: index % 2 === 0 ? "left" : "right",
            duration: 0.85,
            trigger: card,
            start: "top 88%",
          });
        });

        // Contact sheet calm stagger
        const contactFrames = Array.from(
          rootRef.current?.querySelectorAll<HTMLElement>("[data-contact-frame]") ?? []
        );
        if (contactFrames.length > 0) {
          gsap.fromTo(
            contactFrames,
            { y: 18, opacity: 0.92 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.07,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: contactFrames[0],
                start: "top 88%",
                once: true,
              },
            }
          );
        }
      });

      // Mobile restrained vertical motion (zero scroll pinning)
      mm.add(MOTION_MEDIA_QUERIES.mobileFlow, () => {
        runEditorialLineReveal([heroLineRef.current], "residential");
        if (heroFrameRef.current) {
          runArchitecturalMaskReveal(heroFrameRef.current, {
            direction: "bottom",
            duration: 0.72,
          });
        }
      });

      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        const els = Array.from(
          rootRef.current?.querySelectorAll<HTMLElement>(
            "[data-res-gallery-frame], [data-contact-frame]"
          ) ?? []
        );
        gsap.set(
          [heroLineRef.current, heroFrameRef.current, heroImgRef.current, ...els].filter(Boolean),
          { clearProps: "all", opacity: 1 }
        );
      });
    },
    { scope: rootRef }
  );

  const [livingItem, bedroomItem, kitchenItem, diningItem, wardrobeItem, completeItem] =
    data.spacesGallery.items;

  return (
    <div ref={rootRef} data-service-experience="residential">
      {/* 01 — The Cinematic Entrance (Warm Ivory) */}
      <section
        id="residential-entrance"
        data-surface="ivory"
        aria-labelledby="residential-entrance-heading"
        className="w-full bg-[#F5F3EE] pb-16 pt-8 text-[#151513] md:pb-24 md:pt-12 lg:pb-28 lg:pt-14"
      >
        <div className="miw-container space-y-8 lg:space-y-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#CFC8BC] py-3.5">
            <div className="flex items-center gap-4">
              <Link
                href="/services"
                className="text-xs font-medium uppercase tracking-[0.14em] text-[#57554E] transition-colors hover:text-[#151513]"
              >
                &larr; Services
              </Link>
              <span aria-hidden="true" className="text-[#A49B8C]">
                /
              </span>
              <p className="miw-eyebrow text-[#151513]">{data.eyebrow}</p>
            </div>
            <span className="text-xs tracking-[0.1em] text-[#57554E]">
              {data.creativeTitle}
            </span>
          </div>

          {/* Single-line oversized editorial statement + supporting bay */}
          <div className="miw-grid items-end gap-y-6">
            <div className="col-span-4 md:col-span-8 lg:col-span-8">
              <h1
                id="residential-entrance-heading"
                className="overflow-hidden font-serif text-[clamp(3rem,7.8vw,7.4rem)] font-normal leading-[0.96] tracking-[-0.025em] text-[#151513]"
              >
                <span ref={heroLineRef} className="block pb-[0.06em]">
                  {data.hero.headingStart}
                  <span className="italic text-[#35332F]">{data.hero.headingItalic}</span>
                </span>
              </h1>
            </div>

            <div className="col-span-4 space-y-4 border-t border-[#CFC8BC] pt-4 md:col-span-8 lg:col-span-4">
              <p className="text-[15px] leading-[1.7] text-[#35332F] md:text-base">
                {data.hero.supportingCopy}
              </p>
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#57554E]">
                {data.hero.coordinateNote}
              </p>
            </div>
          </div>

          {/* Dominant Warm Daylight Residential Hero Image */}
          <figure className="space-y-3">
            <div
              ref={heroFrameRef}
              className="relative aspect-[4/5] w-full overflow-hidden border border-[#CFC8BC] bg-[#DDD8CF] sm:aspect-[16/10] lg:aspect-[16/9]"
            >
              <Image
                ref={heroImgRef}
                src={data.hero.image.src}
                alt={data.hero.image.alt}
                width={data.hero.image.width}
                height={data.hero.image.height}
                priority
                sizes="(max-width: 1023px) 94vw, 90vw"
                className="hidden h-full w-full object-cover will-change-transform sm:block"
                style={{ objectPosition: data.hero.image.focalPoint }}
              />
              <Image
                src={data.hero.image.mobileSrc ?? data.hero.image.src}
                alt={data.hero.image.alt}
                width={567}
                height={756}
                priority
                sizes="94vw"
                className="block h-full w-full object-cover sm:hidden"
                style={{ objectPosition: data.hero.image.focalPoint }}
              />
            </div>

            <figcaption className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#57554E]">
              <span>{data.hero.image.caption}</span>
              <Link
                href={data.hero.anchorHref}
                className="inline-flex min-h-[44px] items-center gap-2 font-medium uppercase tracking-[0.14em] text-[#151513] underline decoration-[#A49B8C] underline-offset-8 transition-colors hover:decoration-[#151513]"
              >
                {data.hero.anchorLabel} &darr;
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 02 — A Home That Feels Like You (Mineral Two-Scale Magazine Manifesto) */}
      <section
        id="residential-manifesto"
        data-surface="mineral"
        aria-labelledby="residential-manifesto-heading"
        className="w-full scroll-mt-16 border-t border-[#BEB7A9] bg-[#DDD8CF] py-16 text-[#151513] md:py-24 lg:scroll-mt-20 lg:py-28"
      >
        <div className="miw-container space-y-12 lg:space-y-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#BEB7A9] pt-4">
            <p className="miw-eyebrow text-[#4A4841]">{data.manifesto.eyebrow}</p>
            <span className="text-xs tracking-[0.1em] text-[#4A4841]">{service.title}</span>
          </div>

          <div className="miw-grid items-start gap-y-10 lg:gap-y-0">
            {/* Large Primary Scale Photo */}
            <div ref={manifestoPrimaryRef} className="col-span-4 md:col-span-8 lg:col-span-6">
              <EditorialImage
                photo={data.manifesto.primaryImage}
                aspectClass="aspect-[4/3] lg:aspect-[5/6]"
                sizes="(max-width: 1023px) 92vw, 46vw"
                borderClass="border-[#BEB7A9]"
                bgClass="bg-[#C9C2B6]"
                captionClass="text-[#4A4841]"
              />
            </div>

            {/* Right Column: Editorial Manifesto + Smaller Floating Scale Photo */}
            <div className="col-span-4 flex flex-col justify-between gap-10 md:col-span-8 lg:col-span-5 lg:col-start-8">
              <div className="space-y-6">
                <h2
                  id="residential-manifesto-heading"
                  className="font-serif text-[clamp(2.2rem,4.3vw,3.9rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#151513]"
                >
                  {data.manifesto.heading}
                </h2>
                <div className="space-y-4 border-t border-[#BEB7A9] pt-5 text-[15px] leading-[1.74] text-[#35332F] md:text-base">
                  {data.manifesto.paragraphs.map((p, idx) => (
                    <p key={idx} className="miw-measure">
                      {p}
                    </p>
                  ))}
                  <p className="text-sm text-[#4A4841]">{service.detailedDescription}</p>
                </div>
              </div>

              <div ref={manifestoSecondaryRef} className="lg:ml-auto lg:w-[82%]">
                <EditorialImage
                  photo={data.manifesto.secondaryImage}
                  aspectClass="aspect-[4/3]"
                  sizes="(max-width: 1023px) 92vw, 32vw"
                  borderClass="border-[#BEB7A9]"
                  bgClass="bg-[#C9C2B6]"
                  captionClass="text-[#4A4841]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Spaces Within Spaces (Warm Ivory Varied Curated Gallery) */}
      <section
        id="residential-spaces"
        data-surface="ivory"
        aria-labelledby="residential-spaces-heading"
        className="w-full border-t border-[#CFC8BC] bg-[#F5F3EE] py-16 text-[#151513] md:py-24 lg:py-28"
      >
        <div className="miw-container space-y-12 lg:space-y-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#CFC8BC] pt-4">
            <p className="miw-eyebrow text-[#57554E]">{data.spacesGallery.eyebrow}</p>
            <span className="text-xs text-[#57554E]">{data.spacesGallery.disclosure}</span>
          </div>

          <div className="miw-grid items-end gap-y-5">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <h2
                id="residential-spaces-heading"
                className="font-serif text-[clamp(2.35rem,4.8vw,4.6rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#151513]"
              >
                {data.spacesGallery.headingStart}
                <span className="italic text-[#35332F]">{data.spacesGallery.headingItalic}</span>
              </h2>
            </div>
            <div className="col-span-4 md:col-span-7 lg:col-span-4 lg:col-start-9">
              <p className="text-[15px] leading-[1.7] text-[#35332F]">{data.spacesGallery.intro}</p>
            </div>
          </div>

          {/* 1 Large Feature + 2 Complementary + 1 Wide Panoramic + 2 Closing Plates */}
          <div className="space-y-12 lg:space-y-20">
            {livingItem ? (
              <article className="miw-grid items-end gap-y-5">
                <div data-res-gallery-frame className="col-span-4 md:col-span-8 lg:col-span-8">
                  <EditorialImage
                    photo={livingItem.image}
                    aspectClass="aspect-[16/10]"
                    sizes="(max-width: 1023px) 92vw, 62vw"
                    showCaption={false}
                  />
                </div>
                <div className="col-span-4 space-y-3 border-t border-[#CFC8BC] pt-4 md:col-span-8 lg:col-span-4">
                  <span className="miw-eyebrow text-[#57554E] tabular-nums">
                    {livingItem.number} &middot; {livingItem.title}
                  </span>
                  <h3 className="font-serif text-3xl font-normal text-[#151513]">
                    {livingItem.title}
                  </h3>
                  <p className="text-sm leading-[1.7] text-[#35332F]">{livingItem.subtitle}</p>
                  <Link
                    href={livingItem.href}
                    className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] underline decoration-[#A49B8C] underline-offset-8 hover:decoration-[#151513]"
                  >
                    {livingItem.linkLabel} &rarr;
                  </Link>
                </div>
              </article>
            ) : null}

            {/* Two Complementary Mid-Scale Rooms */}
            <div className="miw-grid items-start gap-y-10">
              {bedroomItem ? (
                <article className="col-span-4 space-y-4 md:col-span-4 lg:col-span-5">
                  <div data-res-gallery-frame>
                    <EditorialImage
                      photo={bedroomItem.image}
                      aspectClass="aspect-[4/5]"
                      sizes="(max-width: 1023px) 92vw, 38vw"
                      showCaption={false}
                    />
                  </div>
                  <div className="space-y-2 border-t border-[#CFC8BC] pt-4">
                    <span className="miw-eyebrow text-[#57554E] tabular-nums">
                      {bedroomItem.number} &middot; {bedroomItem.title}
                    </span>
                    <p className="text-sm leading-[1.68] text-[#35332F]">{bedroomItem.subtitle}</p>
                    <Link
                      href={bedroomItem.href}
                      className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] underline decoration-[#A49B8C] underline-offset-8 hover:decoration-[#151513]"
                    >
                      {bedroomItem.linkLabel} &rarr;
                    </Link>
                  </div>
                </article>
              ) : null}

              {kitchenItem ? (
                <article className="col-span-4 space-y-4 md:col-span-4 lg:col-span-6 lg:col-start-7 lg:mt-14">
                  <div data-res-gallery-frame>
                    <EditorialImage
                      photo={kitchenItem.image}
                      aspectClass="aspect-[4/3]"
                      sizes="(max-width: 1023px) 92vw, 46vw"
                      showCaption={false}
                    />
                  </div>
                  <div className="space-y-2 border-t border-[#CFC8BC] pt-4">
                    <span className="miw-eyebrow text-[#57554E] tabular-nums">
                      {kitchenItem.number} &middot; {kitchenItem.title}
                    </span>
                    <p className="text-sm leading-[1.68] text-[#35332F]">{kitchenItem.subtitle}</p>
                    <Link
                      href={kitchenItem.href}
                      className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] underline decoration-[#A49B8C] underline-offset-8 hover:decoration-[#151513]"
                    >
                      {kitchenItem.linkLabel} &rarr;
                    </Link>
                  </div>
                </article>
              ) : null}
            </div>

            {/* Wide Panoramic Image */}
            {diningItem ? (
              <article className="space-y-4">
                <div data-res-gallery-frame>
                  <EditorialImage
                    photo={diningItem.image}
                    aspectClass="aspect-[16/10] lg:aspect-[21/9]"
                    sizes="92vw"
                    showCaption={false}
                  />
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-[#CFC8BC] pt-4">
                  <div className="space-y-1">
                    <span className="miw-eyebrow text-[#57554E] tabular-nums">
                      {diningItem.number} &middot; {diningItem.title}
                    </span>
                    <p className="max-w-xl text-sm leading-[1.68] text-[#35332F]">
                      {diningItem.subtitle}
                    </p>
                  </div>
                  <Link
                    href={diningItem.href}
                    className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] underline decoration-[#A49B8C] underline-offset-8 hover:decoration-[#151513]"
                  >
                    {diningItem.linkLabel} &rarr;
                  </Link>
                </div>
              </article>
            ) : null}

            {/* Wardrobes + Complete Residential Environments */}
            <div className="miw-grid items-start gap-y-10">
              {wardrobeItem ? (
                <article className="col-span-4 space-y-4 md:col-span-4 lg:col-span-5">
                  <div data-res-gallery-frame>
                    <EditorialImage
                      photo={wardrobeItem.image}
                      aspectClass="aspect-[4/3]"
                      sizes="(max-width: 1023px) 92vw, 38vw"
                      showCaption={false}
                    />
                  </div>
                  <div className="space-y-2 border-t border-[#CFC8BC] pt-4">
                    <span className="miw-eyebrow text-[#57554E] tabular-nums">
                      {wardrobeItem.number} &middot; {wardrobeItem.title}
                    </span>
                    <p className="text-sm leading-[1.68] text-[#35332F]">{wardrobeItem.subtitle}</p>
                    <Link
                      href={wardrobeItem.href}
                      className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] underline decoration-[#A49B8C] underline-offset-8 hover:decoration-[#151513]"
                    >
                      {wardrobeItem.linkLabel} &rarr;
                    </Link>
                  </div>
                </article>
              ) : null}

              {completeItem ? (
                <article className="col-span-4 space-y-4 md:col-span-4 lg:col-span-6 lg:col-start-7">
                  <div data-res-gallery-frame>
                    <EditorialImage
                      photo={completeItem.image}
                      aspectClass="aspect-[16/10]"
                      sizes="(max-width: 1023px) 92vw, 46vw"
                      showCaption={false}
                    />
                  </div>
                  <div className="space-y-2 border-t border-[#CFC8BC] pt-4">
                    <span className="miw-eyebrow text-[#57554E] tabular-nums">
                      {completeItem.number} &middot; {completeItem.title}
                    </span>
                    <p className="text-sm leading-[1.68] text-[#35332F]">{completeItem.subtitle}</p>
                    <Link
                      href={completeItem.href}
                      className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] underline decoration-[#A49B8C] underline-offset-8 hover:decoration-[#151513]"
                    >
                      {completeItem.linkLabel} &rarr;
                    </Link>
                  </div>
                </article>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* 04 — The Details of Home (Mineral Editorial Contact Sheet) */}
      <section
        id="residential-details"
        data-surface="mineral"
        aria-labelledby="residential-details-heading"
        className="w-full border-t border-[#BEB7A9] bg-[#DDD8CF] py-16 text-[#151513] md:py-24 lg:py-28"
      >
        <div className="miw-container space-y-12 lg:space-y-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#BEB7A9] pt-4">
            <p className="miw-eyebrow text-[#4A4841]">{data.detailsContactSheet.eyebrow}</p>
            <span className="text-xs text-[#4A4841]">{data.detailsContactSheet.disclosure}</span>
          </div>

          <div className="miw-grid items-end gap-y-5">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <h2
                id="residential-details-heading"
                className="font-serif text-[clamp(2.35rem,4.8vw,4.5rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#151513]"
              >
                {data.detailsContactSheet.headingStart}
                <span className="italic text-[#35332F]">
                  {data.detailsContactSheet.headingItalic}
                </span>
              </h2>
            </div>
            <div className="col-span-4 md:col-span-7 lg:col-span-4 lg:col-start-9">
              <p className="text-[15px] leading-[1.7] text-[#35332F]">
                {data.detailsContactSheet.supportingCopy}
              </p>
            </div>
          </div>

          {/* 5-Frame Contact Sheet Strip */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
            {data.detailsContactSheet.frames.map((frame, idx) => {
              const spanClass =
                idx === 0
                  ? "lg:col-span-4"
                  : idx === 1
                    ? "lg:col-span-4"
                    : idx === 2
                      ? "lg:col-span-4"
                      : idx === 3
                        ? "lg:col-span-6"
                        : "lg:col-span-6";
              const ratioClass = idx === 0 ? "aspect-[4/5]" : "aspect-[4/3]";

              return (
                <figure
                  key={frame.id}
                  data-contact-frame
                  className={`group space-y-2.5 border border-[#BEB7A9] bg-[#F5F3EE]/60 p-3.5 transition-colors hover:border-[#151513] ${spanClass}`}
                >
                  <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.16em] text-[#4A4841] tabular-nums">
                    <span>{frame.frameNumber}</span>
                    <span>{frame.title}</span>
                  </div>
                  <div className={`relative w-full overflow-hidden bg-[#C9C2B6] ${ratioClass}`}>
                    <Image
                      src={frame.image.src}
                      alt={frame.image.alt}
                      width={frame.image.width}
                      height={frame.image.height}
                      sizes="(max-width: 1023px) 90vw, 32vw"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      style={{ objectPosition: frame.image.focalPoint }}
                    />
                  </div>
                  <figcaption className="text-xs leading-relaxed text-[#35332F]">
                    {frame.note}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05 — From Imagination to Home (Horizontal Sequence) */}
      <ServiceProcessPreview
        variant="horizontal-sequence"
        sectionId="residential-process"
        eyebrow={data.process.eyebrow}
        heading={data.process.heading}
        intro={data.process.intro}
        stages={processStages}
        ctaLabel={data.process.ctaLabel}
        ctaHref={data.process.ctaHref}
      />

      {/* 06 — Your Next Chapter */}
      <ServiceClosing
        sectionId="residential-closing"
        eyebrow={data.closing.eyebrow}
        headingStart={data.closing.headingStart}
        headingItalic={data.closing.headingItalic}
        supportingCopy={data.closing.supportingCopy}
        primaryCtaLabel={data.closing.primaryCtaLabel}
        primaryCtaHref={data.closing.primaryCtaHref}
        secondaryCtaLabel={data.closing.secondaryCtaLabel}
        secondaryCtaHref={data.closing.secondaryCtaHref}
        image={data.closing.image}
        nextService={data.closing.nextService}
      />
    </div>
  );
}
