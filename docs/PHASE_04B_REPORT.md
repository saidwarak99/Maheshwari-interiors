# Phase 4B Verification Report — The Curated Architectural Showroom

**Project:** Maheshwari Interiors  
**Phase:** 4B — The Curated Architectural Showroom (`/designs`, `/designs/[slug]`, `/saved`, Consultation Integration)  
**Baseline Commit:** `056fa54` (`feat: establish curated architectural showroom foundation`)  
**Completion Date:** 2026-12-24  

---

## 1. Implementation Summary

Phase 4B delivered the complete curated architectural design showroom experience aligned with *Minimal when still. Cinematic when moving.*, maintaining strict separation between conceptual showroom designs and verified completed client projects (`/projects`), with zero pricing, SKU ecommerce cards, cart UI, user accounts, database dependencies, or 3D asset preloads.

- **Showroom Entrance & Eight-Collection Navigator (`/designs`):** Implemented [ShowroomClient.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/catalogue/ShowroomClient.tsx) and [designs/page.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/app/designs/page.tsx) with server-parsed URL filters (`initialFilters`) ensuring zero initial Suspense layout shift (`CLS = 0`). Features *“Discover your possibilities.”*, conceptual light & material lead image (`media-hero-c-light-material`), and all 8 architectural collections (`4-col` desktop / `2-col` mobile grid).
- **Deterministic Discovery Interface & Asymmetric Exhibition:** Synchronized keyword search, style/material/colour filters (showing only options backed by published catalogue items), sort modes (`Curated Order`, `Featured First`, `Title A–Z`, `By Collection`), dismissible filter chips, `aria-live="polite"` result announcements, collapsible mobile drawer (`Apply filters` / `Reset`), honest empty collection availability states, and helpful no-results notices.
- **Individual Design Detail Pages (`/designs/[slug]`):** Implemented [DesignDetailClient.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/catalogue/DesignDetailClient.tsx) and [designs/[slug]/page.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/app/designs/%5Bslug%5D/page.tsx) with full-width cover photography, material and colour chips, lightbox-enabled gallery plates reusing `GalleryLightboxModal`, deterministic `recommendRelatedDesigns()`, shortlist save toggle, WhatsApp consultation handoff, and HTTP `404` (`notFound()`) for invalid/unpublished slugs.
- **Saved Shortlist (`/saved`) & Consultation Integration:** Implemented [useSavedDesigns.ts](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/catalogue/useSavedDesigns.ts), [SaveDesignButton.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/catalogue/SaveDesignButton.tsx), [SavedShortlistClient.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/catalogue/SavedShortlistClient.tsx), [saved/page.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/app/saved/page.tsx), [features/consultation/index.ts](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/consultation/index.ts), and [consultation/page.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/app/consultation/page.tsx) using versioned `miw:saved:v1` localStorage persistence, stale/unpublished ID cleansing, corrupted JSON recovery, centralized WhatsApp contacts (`+91 7036014390`, `+91 9640155125`), and explicit non-auto-sending preview messages.

---

## 2. Modified & Created Application Files

- `src/app/designs/page.tsx` (Showroom listing route + SSR searchParams + canonical SEO)
- `src/app/designs/[slug]/page.tsx` (Dynamic concept detail route + `generateMetadata` + 404 safeguard)
- `src/app/saved/page.tsx` (Local shortlist moodboard route + metadata)
- `src/app/consultation/page.tsx` (Validated `design`, `designs`, `collection`, and `project` context preview)
- `src/app/sitemap.ts` (Added published approved showroom concepts to `sitemap.xml`)
- `src/features/consultation/index.ts` (`resolveConsultationDesigns`, `buildCatalogueConsultationMessage`, `buildCatalogueConsultationHref`)
- `src/features/catalogue/showroomHelpers.ts` (Media/taxonomy resolution, minimum 800px collection cover guard, dynamic filter derivation)
- `src/features/catalogue/useSavedDesigns.ts` (Cross-route synced `miw:saved:v1` hook)
- `src/features/catalogue/SaveDesignButton.tsx` (Accessible 44px bookmark button)
- `src/features/catalogue/ShowroomClient.tsx`
- `src/features/catalogue/DesignDetailClient.tsx`
- `src/features/catalogue/SavedShortlistClient.tsx`
- `src/features/catalogue/index.ts`
- `tests/showroom.test.ts` (5 comprehensive integration/unit test blocks)

---

## 3. Catalogue Inventory & Missing Asset States

