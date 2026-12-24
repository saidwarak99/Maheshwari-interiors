"use client";

import Link from "next/link";
import { useState } from "react";

export interface PhotographicStop {
  id: string;
  label: string;
  zone: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const PHOTOGRAPHIC_STOPS: PhotographicStop[] = [
  {
    id: "photo-entrance",
    label: "01 / Entrance",
    zone: "Zone 01 · Architectural Entrance",
    description:
      "Solid smoked walnut pivot doorway set cleanly inside honed travertine framing and warm mineral plaster reveals.",
    imageSrc: "/images/catalogue/showroom-main-doors-01-walnut-pivot-1152w.webp",
    imageAlt: "Sculptural walnut pivot entrance door set inside travertine surrounds",
  },
  {
    id: "photo-living",
    label: "02 / Living Space",
    zone: "Zone 02 · Living Pavilion",
    description:
      "Open-plan gathering pavilion uniting low linen seating, honed limestone floors, and generous natural daylight.",
    imageSrc: "/images/catalogue/gallery-01-living-pavilion-1152w.webp",
    imageAlt: "Sunlit living pavilion with neutral linen sofa and mineral limewash walls",
  },
  {
    id: "photo-dining",
    label: "03 / Dining Transition",
    zone: "Zone 03 · Dining & Luminaires",
    description:
      "Seamless material transition framing warm oak dining furniture, slim seating, and soft pendant glow.",
    imageSrc: "/images/editorial/philosophy-01-dining-threshold-1152w.webp",
    imageAlt: "Sunlit travertine and smoked oak dining transition beside interior portal",
  },
  {
    id: "photo-details",
    label: "04 / Details",
    zone: "Zone 04 · Architectural Joinery",
    description:
      "Fluted natural timber wall rhythms, linear architectural lighting coves, and tactile mineral stone plinths.",
    imageSrc: "/images/materials/material-02-timber-joinery-1152w.webp",
    imageAlt: "Bespoke fluted walnut and oak architectural joinery study",
  },
];

export interface PhotographicFallbackViewProps {
  onExit: () => void;
  onRetryWebgl?: () => void;
  webglAvailable: boolean;
  notice?: string | null;
}

/**
 * Accessible zero-WebGL spatial preview presenting all four architectural zones
 * through high-resolution conceptual photography.
 */
export function PhotographicFallbackView({
  onExit,
  onRetryWebgl,
  webglAvailable,
  notice,
}: PhotographicFallbackViewProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PHOTOGRAPHIC_STOPS[activeIndex] ?? PHOTOGRAPHIC_STOPS[0];
  if (!current) return null;

  return (
    <section
      aria-label="Living Studio Photographic Walkthrough"
      className="min-h-[82svh] w-full bg-[#151513] px-5 py-8 text-[#F5F3EE] sm:px-8 lg:px-14 lg:py-12"
    >
      <div className="mx-auto max-w-[1440px] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#35332F] pb-4">
          <div className="space-y-1">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A49B8C]">
              Photographic Spatial Tour · Conceptual Exhibition
            </p>
            {notice && <p className="text-xs text-[#DDD8CF]">{notice}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {webglAvailable && onRetryWebgl && (
              <button
                type="button"
                onClick={onRetryWebgl}
                className="min-h-[44px] border border-[#55524B] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[#DDD8CF] transition-colors hover:border-[#F5F3EE] hover:text-[#F5F3EE]"
              >
                Switch to 3D Studio
              </button>
            )}
            <button
              type="button"
              onClick={onExit}
              className="min-h-[44px] border border-[#F5F3EE] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[#F5F3EE] transition-colors hover:bg-[#F5F3EE] hover:text-[#151513]"
            >
              &larr; Exit Tour
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#35332F] bg-[#201F1C]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.imageSrc}
                alt={current.imageAlt}
                width={1152}
                height={864}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <div className="space-y-2 border-t border-[#35332F] pt-4">
              <p className="text-xs uppercase tracking-[0.14em] text-[#A49B8C]">
                {current.label}
              </p>
              <h2 className="font-serif text-3xl font-normal text-[#F5F3EE]">
                {current.zone}
              </h2>
              <p className="text-sm leading-relaxed text-[#DDD8CF]">
                {current.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Architectural zones">
              {PHOTOGRAPHIC_STOPS.map((stop, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIndex(idx)}
                    className={`min-h-[44px] border px-3 py-2 text-left text-xs tracking-[0.08em] transition-colors ${
                      selected
                        ? "border-[#F5F3EE] bg-[#F5F3EE] text-[#151513]"
                        : "border-[#45423D] text-[#DDD8CF] hover:border-[#A49B8C]"
                    }`}
                  >
                    {stop.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#35332F] pt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === 0 ? PHOTOGRAPHIC_STOPS.length - 1 : prev - 1
                    )
                  }
                  className="min-h-[44px] border border-[#55524B] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[#F5F3EE] hover:border-[#F5F3EE]"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % PHOTOGRAPHIC_STOPS.length)
                  }
                  className="min-h-[44px] border border-[#55524B] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[#F5F3EE] hover:border-[#F5F3EE]"
                >
                  Next
                </button>
              </div>
              <Link
                href="/consultation"
                className="inline-flex min-h-[44px] items-center bg-[#F5F3EE] px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#151513] hover:bg-[#DDD8CF]"
              >
                Book Consultation &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
