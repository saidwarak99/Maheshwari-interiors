import Link from "next/link";

/**
 * Chapter 05 — The Atelier transition boundary.
 * Anchors the calm Mineral (#DDD8CF) handoff after The Rooms ahead of Phase 2F.
 */
export function AtelierBoundary() {
  return (
    <section
      id="atelier-boundary"
      data-chapter="atelier"
      data-surface="mineral"
      aria-labelledby="atelier-boundary-heading"
      className="w-full border-t border-[#BEB7A9] bg-[#DDD8CF] py-16 text-[#151513] md:py-20 lg:py-24"
    >
      <div className="miw-container">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#BEB7A9] pt-4">
          <p className="miw-eyebrow text-[#4A4841]">05 / The Atelier</p>
          <span className="text-xs tracking-[0.1em] text-[#4A4841]">
            Upcoming Spatial Walkthrough
          </span>
        </div>

        <div className="miw-grid mt-6 items-end gap-y-6 lg:mt-8">
          <div className="col-span-4 md:col-span-5 lg:col-span-7">
            <h2
              id="atelier-boundary-heading"
              className="font-serif text-[clamp(2.2rem,4.4vw,4.1rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#151513]"
            >
              Step <span className="italic text-[#35332F]">inside.</span>
            </h2>
          </div>

          <div className="col-span-4 space-y-3 md:col-span-3 lg:col-span-4 lg:col-start-9">
            <p className="text-sm leading-relaxed text-[#35332F]">
              Explore how architectural proportions, natural daylight and material finishes compose an interior volume before construction begins.
            </p>
            <p className="text-xs text-[#4A4841]">
              Interactive 3D walkthrough opens in the dedicated studio experience in an upcoming release.
            </p>
            <Link
              href="/living-studio"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] underline decoration-[#4A4841] underline-offset-8 transition-colors hover:decoration-[#151513]"
            >
              View studio preview &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
