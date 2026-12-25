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
import {
  COMMERCIAL_DETAIL_CONTENT,
  normalizeProcessStages,
} from "./serviceDetailContent";
import {
  runArchitecturalMaskReveal,
  runEditorialLineReveal,
} from "./serviceDetailMotion";

export interface CommercialExperienceProps {
  service: ServiceItem;
  processStages: ProcessStage[];
}

/**
 * Part B — Commercial Interiors ("Spaces with Identity").
 * High-contrast, dramatic architectural publication with full-bleed curtain
 * reveals, alternating Ink/Ivory/Charcoal cadence, and directional gallery wipes.
 */
export function CommercialExperience({
  service,
  processStages,
}: CommercialExperienceProps) {
  const data = COMMERCIAL_DETAIL_CONTENT;
  const rootRef = useRef<HTMLDivElement>(null);
  const heroCurtainRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const heroTitleRef = useRef<HTMLSpanElement>(null);
  const dividerRuleRef = useRef<HTMLDivElement>(null);

  const customizedStages = normalizeProcessStages(processStages, data.process.stageNotes);
  const [hotelItem, restaurantItem, retailItem, conventionItem] = data.environments.items;

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      // Desktop bold cinematic curtain & directional wipes
      mm.add(MOTION_MEDIA_QUERIES.desktopPin, () => {
        if (heroCurtainRef.current) {
          runArchitecturalMaskReveal(heroCurtainRef.current, {
            direction: "center",
            duration: 1.05,
          });
        }

        if (heroImgRef.current) {
          gsap.fromTo(
            heroImgRef.current,
            { scale: 1.06 },
            { scale: 1, duration: 1.15, ease: MOTION_EASING.gentleOut }
          );
        }

        runEditorialLineReveal([heroTitleRef.current], "commercial");

        if (dividerRuleRef.current) {
          gsap.fromTo(
            dividerRuleRef.current,
            { scaleX: 0, transformOrigin: "center" },
            {
              scaleX: 1,
              duration: 0.75,
              ease: MOTION_EASING.architecturalInOut,
              clearProps: "transform",
              scrollTrigger: {
                trigger: dividerRuleRef.current,
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        const envFrames = Array.from(
          rootRef.current?.querySelectorAll<HTMLElement>("[data-comm-env-frame]") ?? []
        );
        envFrames.forEach((frame, index) => {
          runArchitecturalMaskReveal(frame, {
            direction: index % 2 === 0 ? "bottom" : "right",
            duration: 0.85,
            trigger: frame,
            start: "top 86%",
          });
        });

        const detailFrames = Array.from(
          rootRef.current?.querySelectorAll<HTMLElement>("[data-comm-detail-frame]") ?? []
        );
        detailFrames.forEach((frame, index) => {
          runArchitecturalMaskReveal(frame, {
            direction: index % 2 === 0 ? "left" : "right",
            duration: 0.8,
            trigger: frame,
            start: "top 88%",
          });
        });
      });

      // Mobile streamlined entrance
      mm.add(MOTION_MEDIA_QUERIES.mobileFlow, () => {
        runEditorialLineReveal([heroTitleRef.current], "commercial");
        if (heroImgRef.current) {
          gsap.fromTo(
            heroImgRef.current,
            { scale: 1.04 },
            { scale: 1, duration: 0.9, ease: MOTION_EASING.gentleOut }
          );
        }
      });

      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        const dynamic = Array.from(
          rootRef.current?.querySelectorAll<HTMLElement>(
            "[data-comm-env-frame], [data-comm-detail-frame]"
          ) ?? []
        );
        gsap.set(
          [
            heroCurtainRef.current,
            heroImgRef.current,
            heroTitleRef.current,
            dividerRuleRef.current,
            ...dynamic,
          ].filter(Boolean),
          { clearProps: "all", opacity: 1 }
        );
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} data-service-experience="commercial">
      {/* 01 — Spaces That Speak (Dramatic Full-Bleed Ink Entrance) */}
      <section
        id="commercial-entrance"
        data-surface="ink"
        aria-labelledby="commercial-entrance-heading"
        className="relative w-full overflow-hidden bg-[#151513] text-[#F5F3EE]"
      >
        {/* Full-bleed desktop architectural backdrop */}
        <div
          ref={heroCurtainRef}
          className="pointer-events-none absolute inset-0 hidden lg:block"
        >
          <Image
            ref={heroImgRef}
            src={data.hero.image.src}
            alt={data.hero.image.alt}
            width={data.hero.image.width}
            height={data.hero.image.height}
            priority
            sizes="100vw"
            className="h-full w-full object-cover will-change-transform"
            style={{ objectPosition: data.hero.image.focalPoint }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#151513]/72 via-[#151513]/36 to-[#151513]/92"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_20%_75%,rgba(21,21,19,0.72)_0%,transparent_65%)]"
          />
        </div>

        <div className="miw-container relative z-10 space-y-8 pb-12 pt-8 md:pb-16 md:pt-12 lg:flex lg:min-h-[88svh] lg:flex-col lg:justify-between lg:pb-14 lg:pt-12">
          {/* Top Breadcrumb & Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#F5F3EE]/24 py-3.5">
            <div className="flex items-center gap-4">
              <Link
                href="/services"
                className="text-xs font-medium uppercase tracking-[0.14em] text-[#DDD8CF] transition-colors hover:text-[#F5F3EE]"
              >
                &larr; Services
              </Link>
              <span aria-hidden="true" className="text-[#A49B8C]">
                /
              </span>
              <p className="miw-eyebrow text-[#F5F3EE]">{data.eyebrow}</p>
            </div>
            <span className="text-xs tracking-[0.1em] text-[#DDD8CF]">
              {data.hero.metadataLabel}
            </span>
          </div>

          {/* Mobile Portrait Entrance Image */}
          <figure className="space-y-2 lg:hidden">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#45423D] bg-[#201F1C] sm:aspect-[16/10]">
              <Image
                src={data.hero.image.mobileSrc ?? data.hero.image.src}
                alt={data.hero.image.alt}
                width={576}
                height={720}
                priority
                sizes="(max-width: 1023px) 92vw, 720px"
                className="h-full w-full object-cover"
                style={{ objectPosition: data.hero.image.focalPoint }}
              />
            </div>
            <figcaption className="text-xs text-[#A49B8C]">{data.hero.image.caption}</figcaption>
          </figure>

          {/* Lower Architectural Headline & Anchor */}
          <div className="miw-grid items-end gap-y-6 lg:pt-24">
            <div className="col-span-4 md:col-span-8 lg:col-span-8">
              <h1
                id="commercial-entrance-heading"
                className="overflow-hidden font-serif text-[clamp(3.15rem,7.8vw,7.5rem)] font-normal leading-[0.95] tracking-[-0.025em] text-[#F5F3EE] drop-shadow-[0_2px_20px_rgba(21,21,19,0.6)]"
              >
                <span ref={heroTitleRef} className="block pb-[0.06em]">
                  {data.hero.headingStart}
                  <span className="italic text-[#DDD8CF]">{data.hero.headingItalic}</span>
                </span>
              </h1>
            </div>

            <div className="col-span-4 space-y-5 border-t border-[#F5F3EE]/28 pt-5 md:col-span-8 lg:col-span-4">
              <p className="text-[15px] leading-[1.72] text-[#F5F3EE]/94 md:text-base">
                {data.hero.supportingCopy}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={data.hero.anchorHref}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#F5F3EE] bg-[#F5F3EE] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] transition-colors hover:bg-transparent hover:text-[#F5F3EE]"
                >
                  {data.hero.anchorLabel} &darr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — The Experience of a Brand (Centered Ivory Manifesto + Full Spread) */}
      <section
        id="commercial-atmosphere"
        data-surface="ivory"
        aria-labelledby="commercial-atmosphere-heading"
        className="w-full scroll-mt-16 border-t border-[#CFC8BC] bg-[#F5F3EE] py-16 text-[#151513] md:py-24 lg:scroll-mt-20 lg:py-28"
      >
        <div className="miw-container space-y-12 lg:space-y-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#CFC8BC] pt-4">
            <p className="miw-eyebrow text-[#57554E]">{data.atmosphere.eyebrow}</p>
            <span className="text-xs tracking-[0.1em] text-[#57554E]">{service.title}</span>
          </div>

          {/* Centered Manifesto Composition */}
          <div className="mx-auto max-w-4xl space-y-6 text-center">
            <h2
              id="commercial-atmosphere-heading"
              className="font-serif text-[clamp(2.6rem,5.8vw,5.4rem)] font-normal leading-[1.01] tracking-[-0.02em] text-[#151513]"
            >
              {data.atmosphere.headingStart}
              <span className="italic text-[#35332F]">{data.atmosphere.headingItalic}</span>
            </h2>
            <div ref={dividerRuleRef} aria-hidden="true" className="mx-auto h-px w-24 bg-[#A49B8C]" />
            <p className="mx-auto max-w-2xl text-[15px] leading-[1.74] text-[#35332F] md:text-lg">
              {data.atmosphere.statement}
            </p>
            <p className="mx-auto max-w-2xl text-sm leading-[1.7] text-[#57554E]">
              {service.detailedDescription}
            </p>
          </div>

          {/* Large Photographic Hospitality Spread */}
          <EditorialImage
            photo={data.atmosphere.spreadImage}
            aspectClass="aspect-[16/10] lg:aspect-[16/9]"
            sizes="(max-width: 1023px) 94vw, 90vw"
          />

          {/* 5 Brand Experience Pillars */}
          <ol className="grid grid-cols-1 gap-6 border-t border-[#CFC8BC] pt-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
            {data.atmosphere.pillars.map((pillar) => (
              <li key={pillar.number} className="space-y-2 border-t border-[#CFC8BC]/70 pt-4 lg:border-t-0 lg:pt-0">
                <span className="font-sans text-[11px] font-medium tracking-[0.16em] text-[#57554E] tabular-nums">
                  {pillar.number}
                </span>
                <h3 className="font-serif text-xl font-normal text-[#151513]">{pillar.title}</h3>
                <p className="text-xs leading-[1.7] text-[#35332F]">{pillar.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 03 — Environments With Purpose (Charcoal Varied Gallery) */}
      <section
        id="commercial-environments"
        data-surface="charcoal"
        aria-labelledby="commercial-environments-heading"
        className="w-full border-t border-[#55524B] bg-[#35332F] py-16 text-[#F5F3EE] md:py-24 lg:py-28"
      >
        <div className="miw-container space-y-12 lg:space-y-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#55524B] pt-4">
            <p className="miw-eyebrow text-[#DDD8CF]">{data.environments.eyebrow}</p>
            <span className="text-xs text-[#DDD8CF]">{data.environments.disclosure}</span>
          </div>

          <h2
            id="commercial-environments-heading"
            className="max-w-4xl font-serif text-[clamp(2.35rem,4.6vw,4.35rem)] font-normal leading-[1.05] tracking-[-0.02em] text-[#F5F3EE]"
          >
            {data.environments.heading}
          </h2>

          <div className="space-y-14 lg:space-y-20">
            {/* Full-Width 21/9 Hospitality Feature */}
            {hotelItem ? (
              <article className="space-y-4">
                <div data-comm-env-frame>
                  <EditorialImage
                    photo={hotelItem.image}
                    aspectClass="aspect-[16/10] lg:aspect-[21/9]"
                    sizes="92vw"
                    borderClass="border-[#55524B]"
                    bgClass="bg-[#201F1C]"
                    showCaption={false}
                  />
                </div>
                <div className="miw-grid items-baseline gap-y-2 border-t border-[#55524B] pt-4">
                  <div className="col-span-4 lg:col-span-4">
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#DDD8CF] tabular-nums">
                      {hotelItem.number} &middot; {hotelItem.typologyTag}
                    </span>
                    <h3 className="mt-1 font-serif text-3xl font-normal text-[#F5F3EE]">
                      {hotelItem.title}
                    </h3>
                  </div>
                  <p className="col-span-4 text-sm leading-[1.72] text-[#DDD8CF] lg:col-span-6 lg:col-start-6">
                    {hotelItem.description}
                  </p>
                </div>
              </article>
            ) : null}

            {/* Asymmetric Paired Commercial Typologies: Restaurant (4/3) + Retail (3/4) */}
            <div className="miw-grid items-start gap-y-12">
              {restaurantItem ? (
                <article className="col-span-4 space-y-4 md:col-span-8 lg:col-span-6">
                  <div data-comm-env-frame>
                    <EditorialImage
                      photo={restaurantItem.image}
                      aspectClass="aspect-[4/3]"
                      sizes="(max-width: 1023px) 92vw, 46vw"
                      borderClass="border-[#55524B]"
                      bgClass="bg-[#201F1C]"
                      showCaption={false}
                    />
                  </div>
                  <div className="space-y-2 border-t border-[#55524B] pt-4">
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#DDD8CF] tabular-nums">
                      {restaurantItem.number} &middot; {restaurantItem.typologyTag}
                    </span>
                    <h3 className="font-serif text-3xl font-normal text-[#F5F3EE]">
                      {restaurantItem.title}
                    </h3>
                    <p className="text-sm leading-[1.72] text-[#DDD8CF]">
                      {restaurantItem.description}
                    </p>
                  </div>
                </article>
              ) : null}

              {retailItem ? (
                <article className="col-span-4 space-y-4 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:mt-14">
                  <div data-comm-env-frame>
                    <EditorialImage
                      photo={retailItem.image}
                      aspectClass="aspect-[4/3] lg:aspect-[5/6]"
                      sizes="(max-width: 1023px) 92vw, 38vw"
                      borderClass="border-[#55524B]"
                      bgClass="bg-[#201F1C]"
                      showCaption={false}
                    />
                  </div>
                  <div className="space-y-2 border-t border-[#55524B] pt-4">
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#DDD8CF] tabular-nums">
                      {retailItem.number} &middot; {retailItem.typologyTag}
                    </span>
                    <h3 className="font-serif text-3xl font-normal text-[#F5F3EE]">
                      {retailItem.title}
                    </h3>
                    <p className="text-sm leading-[1.72] text-[#DDD8CF]">
                      {retailItem.description}
                    </p>
                  </div>
                </article>
              ) : null}
            </div>

            {/* Offset Convention & Gathering Lounge */}
            {conventionItem ? (
              <article className="miw-grid items-center gap-y-6">
                <div className="col-span-4 space-y-3 border-t border-[#55524B] pt-4 md:col-span-8 lg:col-span-4">
                  <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#DDD8CF] tabular-nums">
                    {conventionItem.number} &middot; {conventionItem.typologyTag}
                  </span>
                  <h3 className="font-serif text-3xl font-normal text-[#F5F3EE]">
                    {conventionItem.title}
                  </h3>
                  <p className="text-sm leading-[1.72] text-[#DDD8CF]">
                    {conventionItem.description}
                  </p>
                </div>

                <div
                  data-comm-env-frame
                  className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6"
                >
                  <EditorialImage
                    photo={conventionItem.image}
                    aspectClass="aspect-[16/10]"
                    sizes="(max-width: 1023px) 92vw, 56vw"
                    borderClass="border-[#55524B]"
                    bgClass="bg-[#201F1C]"
                    showCaption={false}
                  />
                </div>
              </article>
            ) : null}
          </div>
        </div>
      </section>

      {/* 04 — Material, Light and Character (Dark Ink Spotlight) */}
      <section
        id="commercial-character"
        data-surface="ink"
        aria-labelledby="commercial-character-heading"
        className="w-full border-t border-[#45423D] bg-[#151513] py-16 text-[#F5F3EE] md:py-24 lg:py-28"
      >
        <div className="miw-container space-y-12 lg:space-y-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#45423D] pt-4">
            <p className="miw-eyebrow text-[#DDD8CF]">{data.materialCharacter.eyebrow}</p>
            <span className="text-xs text-[#A49B8C]">{data.materialCharacter.disclosure}</span>
          </div>

          <div className="miw-grid items-end gap-y-5">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <h2
                id="commercial-character-heading"
                className="font-serif text-[clamp(2.45rem,5vw,4.8rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#F5F3EE]"
              >
                {data.materialCharacter.headingStart}
                <span className="italic text-[#DDD8CF]">
                  {data.materialCharacter.headingItalic}
                </span>
              </h2>
            </div>
            <div className="col-span-4 md:col-span-7 lg:col-span-4 lg:col-start-9">
              <p className="text-[15px] leading-[1.7] text-[#DDD8CF]">
                {data.materialCharacter.supportingCopy}
              </p>
            </div>
          </div>

          {/* 2-Column Asymmetric Dark Exhibition Plates */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
            {data.materialCharacter.studies.map((study, idx) => (
              <article
                key={study.id}
                className={`space-y-3 border-t border-[#45423D] pt-5 ${
                  idx % 2 === 1 ? "lg:mt-12" : ""
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl font-normal text-[#F5F3EE]">{study.title}</h3>
                  <span className="text-xs tracking-[0.16em] text-[#A49B8C] tabular-nums">
                    {study.number}
                  </span>
                </div>
                <div data-comm-detail-frame>
                  <EditorialImage
                    photo={study.image}
                    aspectClass={idx === 1 ? "aspect-[4/3] sm:aspect-[3/4] lg:aspect-[4/3]" : "aspect-[4/3]"}
                    sizes="(max-width: 1023px) 92vw, 44vw"
                    borderClass="border-[#45423D]"
                    bgClass="bg-[#201F1C]"
                    showCaption={false}
                  />
                </div>
                <p className="text-sm leading-relaxed text-[#DDD8CF]">{study.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Design With Intention (Indexed 2x2 Grid) */}
      <ServiceProcessPreview
        variant="indexed-grid"
        sectionId="commercial-process"
        eyebrow={data.process.eyebrow}
        heading={data.process.heading}
        intro={data.process.intro}
        stages={customizedStages}
        ctaLabel={data.process.ctaLabel}
        ctaHref={data.process.ctaHref}
      />

      {/* 06 — Build Something Distinctive */}
      <ServiceClosing
        sectionId="commercial-closing"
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
