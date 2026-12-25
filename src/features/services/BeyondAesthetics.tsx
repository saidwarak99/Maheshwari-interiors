"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import { MOTION_EASING, MOTION_MEDIA_QUERIES } from "@features/motion/tokens";
import { cn } from "@lib/cn";
import type { BeyondAestheticsContent, BeyondAestheticsPrinciple } from "./servicesContent";
import { animateMaskedLines } from "./servicesMotion";

export interface BeyondAestheticsProps {
  content: BeyondAestheticsContent;
}

/**
 * Section 04 — Beyond Aesthetics ("Beautiful is only the beginning.").
 * Combines an original SVG architectural plan & elevation drawing ("From line to life")
 * with conceptual studio photography and four grounded design principles.
 */
export function BeyondAesthetics({ content }: BeyondAestheticsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const drawingCardRef = useRef<HTMLDivElement>(null);
  const studioPhotoWrapRef = useRef<HTMLDivElement>(null);

  const [hoveredZone, setHoveredZone] = useState<BeyondAestheticsPrinciple["blueprintZone"] | null>(
    null
  );
  const [selectedZone, setSelectedZone] = useState<BeyondAestheticsPrinciple["blueprintZone"] | null>(
    null
  );
  const focusedZone = hoveredZone ?? selectedZone;

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        animateMaskedLines([line1Ref.current, line2Ref.current], {
          trigger: sectionRef.current,
          start: "top 86%",
        });
      });

      // Desktop "From line to life" scrubbed SVG stroke drawing + photo resolution
      mm.add(MOTION_MEDIA_QUERIES.desktopPin, () => {
        const container = drawingCardRef.current;
        const triggerEl = sectionRef.current;
        if (!container || !triggerEl) return;

        const strokes = Array.from(
          container.querySelectorAll<SVGGeometryElement>("[data-blueprint-stroke]")
        );
        const nodes = Array.from(
          container.querySelectorAll<SVGElement>("[data-blueprint-node]")
        );

        strokes.forEach((el) => {
          const length = typeof el.getTotalLength === "function" ? el.getTotalLength() : 320;
          const safeLen = Math.ceil(length);
          gsap.set(el, {
            strokeDasharray: safeLen,
            strokeDashoffset: safeLen,
          });
        });
        gsap.set(nodes, { opacity: 0.15, scale: 0.85, transformOrigin: "center" });

        const axesStrokes = strokes.filter((el) => el.dataset.blueprintLayer === "axes");
        const envelopeStrokes = strokes.filter((el) => el.dataset.blueprintLayer === "envelope");
        const joineryStrokes = strokes.filter((el) => el.dataset.blueprintLayer === "joinery");
        const lightingStrokes = strokes.filter((el) => el.dataset.blueprintLayer === "lighting");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerEl,
            start: "top 78%",
            end: "center 36%",
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });

        tl.to(axesStrokes, { strokeDashoffset: 0, duration: 0.25, stagger: 0.02, ease: "none" }, 0)
          .to(
            envelopeStrokes,
            { strokeDashoffset: 0, duration: 0.3, stagger: 0.02, ease: "none" },
            0.18
          )
          .to(
            joineryStrokes,
            { strokeDashoffset: 0, duration: 0.3, stagger: 0.02, ease: "none" },
            0.42
          )
          .to(
            lightingStrokes,
            { strokeDashoffset: 0, duration: 0.22, stagger: 0.02, ease: "none" },
            0.66
          )
          .to(nodes, { opacity: 1, scale: 1, duration: 0.2, stagger: 0.04, ease: "none" }, 0.72);

        if (studioPhotoWrapRef.current) {
          tl.fromTo(
            studioPhotoWrapRef.current,
            { clipPath: "inset(10% 0% 0% 0%)", opacity: 0.55 },
            { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 0.35, ease: "none" },
            0.5
          );
        }
      });

      // Mobile gentle sequential reveal (no pinning, completed linework legible immediately)
      mm.add(MOTION_MEDIA_QUERIES.mobileFlow, () => {
        const cards = Array.from(
          sectionRef.current?.querySelectorAll<HTMLElement>("[data-principle-item]") ?? []
        );
        cards.forEach((card, idx) => {
          gsap.fromTo(
            card,
            { y: 14, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              delay: idx * 0.04,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                once: true,
              },
            }
          );
        });
      });

      // Reduced Motion: Complete crisp blueprint & visible principles immediately
      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        const strokes = Array.from(
          drawingCardRef.current?.querySelectorAll<SVGGeometryElement>("[data-blueprint-stroke]") ??
            []
        );
        strokes.forEach((el) => {
          gsap.set(el, { strokeDasharray: "none", strokeDashoffset: 0 });
        });
        const targets = [
          line1Ref.current,
          line2Ref.current,
          studioPhotoWrapRef.current,
          ...Array.from(
            sectionRef.current?.querySelectorAll<HTMLElement>(
              "[data-principle-item], [data-blueprint-node]"
            ) ?? []
          ),
        ].filter(Boolean);
        gsap.set(targets, { clearProps: "all", opacity: 1 });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="beyond-aesthetics"
      data-chapter="beyond-aesthetics"
      data-surface="ivory"
      aria-labelledby="beyond-aesthetics-heading"
      className="w-full border-t border-[#CFC8BC] bg-[#F5F3EE] py-16 text-[#151513] md:py-24 lg:py-28"
    >
      <div className="miw-container space-y-10 lg:space-y-16">
        {/* Section Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#CFC8BC] pt-4">
          <p className="miw-eyebrow text-[#57554E]">{content.sectionLabel}</p>
          <span className="text-xs tracking-[0.1em] text-[#57554E]">
            {content.secondaryLabel}
          </span>
        </div>

        {/* Section Editorial Heading */}
        <div className="miw-grid items-end gap-y-5">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <h2
              id="beyond-aesthetics-heading"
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

          <div className="col-span-4 md:col-span-7 lg:col-span-4 lg:col-start-9">
            <p className="miw-measure text-[15px] leading-[1.72] text-[#35332F] md:text-base">
              {content.supportingCopy}
            </p>
          </div>
        </div>

        {/* Main Narrative Grid: Sticky Architectural Drawing & Studio Study + Numbered Principles */}
        <div className="miw-grid items-start gap-y-10 lg:gap-y-0">
          {/* Left: Architectural Blueprint SVG + Conceptual Studio Photograph */}
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:sticky lg:top-24">
            <div
              ref={drawingCardRef}
              className="space-y-4 border border-[#CFC8BC] bg-[#ECE8E0]/60 p-4 sm:p-6"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#CFC8BC] pb-3 text-[11px] uppercase tracking-[0.15em] text-[#57554E]">
                <span>{content.drawingTitle}</span>
                <span>CONCEPTUAL PLAN</span>
              </div>

              {/* Original SVG Architectural Plan & Interior Elevation */}
              <div className="relative w-full overflow-hidden border border-[#CFC8BC] bg-[#F5F3EE]">
                <svg
                  viewBox="0 0 640 340"
                  role="presentation"
                  aria-hidden="true"
                  className="block h-auto w-full"
                >
                  {/* Layer 1: Architectural Datum Axes & Grid */}
                  <g
                    stroke={focusedZone === "axes" ? "#151513" : "#A49B8C"}
                    strokeWidth={focusedZone === "axes" ? 1.5 : 0.9}
                    fill="none"
                  >
                    <line
                      data-blueprint-stroke
                      data-blueprint-layer="axes"
                      x1="28"
                      y1="170"
                      x2="612"
                      y2="170"
                      strokeDasharray="4 4"
                    />
                    <line
                      data-blueprint-stroke
                      data-blueprint-layer="axes"
                      x1="320"
                      y1="20"
                      x2="320"
                      y2="320"
                      strokeDasharray="4 4"
                    />
                    <line
                      data-blueprint-stroke
                      data-blueprint-layer="axes"
                      x1="56"
                      y1="36"
                      x2="584"
                      y2="36"
                    />
                    <line
                      data-blueprint-stroke
                      data-blueprint-layer="axes"
                      x1="56"
                      y1="304"
                      x2="584"
                      y2="304"
                    />
                  </g>

                  {/* Layer 2: Room Envelope, Threshold Portal & Door Swing */}
                  <g
                    stroke={focusedZone === "envelope" ? "#151513" : "#35332F"}
                    strokeWidth={focusedZone === "envelope" ? 2.2 : 1.6}
                    fill="none"
                  >
                    <rect
                      data-blueprint-stroke
                      data-blueprint-layer="envelope"
                      x="76"
                      y="54"
                      width="488"
                      height="232"
                    />
                    <path
                      data-blueprint-stroke
                      data-blueprint-layer="envelope"
                      d="M76 124 L76 54 L236 54"
                    />
                    {/* Interior Partition & Pivot Door Threshold */}
                    <line
                      data-blueprint-stroke
                      data-blueprint-layer="envelope"
                      x1="224"
                      y1="54"
                      x2="224"
                      y2="138"
                    />
                    <path
                      data-blueprint-stroke
                      data-blueprint-layer="envelope"
                      d="M224 138 A 56 56 0 0 1 168 194"
                    />
                    <line
                      data-blueprint-stroke
                      data-blueprint-layer="envelope"
                      x1="224"
                      y1="194"
                      x2="224"
                      y2="286"
                    />
                    {/* Courtyard Glazing Elevation Frame */}
                    <line
                      data-blueprint-stroke
                      data-blueprint-layer="envelope"
                      x1="556"
                      y1="82"
                      x2="556"
                      y2="258"
                    />
                  </g>

                  {/* Layer 3: Bespoke Joinery, Seating & Dining Outlines */}
                  <g
                    stroke={focusedZone === "joinery" ? "#151513" : "#35332F"}
                    strokeWidth={focusedZone === "joinery" ? 2 : 1.3}
                    fill="none"
                  >
                    {/* Modular Sofa & Low Plinth Table */}
                    <rect
                      data-blueprint-stroke
                      data-blueprint-layer="joinery"
                      x="258"
                      y="86"
                      width="134"
                      height="48"
                    />
                    <rect
                      data-blueprint-stroke
                      data-blueprint-layer="joinery"
                      x="284"
                      y="152"
                      width="84"
                      height="42"
                    />
                    {/* Fluted Timber Credenza */}
                    <rect
                      data-blueprint-stroke
                      data-blueprint-layer="joinery"
                      x="256"
                      y="246"
                      width="144"
                      height="26"
                    />
                    {/* Dining Table & Four Chairs */}
                    <rect
                      data-blueprint-stroke
                      data-blueprint-layer="joinery"
                      x="436"
                      y="118"
                      width="76"
                      height="104"
                    />
                    <rect
                      data-blueprint-stroke
                      data-blueprint-layer="joinery"
                      x="420"
                      y="138"
                      width="12"
                      height="22"
                    />
                    <rect
                      data-blueprint-stroke
                      data-blueprint-layer="joinery"
                      x="420"
                      y="180"
                      width="12"
                      height="22"
                    />
                    <rect
                      data-blueprint-stroke
                      data-blueprint-layer="joinery"
                      x="516"
                      y="138"
                      width="12"
                      height="22"
                    />
                    <rect
                      data-blueprint-stroke
                      data-blueprint-layer="joinery"
                      x="516"
                      y="180"
                      width="12"
                      height="22"
                    />
                  </g>

                  {/* Layer 4: Lighting Coves & Focal Architectural Callout Rings */}
                  <g
                    stroke={focusedZone === "lighting" ? "#151513" : "#77796B"}
                    strokeWidth={focusedZone === "lighting" ? 1.8 : 1.15}
                    fill="none"
                  >
                    <rect
                      data-blueprint-stroke
                      data-blueprint-layer="lighting"
                      x="92"
                      y="70"
                      width="116"
                      height="200"
                    />
                    <circle
                      data-blueprint-stroke
                      data-blueprint-layer="lighting"
                      cx="474"
                      cy="170"
                      r="16"
                    />
                  </g>

                  {/* Numbered Callout Anchors */}
                  <g fontFamily="sans-serif" fontSize="10" fontWeight="600">
                    <g
                      data-blueprint-node
                      opacity={focusedZone && focusedZone !== "axes" ? 0.35 : 1}
                    >
                      <circle cx="150" cy="170" r="11" fill="#F5F3EE" stroke="#151513" strokeWidth="1" />
                      <text x="150" y="173.5" textAnchor="middle" fill="#151513">
                        01
                      </text>
                    </g>
                    <g
                      data-blueprint-node
                      opacity={focusedZone && focusedZone !== "envelope" ? 0.35 : 1}
                    >
                      <circle cx="224" cy="108" r="11" fill="#F5F3EE" stroke="#151513" strokeWidth="1" />
                      <text x="224" y="111.5" textAnchor="middle" fill="#151513">
                        02
                      </text>
                    </g>
                    <g
                      data-blueprint-node
                      opacity={focusedZone && focusedZone !== "joinery" ? 0.35 : 1}
                    >
                      <circle cx="326" cy="259" r="11" fill="#F5F3EE" stroke="#151513" strokeWidth="1" />
                      <text x="326" y="262.5" textAnchor="middle" fill="#151513">
                        03
                      </text>
                    </g>
                    <g
                      data-blueprint-node
                      opacity={focusedZone && focusedZone !== "lighting" ? 0.35 : 1}
                    >
                      <circle cx="474" cy="170" r="11" fill="#151513" stroke="#151513" strokeWidth="1" />
                      <text x="474" y="173.5" textAnchor="middle" fill="#F5F3EE">
                        04
                      </text>
                    </g>
                  </g>
                </svg>
              </div>

              {/* Paired Conceptual Studio Worktable Plate */}
              <figure className="space-y-2.5">
                <div
                  ref={studioPhotoWrapRef}
                  className="relative aspect-[16/10] w-full overflow-hidden border border-[#CFC8BC] bg-[#DDD8CF]"
                >
                  <Image
                    src={content.studioImage.src}
                    alt={content.studioImage.alt}
                    width={content.studioImage.width}
                    height={content.studioImage.height}
                    sizes="(max-width: 1023px) 92vw, 44vw"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: content.studioImage.focalPoint }}
                  />
                </div>
                <figcaption className="text-xs leading-relaxed text-[#57554E]">
                  {content.drawingDisclosure}
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Right: Four Grounded Design Principles + Process Route CTA */}
          <div className="col-span-4 space-y-8 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:pt-4">
            <ol className="divide-y divide-[#CFC8BC] border-y border-[#CFC8BC]">
              {content.principles.map((principle) => {
                const isActive = focusedZone === principle.blueprintZone;
                const isPinned = selectedZone === principle.blueprintZone;
                return (
                  <li
                    key={principle.id}
                    data-principle-item={principle.id}
                    onMouseEnter={() => setHoveredZone(principle.blueprintZone)}
                    onMouseLeave={() => setHoveredZone(null)}
                    className={cn(
                      "py-6 transition-colors lg:py-8",
                      isActive ? "bg-[#ECE8E0]/55 px-3 -mx-3" : ""
                    )}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedZone((prev) =>
                          prev === principle.blueprintZone ? null : principle.blueprintZone
                        )
                      }
                      aria-pressed={isPinned}
                      className="group block w-full text-left"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#57554E] tabular-nums">
                          {principle.number} &middot; {principle.architecturalCue}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "text-[11px] uppercase tracking-[0.14em] transition-all duration-200",
                            isActive
                              ? "text-[#151513] opacity-100 underline underline-offset-4"
                              : "text-[#57554E] opacity-65 group-hover:text-[#151513] group-hover:opacity-100 group-focus-visible:opacity-100"
                          )}
                        >
                          {isActive ? "Active on plan" : "Locate on plan"}
                        </span>
                      </div>
                      <h3 className="mt-2 font-serif text-2xl font-normal text-[#151513] lg:text-[1.85rem]">
                        {principle.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.7] text-[#35332F]">
                        {principle.summary}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <Link
                href={content.ctaHref}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#151513] bg-[#151513] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:bg-transparent hover:text-[#151513]"
              >
                {content.ctaLabel} &rarr;
              </Link>

              <Link
                href="/studio"
                className="inline-flex min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.14em] text-[#151513] underline decoration-[#A49B8C] underline-offset-8 transition-colors hover:decoration-[#151513]"
              >
                About Maheshwari Interiors &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
