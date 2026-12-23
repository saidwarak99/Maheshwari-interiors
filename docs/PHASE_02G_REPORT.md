# PHASE 02G REPORT — THE DETAILS: THE MATERIAL JOURNAL & HERO COMPOSITION REFINEMENTS

**Project:** Maheshwari Interior Works
**Phase:** Phase 2G — Chapter 06 (`The Details — Material Journal`) & Targeted Hero Refinements
**Baseline Commit:** `4a52fb06db63ff3e60a5105cd6975218b88f9af8` (`feat: refine architectural imagery and cinematic homepage continuity`)
**Status:** Complete & Verified — Awaiting Creative Review Before Phase 2H

---

## 1. Executive Summary

Phase 2G implements Chapter 06 (`06 / THE DETAILS`, `"Beauty in the details."`) as a staggered architectural material journal on Warm Ivory (`#F5F3EE`) paired with a Chapter 07 transition boundary (`StudioBoundary` in Charcoal `#35332F`), and resolves the two hero composition defects flagged during the Phase 2F.1 review:

1. **Desktop Hero Edge Alignment Fixed:** Replaced the invalid responsive custom class `lg:miw-container` (ignored by Tailwind CSS v4 because `.miw-container` is defined as a plain CSS class rather than a `@utility`) with standard Tailwind spacing utilities (`lg:mx-auto lg:w-full lg:max-w-[var(--container-max)] lg:px-[var(--gutter-x)]`) inside `src/features/home/ArchitecturalThresholdHero.tsx`, aligning the eyebrow, H1 (`Beyond spaces.` / *`Into living.`*), supporting copy, CTA, and scroll cue to the editorial container inset across `1024px`, `1280px`, `1440px`, and `1920px` while preventing portal collisions (`lg:text-[clamp(2.55rem,4.05vw,4.5rem)]`).
2. **Mobile Hero Upper & Lower Dark Band Reduced:** Adjusted the mobile threshold stage sizing (`max-h-[48svh]`) and GSAP expansion target (`scale: 1.72, yPercent: 10`) so the expanded travertine portal rises closer to the fixed header (`40px` gap below the `65px` header at `390×844`) and seats flush to the bottom of the stage (`0px` bottom stage gap, `26px` seam before `#philosophy` vs `68px` in Phase 2F.1 and `~200px` in Phase 2F).
3. **Chapter 06 — The Details Implemented:** Built `DetailsSection.tsx` and `MaterialStudy.tsx` powered by typed content (`src/content/data/materials.ts`) and `contentRepo.details`, showcasing four bespoke, coherent conceptual architectural material studies with restrained ScrollTrigger reveals and portrait parallax on Timber & Joinery.
4. **Chapter 07 Boundary Added:** Added `StudioBoundary.tsx` (`#studio-boundary`) on Charcoal (`#35332F`) and registered `#details` (`ivory`) and `#studio-boundary` (`charcoal`) inside `SiteHeader.tsx`.

---

## 2. Targeted Hero Refinements — Before vs. After Measurements

| Metric | Phase 2F.1 Baseline | Phase 2G Refined | Evidence |
| --- | --- | --- | --- |
| Desktop `1024px` headline left inset (`Beyond spaces.`) | `0px` (flush to edge via ignored `lg:miw-container`) | `41px` (4vw container gutter) | `02-desktop-1024-hero-initial.png` |
| Desktop `1440px` headline left inset (`Beyond spaces.`) | `0px` | `58px` (4vw container gutter) | `01-desktop-hero-initial-refined.png` |
| Desktop `1920px` headline left inset (`Beyond spaces.`) | `0px` | `225px` (1440px container centered) | `03-desktop-1920-hero-initial.png` |
| Desktop `1440px` convergence state | Centered inside expanded arch | Preserved centered editorial lockup | `04-desktop-hero-converged.png` |
| Mobile `390×844` top dark gap below header (`65px`) | `~138px` (`img.top ≈ 202px`) | `40px` (`img.top = 105px`) | `06-mobile-hero-expanded-refined.png` |
| Mobile `390×844` bottom dark band in runway (`y = runway`) | `68px` | `0px` inside stage / `26px` seam to `#philosophy` | `07-mobile-hero-to-philosophy.png` |

---

## 3. Bespoke Conceptual Material Assets Generated & Processed

All four photographs were generated individually via `image-generator` (Nano Banana), visually inspected, archived under `assets-source/omcreative/materials/`, processed with Sharp into responsive WebP variants (`public/images/materials/`), documented in `docs/content-audit/ASSET_MANIFEST.json`, and compiled onto contact sheet `docs/content-audit/IMAGE_CONTACT_SHEETS/08-phase-02g-material-journal.png`.

