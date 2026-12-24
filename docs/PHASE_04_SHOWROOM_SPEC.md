# Phase 4 Showroom Experience Specification — Maheshwari Interiors

**Status:** Phase 4A Foundation Approved Architecture  
**Route Surfaces:** `/designs`, `/designs/[slug]`, `/saved`  
**Creative Philosophy:** *Minimal when still. Cinematic when moving.*  
**Content Governance:** Strictly conceptual design inspiration and material studies — never presented as verified client residences or commissions (`/projects`), and strictly database-free with zero pricing, shopping carts, or checkout flows.

---

## 1. Visual Identity & Architectural Direction

- **Surface Palette:** Warm Ivory (`#F5F3EE`) primary browsing ground, Mineral (`#DDD8CF`) secondary editorial bands, Charcoal (`#35332F`) material strips, Architectural Ink (`#151513`) closing consultation and high-contrast controls, Muted Sage (`#77796B`) and Taupe (`#A49B8C`) decorative hairlines/swatches, and high-contrast `#45413B` / `#35332F` supporting text (`>= 4.5:1` WCAG AA).
- **Typography:** `Instrument Serif` (regular + selective italic, zero heavy bold headings) for editorial titles and collection headings; `Manrope` (400/500 weights) for architectural labels, tactile material specs, search inputs, and filter tabs.
- **Anti-Ecommerce Posture:** Generous negative space, asymmetric 12-column desktop / 4-column mobile photographic plates, hairline dividers, and restrained `1px` borders. Zero SKU grids, zero star ratings, zero fake pricing, zero cart icons.

---

## 2. Catalogue Entrance (`/designs`)

- **Opening Band (`#F5F3EE` Warm Ivory):**
  - Eyebrow: `MAHESHWARI INTERIORS / ARCHITECTURAL SHOWROOM`
  - Headline (`<h1>`): `Curated spaces` / *`for quiet living.`*
  - Supporting copy:concise architectural framing paired with an explicit section-level conceptual disclosure (`"Conceptual design directions curated for visual inspiration — custom-tailored in collaboration with our Hyderabad studio."`).
- **Shortlist Indicator:** Restrained top-right action linking directly to `/saved` showing live count from `localStorage` (`miw:saved:v1`).

---

## 3. Eight Collection Experiences

All eight showroom collections render deterministically in curated architectural order (`displayOrder: 1..8`) preserving stable IDs and route aliases:

1. **Living spaces** (`room-living-rooms` · `/designs?collection=living-rooms` · alias `living`)
2. **Main doors** (`room-entrance-doors` · `/designs?collection=entrance-doors` · alias `main-doors`)
3. **Profile lighting** (`room-architectural-lighting` · `/designs?collection=architectural-lighting` · alias `profile-lighting`)
4. **Glass profiles** (`room-glass-profiles` · `/designs?collection=glass-profiles`)
5. **Modular kitchens** (`room-modular-kitchens` · `/designs?collection=modular-kitchens` · alias `kitchens`)
6. **Home theatres** (`room-home-theatres` · `/designs?collection=home-theatres`)
7. **TV cabinets** (`room-tv-units` · `/designs?collection=tv-units` · alias `tv-cabinets`)
8. **Wardrobe designs** (`room-wardrobes` · `/designs?collection=wardrobes` · alias `wardrobe-designs`)

Collections awaiting photography (`Main doors`, `Home theatres`, `TV cabinets`) display an intentional, high-craft typographic consultation state inviting bespoke project enquiries rather than displaying mismatched stock photos.

---

## 4. Desktop & Mobile Layouts

- **Desktop (`1024px–1920px`):**
  - `12-column` `.miw-grid` with horizontal fluid gutters (`clamp(20px, 4vw, 72px)`).
  - Editorial filter rail + horizontal underlined collection selector bar above an asymmetric `7-col / 5-col` and `4-col` editorial sequence (`aspect-[4/3]` primary plates).
  - Subtle `group-hover` scale (`1.02`) without elevation shadows or rounded pill cards.
- **Mobile (`360px–767px`):**
  - `4-column` single-stack editorial flow.
  - Horizontal swipeable collection tabs (`min-h-[44px]`) plus collapsible slide-down filter drawer (`Style`, `Material`, `Colour Palette`, `Sort`) preventing vertical clutter before photography begins.
  - Full-width `4/3` or mobile-proportioned photography with generous breathing room and zero horizontal overflow.

---

## 5. Filter & Search Interactions

- Powered deterministically by `src/features/catalogue/discovery.ts` (`filterCatalogueDesigns`, `parseCatalogueFiltersFromSearchParams`, `serializeCatalogueFiltersToSearchParams`).
- **URL Synchronization:** Every collection tab, style filter, material filter, colour tag, sort selection (`curated`, `featured`, `title-asc`, `collection`), and keyword query updates `/designs?collection=...&style=...&material=...&colour=...&q=...&sort=...` cleanly using `router.replace` with `scroll: false` so browser Back/Forward and shareable links preserve exact states.
- **Keyword Search:** Case-insensitive token matching across titles, descriptions, styles, materials, palette tags, and resolved collection titles.
- **Filter Clearing:** Single `"Clear all filters"` control restoring the full curated showroom immediately.