- **Published Conceptual Catalogue Designs (`6` items):**
  1. `ivory-travertine-living-concept` (**Living spaces**)
  2. `charcoal-oak-kitchen-concept` (**Modular kitchens**)
  3. `smoked-oak-walkin-wardrobe-concept` (**Wardrobe designs**)
  4. `fluted-bronze-glass-partition-concept` (**Glass profiles**)
  5. `courtyard-daylight-living-concept` (**Living spaces**)
  6. `indirect-cove-profile-lighting-concept` (**Profile lighting**)
- **Missing Asset States (Collections Intentionally Without Photography):**
  - **Main doors (`entrance-doors`)**, **Home theatres (`home-theatres`)**, and **TV cabinets (`tv-units`)** render Charcoal (`#35332F`) typography-led architectural tiles (*“Bespoke curation in preparation”*) in the Collection Navigator and open honest custom consultation states when selected.

---

## 4. Functional, Accessibility & Responsive Verification

- **Lint (`npm.cmd run lint`) & Typecheck (`npm.cmd run typecheck`):** Passed (`0` errors, `0` warnings).
- **Automated Tests (`npm.cmd test`):** **13 test files / 62 tests passed** (`vitest run`).
- **Production Build (`npm.cmd run build`):** Passed (`next build`).
- **Production Server HTTP Verification (`next start`):**
  - `/` (`200`), `/projects` (`200`), `/designs` (`200`), `/designs/ivory-travertine-living-concept` (`200`), `/designs/unknown-showroom-design` (`404`), `/saved` (`200`), `/consultation?designs=...` (`200`), `/contact` (`200`), `/sitemap.xml` (`200`).
- **Responsive Overflow Audit (`scrollWidth <= innerWidth`):** `0` horizontal overflow across all 8 required viewports (`360px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`) on `/designs`, `/designs/ivory-travertine-living-concept`, and `/saved`.
- **Shortlist & Consultation Browser Checks:**
  - Verified saving from catalogue cards & detail page persists cleanly across route transitions & reloads (`cards: 2`), stale IDs (`stale-unpublished-id`) are pruned automatically, corrupted JSON (`"{corrupted-json"`) recovers safely to the empty shortlist state, and `/consultation?designs=...` lists validated concepts & centralized WhatsApp `https://wa.me/917036014390` URL.
- **Accessibility:** Keyboard-reachable controls (`min-h-[44px]`), `aria-pressed` states on collection cards & `SaveDesignButton`, `aria-live="polite"` filtered result count, visible focus rings, and modal lightbox scroll lock/focus restoration.

---

## 5. Performance Measurements (Laboratory)

Measured locally via headless Chrome CDP (`1440×900`, production `next start`):
- `/designs`: **`LCP = 64 ms`**, **`CLS = 0`**, `brokenImages: []`
- `/designs/ivory-travertine-living-concept`: **`LCP = 1524 ms`**, **`CLS = 0`**
- **Network & Console Audit:** `0` console errors, `0` uncaught exceptions, and `0` premature 3D/Three.js requests (`.glb`, `.gltf`, `.hdr`, `three`).
- *Note:* Laboratory headless Chrome measurements are local lab metrics, not real-user field CrUX telemetry.

---

## 6. Limitations

1. **Pending Visual Assets:** Three collections (`Main doors`, `Home theatres`, `TV cabinets`) currently show typography-led bespoke states until dedicated photography is supplied or generated in a future approved asset phase.
2. **Conceptual Status:** All 6 catalogue items remain explicitly classified as `conceptual-study` / `conceptual-placeholder`, not completed Maheshwari Interiors client commissions.

---

## 7. Screenshots (`docs/screenshots/phase-04b/`)

- `docs/screenshots/phase-04b/01-desktop-showroom-entrance.png`
- `docs/screenshots/phase-04b/02-desktop-collection-navigator.png`
- `docs/screenshots/phase-04b/03-desktop-catalogue-exhibition.png`
- `docs/screenshots/phase-04b/04-desktop-active-filters.png`
- `docs/screenshots/phase-04b/05-desktop-design-detail.png`
- `docs/screenshots/phase-04b/06-desktop-saved-shortlist.png`
- `docs/screenshots/phase-04b/07-desktop-empty-shortlist.png`
- `docs/screenshots/phase-04b/08-desktop-no-results.png`
- `docs/screenshots/phase-04b/09-mobile-showroom-entrance.png`
- `docs/screenshots/phase-04b/10-mobile-collection-navigator.png`
- `docs/screenshots/phase-04b/11-mobile-filter-panel.png`
- `docs/screenshots/phase-04b/12-mobile-catalogue-exhibition.png`
- `docs/screenshots/phase-04b/13-mobile-design-detail.png`
- `docs/screenshots/phase-04b/14-mobile-saved-shortlist.png`
- `docs/screenshots/phase-04b/15-mobile-consultation-handoff.png`
- `docs/screenshots/phase-04b/16-missing-collection-asset-state.png`
