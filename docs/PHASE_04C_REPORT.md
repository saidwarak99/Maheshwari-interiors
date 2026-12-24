# PHASE 04C REPORT — ARCHITECTURAL ASSET ENHANCEMENT & SHOWROOM CREATIVE REFINEMENT

**Phase:** 4C — Architectural Asset Enhancement & Showroom Creative Refinement  
**Project:** Maheshwari Interiors  
**Baseline Commit:** `c5f6e81` (`feat: implement curated architectural showroom and design shortlist`)  
**Date:** 2026-12-24  
**Scope Executed:** Phase 4C only (no Phase 5 Living Studio / 3D work begun)

---

## 1. Executive Summary

Phase 4C transforms the `/designs` architectural showroom from a partially illustrated 8-study launch baseline into an asset-complete **14-study architectural exhibition across all 8 showroom collections**, while refining desktop/mobile collection navigation, shortlist persistence UX, and production-safe consultation handoff formatting.

Every newly added asset and editorial refinement was verified via `eslint`, TypeScript (`tsc --noEmit`), Vitest (`13` files, `62` tests), production Next.js build (`next build`), `32` multi-viewport horizontal-overflow audits, cold-cache Core Web Vitals checks, and visual inspection of `15` freshly captured screenshots.

---

## 2. Catalogue Expansion & Asset Provenance Audit

### 2.1 Active Showroom Coverage (14 Conceptual Studies Across 8 Collections)

All eight showroom collections now render high-resolution landscape architectural photography (`aspect-[4/3]`) with zero placeholder/missing-photo cards:

1. **Living spaces** (`2` studies): `Ivory & Honed Travertine Living Concept` (`media-room-living-rooms`), `Courtyard Timber & Stone Living Concept` (`media-gallery-03-courtyard`).
2. **Main doors** (`2` studies — *New bespoke assets*): `Sculptural Walnut Pivot Entrance Concept` (`media-door-01-walnut-pivot`), `Fluted Oak & Bronze Entrance Concept` (`media-door-02-fluted-oak`).
3. **Profile lighting** (`2` studies — *Repurposed high-res conceptual architecture*): `Indirect Suite Wash & Reading Cove Concept` (`media-gallery-04-suite`), `Recessed Ceiling Cove & Arch Wash Concept` (`media-hero-b-perspective`).
4. **Glass profiles** (`2` studies — *Repurposed high-res conceptual architecture*): `Bronze-Framed Architectural Glass Arch Concept` (`media-gallery-05-lounge`), `Acoustic Glazed Studio Partition Concept` (`media-gallery-04-workspace`).
5. **Modular kitchens** (`1` study): `Smoked Oak & Mineral Kitchen Concept` (`media-room-modular-kitchens`).
6. **Home theatres** (`2` studies — *New bespoke assets*): `Dark Walnut Acoustic Cinema Concept` (`media-theatre-01-walnut-cinema`), `Charcoal Architectural Media Lounge Concept` (`media-theatre-02-charcoal-lounge`).
7. **TV cabinets** (`2` studies — *New bespoke assets*): `Floating Smoked Oak TV Cabinet Concept` (`media-tv-01-smoked-oak`), `Ivory Plaster & Walnut Entertainment Wall Concept` (`media-tv-02-ivory-walnut`).
8. **Wardrobe designs** (`1` study): `Illuminated Walk-In Wardrobe Concept` (`media-room-walkin-wardrobe`).

### 2.2 Newly Generated Phase 4C Conceptual Assets (6 Assets)

Generated individually, visually inspected, archived outside runtime assets under `assets-source/showroom/`, processed into responsive WebP variants (`480w`, `768w`, `1152w`, plus `576×720` mobile portrait crops) inside `public/images/catalogue/`, assembled into visual contact sheet `docs/content-audit/IMAGE_CONTACT_SHEETS/phase-04c-showroom-assets.png`, and registered in `src/content/data/media.ts` and `docs/content-audit/ASSET_MANIFEST.json`:

