import Link from "next/link";

/**
 * Chapter 07 — The Studio transition boundary.
 * Anchors the Charcoal (#35332F) transition after The Details ahead of Phase 2H.
 */
export function StudioBoundary() {
  return (
    <section
      id="studio-boundary"
      data-chapter="studio"
      data-surface="charcoal"
      aria-labelledby="studio-boundary-heading"
      className="w-full border-t border-[#55524B] bg-[#35332F] py-14 text-[#F5F3EE] md:py-18 lg:py-20"
    >
      <div className="miw-container">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F3EE]/18 pt-4">
          <p className="miw-eyebrow text-[#DDD8CF]">07 / The Studio</p>
          <span className="text-xs tracking-[0.1em] text-[#DDD8CF]">
            Practice &amp; Execution
          </span>
        </div>

        <div className="miw-grid mt-6 items-end gap-y-6">
          <div className="col-span-4 md:col-span-5 lg:col-span-7">
            <h2
              id="studio-boundary-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.35rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#F5F3EE]"
            >
              Thoughtful design,{" "}
              <span className="italic text-[#DDD8CF]">quietly executed.</span>
            </h2>
          </div>

          <div className="col-span-4 space-y-3 md:col-span-3 lg:col-span-4 lg:col-start-9">
            <p className="text-sm leading-relaxed text-[#DDD8CF]">
              Discover how Maheshwari Interior Works approaches spatial planning, detailing and execution across residential and commercial environments.
            </p>
            <Link
              href="/studio"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] underline decoration-[#A49B8C] underline-offset-8 transition-colors hover:decoration-[#F5F3EE]"
            >
              Explore the studio &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
