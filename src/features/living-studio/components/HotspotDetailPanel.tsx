"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { StudioGuidedStop, StudioHotspotItem } from "../config/sceneConfig";

export interface HotspotDetailPanelProps {
  hotspot: StudioHotspotItem | null;
  activeStop: StudioGuidedStop;
  onClose: () => void;
}

/**
 * Editorial material & architectural craft inspection panel paired with verified
 * conceptual photography and clean Consultation / Showroom handoff links.
 */
export function HotspotDetailPanel({
  hotspot,
  activeStop,
  onClose,
}: HotspotDetailPanelProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!hotspot) return;
    closeButtonRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey, true);
    return () => window.removeEventListener("keydown", handleKey, true);
  }, [hotspot, onClose]);

  if (!hotspot) return null;

  const consultationHref = `/consultation?scene=atelier-residence-concept&stop=${encodeURIComponent(
    activeStop.id
  )}&hotspot=${encodeURIComponent(hotspot.id)}`;

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-label={hotspot.title}
      data-hotspot-drawer="true"
      className="fixed inset-x-0 bottom-0 z-40 max-h-[52svh] overflow-y-auto border-t border-[#45423D] bg-[#151513]/98 p-4 text-[#F5F3EE] shadow-2xl sm:p-5 lg:inset-y-20 lg:left-auto lg:right-6 lg:bottom-24 lg:max-h-none lg:w-[356px] lg:border"
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3 border-b border-[#35332F] pb-3">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#A49B8C]">
              {hotspot.category} · Conceptual Study
            </p>
            <h2 className="mt-1 font-serif text-2xl font-normal text-[#F5F3EE]">
              {hotspot.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            data-close-hotspot="true"
            onClick={onClose}
            aria-label="Close detail panel"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#45423D] text-sm text-[#DDD8CF] transition-colors hover:border-[#F5F3EE] hover:text-[#F5F3EE]"
          >
            &times;
          </button>
        </div>

        <figure className="space-y-2">
          <div className="aspect-[16/10] w-full overflow-hidden border border-[#35332F] bg-[#201F1C]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={hotspot.photoSrc}
              alt={hotspot.photoAlt}
              width={1152}
              height={720}
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="text-[10px] tracking-[0.08em] text-[#A49B8C]">
            Curated architectural reference study
          </figcaption>
        </figure>

        <p className="text-sm leading-relaxed text-[#DDD8CF]">{hotspot.detail}</p>

        <div className="flex flex-col gap-2.5 border-t border-[#35332F] pt-4">
          {hotspot.relatedDesignSlug && (
            <Link
              href={`/designs/${hotspot.relatedDesignSlug}`}
              className="inline-flex min-h-[44px] items-center justify-between border border-[#55524B] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE]"
            >
              <span>Explore Related Showroom</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          )}
          <Link
            href={consultationHref}
            className="inline-flex min-h-[44px] items-center justify-center bg-[#F5F3EE] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] transition-colors hover:bg-[#DDD8CF]"
          >
            Discuss This Space &rarr;
          </Link>
        </div>
      </div>
    </aside>
  );
}
