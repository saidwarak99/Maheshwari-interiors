"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GUIDED_CAMERA_STOPS } from "../config/sceneConfig";

export interface PhotographicFallbackViewProps {
  onExit: () => void;
  onRetryWebgl?: () => void;
  webglAvailable: boolean;
  notice?: string | null;
}

/**
 * Editorial photographic walkthrough mirroring the exact 6 Living Studio architectural chapters
 * with calm image transitions, crisp hairline controls, and direct consultation handoff.
 */
export function PhotographicFallbackView({
  onExit,
  onRetryWebgl,
  webglAvailable,
  notice,
}: PhotographicFallbackViewProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = GUIDED_CAMERA_STOPS[activeIndex] ?? GUIDED_CAMERA_STOPS[0];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((p) => (p + 1) % GUIDED_CAMERA_STOPS.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((p) => (p === 0 ? GUIDED_CAMERA_STOPS.length - 1 : p - 1));
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  if (!current) return null;

  const consultHref = `/consultation?scene=atelier-residence-concept&stop=${encodeURIComponent(
    current.id
  )}`;

  return (
    <section
      aria-label="Living Studio Architectural Render Walkthrough"
      data-photographic-tour="true"
      className="min-h-[82svh] w-full bg-[#151513] px-5 py-8 text-[#F5F3EE] sm:px-8 lg:px-14 lg:py-12"
    >
      <div className="mx-auto max-w-[1380px] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#35332F] pb-4">
          <div className="space-y-1">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A49B8C]">
              Architectural Render Walkthrough · Conceptual Visual Tour ({current.stepNumber} / 0
              {GUIDED_CAMERA_STOPS.length})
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
                Explore Live 3D Studio
              </button>
            )}
            <button
              type="button"
              onClick={onExit}
              className="min-h-[44px] border border-[#F5F3EE] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[#F5F3EE] transition-colors hover:bg-[#F5F3EE] hover:text-[#151513]"
            >
              &larr; Exit
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <figure className="space-y-2.5">
              <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#35332F] bg-[#201F1C]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={current.id}
                  src={current.fallbackImageSrc}
                  alt={`${current.label} — conceptual Living Studio perspective`}
                  width={1344}
                  height={756}
                  className="h-full w-full object-cover transition-opacity duration-300"
                />
              </div>
              <figcaption className="text-[11px] tracking-[0.08em] text-[#A49B8C]">
                Conceptual 3D architectural render — Viewpoint {current.stepNumber} of 0
                {GUIDED_CAMERA_STOPS.length}
              </figcaption>
            </figure>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <div className="space-y-2 border-t border-[#35332F] pt-4" aria-live="polite">
              <p className="text-xs uppercase tracking-[0.14em] text-[#A49B8C]">
                {current.stepNumber} · {current.zoneLabel}
              </p>
              <h2 className="font-serif text-3xl font-normal text-[#F5F3EE]">
                {current.label}
              </h2>
              <p className="text-sm leading-relaxed text-[#DDD8CF]">
                {current.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Architectural chapters">
              {GUIDED_CAMERA_STOPS.map((stop, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIndex(idx)}
                    className={`min-h-[44px] border px-3 py-2 text-left text-xs tracking-[0.05em] transition-colors ${
                      selected
                        ? "border-[#F5F3EE] bg-[#F5F3EE] text-[#151513]"
                        : "border-[#45423D] text-[#DDD8CF] hover:border-[#A49B8C]"
                    }`}
                  >
                    <span className="block text-[10px] opacity-75">{stop.stepNumber}</span>
                    <span className="line-clamp-1">{stop.label}</span>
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
                      prev === 0 ? GUIDED_CAMERA_STOPS.length - 1 : prev - 1
                    )
                  }
                  className="min-h-[44px] border border-[#55524B] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[#F5F3EE] hover:border-[#F5F3EE]"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % GUIDED_CAMERA_STOPS.length)
                  }
                  className="min-h-[44px] border border-[#55524B] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[#F5F3EE] hover:border-[#F5F3EE]"
                >
                  Next
                </button>
              </div>
              <Link
                href={consultHref}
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
