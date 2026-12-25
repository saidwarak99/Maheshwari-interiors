"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { ProcessStage, ServiceItem } from "@content/types";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import { MOTION_EASING, MOTION_MEDIA_QUERIES } from "@features/motion/tokens";
import { cn } from "@lib/cn";
import { EditorialImage } from "./EditorialImage";
import { ServiceClosing } from "./ServiceClosing";
import { ServiceProcessPreview } from "./ServiceProcessPreview";
import { WORKPLACE_DETAIL_CONTENT } from "./serviceDetailContent";
import { runEditorialLineReveal } from "./serviceDetailMotion";

export interface WorkplaceExperienceProps {
  service: ServiceItem;
  processStages: ProcessStage[];
}

/**
 * Part C — Workplace Interiors ("Designed Around People").
 * Route slug remains `/services/office` while presenting structured, daylight-driven
 * contemporary workplace design with grid choreography and conceptual zoning linework.
 */
export function WorkplaceExperience({
  service,
  processStages,
}: WorkplaceExperienceProps) {
  const data = WORKPLACE_DETAIL_CONTENT;
  const rootRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLSpanElement>(null);
  const gridContainerRef = useRef<HTMLDivElement>(null);
  const diagramCardRef = useRef<HTMLDivElement>(null);
  const [activeZoneId, setActiveZoneId] = useState<string | null>(null);

  const [openSpace, conferenceSpace, deskSpace, receptionSpace, thresholdSpace] =
    data.purposesGrid.spaces;

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      // Desktop structured grid choreography & conceptual workplace zoning line draw
      mm.add(MOTION_MEDIA_QUERIES.desktopPin, () => {
        runEditorialLineReveal([heroTitleRef.current], "office");

        const gridRules = Array.from(
          rootRef.current?.querySelectorAll<HTMLElement>("[data-wp-grid-rule]") ?? []
        );
        if (gridRules.length > 0) {
          gsap.fromTo(
            gridRules,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.55,
              stagger: 0.06,
              ease: MOTION_EASING.gentleOut,
              clearProps: "transform",
            }
          );
        }

        const heroPanels = Array.from(
          rootRef.current?.querySelectorAll<HTMLElement>("[data-wp-hero-panel]") ?? []
        );
        if (heroPanels.length > 0) {
          gsap.fromTo(
            heroPanels,
            { y: 18, opacity: 0.9 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.1,
              ease: MOTION_EASING.gentleOut,
              clearProps: "transform,opacity",
            }
          );
        }

        const purposeCells = Array.from(
          gridContainerRef.current?.querySelectorAll<HTMLElement>("[data-wp-purpose-cell]") ?? []
        );
        if (purposeCells.length > 0) {
          gsap.fromTo(
            purposeCells,
            { y: 20, opacity: 0.9 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.08,
              ease: MOTION_EASING.gentleOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: gridContainerRef.current,
                start: "top 84%",
                once: true,
              },
            }
          );
        }

        // Workplace conceptual zoning SVG stroke draw
        if (diagramCardRef.current) {
          const strokes = Array.from(
            diagramCardRef.current.querySelectorAll<SVGGeometryElement>("[data-wp-stroke]")
          );
          strokes.forEach((el) => {
            const len = typeof el.getTotalLength === "function" ? Math.ceil(el.getTotalLength()) : 240;
            gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
          });

          gsap.to(strokes, {
            strokeDashoffset: 0,
            duration: 0.85,
            stagger: 0.05,
            ease: MOTION_EASING.gentleOut,
            scrollTrigger: {
              trigger: diagramCardRef.current,
              start: "top 82%",
              once: true,
            },
          });
        }
      });

      mm.add(MOTION_MEDIA_QUERIES.mobileFlow, () => {
        runEditorialLineReveal([heroTitleRef.current], "office");
      });

      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        if (diagramCardRef.current) {
          const strokes = Array.from(
            diagramCardRef.current.querySelectorAll<SVGGeometryElement>("[data-wp-stroke]")
          );
          strokes.forEach((el) => {
            gsap.set(el, { strokeDasharray: "none", strokeDashoffset: 0 });
          });
        }
        const els = Array.from(
          rootRef.current?.querySelectorAll<HTMLElement>(
            "[data-wp-grid-rule], [data-wp-hero-panel], [data-wp-purpose-cell]"
          ) ?? []
        );
        gsap.set([heroTitleRef.current, ...els].filter(Boolean), {
          clearProps: "all",
          opacity: 1,
        });
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} data-service-experience="office">
      {/* 01 — Designed Around People (Architectural Grid-Framed Entrance) */}
      <section
        id="workplace-entrance"
        data-surface="ivory"
        aria-labelledby="workplace-entrance-heading"
        className="w-full bg-[#F5F3EE] pb-16 pt-8 text-[#151513] md:pb-24 md:pt-12 lg:pb-28 lg:pt-14"
      >
        <div className="miw-container space-y-8 lg:space-y-10">
          {/* Top Coordinate Bar */}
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

          {/* Architectural Grid Frame */}
          <div className="grid grid-cols-1 border border-[#CFC8BC] lg:grid-cols-12">
            {/* Left Structured Column */}
            <div className="flex flex-col justify-between gap-8 border-b border-[#CFC8BC] p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-10">
              <div className="space-y-5">
                <span className="inline-block border border-[#CFC8BC] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#57554E]">
                  {data.displayedName}
                </span>

                <h1
                  id="workplace-entrance-heading"
                  className="overflow-hidden font-serif text-[clamp(2.75rem,5.4vw,5rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#151513]"
                >
                  <span ref={heroTitleRef} className="block pb-[0.06em]">
                    {data.hero.headingStart}
                    <span className="italic text-[#35332F]">{data.hero.headingItalic}</span>
                  </span>
                </h1>

                <div data-wp-grid-rule aria-hidden="true" className="h-px w-full bg-[#CFC8BC]" />

                <p className="text-[15px] leading-[1.72] text-[#35332F] md:text-base">
                  {data.hero.supportingCopy}
                </p>
              </div>

              <div className="space-y-5 border-t border-[#CFC8BC] pt-6">
                <div className="flex flex-wrap gap-2">
                  {data.hero.scopeTags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#CFC8BC] bg-[#ECE8E0]/60 px-2.5 py-1 text-[11px] font-medium text-[#35332F]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={data.hero.anchorHref}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#151513] bg-[#151513] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:bg-transparent hover:text-[#151513]"
                >
                  {data.hero.anchorLabel} &darr;
                </Link>
              </div>
            </div>

            {/* Right Multi-Panel Grid Imagery */}
            <div className="grid grid-cols-1 gap-4 p-4 sm:p-6 lg:col-span-7 lg:grid-cols-12 lg:items-end lg:gap-5">
              <div data-wp-hero-panel className="lg:col-span-12">
                <EditorialImage
                  photo={data.hero.primaryImage}
                  aspectClass="aspect-[4/5] sm:aspect-[16/10]"
                  sizes="(max-width: 1023px) 92vw, 54vw"
                  priority
                />
              </div>

              <div
                data-wp-hero-panel
                className="hidden border-t border-[#CFC8BC] pt-4 lg:col-span-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-5"
              >
                <div className="lg:col-span-5">
                  <EditorialImage
                    photo={data.hero.insetImage}
                    aspectClass="aspect-[4/3]"
                    sizes="22vw"
                    showCaption={false}
                  />
                </div>
                <div className="space-y-1.5 lg:col-span-7">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#57554E]">
                    Studio &amp; Reception Planning
                  </p>
                  <p className="text-sm leading-[1.68] text-[#35332F]">
                    {service.detailedDescription}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — A Better Way to Work (Mineral Split Manifesto + 5 Numbered Observations) */}
      <section
        id="workplace-manifesto"
        data-surface="mineral"
        aria-labelledby="workplace-manifesto-heading"
        className="w-full scroll-mt-16 border-t border-[#BEB7A9] bg-[#DDD8CF] py-16 text-[#151513] md:py-24 lg:scroll-mt-20 lg:py-28"
      >
        <div className="miw-container space-y-10 lg:space-y-14">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#BEB7A9] pt-4">
            <p className="miw-eyebrow text-[#4A4841]">{data.manifesto.eyebrow}</p>
            <span className="text-xs tracking-[0.1em] text-[#4A4841]">{service.title}</span>
          </div>

          <div className="miw-grid items-start gap-y-10">
            <div className="col-span-4 space-y-6 md:col-span-8 lg:col-span-6">
              <h2
                id="workplace-manifesto-heading"
                className="font-serif text-[clamp(2.35rem,4.7vw,4.4rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#151513]"
              >
                {data.manifesto.headingStart}
                <span className="italic text-[#35332F]">{data.manifesto.headingItalic}</span>
              </h2>
              <p className="miw-measure text-[15px] leading-[1.72] text-[#35332F] md:text-base">
                {data.manifesto.leadCopy}
              </p>

              <EditorialImage
                photo={data.manifesto.image}
                aspectClass="aspect-[4/3]"
                sizes="(max-width: 1023px) 92vw, 46vw"
                borderClass="border-[#BEB7A9]"
                bgClass="bg-[#C9C2B6]"
                captionClass="text-[#4A4841]"
              />
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:pt-4">
              <ol className="divide-y divide-[#BEB7A9] border-y border-[#BEB7A9]">
                {data.manifesto.observations.map((obs) => (
                  <li key={obs.number} className="grid grid-cols-12 gap-4 py-5">
                    <span className="col-span-2 font-sans text-xs font-medium tracking-[0.16em] text-[#4A4841] tabular-nums">
                      {obs.number}
                    </span>
                    <div className="col-span-10 space-y-1.5">
                      <h3 className="font-serif text-2xl font-normal text-[#151513]">
                        {obs.title}
                      </h3>
                      <p className="text-sm leading-[1.68] text-[#35332F]">{obs.summary}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Different Spaces, Different Purposes (Warm Ivory Staggered Workplace Grid) */}
      <section
        id="workplace-purposes"
        data-surface="ivory"
        aria-labelledby="workplace-purposes-heading"
        className="w-full border-t border-[#CFC8BC] bg-[#F5F3EE] py-16 text-[#151513] md:py-24 lg:py-28"
      >
        <div className="miw-container space-y-12 lg:space-y-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#CFC8BC] pt-4">
            <p className="miw-eyebrow text-[#57554E]">{data.purposesGrid.eyebrow}</p>
            <span className="text-xs text-[#57554E]">{data.purposesGrid.disclosure}</span>
          </div>

          <h2
            id="workplace-purposes-heading"
            className="max-w-3xl font-serif text-[clamp(2.3rem,4.5vw,4.2rem)] font-normal leading-[1.05] tracking-[-0.02em] text-[#151513]"
          >
            {data.purposesGrid.heading}
          </h2>

          {/* Staggered Multi-Span Grid */}
          <div ref={gridContainerRef} className="miw-grid items-start gap-y-10">
            {openSpace ? (
              <article data-wp-purpose-cell className="col-span-4 space-y-3 md:col-span-8 lg:col-span-7">
                <EditorialImage
                  photo={openSpace.image}
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 1023px) 92vw, 54vw"
                  showCaption={false}
                />
                <div className="border-t border-[#CFC8BC] pt-3">
                  <span className="miw-eyebrow text-[#57554E] tabular-nums">
                    {openSpace.number} &middot; {openSpace.title}
                  </span>
                  <p className="mt-1.5 text-sm leading-[1.68] text-[#35332F]">
                    {openSpace.purpose}
                  </p>
                </div>
              </article>
            ) : null}

            {conferenceSpace ? (
              <article
                data-wp-purpose-cell
                className="col-span-4 space-y-3 md:col-span-4 lg:col-span-5 lg:mt-16"
              >
                <EditorialImage
                  photo={conferenceSpace.image}
                  aspectClass="aspect-[4/3]"
                  sizes="(max-width: 1023px) 92vw, 38vw"
                  showCaption={false}
                />
                <div className="border-t border-[#CFC8BC] pt-3">
                  <span className="miw-eyebrow text-[#57554E] tabular-nums">
                    {conferenceSpace.number} &middot; {conferenceSpace.title}
                  </span>
                  <p className="mt-1.5 text-sm leading-[1.68] text-[#35332F]">
                    {conferenceSpace.purpose}
                  </p>
                </div>
              </article>
            ) : null}

            {deskSpace ? (
              <article
                data-wp-purpose-cell
                className="col-span-4 space-y-3 md:col-span-4 lg:col-span-4"
              >
                <EditorialImage
                  photo={deskSpace.image}
                  aspectClass="aspect-[4/3]"
                  sizes="(max-width: 1023px) 92vw, 30vw"
                  showCaption={false}
                />
                <div className="border-t border-[#CFC8BC] pt-3">
                  <span className="miw-eyebrow text-[#57554E] tabular-nums">
                    {deskSpace.number} &middot; {deskSpace.title}
                  </span>
                  <p className="mt-1.5 text-sm leading-[1.68] text-[#35332F]">
                    {deskSpace.purpose}
                  </p>
                </div>
              </article>
            ) : null}

            {receptionSpace ? (
              <article
                data-wp-purpose-cell
                className="col-span-4 space-y-3 md:col-span-4 lg:col-span-4 lg:mt-8"
              >
                <EditorialImage
                  photo={receptionSpace.image}
                  aspectClass="aspect-[4/3]"
                  sizes="(max-width: 1023px) 92vw, 30vw"
                  showCaption={false}
                />
                <div className="border-t border-[#CFC8BC] pt-3">
                  <span className="miw-eyebrow text-[#57554E] tabular-nums">
                    {receptionSpace.number} &middot; {receptionSpace.title}
                  </span>
                  <p className="mt-1.5 text-sm leading-[1.68] text-[#35332F]">
                    {receptionSpace.purpose}
                  </p>
                </div>
              </article>
            ) : null}

            {thresholdSpace ? (
              <article
                data-wp-purpose-cell
                className="col-span-4 space-y-3 md:col-span-4 lg:col-span-4"
              >
                <EditorialImage
                  photo={thresholdSpace.image}
                  aspectClass="aspect-[4/3]"
                  sizes="(max-width: 1023px) 92vw, 30vw"
                  showCaption={false}
                />
                <div className="border-t border-[#CFC8BC] pt-3">
                  <span className="miw-eyebrow text-[#57554E] tabular-nums">
                    {thresholdSpace.number} &middot; {thresholdSpace.title}
                  </span>
                  <p className="mt-1.5 text-sm leading-[1.68] text-[#35332F]">
                    {thresholdSpace.purpose}
                  </p>
                </div>
              </article>
            ) : null}
          </div>
        </div>
      </section>

      {/* 04 — The Architecture of Everyday Work (Charcoal Conceptual Zoning + Details) */}
      <section
        id="workplace-architecture"
        data-surface="charcoal"
        aria-labelledby="workplace-architecture-heading"
        className="w-full border-t border-[#55524B] bg-[#35332F] py-16 text-[#F5F3EE] md:py-24 lg:py-28"
      >
        <div className="miw-container space-y-12 lg:space-y-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#55524B] pt-4">
            <p className="miw-eyebrow text-[#DDD8CF]">{data.everydayArchitecture.eyebrow}</p>
            <span className="text-xs text-[#DDD8CF]">
              {data.everydayArchitecture.diagramDisclosure}
            </span>
          </div>

          <div className="miw-grid items-end gap-y-5">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <h2
                id="workplace-architecture-heading"
                className="font-serif text-[clamp(2.35rem,4.8vw,4.5rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#F5F3EE]"
              >
                {data.everydayArchitecture.headingStart}
                <span className="italic text-[#DDD8CF]">
                  {data.everydayArchitecture.headingItalic}
                </span>
              </h2>
            </div>
            <div className="col-span-4 md:col-span-7 lg:col-span-4 lg:col-start-9">
              <p className="text-[15px] leading-[1.7] text-[#DDD8CF]">
                {data.everydayArchitecture.supportingCopy}
              </p>
            </div>
          </div>

          {/* Conceptual Workplace Zoning Diagram + Zone Index */}
          <div className="miw-grid items-start gap-y-10">
            <div
              ref={diagramCardRef}
              className="col-span-4 space-y-3 border border-[#55524B] bg-[#201F1C] p-4 sm:p-6 md:col-span-8 lg:col-span-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#45423D] pb-3 text-[11px] uppercase tracking-[0.15em] text-[#A49B8C]">
                <span>{data.everydayArchitecture.diagramTitle}</span>
                <span>Conceptual Zoning Study</span>
              </div>

              <svg
                viewBox="0 0 640 320"
                role="presentation"
                aria-hidden="true"
                className="block h-auto w-full bg-[#151513]"
              >
                {/* Structural Grid */}
                <g stroke="#45423D" strokeWidth="1" fill="none">
                  <line data-wp-stroke x1="40" y1="60" x2="600" y2="60" strokeDasharray="3 4" />
                  <line data-wp-stroke x1="40" y1="260" x2="600" y2="260" strokeDasharray="3 4" />
                  <line data-wp-stroke x1="210" y1="30" x2="210" y2="290" strokeDasharray="3 4" />
                  <line data-wp-stroke x1="440" y1="30" x2="440" y2="290" strokeDasharray="3 4" />
                </g>

                {/* Zone 01: Daylight Perimeter & Focus Desks */}
                <g
                  stroke={activeZoneId === "zone-focus" ? "#F5F3EE" : "#A49B8C"}
                  strokeWidth={activeZoneId === "zone-focus" ? 2 : 1.3}
                  fill="none"
                >
                  <rect data-wp-stroke x="56" y="76" width="136" height="168" />
                  <line data-wp-stroke x1="56" y1="132" x2="192" y2="132" />
                  <line data-wp-stroke x1="56" y1="188" x2="192" y2="188" />
                </g>

                {/* Zone 02: Central Collaborative Spine */}
                <g
                  stroke={activeZoneId === "zone-collab" ? "#F5F3EE" : "#DDD8CF"}
                  strokeWidth={activeZoneId === "zone-collab" ? 2 : 1.4}
                  fill="none"
                >
                  <rect data-wp-stroke x="234" y="88" width="182" height="64" />
                  <rect data-wp-stroke x="234" y="176" width="182" height="54" />
                </g>

                {/* Zone 03: Glazed Acoustic Conference Bay */}
                <g
                  stroke={activeZoneId === "zone-conf" ? "#F5F3EE" : "#A49B8C"}
                  strokeWidth={activeZoneId === "zone-conf" ? 2 : 1.5}
                  fill="none"
                >
                  <rect data-wp-stroke x="456" y="76" width="128" height="168" />
                  <rect data-wp-stroke x="488" y="106" width="64" height="108" rx="18" />
                </g>

                {/* Zone 04: Integrated Wall Millwork */}
                <g
                  stroke={activeZoneId === "zone-storage" ? "#F5F3EE" : "#77796B"}
                  strokeWidth={activeZoneId === "zone-storage" ? 2 : 1.4}
                  fill="none"
                >
                  <rect data-wp-stroke x="56" y="42" width="528" height="16" />
                  <rect data-wp-stroke x="56" y="262" width="528" height="16" />
                </g>

                {/* Zone Nodes */}
                <g fontFamily="sans-serif" fontSize="10" fontWeight="600">
                  <g opacity={activeZoneId && activeZoneId !== "zone-focus" ? 0.35 : 1}>
                    <circle cx="124" cy="104" r="11" fill="#F5F3EE" />
                    <text x="124" y="107.5" textAnchor="middle" fill="#151513">
                      01
                    </text>
                  </g>
                  <g opacity={activeZoneId && activeZoneId !== "zone-collab" ? 0.35 : 1}>
                    <circle cx="325" cy="120" r="11" fill="#F5F3EE" />
                    <text x="325" y="123.5" textAnchor="middle" fill="#151513">
                      02
                    </text>
                  </g>
                  <g opacity={activeZoneId && activeZoneId !== "zone-conf" ? 0.35 : 1}>
                    <circle cx="520" cy="160" r="11" fill="#F5F3EE" />
                    <text x="520" y="163.5" textAnchor="middle" fill="#151513">
                      03
                    </text>
                  </g>
                  <g opacity={activeZoneId && activeZoneId !== "zone-storage" ? 0.35 : 1}>
                    <circle cx="325" cy="270" r="11" fill="#DDD8CF" />
                    <text x="325" y="273.5" textAnchor="middle" fill="#151513">
                      04
                    </text>
                  </g>
                </g>
              </svg>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <ol className="divide-y divide-[#55524B] border-y border-[#55524B]">
                {data.everydayArchitecture.zones.map((zone) => {
                  const isActive = activeZoneId === zone.id;
                  return (
                    <li
                      key={zone.id}
                      onMouseEnter={() => setActiveZoneId(zone.id)}
                      onMouseLeave={() => setActiveZoneId(null)}
                      className={cn(
                        "py-4 transition-colors",
                        isActive ? "bg-[#201F1C] px-3 -mx-3" : ""
                      )}
                    >
                      <button
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveZoneId((prev) => (prev === zone.id ? null : zone.id))}
                        className="w-full text-left"
                      >
                        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A49B8C] tabular-nums">
                          Zone {zone.number}
                        </span>
                        <h3 className="mt-1 font-serif text-xl font-normal text-[#F5F3EE]">
                          {zone.label}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#DDD8CF]">
                          {zone.detail}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Workplace Material & Acoustic Detail Trio */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {data.everydayArchitecture.studies.map((study) => (
              <figure
                key={study.id}
                className="space-y-3 border border-[#55524B] bg-[#201F1C]/80 p-4"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#151513]">
                  <Image
                    src={study.image.src}
                    alt={study.image.alt}
                    width={study.image.width}
                    height={study.image.height}
                    sizes="(max-width: 1023px) 90vw, 28vw"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: study.image.focalPoint }}
                  />
                </div>
                <figcaption className="space-y-1">
                  <span className="block font-serif text-xl text-[#F5F3EE]">{study.label}</span>
                  <span className="block text-xs leading-relaxed text-[#DDD8CF]">
                    {study.note}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — From Concept to Workplace (Structured Stepped Matrix) */}
      <ServiceProcessPreview
        variant="structured-matrix"
        sectionId="workplace-process"
        eyebrow={data.process.eyebrow}
        heading={data.process.heading}
        intro={data.process.intro}
        stages={processStages}
        ctaLabel={data.process.ctaLabel}
        ctaHref={data.process.ctaHref}
      />

      {/* 06 — The Next Working Environment */}
      <ServiceClosing
        sectionId="workplace-closing"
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