| Asset ID | Design ID | Source SHA-256 (Raw `1152×864` JPG) | Raw Size | Provenance |
| --- | --- | --- | --- | --- |
| `media-door-01-walnut-pivot` | `showroom-main-doors-01-walnut-pivot` | `e626e93c5b9e0fb46d8becc71ddecefa2c7526577b17ecc0ea8dc7926ab82706` | `626400` B | `ai-conceptual-placeholder` |
| `media-door-02-fluted-oak` | `showroom-main-doors-02-fluted-oak` | `ba257035849c3ebcf8d10f6cb9dca4a681f561a1c04472b72032db7db7fe74d3` | `569540` B | `ai-conceptual-placeholder` |
| `media-theatre-01-walnut-cinema` | `showroom-home-theatres-01-walnut-cinema` | `84871c976cfb5d9b39e2fb7c6fd630d8923034c9abb32c1d192eb64254191baf` | `622980` B | `ai-conceptual-placeholder` |
| `media-theatre-02-charcoal-lounge` | `showroom-home-theatres-02-charcoal-lounge` | `e50de8f9ef0d5a24ed84514385529785c5a0a7a8479e20a97af83580e5078d38` | `626723` B | `ai-conceptual-placeholder` |
| `media-tv-01-smoked-oak` | `showroom-tv-cabinets-01-smoked-oak` | `ca3baf859278e7ae2943bf9ccd8c500a9e8cb86bda75047f865d5008cb823e1` | `515775` B | `ai-conceptual-placeholder` |
| `media-tv-02-ivory-walnut` | `showroom-tv-cabinets-02-ivory-walnut` | `9d7d6129b22111affa145420fc4e72166b09d89f870ddec6d023a8de6565e106` | `513836` B | `ai-conceptual-placeholder` |

### 2.3 Remaining Honest Asset Gaps (Documented in `docs/CATALOGUE_ASSET_GAPS.md`)

During generation of the final three enhancement candidates (**Modular kitchens 02**, **Wardrobe designs 02**, and **Profile lighting 02 joinery detail**), `gemini-nano-banana-3` returned transient HTTP 503 ("No capacity available"). Respecting governance and user instructions against duplicate crops or repeated generation calls, those three asset slots remain documented gaps in `docs/CATALOGUE_ASSET_GAPS.md`.

---

## 3. UI, UX & Production Safety Refinements

- **Showroom Entrance & Navigation (`src/features/catalogue/ShowroomClient.tsx`):**
  - Tightened mobile entrance rhythm above the hero photograph and added direct quick-jump links (`#collections-heading` and `#showroom-exhibition`).
  - Added desktop **Collection** `<select>` synchronization inside the filter bar alongside Keyword Search, Style, Material, Colour Tone, and Sort.
  - Standardized Collection Navigator cards (`aspect-[4/3]` uniform media ratio, aligned caption baseline, clear `Selected` state, accurate singular/plural counts, and smooth scroll-into-view to `#showroom-exhibition` offset cleanly below the sticky header: verified `exTop: 208`, `headerBottom: 81`).
  - Replaced missing/curating placeholder phrasing with `"Our <collection> concepts are being curated."` where applicable.
- **Saved Shortlist Experience (`src/features/catalogue/useSavedDesigns.ts`, `SavedShortlistClient.tsx`, `src/app/saved/page.tsx`):**
  - Adaptive desktop composition (`1` saved item: wide asymmetric `single-editorial` feature row; `2` items: symmetric `two-column` spread; `3+` items: asymmetric `multi-grid` showcase).
  - Promoted `Share Shortlist on WhatsApp` and `Book Consultation` actions directly into the page header band.
  - Replaced unguarded destructive clear with a compact inline confirmation (`Remove all N saved items?` -> `Confirm clear` / `Cancel`) and a post-clear `Undo clear` banner backed by `restoreSaved`.
  - Updated storage disclosure wording to customer-facing browser language (`"Saved designs are stored in this browser, require no account, and are not automatically submitted to the studio."`).
- **Consultation Handoff & Public URL Validation (`src/lib/env.ts`, `src/features/consultation/index.ts`, `CopyConsultationButton.tsx`, `src/app/consultation/page.tsx`):**
  - Added `validatePublicSiteOrigin()` inside `src/lib/env.ts` so loopback origins (`localhost`, `127.0.0.1`) or unset origins resolve to `publicSiteOrigin: null`; consultation WhatsApp/email drafts omit raw URLs cleanly instead of emitting `http://localhost:3000`.
  - Replaced `<pre>` styling with readable wrapped `Manrope` typography (`break-words [overflow-wrap:anywhere]`) and added `Copy message` (`navigator.clipboard`) feedback.
  - Neutralized consultation headings and CTA copy (`Design Consultation`, `Book a Consultation`, `Book Consultation`) without claiming complimentary pricing on the consultation UI.

---

## 4. Business Content Confirmation Audit