---

## 6. Individual Design Detail Pages (`/designs/[slug]`)

- **Editorial Structure:**
  1. **Arrival:** Breadcrumb (`← Back to Showroom`), collection & style eyebrow, `<h1>` title, `4/3` or `16/9` cover photograph, and prominent **Save to Shortlist** button (`aria-pressed`) + **Discuss on WhatsApp** CTA.
  2. **Design Intent (`#DDD8CF` Mineral):** `detailedDescription` paired with architectural **Colour Palette Swatches** (displaying verified colour name tags alongside hex palette chips) and **Material & Style Tags**.
  3. **Photographic Sequence:** Curated plate gallery with optional image captions (`imageCaptions`) and keyboard-accessible fullscreen lightbox inspection.
  4. **Related Concepts (`recommendRelatedDesigns()`):** Up to 3 deterministic suggestions scored by explicit curation, shared collection, styles, materials, and colour harmonies (omitted cleanly if empty).
  5. **Consultation Band (`#151513` Ink):** Seamless transition into `/consultation` with concept context.
- **Unknown / Draft Slugs:** Non-published or unknown design slugs trigger genuine HTTP `404` (`notFound()`).

---

## 7. Saved Shortlist Experience (`/saved`)

- **Persistence Layer:** Client-side `localStorage` under versioned key `miw:saved:v1` (`SAVED_DESIGNS_STORAGE_KEY`), storing ONLY validated `DesignItem.id` arrays — zero PII, zero server DB writes.
- **UX Capabilities:**
  - Instant add/remove heart/bookmark toggle across `/designs` and `/designs/[slug]`.
  - `/saved` resolves valid published IDs from `resolveSavedDesigns()`, displays selected moodboard cards side-by-side, allows quick removal, `"Clear shortlist"`, and opens **one combined WhatsApp enquiry** naming the user's selected concept titles.
  - Honest empty state (`"No saved designs yet"`) linking back to `/designs`.

---

## 8. WhatsApp Consultation Handoff

- **Single Design Handoff:** Opens pre-filled WhatsApp message to `+91 7036014390` (with alternate `+91 9640155125` and `21sminteriors@gmail.com` options on `/consultation`) referencing exact design title, collection name, and `/designs/[slug]` URL.
- **Multi-Design Shortlist Handoff:** Formats saved design titles (`1. ...`, `2. ...`) cleanly into an encoded `https://wa.me/917036014390?text=...` message, bounded safely under browser URL length constraints.

---

## 9. Empty & No-Result States

- **No Filter Matches on `/designs`:** Restrained editorial notice (`"No conceptual studies match the current combination."`) displaying active filter chips that can be individually dismissed plus `"Reset all filters"` and `"Request custom design consultation"` fallback actions.
- **Unpopulated Collection (`Main doors`, `Home theatres`, `TV cabinets`):** Displays collection architectural overview + explicit note explaining bespoke photography is being prepared + direct consultation CTA (`"Discuss a custom Main door / Home theatre / TV cabinet"`).

---

## 10. Animation Choreography

- Uses established `MotionProvider` + `gsapSetup.ts` + `MOTION_TOKENS`:
  - Subtle entrance reveal on `/designs` headline (`opacity` + small `y` translate, `once: true`).
  - Clean `220ms–280ms` opacity/translate transition when switching collections or clearing filters.
  - No continuous GSAP ScrollTrigger pinning across filterable grids (prevents pin spacer drift when item counts change dynamically!).
  - Full static parity under `prefers-reduced-motion: reduce`.

---

## 11. Accessibility Requirements

- Single semantic `<h1>` per route; logical `<h2>`/`<h3>` heading outline.
- `min-h-[44px]` touch targets across all filter pills, search clear buttons, save buttons, and mobile drawer controls.
- Full keyboard navigation: `aria-pressed` on filter/save toggles, live polite region (`aria-live="polite"`) announcing filtered design count updates (`"Showing 4 architectural concepts"`), visible focus rings (`2px solid var(--focus-ring)`).
- WCAG 2.2 AA contrast verified across Ivory, Mineral, Charcoal, and Ink surfaces.

---

## 12. Performance Budgets

- **Targets (Laboratory Measurement Thresholds):**
  - `LCP <= 2.5s` (priority load strictly the above-the-fold Arrival/hero image only; gallery thumbnails lazy-load natively).
  - `CLS <= 0.1` (`aspect-[4/3]` containers prevent layout jump during WebP decode or filter toggles).
  - `INP <= 200ms` (filter/search recomputation completes in `< 5ms` in memory across pure TypeScript arrays).
- Zero premature 3D bundle (`three` / `.glb`) loading on `/designs`, `/designs/[slug]`, or `/saved`.

---

## 13. Asset Requirements Summary

- All showroom images must preserve conceptual provenance disclosures until authentic client photographs arrive (see [CATALOGUE_ASSET_GAPS.md](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/CATALOGUE_ASSET_GAPS.md)).
- Target widths: `480w`, `768w`, `1152w` WebP (landscape `4:3` desktop + optional `576w` mobile crops for hero/detail leads), `quality ~84`, zero artificial upscaling.
