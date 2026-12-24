import { validatePublicSiteOrigin } from "@lib/env";
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { BUSINESS_INFO } from "@content/data/business";
import { DESIGNS_DATA } from "@content/data/designs";
import { MEDIA_ASSETS } from "@content/data/media";
import { DESIGN_STYLES, MATERIAL_SPECS, ROOM_CATEGORIES } from "@content/data/taxonomy";
import { contentRepo } from "@content/repositories";
import {
  deriveAvailableFilterOptions,
  filterCatalogueDesigns,
  parseCatalogueFiltersFromSearchParams,
  parseSavedDesignIds,
  resolveCatalogueDesign,
  resolveCollectionCards,
  resolveSavedDesigns,
  serializeCatalogueFiltersToSearchParams,
} from "@features/catalogue";
import {
  buildCatalogueConsultationHref,
  buildCatalogueConsultationMessage,
  buildQuickWhatsAppUrl,
  resolveConsultationDesigns,
} from "@features/consultation";
import { metadata as designsPageMetadata } from "../src/app/designs/page";
import { generateMetadata as generateDesignDetailMetadata } from "../src/app/designs/[slug]/page";
import { metadata as savedPageMetadata } from "../src/app/saved/page";
import sitemap from "../src/app/sitemap";

describe("Phase 4B — Curated Architectural Showroom, Shortlist & Consultation Integration", () => {
  it("synchronizes combined URL filter parameters cleanly across refresh & back/forward", () => {
    const urlParams = new URLSearchParams(
      "collection=living-rooms&style=style-warm-editorial&material=mat-taupe-travertine&colour=Mineral&q=courtyard&sort=title-asc"
    );
    const parsed = parseCatalogueFiltersFromSearchParams(urlParams, ROOM_CATEGORIES);
    expect(parsed).toEqual({
      collection: "room-living-rooms",
      style: "style-warm-editorial",
      material: "mat-taupe-travertine",
      colour: "Mineral",
      search: "courtyard",
      sort: "title-asc",
    });

    const matches = filterCatalogueDesigns(DESIGNS_DATA, parsed, ROOM_CATEGORIES);
    expect(matches.map((d) => d.slug)).toEqual(["courtyard-daylight-living-concept"]);

    const roundTrip = serializeCatalogueFiltersToSearchParams(parsed, ROOM_CATEGORIES).toString();
    expect(roundTrip).toContain("collection=living-rooms");
    expect(roundTrip).toContain("q=courtyard");
    expect(roundTrip).toContain("sort=title-asc");
  });

  it("exposes all 8 collections cleanly while handling empty collections and avoiding stretched detail crops", () => {
    const cards = resolveCollectionCards(ROOM_CATEGORIES, DESIGNS_DATA, MEDIA_ASSETS);
    expect(cards).toHaveLength(8);

    const bySlug = new Map(cards.map((c) => [c.collection.slug, c]));
    expect(bySlug.get("living-rooms")?.designCount).toBe(2);
    expect(bySlug.get("entrance-doors")?.designCount).toBe(2);
    expect(bySlug.get("entrance-doors")?.coverMedia?.width).toBeGreaterThanOrEqual(800);
    expect(bySlug.get("architectural-lighting")?.designCount).toBe(2);
    expect(bySlug.get("glass-profiles")?.designCount).toBe(2);
    expect(bySlug.get("modular-kitchens")?.designCount).toBe(1);
    expect(bySlug.get("home-theatres")?.designCount).toBe(2);
    expect(bySlug.get("home-theatres")?.coverMedia?.width).toBeGreaterThanOrEqual(800);
    expect(bySlug.get("tv-units")?.designCount).toBe(2);
    expect(bySlug.get("tv-units")?.coverMedia?.width).toBeGreaterThanOrEqual(800);
    expect(bySlug.get("wardrobes")?.designCount).toBe(1);

    // Verify no cover image uses < 800px low-res detail crops
    for (const card of cards) {
      if (card.coverMedia) {
        expect(card.coverMedia.width).toBeGreaterThanOrEqual(800);
      }
    }

    // Derive meaningful filter options strictly from published catalogue content
    const options = deriveAvailableFilterOptions(DESIGNS_DATA, DESIGN_STYLES, MATERIAL_SPECS);
    expect(options.styles.length).toBeGreaterThan(0);
    expect(options.materials.length).toBeGreaterThan(0);
    expect(options.colours.length).toBeGreaterThan(0);
  });

  it("handles invalid and unpublished design slugs via 404 metadata and repository exclusion", async () => {
    const unknownSlug = await contentRepo.catalogue.getDesignBySlug("non-existent-showroom-design");
    expect(unknownSlug).toBeNull();

    const missingMeta = await generateDesignDetailMetadata({
      params: Promise.resolve({ slug: "non-existent-showroom-design" }),
    });
    expect(missingMeta.title).toBe("Design Not Found");
    expect(missingMeta.robots).toEqual({ index: false, follow: false });

    const validMeta = await generateDesignDetailMetadata({
      params: Promise.resolve({ slug: "ivory-travertine-living-concept" }),
    });
    expect(validMeta.alternates?.canonical).toBe("/designs/ivory-travertine-living-concept");
    expect(designsPageMetadata.alternates?.canonical).toBe("/designs");
    expect(savedPageMetadata.alternates?.canonical).toBe("/saved");
  });

  it("recovers cleanly from corrupted localStorage and filters stale or unpublished saved design IDs", () => {
    expect(parseSavedDesignIds("{corrupted-json")).toEqual([]);
    expect(parseSavedDesignIds('["design-concept-01", 42, null, "stale-unpublished-id"]')).toEqual([
      "design-concept-01",
      "stale-unpublished-id",
    ]);

    const draftHidden = {
      ...DESIGNS_DATA[0]!,
      id: "draft-hidden-id",
      slug: "draft-hidden-slug",
      publicationStatus: "draft" as const,
      published: false,
    };
    const parsedIds = parseSavedDesignIds(
      '["design-concept-01", "draft-hidden-id", "unknown-stale-id"]'
    );
    const resolved = resolveSavedDesigns(parsedIds, [...DESIGNS_DATA, draftHidden]);
    expect(resolved.map((d) => d.id)).toEqual(["design-concept-01"]);

    const detailResolved = resolveCatalogueDesign(
      DESIGNS_DATA[0]!,
      ROOM_CATEGORIES,
      DESIGN_STYLES,
      MATERIAL_SPECS,
      MEDIA_ASSETS
    );
    expect(detailResolved.coverMedia?.media.src).toContain(".webp");
    expect(detailResolved.materials).toHaveLength(2);
  });

  it("validates incoming consultation design tokens and constructs centralized WhatsApp handoff links", async () => {
    const published = await contentRepo.catalogue.listDesigns();
    const validated = resolveConsultationDesigns(
      [
        "ivory-travertine-living-concept",
        "invalid-slug-attempt",
        "design-concept-03",
        "ivory-travertine-living-concept",
      ],
      published
    );
    expect(validated.map((d) => d.slug)).toEqual([
      "ivory-travertine-living-concept",
      "smoked-oak-walkin-wardrobe-concept",
    ]);

    const href = buildCatalogueConsultationHref(validated);
    expect(href).toBe(
      "/consultation?designs=ivory-travertine-living-concept%2Csmoked-oak-walkin-wardrobe-concept"
    );

    const msg = buildCatalogueConsultationMessage({
      designs: validated,
      publicOrigin: "https://maheshwariinteriors.in",
    });
    expect(msg).toContain("Ivory & Honed Travertine Living Concept");
    expect(msg).toContain("https://maheshwariinteriors.in/designs/ivory-travertine-living-concept");

    // Localhost and missing domains never expose localhost URLs in customer messages
    expect(validatePublicSiteOrigin("http://localhost:3000")).toBeNull();
    expect(validatePublicSiteOrigin("http://127.0.0.1:3000")).toBeNull();
    expect(validatePublicSiteOrigin("https://maheshwariinteriors.in/")).toBe(
      "https://maheshwariinteriors.in"
    );

    const noDomainMsg = buildCatalogueConsultationMessage({
      designs: validated,
      publicOrigin: null,
    });
    expect(noDomainMsg).toContain("Ivory & Honed Travertine Living Concept");
    expect(noDomainMsg).not.toContain("localhost");

    // Missing WhatsApp contact hides link safely
    expect(buildQuickWhatsAppUrl(null, noDomainMsg)).toBeNull();

    const waUrl = buildQuickWhatsAppUrl(BUSINESS_INFO.verifiedContacts.whatsapp.value, msg);
    expect(waUrl).toContain("https://wa.me/917036014390");

    const shortlistSrc = fs.readFileSync(
      path.resolve(import.meta.dirname, "..", "src/features/catalogue/SavedShortlistClient.tsx"),
      "utf8"
    );
    expect(shortlistSrc).toContain("confirmClearOpen");
    expect(shortlistSrc).toContain("Undo clear");
    expect(shortlistSrc).toContain("single-editorial");
    expect(shortlistSrc).toContain("two-column");

    const entries = await sitemap();
    expect(entries.some((e) => e.url.endsWith("/designs/ivory-travertine-living-concept"))).toBe(
      true
    );
  });
});
