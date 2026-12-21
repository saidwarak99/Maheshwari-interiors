import Link from "next/link";
import { contentRepo } from "@content/repositories";
import { BrandMark } from "@components/brand/BrandMark";
import {
  ActionLink,
  EditorialHeading,
  Grid,
  ResponsiveFrame,
  Section,
} from "@design-system/index";

const PLANNED_HOMEPAGE_CHAPTERS = [
  { num: "01", name: "Entrance", surface: "Architectural Ink (#151513)", note: "Threshold hero — Phase 2" },
  { num: "02", name: "Philosophy", surface: "Warm Ivory (#F5F3EE)", note: "Editorial manifesto — Phase 2" },
  { num: "03", name: "Gallery", surface: "Warm Ivory / Mineral", note: "Horizontal exhibition — Phase 2" },
  { num: "04", name: "Rooms", surface: "Warm Ivory (#F5F3EE)", note: "Room-by-room discovery — Phase 2" },
  { num: "05", name: "Atelier", surface: "Charcoal (#35332F)", note: "Living Studio teaser — Phase 2/5" },
  { num: "06", name: "Details", surface: "Mineral (#DDD8CF)", note: "Materials & tactility — Phase 2" },
  { num: "07", name: "Studio", surface: "Warm Ivory (#F5F3EE)", note: "Practice & process — Phase 2" },
  { num: "08", name: "Your Space", surface: "Architectural Ink (#151513)", note: "Calm closing CTA — Phase 2" },
];

const ROUTE_INDEX = [
  { path: "/design-system", phase: "Phase 1 (Dev Only)", label: "Design System Visual Preview" },
  { path: "/projects", phase: "Phase 3", label: "Completed Projects Exhibition" },
  { path: "/designs", phase: "Phase 4", label: "Room Design Catalogue" },
  { path: "/saved", phase: "Phase 4", label: "Saved Shortlist (LocalStorage)" },
  { path: "/living-studio", phase: "Phase 5", label: "Living Studio 3D Walkthrough" },
  { path: "/services", phase: "Phase 6", label: "Approved Services" },
  { path: "/studio", phase: "Phase 6", label: "Studio Story" },
  { path: "/process", phase: "Phase 6", label: "Design & Execution Process" },
  { path: "/consultation", phase: "Phase 6", label: "Consultation Handoff" },
  { path: "/contact", phase: "Phase 6", label: "Verified Studio Contact" },
  { path: "/privacy", phase: "Phase 6", label: "Privacy & Data Handling" },
];

export default async function HomePlaceholderPage() {
  const business = await contentRepo.business.getBusinessInfo();
  const publishedProjects = await contentRepo.portfolio.listPublishedProjects();

  return (
    <>
      <Section surface="ink" spacing="spacious">
        <Grid className="items-center">
          <div className="col-span-4 space-y-8 md:col-span-8 lg:col-span-7">
            <p className="miw-eyebrow">Phase 1 — Foundation Shell (Development Placeholder)</p>
            <EditorialHeading as="h1" scale="display">
              {business.provisionalTaglines.hero}{" "}
              <span className="italic text-[var(--miw-taupe)]">Foundation.</span>
            </EditorialHeading>
            <p className="miw-measure text-base leading-relaxed text-[var(--miw-mineral)]">
              {business.philosophy} This temporary shell verifies the Next.js App Router
              architecture, approved brand assets, semantic design tokens, typography, and
              database-free content contracts prior to Phase 2 cinematic homepage development.
            </p>
            <div className="flex flex-wrap gap-4">
              <ActionLink href="/design-system" variant="primary">
                Open Design System Preview
              </ActionLink>
              <ActionLink href="/projects" variant="secondary">
                Inspect Route Stubs
              </ActionLink>
            </div>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <div className="border border-[var(--surface-border)] bg-[var(--surface-elevated)] p-8 md:p-12">
              <div className="flex flex-col items-center justify-center space-y-6 text-center">
                <BrandMark variant="stacked" tone="light" priority className="max-w-[260px]" />
                <p className="text-xs uppercase tracking-[0.14em] text-[var(--miw-taupe)]">
                  Approved Brand Identity — Light-on-Ink Variant
                </p>
              </div>
            </div>
          </div>
        </Grid>
      </Section>

      <Section surface="ivory" spacing="default">
        <Grid>
          <div className="col-span-4 space-y-6 md:col-span-8 lg:col-span-7">
            <EditorialHeading as="h2" scale="h2" eyebrow="SITEMAP.md Architecture">
              Planned Eight-Chapter Homepage Sequence
            </EditorialHeading>
            <p className="miw-measure text-sm text-[var(--surface-fg-muted)]">
              Phase 2 will implement the full scroll-choreographed sequence below. Published
              client projects currently in repository:{" "}
              <strong className="font-medium text-[var(--surface-fg)]">
                {publishedProjects.length}
              </strong>{" "}
              (honest empty state preserved until verified photography is provided).
            </p>
            <ol className="divide-y divide-[var(--surface-border)] border-y border-[var(--surface-border)]">
              {PLANNED_HOMEPAGE_CHAPTERS.map((chapter) => (
                <li
                  key={chapter.num}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-medium tracking-[0.14em] text-[var(--surface-fg-muted)]">
                      {chapter.num}
                    </span>
                    <span className="font-serif text-xl">{chapter.name}</span>
                  </div>
                  <span className="text-xs text-[var(--surface-fg-muted)]">
                    {chapter.surface} · {chapter.note}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="col-span-4 space-y-6 md:col-span-8 lg:col-span-5">
            <EditorialHeading as="h2" scale="h2" eyebrow="App Router Foundation">
              Initialized Routes
            </EditorialHeading>
            <ResponsiveFrame
              ratio="4/3"
              statusLabel="Phase 1 Placeholder Frame"
              caption="Aspect-locked media frame (4:3) awaiting verified project photography."
            />
            <ul className="divide-y divide-[var(--surface-border)] border-y border-[var(--surface-border)]">
              {ROUTE_INDEX.map((route) => (
                <li key={route.path}>
                  <Link
                    href={route.path}
                    className="flex min-h-[44px] items-center justify-between gap-4 py-2 text-sm hover:underline underline-offset-4"
                  >
                    <span className="font-medium">{route.label}</span>
                    <code className="text-xs text-[var(--surface-fg-muted)]">
                      {route.path}
                    </code>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Grid>
      </Section>
    </>
  );
}
