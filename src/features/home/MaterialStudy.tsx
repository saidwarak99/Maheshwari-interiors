"use client";

import Image from "next/image";
import { forwardRef } from "react";
import type { HomepageAssetConfig, MaterialJournalStudy } from "@content/types";
import { cn } from "@lib/cn";

export interface MaterialStudyProps {
  study: MaterialJournalStudy;
  asset: HomepageAssetConfig;
  className?: string;
}

/**
 * Individual tactile architectural specimen for Chapter 06 — The Details.
 * Displays material number, photograph, statement, description, and conceptual disclosure
 * cleanly without hover-dependent information or interactive button affordances.
 */
export const MaterialStudy = forwardRef<HTMLElement, MaterialStudyProps>(
  function MaterialStudy({ study, asset, className }, ref) {
    const isPortrait = study.aspectRatio === "3/4";

    return (
      <article
        ref={ref}
        data-material-study={study.id}
        className={cn("group space-y-4", className)}
      >
        <figure className="space-y-4">
          <div
            data-material-frame="true"
            className={cn(
              "relative w-full overflow-hidden rounded-none border border-[#CFC8BC] bg-[#DDD8CF]",
              isPortrait ? "aspect-[3/4]" : "aspect-[4/3]"
            )}
          >
            <Image
              data-material-img="true"
              src={asset.src}
              alt={asset.alt}
              width={asset.width}
              height={asset.height}
              sizes={
                isPortrait
                  ? "(max-width: 1023px) 92vw, 34vw"
                  : "(max-width: 1023px) 92vw, 56vw"
              }
              loading="lazy"
              className="h-full w-full object-cover will-change-transform transition-transform duration-700 ease-out lg:group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
              style={{ objectPosition: asset.desktopFocalPoint }}
            />
          </div>

          <figcaption className="space-y-2 border-t border-[#CFC8BC] pt-3">
            <div className="flex flex-col gap-1 lg:flex-row lg:items-baseline lg:justify-between lg:gap-2">
              <div className="flex items-baseline gap-3">
                <span className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#57554E] tabular-nums">
                  {study.studyNumber}
                </span>
                <h3 className="font-serif text-[clamp(1.4rem,2vw,1.85rem)] font-normal leading-tight text-[#151513]">
                  {study.title}
                </h3>
              </div>
              <span className="text-[11px] tracking-[0.06em] text-[#57554E]">
                {study.disclosure}
              </span>
            </div>

            <p className="font-serif text-lg italic leading-snug text-[#35332F]">
              {study.statement}
            </p>
            <p className="max-w-[46ch] text-sm leading-relaxed text-[#57554E]">
              {study.description}
            </p>
          </figcaption>
        </figure>
      </article>
    );
  }
);
