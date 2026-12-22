import Link from "next/link";

/**
 * Chapter 06 — The Details transition boundary.
 * Anchors the Warm Ivory (#F5F3EE) transition after The Atelier ahead of Phase 2G.
 */
export function DetailsBoundary() {
  return (
    <section
      id="details-boundary"
      data-chapter="details"
      data-surface="ivory"
      aria-labelledby="details-boundary-heading"
      className="w-full border-t border-[#CFC8BC] bg-[#F5F3EE] py-14 text-[#151513] md:py-18 lg:py-20"
    >
      <div className="miw-container">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#CFC8BC] pt-4">
          <p className="miw-eyebrow text-[#57554E]">06 / The Details</p>
          <span className="text-xs tracking-[0.1em] text-[#57554E]">
            Materials &amp; Craftsmanship
          </span>
        </div>

        <div className="miw-grid mt-6 items-end gap-y-6">
          <div className="col-span-4 md:col-span-5 lg:col-span-7">
            <h2
              id="details-boundary-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.35rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#151513]"
            >
              Beauty in <span className="italic text-[#35332F]">the details.</span>
            </h2>
          </div>

          <div className="col-span-4 space-y-3 md:col-span-3 lg:col-span-4 lg:col-start-9">
            <p className="text-sm leading-relaxed text-[#57554E]">
              Honed travertine, smoked fluted oak, bronze architectural glazing and recessed plinth lighting crafted to endure daily living.
            </p>
            <Link
              href="/process"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] underline decoration-[#A49B8C] underline-offset-8 transition-colors hover:decoration-[#151513]"
            >
              Explore our process &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
