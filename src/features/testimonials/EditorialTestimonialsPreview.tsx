"use client";

import { useState } from "react";
import type { ClientTestimonial } from "@content/types";
import { cn } from "@lib/cn";

export interface EditorialTestimonialsPreviewProps {
  testimonials: ClientTestimonial[];
  className?: string;
}

/**
 * Editorial client testimonial preview component for development review (/design-system).
 * Preserves verbatim legacy OM Creative Works quotes without altering wording,
 * adding star ratings, generating portraits, or enabling auto-play carousels.
 * Excluded from public production pages until client permission and attribution are confirmed.
 */
export function EditorialTestimonialsPreview({
  testimonials,
  className,
}: EditorialTestimonialsPreviewProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (testimonials.length === 0) {
    return null;
  }

  const active = testimonials[activeIndex] ?? testimonials[0]!;
  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % testimonials.length);

  return (
    <div
      data-component="editorial-testimonials-preview"
      className={cn(
        "border border-[var(--surface-border)] bg-[#F5F3EE] p-8 text-[#151513] md:p-12",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#CFC8BC] pb-4">
        <p className="miw-eyebrow text-[#57554E]">
          Legacy Client Reflections · Published Under {active.sourceBrand}
        </p>
        <span className="border border-[#CFC8BC] px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-[#57554E]">
          Pending Permission &amp; Attribution Sign-Off
        </span>
      </div>

      <div className="mt-8 space-y-8">
        <blockquote className="font-serif text-[clamp(1.5rem,2.7vw,2.35rem)] font-normal leading-[1.3] text-[#151513]">
          &ldquo;{active.originalQuote}&rdquo;
        </blockquote>

        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-[#CFC8BC] pt-6">
          <div>
            <p className="font-serif text-xl text-[#151513]">{active.name}</p>
            <p className="mt-0.5 text-xs tracking-[0.06em] text-[#57554E]">
              {active.legacyDesignation} · Legacy attribution pending confirmation (no endorsement implied)
            </p>
          </div>

          <div className="flex items-center gap-3" role="group" aria-label="Testimonial preview navigation">
            <span className="mr-2 font-sans text-xs text-[#57554E] tabular-nums">
              0{activeIndex + 1} / 0{testimonials.length}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous client testimonial"
              className="inline-flex min-h-[44px] items-center border border-[#CFC8BC] px-4 text-xs font-medium uppercase tracking-[0.12em] text-[#151513] transition-colors hover:border-[#151513]"
            >
              &larr; Prev
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next client testimonial"
              className="inline-flex min-h-[44px] items-center border border-[#CFC8BC] px-4 text-xs font-medium uppercase tracking-[0.12em] text-[#151513] transition-colors hover:border-[#151513]"
            >
              Next &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
