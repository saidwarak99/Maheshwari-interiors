"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type {
  BusinessStatItem,
  HomepageAssetConfig,
  StudioChapterContent,
} from "@content/types";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import {
  MOTION_DURATION,
  MOTION_EASING,
  MOTION_MEDIA_QUERIES,
  MOTION_STAGGER,
} from "@features/motion/tokens";

export interface StudioSectionProps {
  content: StudioChapterContent;
  asset: HomepageAssetConfig;
  publishedStats?: BusinessStatItem[];
}

/**
 * Chapter 07 — The Studio ("Thoughtfully imagined. Carefully crafted.").
 * Presents the Maheshwari Interiors Hyderabad practice introduction,
 * conditional 4-column desktop / 2x2 mobile approved statistics strip, conceptual
 * studio worktable study, and the four-stage Connect -> Design & Quote -> Execute -> Handover workflow.
 */
export function StudioSection({ content, asset, publishedStats }: StudioSectionProps) {
  const visibleStats =
    publishedStats ??
    content.stats.filter(
      (stat) => stat.clientConfirmed === true && stat.status === "verified"
    );
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const supportRef = useRef<HTMLDivElement>(null);
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const statsContainerRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      // Restrained reveals + image depth across desktop and mobile when motion is enabled
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = [line1Ref.current, line2Ref.current].filter(Boolean);
        if (lines.length > 0 && sectionRef.current) {
          gsap.fromTo(
            lines,
            { yPercent: 58, opacity: 0.25 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.95,
              stagger: MOTION_STAGGER.line,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 86%",
                once: true,
              },
            }
          );
        }

        if (supportRef.current) {
          gsap.fromTo(
            supportRef.current,
            { y: 16, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: MOTION_DURATION.entranceSupport,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: supportRef.current,
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        const statItems = Array.from(
          sectionRef.current?.querySelectorAll<HTMLElement>("[data-studio-stat]") ?? []
        );
        if (statItems.length > 0 && statsContainerRef.current) {
          gsap.fromTo(
            statItems,
            { y: 14, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.08,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: statsContainerRef.current,
                start: "top 90%",
                once: true,
              },
            }
          );
        }

        const frame = imageFrameRef.current;
        const img = imageRef.current;
        if (frame) {
          gsap.fromTo(
            frame,
            { y: 20, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              duration: 0.95,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: frame,
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        if (frame && img) {
          gsap.fromTo(
            img,
            { yPercent: -2.5, scale: 1.04 },
            {
              yPercent: 2.5,
              scale: 1.01,
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.65,
              },
            }
          );
        }

        const rows = Array.from(
          sectionRef.current?.querySelectorAll<HTMLElement>("[data-studio-process-row]") ?? []
        );
        if (rows.length > 0) {
          gsap.fromTo(
            rows,
            { y: 14, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.09,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: rows[0],
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        if (ctaRef.current) {
          gsap.fromTo(
            ctaRef.current,
            { y: 14, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: MOTION_EASING.editorialOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: ctaRef.current,
                start: "top 92%",
                once: true,
              },
            }
          );
        }
      });

      mm.add(MOTION_MEDIA_QUERIES.reducedMotion, () => {
        const targets = [
          line1Ref.current,
          line2Ref.current,
          supportRef.current,
          statsContainerRef.current,
          imageFrameRef.current,
          imageRef.current,
          ctaRef.current,
          ...Array.from(
            sectionRef.current?.querySelectorAll<HTMLElement>(
              "[data-studio-stat], [data-studio-process-row]"
            ) ?? []
          ),
        ].filter(Boolean);
        gsap.set(targets, { clearProps: "all", opacity: 1 });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="studio"
      data-chapter="studio"
      data-surface="charcoal"
      aria-labelledby="studio-heading"
      className="w-full border-t border-[#55524B] bg-[#35332F] py-16 text-[#F5F3EE] md:py-24 lg:py-28"
    >
      <div className="miw-container space-y-10 md:space-y-14 lg:space-y-16">
        {/* Chapter Metadata & Architectural Divider */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F3EE]/18 pt-4">
          <p className="miw-eyebrow text-[#DDD8CF]">{content.chapterLabel}</p>
          <span className="text-xs tracking-[0.1em] text-[#DDD8CF]">
            {content.secondaryLabel}
          </span>
        </div>

        {/* Asymmetric Editorial Introduction */}
        <div className="miw-grid items-end gap-y-6">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <h2
              id="studio-heading"
              className="font-serif text-[clamp(2.5rem,5.2vw,5rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#F5F3EE]"
            >
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span ref={line1Ref} className="block">
                  {content.headingLine1}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em] lg:pl-14 xl:pl-20">
                <span ref={line2Ref} className="block italic text-[#DDD8CF]">
                  {content.headingLine2}
                </span>
              </span>
            </h2>
          </div>

          <div
            ref={supportRef}
            className="col-span-4 space-y-3 border-t border-[#F5F3EE]/16 pt-4 md:col-span-7 lg:col-span-4 lg:col-start-9"
          >
            <p className="miw-measure text-[15px] leading-[1.72] text-[#DDD8CF]">
              {content.supportingCopy}
            </p>
          </div>
        </div>

        {/* Architectural Statistics Strip: rendered only once client-confirmed and published */}
        {visibleStats.length > 0 ? (
          <div
            ref={statsContainerRef}
            aria-label={content.statsTitle}
            className="space-y-3 border-y border-[#F5F3EE]/16 py-6 md:py-8"
          >
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-[#F5F3EE]/16">
              {visibleStats.map((stat, idx) => (
                <div
                  key={stat.id}
                  data-studio-stat={stat.id}
                  className={
                    idx === 0
                      ? "lg:pr-8"
                      : idx === visibleStats.length - 1
                        ? "lg:pl-8"
                        : "lg:px-8"
                  }
                >
                  <dt className="font-sans text-xs uppercase tracking-[0.12em] text-[#DDD8CF]">
                    {stat.label}
                  </dt>
                  <dd className="mt-1.5 font-serif text-[clamp(2.2rem,3.6vw,3.3rem)] font-normal leading-none tracking-[-0.02em] text-[#F5F3EE] tabular-nums">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-[11px] tracking-[0.05em] text-[#C7C0B3]">
              {content.statsDisclosure}
            </p>
          </div>
        ) : null}

        {/* Studio Image & Four-Stage Process Architectural Index */}
        <div className="miw-grid items-start gap-y-10 lg:gap-y-0">
          {/* Architectural Studio Photograph */}
          <figure className="col-span-4 space-y-3 md:col-span-8 lg:col-span-6">
            <div
              ref={imageFrameRef}
              data-studio-image-frame="true"
              className="relative aspect-[4/3] w-full overflow-hidden rounded-none border border-[#F5F3EE]/16 bg-[#2A2824]"
            >
              <Image
                ref={imageRef}
                src={asset.src}
                alt={asset.alt}
                width={asset.width}
                height={asset.height}
                sizes="(max-width: 1023px) 92vw, 48vw"
                loading="lazy"
                className="h-full w-full object-cover will-change-transform"
                style={{ objectPosition: asset.desktopFocalPoint }}
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#C7C0B3]">
              <span>{content.imageCaption}</span>
            </figcaption>
          </figure>

          {/* Four-Stage Process Architectural Index */}
          <div className="col-span-4 space-y-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[#F5F3EE]/18 pt-3">
              <p className="miw-eyebrow text-[#DDD8CF]">{content.processTitle}</p>
              <span className="text-[11px] tracking-[0.06em] text-[#C7C0B3]">
                {content.processStages.length} Stages
              </span>
            </div>

            <ol className="divide-y divide-[#F5F3EE]/16 border-b border-[#F5F3EE]/16">
              {content.processStages.map((stage) => (
                <li
                  key={stage.id}
                  data-studio-process-row={stage.stepNumber}
                  className="grid grid-cols-[2.75rem_1fr] items-baseline gap-x-4 py-4 md:py-5"
                >
                  <span className="font-sans text-xs font-medium tracking-[0.16em] text-[#C7C0B3] tabular-nums">
                    {stage.stepNumber}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-serif text-[clamp(1.45rem,2.1vw,1.9rem)] font-normal leading-tight text-[#F5F3EE]">
                      {stage.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#DDD8CF]">
                      {stage.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="text-[11px] tracking-[0.05em] text-[#C7C0B3]">
              {content.processDisclosure}
            </p>
          </div>
        </div>

        {/* Studio Navigation Band */}
        <div
          ref={ctaRef}
          className="flex flex-col items-start justify-between gap-5 border-t border-[#F5F3EE]/18 pt-8 sm:flex-row sm:items-center"
        >
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            <Link
              href={content.primaryCtaHref}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#F5F3EE]/70 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE] hover:bg-[#F5F3EE] hover:text-[#151513]"
            >
              {content.primaryCtaLabel} &rarr;
            </Link>
            <Link
              href={content.secondaryCtaHref}
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] underline decoration-[#A49B8C] underline-offset-8 transition-colors hover:decoration-[#F5F3EE]"
            >
              {content.secondaryCtaLabel} &rarr;
            </Link>
          </div>
          <p className="text-xs text-[#C7C0B3]">
            Hyderabad · Architectural Interior Practice
          </p>
        </div>
      </div>
    </section>
  );
}
