import Link from "next/link";

/**
 * Minimal Phase 2C exit boundary preparing the Warm Ivory (#F5F3EE) ->
 * Charcoal (#35332F) transition into Chapter 03 (The Gallery, Phase 2D).
 * Compact vertical height avoids leaving an artificial blank dark void.
 */
export function GalleryBoundary() {
  return (
    <section
      id="gallery-boundary"
      data-chapter="gallery"
      data-surface="charcoal"
      aria-labelledby="gallery-boundary-heading"
      className="w-full bg-[#35332F] py-14 text-[#F5F3EE] md:py-20"
    >
      <div className="miw-container flex flex-col justify-between gap-6 border-t border-[#55524B] pt-8 sm:flex-row sm:items-end">
        <div className="space-y-3">
          <p className="miw-eyebrow text-[#DDD8CF]">03 / The Gallery</p>
          <h2
            id="gallery-boundary-heading"
            className="font-serif text-[clamp(1.75rem,3.4vw,3.25rem)] font-normal leading-[1.08] text-[#F5F3EE]"
          >
            Curated spatial studies,{" "}
            <span className="italic text-[#DDD8CF]">imagined with restraint.</span>
          </h2>
        </div>

        <Link
          href="/designs"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-sm font-medium tracking-[0.04em] text-[#F5F3EE] underline decoration-[#A49B8C] underline-offset-8 transition-colors hover:decoration-[#F5F3EE]"
        >
          Explore room concepts &rarr;
        </Link>
      </div>
    </section>
  );
}
