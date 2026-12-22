import Link from "next/link";

/**
 * Chapter 04 — The Rooms transition boundary.
 * Anchors the Warm Ivory exit from Charcoal Gallery ahead of Phase 2E.
 */
export function RoomsBoundary() {
  return (
    <section
      id="rooms-boundary"
      data-chapter="rooms"
      data-surface="ivory"
      aria-labelledby="rooms-boundary-heading"
      className="w-full border-t border-[#CFC8BC] bg-[#F5F3EE] py-14 text-[#151513] md:py-18 lg:py-20"
    >
      <div className="miw-container">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#CFC8BC] pt-4">
          <p className="miw-eyebrow text-[#57554E]">04 / The Rooms</p>
          <span className="text-xs tracking-[0.1em] text-[#57554E]">
            Room Typologies &amp; Joinery
          </span>
        </div>

        <div className="miw-grid mt-6 items-end gap-y-6">
          <div className="col-span-4 md:col-span-5 lg:col-span-7">
            <h2
              id="rooms-boundary-heading"
              className="font-serif text-[clamp(1.85rem,3.2vw,3rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#151513]"
            >
              Rooms composed for ritual &amp; everyday clarity.
            </h2>
          </div>

          <div className="col-span-4 space-y-3 md:col-span-3 lg:col-span-4 lg:col-start-9">
            <p className="text-sm leading-relaxed text-[#57554E]">
              Living rooms, modular kitchens, wardrobes, lighting and bespoke architectural details curated across residential and workplace commissions.
            </p>
            <Link
              href="/designs"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] underline decoration-[#A49B8C] underline-offset-8 transition-colors hover:decoration-[#151513]"
            >
              Browse room catalogue &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
