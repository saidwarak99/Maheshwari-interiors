import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BrandMark } from "@components/brand/BrandMark";
import { contentRepo } from "@content/repositories";
import {
  ActionLink,
  Button,
  EditorialHeading,
  Grid,
  PALETTE,
  ResponsiveFrame,
  SEMANTIC_TEXT_ACCESSIBILITY,
  SPACING_SCALE,
  Section,
} from "@design-system/index";
import { EditorialTestimonialsPreview } from "@features/testimonials/EditorialTestimonialsPreview";
import { contrastRatio } from "@lib/contrast";

export const metadata: Metadata = {
  title: "Design System Preview (Development)",
  description:
    "Temporary Phase 1 visual verification page for colour tokens, typography, spacing, logo variants, testimonial preview, and layout primitives.",
  robots: { index: false, follow: false },
};

export default async function DesignSystemPreviewPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const pendingTestimonials = await contentRepo.testimonials.listPendingPreviewTestimonials();
  const paletteEntries = Object.values(PALETTE);
  const contrastPairs = Object.values(SEMANTIC_TEXT_ACCESSIBILITY).map((pair) => ({
    ...pair,
    ratio: contrastRatio(pair.fg, pair.bg),
  }));

  return (
    <>
      <Section surface="ivory" spacing="default">
        <div className="space-y-6">
          <div className="inline-flex border border-[var(--surface-border)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.14em]">
            Development Verification Only · /design-system
          </div>
          <EditorialHeading as="h1" scale="h1" eyebrow="Phase 3A Visual Verification">
            Maheshwari Interiors{" "}
            <span className="italic">Design System</span>
          </EditorialHeading>
          <p className="miw-measure text-base text-[var(--surface-fg-muted)]">
            This temporary development route verifies the approved colour palette, WCAG 2.2 AA
            text contrast pairings, Manrope &amp; Instrument Serif typography, 4px spacing tokens,
            brand logo variants, and responsive 4/8/12 editorial grid primitives.
          </p>
        </div>
      </Section>

      {/* 1. Core Colour Palette & Contrast Verification */}
      <Section surface="mineral" spacing="default">
        <div className="space-y-10">
          <EditorialHeading as="h2" scale="h2" eyebrow="01 · Colour Architecture">
            Core Palette &amp; Accessible Contrast
          </EditorialHeading>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {paletteEntries.map((swatch) => (
              <div
                key={swatch.hex}
                className="border border-[var(--surface-border)] bg-[var(--miw-ivory)] p-4"
              >
                <div
                  className="h-24 w-full border border-[var(--surface-border)]"
                  style={{ backgroundColor: swatch.hex }}
                />
                <p className="mt-3 text-sm font-medium text-[var(--miw-ink)]">{swatch.name}</p>
                <p className="font-mono text-xs text-[var(--miw-muted-light)]">{swatch.hex}</p>
                <p className="mt-1.5 text-xs leading-snug text-[var(--miw-muted-light)]">
                  {swatch.role}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="miw-h3">Verified Text Contrast Pairings (WCAG 2.2 AA &ge; 4.5:1)</h3>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {contrastPairs.map((pair) => (
                <div
                  key={pair.label}
                  className="flex items-center justify-between gap-4 border border-[var(--surface-border)] p-4"
                  style={{ backgroundColor: pair.bg, color: pair.fg }}
                >
                  <div>
                    <p className="text-sm font-medium">{pair.label}</p>
                    <p className="mt-1 font-mono text-xs opacity-90">
                      {pair.fg} on {pair.bg}
                    </p>
                  </div>
                  <span className="shrink-0 border border-current px-2 py-0.5 font-mono text-xs">
                    {pair.ratio.toFixed(2)}:1
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 2. Brand Asset Variants */}
      <Section surface="ivory" spacing="default">
        <div className="space-y-10">
          <EditorialHeading as="h2" scale="h2" eyebrow="02 · Approved Brand Identity">
            Logo Variants Across Light &amp; Dark Surfaces
          </EditorialHeading>

          <Grid>
            <div className="col-span-4 space-y-4 border border-[var(--surface-border)] bg-[var(--miw-ivory)] p-8 md:col-span-4 lg:col-span-6">
              <p className="miw-eyebrow">Stacked Dark on Warm Ivory (#F5F3EE)</p>
              <div className="flex min-h-[180px] items-center justify-center">
                <BrandMark variant="stacked" tone="dark" className="max-w-[260px]" />
              </div>
              <p className="miw-eyebrow pt-4">Horizontal Lockup (Light Header)</p>
              <BrandMark variant="horizontal" tone="dark" className="max-h-12 w-auto" />
            </div>

            <div
              data-surface="ink"
              className="col-span-4 space-y-4 border border-[var(--miw-border-dark)] bg-[var(--miw-ink)] p-8 text-[var(--miw-ivory)] md:col-span-4 lg:col-span-6"
            >
              <p className="miw-eyebrow">Stacked Light on Architectural Ink (#151513)</p>
              <div className="flex min-h-[180px] items-center justify-center">
                <BrandMark variant="stacked" tone="light" className="max-w-[260px]" />
              </div>
              <p className="miw-eyebrow pt-4">Horizontal Lockup (Dark Header)</p>
              <BrandMark variant="horizontal" tone="light" className="max-h-12 w-auto" />
            </div>
          </Grid>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex flex-col items-center justify-center border border-[var(--surface-border)] bg-[var(--miw-ivory)] p-6 text-center">
              <BrandMark variant="monogram" tone="dark" className="h-24 w-24" />
              <p className="mt-3 text-xs text-[var(--surface-fg-muted)]">Monogram Dark (512×512)</p>
            </div>
            <div className="flex flex-col items-center justify-center border border-[var(--surface-border)] bg-[var(--miw-charcoal)] p-6 text-center text-[var(--miw-ivory)]">
              <BrandMark variant="monogram" tone="light" className="h-24 w-24" />
              <p className="mt-3 text-xs text-[var(--miw-mineral)]">Monogram Light on Charcoal</p>
            </div>
            <div className="flex flex-col items-center justify-center border border-[var(--surface-border)] bg-[var(--miw-mineral)] p-6 text-center">
              <BrandMark variant="monogram" tone="dark" className="h-24 w-24" />
              <p className="mt-3 text-xs text-[var(--miw-muted-mineral)]">
                Monogram Dark on Mineral
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* 3. Typography & Measure */}
      <Section surface="ink" spacing="default">
        <div className="space-y-10">
          <EditorialHeading as="h2" scale="h2" eyebrow="03 · Editorial Typography">
            Instrument Serif &amp; Manrope Fluid Scale
          </EditorialHeading>

          <div className="space-y-6 border-t border-[var(--surface-border)] pt-6">
            <div>
              <p className="miw-eyebrow">Display · Instrument Serif 400 · clamp(2.75rem, 6.8vw, 7.5rem)</p>
              <p className="miw-display mt-2">Beyond spaces.</p>
            </div>
            <div>
              <p className="miw-eyebrow">H1 · Instrument Serif 400 + Italic · clamp(2.15rem, 4.4vw, 4.5rem)</p>
              <p className="miw-h1 mt-2">
                Minimal when still. <span className="italic text-[var(--miw-taupe)]">Cinematic when moving.</span>
              </p>
            </div>
            <div>
              <p className="miw-eyebrow">H2 · Instrument Serif 400 · clamp(1.65rem, 3vw, 3rem)</p>
              <p className="miw-h2 mt-2">Designed around the way you live.</p>
            </div>
            <div>
              <p className="miw-eyebrow">H3 · Manrope 500 · clamp(1.25rem, 1.75vw, 1.65rem)</p>
              <p className="miw-h3 mt-2">Architectural proportions, natural daylight, and restrained materiality.</p>
            </div>
            <div>
              <p className="miw-eyebrow">Body · Manrope 400 · Optimal Measure 64ch</p>
              <p className="miw-measure mt-2 text-base leading-relaxed text-[var(--miw-mineral)]">
                Every interior sequence balances stillness and depth. Surfaces transition deliberately
                between Architectural Ink and Warm Ivory while preserving comfortable line length,
                generous breathing room, and reliable keyboard legibility.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* 4. Spacing, Interactive States & Grid Primitives */}
      <Section surface="ivory" spacing="default">
        <div className="space-y-12">
          <EditorialHeading as="h2" scale="h2" eyebrow="04 · Layout & Interaction">
            Spacing Tokens, Buttons &amp; Responsive Frames
          </EditorialHeading>

          <div className="space-y-3">
            {SPACING_SCALE.map((item) => (
              <div key={item.token} className="flex items-center gap-4 text-xs">
                <code className="w-24 shrink-0 text-[var(--surface-fg)]">{item.token}</code>
                <span className="w-14 shrink-0 text-[var(--surface-fg-muted)]">{item.px}</span>
                <div
                  className="h-3 bg-[var(--miw-charcoal)]"
                  style={{ width: item.px }}
                  aria-hidden="true"
                />
                <span className="hidden text-[var(--surface-fg-muted)] sm:inline">{item.usage}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 border-y border-[var(--surface-border)] py-6">
            <Button variant="primary">Primary Action</Button>
            <Button variant="secondary">Secondary Action</Button>
            <Button variant="ghost">Editorial Text Link</Button>
            <ActionLink href="/" variant="secondary">
              Back to Overview
            </ActionLink>
          </div>

          <Grid>
            <div className="col-span-4 md:col-span-4 lg:col-span-6">
              <ResponsiveFrame
                ratio="16/9"
                statusLabel="16:9 Landscape"
                caption="Desktop threshold ratio placeholder"
              />
            </div>
            <div className="col-span-4 md:col-span-4 lg:col-span-3">
              <ResponsiveFrame
                ratio="4/3"
                statusLabel="4:3 Editorial"
                caption="Room & catalogue ratio"
              />
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-3">
              <ResponsiveFrame
                ratio="3/4"
                statusLabel="3:4 Portrait"
                caption="Mobile & detail frame"
              />
            </div>
          </Grid>
        </div>
      </Section>

      {/* 5. Editorial Testimonial Component Preview (Legacy Unapproved Archive) */}
      <Section surface="mineral" spacing="default">
        <div className="space-y-8">
          <EditorialHeading as="h2" scale="h2" eyebrow="05 · Pending Permission Preview">
            Editorial Testimonial Preview
          </EditorialHeading>
          <p className="miw-measure text-sm text-[var(--miw-muted-mineral)]">
            Development-only preview preserving verbatim OM Creative Works client quotations
            pending attribution and publication sign-off. Not rendered on public homepage or
            published routes (`listPublishedTestimonials()` returns empty).
          </p>
          <EditorialTestimonialsPreview testimonials={pendingTestimonials} />
        </div>
      </Section>
    </>
  );
}
