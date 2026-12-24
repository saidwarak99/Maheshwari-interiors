import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { NAVIGATION_CONFIG } from "@content/data/navigation";
import { contentRepo } from "@content/repositories";

const ROOT = path.resolve(import.meta.dirname, "..");

describe("Phase 2I — Unified Homepage Integration & Layout Contracts", () => {
  it("mounts all eight homepage chapters sequentially without unapproved runtime dependencies", () => {
    const pageSrc = fs.readFileSync(path.join(ROOT, "src/app/page.tsx"), "utf8");
    const expectedOrder = [
      "<ArchitecturalThresholdHero",
      "<PhilosophySection",
      "<GallerySection",
      "<RoomsSection",
      "<AtelierSection",
      "<DetailsSection",
      "<StudioSection",
      "<YourSpaceSection",
    ];

    let cursor = -1;
    for (const tag of expectedOrder) {
      const idx = pageSrc.indexOf(tag);
      expect(idx, `Missing homepage chapter ${tag}`).toBeGreaterThan(cursor);
      cursor = idx;
    }

    expect(pageSrc).not.toMatch(/three|supabase|@supabase|useEffect.*fetch/i);
  });

  it("enforces adaptive header solid modes over dark scrolling sections and sticky scroll padding", () => {
    const headerSrc = fs.readFileSync(path.join(ROOT, "src/components/layout/SiteHeader.tsx"), "utf8");
    const globalsSrc = fs.readFileSync(path.join(ROOT, "src/app/globals.css"), "utf8");
    const footerSrc = fs.readFileSync(path.join(ROOT, "src/components/layout/SiteFooter.tsx"), "utf8");

    expect(headerSrc).toContain('"transparent-opening"');
    expect(headerSrc).toContain('"hero-scrimmed"');
    expect(headerSrc).toContain('"solid-ink"');
    expect(headerSrc).toContain('"solid-charcoal"');
    expect(headerSrc).toContain('"solid-mineral"');
    expect(headerSrc).toContain('"solid-ivory"');
    expect(headerSrc).toContain('bg-[#151513]');
    expect(headerSrc).toContain('bg-[#35332F]');
    expect(headerSrc).toContain('bg-[#F5F3EE]');
    expect(headerSrc).toContain('bg-[#DDD8CF]');

    expect(globalsSrc).toContain("scroll-padding-top");
    expect(footerSrc).toContain("max-w-[184px] md:max-w-[216px]");
    expect(footerSrc).toContain("min-[350px]:grid-cols-2");
  });

  it("verifies every navigation, footer, and chapter route exists inside src/app", async () => {
    const [studio, yourSpace, details, atelier, rooms, gallery] = await Promise.all([
      contentRepo.studio.getStudioChapter(),
      contentRepo.yourSpace.getYourSpaceChapter(),
      contentRepo.details.getDetailsChapter(),
      contentRepo.atelier.getAtelierChapter(),
      contentRepo.rooms.getRoomsChapter(),
      contentRepo.gallery.getGalleryChapter(),
    ]);

    const hrefs = new Set<string>([
      NAVIGATION_CONFIG.cta.href,
      ...NAVIGATION_CONFIG.primary.map((i) => i.href),
      ...NAVIGATION_CONFIG.secondary.map((i) => i.href),
      ...NAVIGATION_CONFIG.footerGroups.flatMap((g) => g.links.map((l) => l.href)),
      studio.primaryCtaHref,
      studio.secondaryCtaHref,
      yourSpace.primaryCtaHref,
      yourSpace.secondaryCtaHref,
      details.ctaHref,
      atelier.ctaHref,
      gallery.exitCtaHref,
      ...rooms.rooms.map((r) => r.catalogueHref.split("?")[0]!),
    ]);

    for (const href of hrefs) {
      const routeSegment = href === "/" ? "" : href.replace(/^\//, "");
      const pagePath = path.join(ROOT, "src/app", routeSegment, "page.tsx");
      expect(fs.existsSync(pagePath), `Missing App Router page for route "${href}"`).toBe(true);
    }
  });
});