All four studies retain `"conceptual-material-study"` and `"ai-conceptual-placeholder"` classification and `"Conceptual material study"` UI disclosures. No physical material samples or completed client projects are fabricated.

| Study | Asset ID | Dimensions | Archive SHA-256 | Raw JPEG Bytes | WebP Variants (`480w / 768w / max`) |
| --- | --- | --- | --- | --- | --- |
| `01` Natural Stone | `material-01-natural-stone` | `1152×864` (4:3) | `3c7a88e05c982df83e92b8f2be84afcedcf8d6a6432f04762695e8c0d576de35` | `633,005` | `25,398` / `54,326` / `101,572` (`1152w`) |
| `02` Timber & Joinery | `material-02-timber-joinery` | `864×1152` (3:4) | `7eca1a04d00789bbdd29f10420e2b7ee68d421ddea2188d5f09cbb2c6f0ad970` | `566,938` | `25,138` / `55,120` / `69,660` (`864w`) |
| `03` Tactile Fabrics | `material-03-tactile-fabrics` | `1152×864` (4:3) | `c6aad8ae4239776b2d18b8809e8bb6c0a8e2e7fbd12b1b9eb93dda03dc6f152e` | `748,775` | `29,508` / `74,310` / `163,492` (`1152w`) |
| `04` Architectural Finishes | `material-04-architectural-finishes` | `1152×864` (4:3) | `d3afaaa275ecc3105a27d741cafdc7a21bc342e105ca6d4a0f74f48563ede62` | `521,736` | `12,804` / `27,290` / `57,522` (`1152w`) |

Manifest totals updated: `19` raw originals archived (`11,498,136 B`), `76` optimized asset files (`2,674,452 B`), `8` contact sheets generated.

---

## 4. Chapter 06 — The Details Architecture & Choreography

- **Content & Repository Layer:**
  - Added `MaterialJournalStudy` and `DetailsChapterContent` interfaces in `src/content/types.ts`.
  - Created `src/content/data/materials.ts` containing exact editorial copy (`06 / THE DETAILS`, `Materials & Craftsmanship`, `Beauty in the` / *`details.`*, `Every texture tells a story.`, two body paragraphs, `Thoughtful materials.` / *`Meaningful spaces.`*, `Discover our approach → /studio`, and four material specimens).
  - Extended `src/content/validation.ts` (`validateContentBundle`) to validate unique material IDs/slugs, enforce `conceptual-material-study` (`isVerifiedCompletedProject === false`), and verify `mediaId` / `homepageAssetId` references.
  - Added `details: DetailsRepository` (`getDetailsChapter`, `listMaterialStudies`) to `src/content/repositories/contracts.ts` and `local.ts`.
  - Added `material-01-natural-stone`..`04` to `src/content/data/media.ts` and `hp-details-stone`..`finishes` to `src/content/data/homepageAssets.ts`.
- **UI & Motion Implementation:**
  - `src/features/home/DetailsSection.tsx` & `src/features/home/MaterialStudy.tsx`: Warm Ivory `#F5F3EE` 12-column editorial staggered grid on desktop (`lg:col-span-7`, `lg:col-span-4 lg:col-start-9`, `lg:col-span-5 lg:col-start-2`, `lg:col-span-5 lg:col-start-8`) with clean single-column linear stacking on mobile/tablet (`01 -> 02 -> 03 -> 04`).
  - Quiet ScrollTrigger motion (`once: true` masked typography and specimen reveals + restrained `±14px` vertical image depth on `material-02-timber-joinery` portrait frame) with full `(prefers-reduced-motion: reduce)` visibility fallback.
  - Zero cards, shadows, gradients, pills, pins, carousels, or interactive toggles.
- **Chapter 07 Boundary (`src/features/home/StudioBoundary.tsx`):**
  - Renders Charcoal `#35332F` transition band (`07 / THE STUDIO`, `/studio`) after `#details`, integrated into `src/app/page.tsx` and `SiteHeader.tsx`. Removed obsolete `src/features/home/DetailsBoundary.tsx`.

---

## 5. Files Created & Modified

### Created
- `src/content/data/materials.ts`
- `src/features/home/DetailsSection.tsx`
- `src/features/home/MaterialStudy.tsx`
- `src/features/home/StudioBoundary.tsx`
- `tests/details.test.ts`
- `public/images/materials/material-01-natural-stone-{480w,768w,1152w}.webp` (3 files)
- `public/images/materials/material-02-timber-joinery-{480w,768w,864w}.webp` (3 files)
- `public/images/materials/material-03-tactile-fabrics-{480w,768w,1152w}.webp` (3 files)
- `public/images/materials/material-04-architectural-finishes-{480w,768w,1152w}.webp` (3 files)
- `assets-source/omcreative/materials/material-{01..04}-*.jpg` (4 gitignored raw originals)
- `docs/content-audit/IMAGE_CONTACT_SHEETS/08-phase-02g-material-journal.png`
- `docs/screenshots/phase-02g/*.png` (17 browser screenshots)
- `docs/PHASE_02G_REPORT.md`

