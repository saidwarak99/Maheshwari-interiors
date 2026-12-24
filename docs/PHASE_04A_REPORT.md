# Phase 4A Implementation & Audit Report — Curated Architectural Showroom Foundation

**Project:** Maheshwari Interiors  
**Phase:** 4A — Curated Architectural Showroom Foundation & Targeted Phase 3B Refinements  
**Baseline Commit:** `87f3463` (`feat: implement cinematic architectural project portfolio`)  
**Date:** 2026-12-24  

---

## 1. Executive Summary

Phase 4A completed all targeted Phase 3B refinements, extended the typed architectural showroom catalogue across all eight collections (`Living spaces`, `Main doors`, `Profile lighting`, `Glass profiles`, `Modular kitchens`, `Home theatres`, `TV cabinets`, `Wardrobe designs`), audited existing assets without fabricating imagery or client work, built a deterministic non-AI discovery engine (`src/features/catalogue/discovery.ts`), and authored the complete Phase 4 experience specification (`docs/PHASE_04_SHOWROOM_SPEC.md`) and gap report (`docs/CATALOGUE_ASSET_GAPS.md`).

Full showroom UI pages (`/designs`, `/designs/[slug]`, `/saved`) and Living Studio implementations were intentionally deferred to Phase 4B as specified.

---

## 2. Targeted Phase 3B Refinements Implemented

| Refinement | Files Updated | Verification Outcome |
| --- | --- | --- |
| **Hide zero-count filters when empty & restore automatically** | `src/features/portfolio/ProjectsExhibitionClient.tsx` | Verified `filterTabsCount: 0` on production `/projects`, restoring automatically (`4` tabs) when fixture projects exist |
| **Compact Empty State (`"More spaces. More stories."`)** | `src/features/portfolio/ProjectsExhibitionClient.tsx` | Replaced heavy empty box with compact `border-y py-7 md:py-10` band displaying `"More spaces. More stories."` and supporting inspiration copy |
| **Consolidated Disclosures & Caption Readability** | `src/features/portfolio/ProjectsExhibitionClient.tsx` | Consolidated repetitive per-card disclaimers into section-level `Architectural Studies` disclosure (`repeatedDisclaimerCount: 1`) paired with concise `Conceptual Study` labels and `12px+` high-contrast captions |
| **Sticky-Header Anchor Offsets** | `src/app/globals.css` | Verified `scroll-padding-top: 104px` + added `scroll-margin-top: 6.5rem` on `section[id]` / `[data-anchor-target]`; `/#studio` cleared sticky header (`headerBottom: 81px`) |
| **Lightbox Scroll Lock & Strict-Mode Focus Restoration** | `src/features/motion/MotionProvider.tsx`, `src/features/portfolio/GalleryLightboxModal.tsx` | Locked `document.documentElement.style.overflow` & `document.body.style.overflow` (`"hidden"`) alongside Lenis pause; fixed `wasOpenRef` opener focus restoration (`focusRestoredToOpener: true`, overflow restored on `Escape`) |
| **Customer-Friendly 404 Page** | `src/app/not-found.tsx` | Replaced technical copy with `"This page could not be found."`, concise explanation, and both `Explore projects` (`/projects`) and `Return home` (`/`) actions (verified HTTP `404`) |

---

## 3. Catalogue Architecture & Asset Inventory Audit

