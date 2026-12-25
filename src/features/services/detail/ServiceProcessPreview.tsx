import Link from "next/link";
import type { ProcessStage } from "@content/types";
import { cn } from "@lib/cn";

export interface ServiceProcessPreviewProps {
  variant: "horizontal-sequence" | "indexed-grid" | "structured-matrix";
  eyebrow: string;
  heading: string;
  intro: string;
  stages: ProcessStage[];
  ctaLabel: string;
  ctaHref: string;
  sectionId?: string;
}

/**
 * Shared verified 4-stage process preview adapted to three distinct editorial layouts
 * (horizontal sequence for Residential, 2x2 indexed grid for Commercial, structured matrix for Workplace).
 */
export function ServiceProcessPreview({
  variant,
  eyebrow,
  heading,
  intro,
  stages,
  ctaLabel,
  ctaHref,
  sectionId,
}: ServiceProcessPreviewProps) {
  return (
    <section
      id={sectionId}
      data-surface="ivory"
      aria-labelledby={`${sectionId ?? variant}-heading`}
      className="w-full border-t border-[#CFC8BC] bg-[#F5F3EE] py-16 text-[#151513] md:py-24 lg:py-28"
    >
      <div className="miw-container space-y-10 lg:space-y-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#CFC8BC] pt-4">
          <p className="miw-eyebrow text-[#57554E]">{eyebrow}</p>
          <span className="text-xs tracking-[0.1em] text-[#57554E]">
            Four-Stage Practice Workflow
          </span>
        </div>

        <div className="miw-grid items-end gap-y-5">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <h2
              id={`${sectionId ?? variant}-heading`}
              className="font-serif text-[clamp(2.2rem,4.4vw,4.1rem)] font-normal leading-[1.06] tracking-[-0.018em] text-[#151513]"
            >
              {heading}
            </h2>
          </div>
          <div className="col-span-4 md:col-span-7 lg:col-span-4 lg:col-start-9">
            <p className="text-[15px] leading-[1.7] text-[#35332F]">{intro}</p>
          </div>
        </div>

        {variant === "horizontal-sequence" ? (
          <ol className="grid grid-cols-1 gap-8 border-y border-[#CFC8BC] py-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#CFC8BC] lg:py-10">
            {stages.map((stage, idx) => (
              <li
                key={stage.id}
                className={cn(
                  "space-y-3 border-b border-[#CFC8BC] pb-6 last:border-b-0 last:pb-0 md:border-b-0 md:pb-0",
                  idx > 0 ? "lg:pl-7" : "",
                  idx < stages.length - 1 ? "lg:pr-7" : ""
                )}
              >
                <span className="inline-block font-sans text-xs font-medium tracking-[0.16em] text-[#57554E] tabular-nums">
                  STAGE {stage.stepNumber}
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#151513]">{stage.title}</h3>
                <p className="text-sm leading-[1.7] text-[#35332F]">{stage.summary}</p>
              </li>
            ))}
          </ol>
        ) : variant === "indexed-grid" ? (
          <ol className="grid grid-cols-1 gap-px border border-[#CFC8BC] bg-[#CFC8BC] md:grid-cols-2">
            {stages.map((stage) => (
              <li
                key={stage.id}
                className="flex flex-col justify-between gap-5 bg-[#F5F3EE] p-6 md:p-8 lg:p-10"
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-[#CFC8BC] pb-4">
                  <h3 className="font-serif text-2xl font-normal text-[#151513] lg:text-3xl">
                    {stage.title}
                  </h3>
                  <span className="font-serif text-3xl italic text-[#57554E] tabular-nums">
                    {stage.stepNumber}
                  </span>
                </div>
                <p className="text-[15px] leading-[1.7] text-[#35332F]">{stage.summary}</p>
              </li>
            ))}
          </ol>
        ) : (
          <ol className="divide-y divide-[#CFC8BC] border-y border-[#CFC8BC]">
            {stages.map((stage) => (
              <li
                key={stage.id}
                className="grid grid-cols-1 items-baseline gap-3 py-6 md:grid-cols-12 md:gap-8"
              >
                <span className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#57554E] tabular-nums md:col-span-2">
                  Phase {stage.stepNumber}
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#151513] md:col-span-4">
                  {stage.title}
                </h3>
                <p className="text-[15px] leading-[1.7] text-[#35332F] md:col-span-6">
                  {stage.summary}
                </p>
              </li>
            ))}
          </ol>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href={ctaHref}
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#151513] bg-[#151513] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:bg-transparent hover:text-[#151513]"
          >
            {ctaLabel} &rarr;
          </Link>
          <span className="text-xs text-[#57554E]">
            Specific project milestones and terms are confirmed transparently in writing.
          </span>
        </div>
      </div>
    </section>
  );
}