### Modified / Removed
- `src/features/home/ArchitecturalThresholdHero.tsx` — Fixed desktop `lg:miw-container` alignment bug and tightened mobile expanded runway framing.
- `src/content/types.ts` — Added Details types.
- `src/content/data/media.ts` — Added 4 material media items.
- `src/content/data/homepageAssets.ts` — Added `hp-details-stone`, `hp-details-timber`, `hp-details-fabrics`, `hp-details-finishes`.
- `src/content/validation.ts` — Added `materialStudies` validation.
- `src/content/repositories/contracts.ts` & `src/content/repositories/local.ts` — Added `details` repository methods.
- `src/components/layout/SiteHeader.tsx` — Added `#details` (`ivory`) and `#studio-boundary` (`charcoal`) surface triggers.
- `src/app/page.tsx` — Wired `DetailsSection` and `StudioBoundary`.
- Removed `src/features/home/DetailsBoundary.tsx`.
- `docs/content-audit/ASSET_MANIFEST.json` — Recorded 4 bespoke material assets and updated byte/file totals.
- `tests/content-validation.test.ts` — Added Details validation test cases.

---

## 6. Verification Commands & Results

### Static Analysis, Unit Tests & Production Build
- `npm.cmd run lint` -> **Passed** (0 ESLint errors or warnings).
- `npm.cmd run typecheck` -> **Passed** (`tsc --noEmit`, 0 errors).
- `npm.cmd test` -> **Passed** (`vitest run`: 8 test files passed, 30 tests passed).
- `npm.cmd run build` -> **Passed** (`next build`: 18/18 static/dynamic routes compiled cleanly).

### Headless Chrome CDP Verification (Production Server on `http://127.0.0.1:3000`)
- **All 8 Viewports (`360, 390, 430, 768, 1024, 1280, 1440, 1920`):** `overflow: false` (`scrollWidth <= innerWidth`), `eagerBroken: []`, `fontsLoaded: 5`.
- **Desktop Details (`1440×900`):** All 4 material images loaded (`opacity: "1"`), natural intrinsic sizes confirmed (`806×604`, `489×652` portrait, `806×604`, `806×604`), CTA focusable (`href="/studio"`), navigates to `/studio` and returns cleanly via `window.history.back()`.
- **Mobile Details (`390×844`):** Sequential top positions strictly ordered (`6066px -> 6495px -> 7129px -> 7559px`), all images loaded, `350px` single-column cards.
- **Reduced Motion (`prefers-reduced-motion: reduce`):** `allCardsOpaque: true`, `allImgsLoaded: true`.
- **Runtime Hygiene:** `no3dInitialRequests: true`, `consoleErrors: []`, `pageErrors: []`, `failedRequests: []`.

### Browser Screenshot Inventory (`docs/screenshots/phase-02g/`)
1. `docs/screenshots/phase-02g/01-desktop-hero-initial-refined.png`
2. `docs/screenshots/phase-02g/02-desktop-1024-hero-initial.png`
3. `docs/screenshots/phase-02g/03-desktop-1920-hero-initial.png`
4. `docs/screenshots/phase-02g/04-desktop-hero-converged.png`
5. `docs/screenshots/phase-02g/05-mobile-hero-initial.png`
6. `docs/screenshots/phase-02g/06-mobile-hero-expanded-refined.png`
7. `docs/screenshots/phase-02g/07-mobile-hero-to-philosophy.png`
8. `docs/screenshots/phase-02g/08-desktop-details-intro.png`
9. `docs/screenshots/phase-02g/09-desktop-details-stone.png`
10. `docs/screenshots/phase-02g/10-desktop-details-timber.png`
11. `docs/screenshots/phase-02g/11-desktop-details-fabrics.png`
12. `docs/screenshots/phase-02g/12-desktop-details-finishes-and-cta.png`
13. `docs/screenshots/phase-02g/13-desktop-details-to-studio-boundary.png`
14. `docs/screenshots/phase-02g/14-mobile-details-intro.png`
15. `docs/screenshots/phase-02g/15-mobile-details-stone-timber.png`
16. `docs/screenshots/phase-02g/16-mobile-details-fabrics-finishes-cta.png`
17. `docs/screenshots/phase-02g/17-reduced-motion-details.png`
