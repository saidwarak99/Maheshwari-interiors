import Image from "next/image";
import Link from "next/link";
import type { EditorialPhotoSpec, ServiceNavigationTarget } from "./serviceDetailContent";

export interface ServiceClosingProps {
  eyebrow: string;
  headingStart: string;
  headingItalic: string;
  supportingCopy: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  image: EditorialPhotoSpec;
  nextService: ServiceNavigationTarget;
  sectionId?: string;
}

/**
 * Shared atmospheric Architectural Ink (#151513) closing band for service detail routes,
 * preserving consultation context and pairing a calm service-to-service editorial switch.
 */
export function ServiceClosing({
  eyebrow,
  headingStart,
  headingItalic,
  supportingCopy,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  image,
  nextService,
  sectionId = "service-closing",
}: ServiceClosingProps) {
  return (
    <section
      id={sectionId}
      data-surface="ink"
      aria-labelledby={`${sectionId}-heading`}
      className="relative w-full overflow-hidden border-t border-[#45423D] bg-[#151513] text-[#F5F3EE]"
    >
      {/* Background atmospheric frame on desktop */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="100vw"
          className="h-full w-full object-cover opacity-80"
          style={{ objectPosition: image.focalPoint }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#151513]/82 via-[#151513]/48 to-[#151513]/92"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_24%_60%,rgba(21,21,19,0.72)_0%,rgba(21,21,19,0.28)_52%,transparent_80%)]"
        />
      </div>

      <div className="miw-container relative z-10 space-y-10 py-14 md:py-20 lg:flex lg:min-h-[76svh] lg:flex-col lg:justify-between lg:py-24">
        {/* Top Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F3EE]/24 pt-4">
          <p className="miw-eyebrow text-[#DDD8CF]">{eyebrow}</p>
          <span className="text-xs tracking-[0.1em] text-[#DDD8CF]">
            Free Consultation &middot; Hyderabad
          </span>
        </div>

        {/* Mobile Image */}
        <figure className="space-y-2 lg:hidden">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#45423D] bg-[#201F1C]">
            <Image
              src={image.mobileSrc ?? image.src}
              alt={image.alt}
              width={image.mobileSrc ? 576 : image.width}
              height={image.mobileSrc ? 720 : image.height}
              sizes="(max-width: 1023px) 92vw, 720px"
              className="h-full w-full object-cover"
              style={{ objectPosition: image.focalPoint }}
            />
          </div>
          {image.caption ? (
            <figcaption className="text-xs text-[#A49B8C]">{image.caption}</figcaption>
          ) : null}
        </figure>

        {/* Main Closing Typography & Consultation CTAs */}
        <div className="miw-grid items-end gap-y-8 py-2 lg:py-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <h2
              id={`${sectionId}-heading`}
              className="font-serif text-[clamp(2.45rem,5.4vw,5.25rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#F5F3EE] drop-shadow-[0_2px_18px_rgba(21,21,19,0.55)]"
            >
              {headingStart}
              <span className="italic text-[#DDD8CF]">{headingItalic}</span>
            </h2>
          </div>

          <div className="col-span-4 space-y-6 border-t border-[#F5F3EE]/26 pt-5 md:col-span-8 lg:col-span-4 lg:col-start-9">
            <p className="text-[15px] leading-[1.72] text-[#F5F3EE]/94">{supportingCopy}</p>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <Link
                href={primaryCtaHref}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#F5F3EE] bg-[#F5F3EE] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] transition-colors hover:bg-transparent hover:text-[#F5F3EE] sm:w-auto"
              >
                {primaryCtaLabel} &rarr;
              </Link>
              <Link
                href={secondaryCtaHref}
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] underline decoration-[#A49B8C] underline-offset-8 transition-colors hover:decoration-[#F5F3EE]"
              >
                {secondaryCtaLabel} &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Restrained Service-to-Service & Back-to-Services Footer Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F3EE]/20 pt-6">
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#DDD8CF] transition-colors hover:text-[#F5F3EE]"
          >
            &larr; All Services
          </Link>

          <Link
            href={nextService.href}
            className="group inline-flex min-h-[44px] items-center gap-4 text-right"
          >
            <span className="space-y-0.5">
              <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[#A49B8C]">
                {nextService.eyebrow}
              </span>
              <span className="block font-serif text-xl italic text-[#F5F3EE] underline decoration-[#A49B8C]/60 underline-offset-4 group-hover:decoration-[#F5F3EE] md:text-2xl">
                {nextService.label} &rarr;
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