While public routes and metadata consistently use **"Maheshwari Interiors"** and neutral consultation wording, internal audit identified the following legacy/provisional items requiring explicit owner confirmation before public business launch:

1. **Legacy Brand Name in Internal Metadata & Charter:** `docs/PROJECT.md` (`lines 2, 20`), `src/content/types.ts` (`line 2`), `src/design-system/tokens.ts` (`line 2`), and `docs/content-audit/ASSET_MANIFEST.json` still reference `"Maheshwari Interior Works"`.
2. **Legacy Practice Transition Disclosure:** `BUSINESS_INFO.formerBrandName` (`"OM Creative Works"`) and brand intro copy (`src/content/data/business.ts`) retain `"formerly known as OM Creative Works"` — confirm whether this transition statement remains visible after initial launch.
3. **Consultation Wording in Legacy Process Copy:** `BUSINESS_INFO.processStages[0].summary` (`src/content/data/business.ts#L178-L185`, `stage-connect`) still contains provisional `"Free consultation through phone, WhatsApp or email..."` pending formal owner confirmation (`status: "provisional-pending-client"`).

---

## 5. Verification Results

All automated checks and cold-cache browser audits passed after the final code edit:

- **ESLint (`npm.cmd run lint`):** Passed (`0` errors, `0` warnings).
- **TypeScript (`npm.cmd run typecheck`):** Passed (`0` errors).
- **Vitest (`npm.cmd test`):** `13` test files / `62` tests passed (zero failures, zero skipped assertions), including expanded coverage in `tests/catalogue-discovery.test.ts` and `tests/showroom.test.ts`.
- **Production Build (`npm.cmd run build`):** Passed cleanly (`next build`).
- **HTTP Status Audit (`next start` local server on port `3016`):**
  - `200 OK`: `/`, `/projects`, `/designs`, `/designs/walnut-pivot-travertine-entrance-concept`, `/designs/dark-walnut-acoustic-cinema-concept`, `/designs/floating-smoked-oak-tv-cabinet-concept`, `/saved`, `/consultation?designs=...`, `/contact`, `/sitemap.xml`
  - `404 Not Found`: `/designs/unknown-slug`
- **Multi-Viewport Layout Audit (`32` checks across `360, 390, 430, 768, 1024, 1280, 1440, 1920` on `/designs`, `/designs/walnut-pivot-travertine-entrance-concept`, `/saved`, `/consultation`):** `overflow: false` on all `32` viewports.
- **Cold-Cache Core Web Vitals (`1440×900`, cache disabled):**
  - `/designs`: `lcpMs: 396`, `cls: 0`, `domContentLoadedMs: 375`, `loadEventEndMs: 462`, `collectionsRendered: 8`, `missingTileCount: 0`, `showroomCardsRendered: 14`, `brokenImages: []`
  - `/designs/walnut-pivot-travertine-entrance-concept`: `lcpMs: 504`, `cls: 0`, `domContentLoadedMs: 70`, `loadEventEndMs: 498`
- **Console / Page Errors:** `0` console errors, `0` page errors, `0` broken images, `0` premature 3D/model requests.

---

## 6. Captured Phase 4C Visual Review Screenshots (`docs/screenshots/phase-04c/`)

All `15` screenshots below were visually inspected after final build:

1. `docs/screenshots/phase-04c/01-desktop-showroom-entrance.png`
2. `docs/screenshots/phase-04c/02-desktop-collection-navigator.png`
3. `docs/screenshots/phase-04c/03-desktop-catalogue-exhibition.png`
4. `docs/screenshots/phase-04c/04-desktop-filtered-collection.png`
5. `docs/screenshots/phase-04c/05-desktop-new-design-detail.png`
6. `docs/screenshots/phase-04c/06-desktop-two-item-shortlist.png`
7. `docs/screenshots/phase-04c/07-desktop-shortlist-clear-confirmation.png`
8. `docs/screenshots/phase-04c/08-mobile-showroom-entrance.png`
9. `docs/screenshots/phase-04c/09-mobile-collection-navigator.png`
10. `docs/screenshots/phase-04c/10-mobile-filter-panel.png`
11. `docs/screenshots/phase-04c/11-mobile-catalogue-exhibition.png`
12. `docs/screenshots/phase-04c/12-mobile-design-detail.png`
13. `docs/screenshots/phase-04c/13-mobile-shortlist.png`
14. `docs/screenshots/phase-04c/14-mobile-consultation-handoff.png`
15. `docs/screenshots/phase-04c/15-desktop-single-item-shortlist.png`