### Eight Showroom Collections (`src/content/data/taxonomy.ts`)
1. `room-living-rooms` (`living-rooms` / alias `living`) — **Living spaces** — *Conceptual Ready* (`media-room-living-rooms`, `media-gallery-03-courtyard`)
2. `room-entrance-doors` (`entrance-doors` / alias `main-doors`) — **Main doors** — *Missing Photography* (`coverMediaId: null`)
3. `room-architectural-lighting` (`architectural-lighting` / alias `profile-lighting`) — **Profile lighting** — *Partial Conceptual* (`media-gallery-04-suite`, `media-detail-plinth-lighting`)
4. `room-glass-profiles` (`glass-profiles`) — **Glass profiles** — *Partial Conceptual* (`media-gallery-05-lounge`, `media-detail-fluted-glass`)
5. `room-modular-kitchens` (`modular-kitchens` / alias `kitchens`) — **Modular kitchens** — *Conceptual Ready* (`media-room-modular-kitchens`)
6. `room-home-theatres` (`home-theatres`) — **Home theatres** — *Missing Photography* (`coverMediaId: null`)
7. `room-tv-units` (`tv-units` / alias `tv-cabinets`) — **TV cabinets** — *Missing Photography* (`coverMediaId: null`)
8. `room-wardrobes` (`wardrobes` / alias `wardrobe-designs`) — **Wardrobe designs** — *Conceptual Ready* (`media-room-walkin-wardrobe`)

### Extended Content Model & Discovery Engine
- **Content Contracts (`src/content/types.ts`, `src/content/data/designs.ts`, `src/content/validation.ts`, `src/content/repositories/local.ts`):** Added `collectionId`, `shortDescription`, `detailedDescription`, `styleTags`, `materialTags`, `colourPaletteTags`, `coverMediaId`, `mobileCoverMediaId`, `galleryMediaIds`, `imageCaptions`, `relatedDesignIds`, `featured`, `sortOrder`, `publicationStatus`, `contentApprovalStatus`, `referenceClassification`, and `seo` alongside `isPublicCatalogueDesign()`.
- **Discovery Utilities (`src/features/catalogue/discovery.ts` & `src/features/catalogue/index.ts`):** Pure TypeScript functions for collection alias resolution, style/material/colour filtering (by hex or palette tag name), multi-token keyword search, combined filtering, deterministic non-LLM `recommendRelatedDesigns()`, `auditCatalogueAssets()`, stable sorting (`curated`, `featured`, `title-asc`, `collection`), URL search param parsing/serialization, and `miw:saved:v1` localStorage shortlist management.
- **Specification & Asset Gaps:** Created [docs/PHASE_04_SHOWROOM_SPEC.md](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/PHASE_04_SHOWROOM_SPEC.md) and [docs/CATALOGUE_ASSET_GAPS.md](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/CATALOGUE_ASSET_GAPS.md). Zero new images were generated during Phase 4A.

---

## 4. Verification Summary

- **Lint (`npm.cmd run lint`):** Passed (`0` errors, `0` warnings).
- **Typecheck (`npm.cmd run typecheck`):** Passed (`0` errors).
- **Automated Tests (`npm.cmd test`):** **12 test files passed / 57 tests passed**, including 7 new test blocks in `tests/catalogue-discovery.test.ts` and updated validation/repository specs.
- **Production Build (`npm.cmd run build`):** Passed cleanly (`next build`).
- **Browser Verification (`next start` + isolated `next dev` fixture via headless Chrome CDP):**
  - Production `/projects` (`1440×900` & `390×844`): `filterTabsCount: 0`, `hasMoreSpacesHeading: true`, `repeatedDisclaimerCount: 1`, `overflow: false`.
  - Production `/projects/non-existent`: HTTP `404` with `Explore projects` & `Return home`.
  - Sticky anchor `/#studio`: cleared sticky header cleanly (`scrollPaddingTop: 104px`).
  - Isolated fixture lightbox (`?__dev_fixture=phase3b`): `htmlOverflow: "hidden"` & `bodyOverflow: "hidden"` on open; overflow cleared and focus restored cleanly (`focusRestoredToOpener: true`) on `Escape`.
- **Verification Screenshots (`docs/screenshots/phase-04a/`):**
  - `01-desktop-projects-compact-empty-state.png`
  - `02-desktop-projects-studies-consolidated.png`
  - `03-mobile-projects-compact-empty-state.png`
  - `04-desktop-404-customer-friendly.png`
  - `05-desktop-footer-preserved.png`
