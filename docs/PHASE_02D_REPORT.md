# MAHESHWARI INTERIOR WORKS — PHASE 2D REPORT
## Chapter 03 — The Gallery: Cinematic Architectural Exhibition

**Baseline Commit:** `dcecd6d feat: refine cinematic entrance and implement editorial philosophy chapter`  
**Phase Status:** Verified (conditional only on conceptual placeholder photography & unavailability of screen-recording capture in headless CDP)  
**Testing Environment Note:** Browser verification used headless Google Chrome via Chrome DevTools Protocol (CDP) emulation at desktop and mobile viewports against the local production server (`npm.cmd run start`); physical handheld hardware testing was not performed.

---

## 1. Implementation Summary

Phase 2D implemented the targeted Phase 2C refinements and replaced the temporary `GalleryBoundary` stub with **Chapter 03 — The Gallery (`GallerySection`)** and the transition boundary for **Chapter 04 — The Rooms (`RoomsBoundary`)**:

1. **Targeted Phase 2C Refinements:**
   - **Early Hero-to-Philosophy Header Transition (`SiteHeader`):** Tracks four sequential surface states (`ink` → early `ivory` on hero exit veil → `ivory` over Philosophy → `charcoal` over Gallery → `ivory` over Rooms). When `#entrance-threshold`'s exit veil (`[data-hero-veil="true"]`) reaches computed opacity `>= 0.32`, the fixed header switches cleanly to dark brand mark and `#151513` links before `#philosophy` enters the top bar, preventing washed-out white navigation over `#F5F3EE`. Solid `#35332F` Charcoal header styling eliminates underlying scroll bleed-through while browsing the gallery.
   - **Selective Mobile Philosophy Spacing Reduction (`PhilosophySection`):** Tightened mobile padding and block rhythm (`py-14` mobile vs `lg:py-36`, `space-y-8` vs `lg:space-y-20`, `gap-y-4`/`gap-y-7`) for an ~18% vertical height reduction on narrow screens while keeping desktop framing untouched.
   - **Unobtrusive Hero Conceptual Disclosure (`ArchitecturalThresholdHero`):** Added `"Conceptual architectural study · Illustrative reference"` inside the desktop right support block (which fades during Stage 2 expansion) and centered above the mobile copy/CTA so conceptual visuals are clearly distinguished from completed commissions.

2. **Chapter 03 — The Gallery (`GallerySection`):**
   - Full-bleed `#35332F` Charcoal section with restrained architectural dividers, `03 / THE GALLERY` eyebrow, masked `Instrument Serif` headline (`Spaces with` / *`character.`*), `Manrope` supporting copy, and explicit conceptual-study collection disclosure.
   - Five structured conceptual studies stored in typed local content (`src/content/data/gallery.ts`) strictly separate from `PROJECTS_DATA` (`listPublishedProjects()` remains `[]`).
   - **Desktop (`>= 1024px`, `prefers-reduced-motion: no-preference`):** Single measured GSAP `ScrollTrigger` horizontal pin (`trigger: stage`, `start: "top top"`, dynamic `end: () => "+=" + Math.max(480, Math.round(travel * 1.05))`, `scrub: 0.65`, `invalidateOnRefresh: true`) with subtle image parallax (`xPercent: -3.5` to `3.5`), synchronized top counter (`01 / 05` .. `05 / 05`), GPU-composited bottom progress bar (`scaleX`), accessible Prev/Next buttons, smooth reverse scrolling, and natural pin release into the Exit CTA (`Find a space that feels like you.` / `Explore room concepts →` linking to `/designs`).
   - **Mobile & Tablet (`< 1024px`) + Reduced Motion:** Independent native CSS `scroll-snap-x` horizontal swipe track (`86vw` mobile / `66vw` tablet showing partial preview of the next study), native vertical scrolling preserved, Prev/Next buttons, and static manually scrollable behavior under `prefers-reduced-motion: reduce`.

3. **Chapter 04 Boundary (`RoomsBoundary`):**
   - Compact Warm Ivory `#F5F3EE` transition anchor (`#rooms-boundary`, `data-surface="ivory"`) bridging out of Charcoal Gallery cleanly without dead vertical space.

---

## 2. Files Created and Modified

### Created
- `src/content/data/gallery.ts` — `GALLERY_CHAPTER_CONTENT` with copy, disclosure, exit CTA, and 5 conceptual studies (`gallery-study-01` .. `gallery-study-05`).
- `src/features/home/galleryProgress.ts` — Pure navigation/progress helpers (`clampStudyIndex`, `computeGalleryProgress`, `buildUniformStudyStops`, `computeActiveStudyIndex`, `computeStudyStopsFromOffsets`, `computePinnedScrollTargetY`).
- `src/features/home/GallerySection.tsx` — Client interactive Gallery exhibition (`ScrollTrigger` desktop pin + mobile native snap + reduced-motion fallback).
- `src/features/home/RoomsBoundary.tsx` — Compact Warm Ivory `#F5F3EE` Chapter 04 transition boundary.
- `tests/gallery.test.ts` — Unit tests for gallery repository separation, disk asset integrity, and progress/navigation math.
- `docs/PHASE_02D_REPORT.md` — This completion report.
- `docs/screenshots/phase-02d/*.png` — 18 desktop, mobile, tablet, reduced-motion, and refinement verification screenshots.

### Modified / Removed
- `src/content/types.ts` — Added `GalleryStudy` and `GalleryChapterContent`.
- `src/content/validation.ts` — Added `galleryStudies` uniqueness, asset/media resolution, and `conceptual-study` enforcement checks.
- `src/content/repositories/contracts.ts` & `src/content/repositories/local.ts` — Added `gallery` repository (`getGalleryChapter`, `listGalleryStudies`).
- `src/components/layout/SiteHeader.tsx` — Dynamic `ink` / `ivory` / `charcoal` surface detection including early hero veil switching (`>= 0.32` opacity) and opaque Charcoal bar.
- `src/features/home/ArchitecturalThresholdHero.tsx` — Added `data-hero-veil="true"` hook and conceptual disclosure note.
- `src/features/home/PhilosophySection.tsx` — Reduced mobile vertical spacing selectively.
- `src/app/globals.css` — Added `.miw-no-scrollbar` helper for mobile horizontal swipe track.
- `src/app/page.tsx` — Replaced `GalleryBoundary` with `GallerySection` and `RoomsBoundary`.
- `tests/content-validation.test.ts` — Added `galleryStudies` validation and negative misclassification test.
- Removed: `src/features/home/GalleryBoundary.tsx`.

---

## 3. Gallery Content & Asset Provenance

All imagery retains `mediaKind: "conceptual-reference"`, `provenance: "ai-conceptual-placeholder"`, and `isTemporary: true`. No asset is classified as completed client photography.

| Study | Title | Category | Direction | Asset Config ID | Resolved 4:3 Variants (`public/images/catalogue/`) | Sizes (Bytes) |
|---|---|---|---|---|---|---|
| `01` | The Quiet Residence | Living | Warm oak, linen, travertine and natural daylight. | `hp-gallery-01` | `gallery-01-living-pavilion-480w.webp`, `768w`, `1152w` | 14,222 / 31,748 / 69,468 |
| `02` | Material & Form | Kitchen | Dark walnut, sculptural stone island and architectural lighting. | `hp-gallery-02` | `gallery-02-monolith-kitchen-480w.webp`, `768w`, `1152w` | 9,748 / 22,050 / 47,532 |
| `03` | A Softer Retreat | Bedroom | Muted sage, layered textiles and calm natural materials. | `hp-gallery-04` | `gallery-04-calm-suite-480w.webp`, `768w`, `1152w` | 13,396 / 33,470 / 71,440 |
| `04` | Spaces to Think | Workspace | Timber, glass, greenery and refined functional design. | `hp-gallery-03` | `gallery-03-courtyard-villa-480w.webp`, `768w`, `1152w` | 25,132 / 61,084 / 130,500 |
| `05` | The Art of Gathering | Dining | Sculptural furniture, expressive pendant lighting and warm materials. | `hp-gallery-05` | `gallery-05-hospitality-lounge-480w.webp`, `768w`, `1152w` | 14,782 / 34,560 / 75,404 |

---

## 4. Test & Build Results (Observed After Final Edit)

Commands executed cleanly with exit code `0`:
- `npm.cmd run lint` (`eslint`) — **Passed (0 errors/warnings)**
- `npm.cmd run typecheck` (`tsc --noEmit`) — **Passed (0 errors)**
- `npm.cmd test` (`vitest run`) — **Passed (6 test files, 21 tests passed)**
  - `tests/tokens-contrast.test.ts` (3 tests)
  - `tests/repositories.test.ts` (4 tests)
  - `tests/content-validation.test.ts` (4 tests)
  - `tests/features-contracts.test.ts` (2 tests)
  - `tests/gallery.test.ts` (4 tests)
  - `tests/asset-integrity.test.ts` (4 tests)
- `npm.cmd run build` (`next build`) — **Passed (18 routes built cleanly)**

---

## 5. Browser Verification Results (`next start` + Headless Chrome CDP)

| Viewport | Overflow (`scrollWidth <= innerWidth`) | Eager Broken Images | Fonts Loaded | Initial Header Surface | Scroll Height |
|---|---|---|---|---|---|
| `360x800` (Mobile) | None (`360 <= 360`) | 0 | 5 | `ivory` | 4790px |
| `390x844` (Mobile) | None (`390 <= 390`) | 0 | 5 | `ivory` | 4743px |
| `430x932` (Mobile) | None (`430 <= 430`) | 0 | 5 | `ivory` | 4823px |
| `768x1024` (Tablet) | None (`768 <= 768`) | 0 | 5 | `ivory` | 4983px |
| `1024x768` (Desktop) | None (`1009 <= 1024`) | 0 | 5 | `ink` | 7721px |
| `1280x720` (Desktop) | None (`1265 <= 1280`) | 0 | 5 | `ink` | 7926px |
| `1440x900` (Desktop) | None (`1425 <= 1440`) | 0 | 5 | `ink` | 8957px |
| `1920x1080` (Desktop) | None (`1905 <= 1920`) | 0 | 5 | `ink` | 9668px |

Key verified desktop (`1440x900`) & interactive checks:
- **Console / Page / Network Errors:** `0` console exceptions, `0` page errors, `0` HTTP `>= 400` / failed requests.
- **Hero Veil Surface Switch:** At `scrollY: 1195` (`veilOpacity: "0.9624"`, before `#philosophy` reached top), `SiteHeader` switched early to `data-surface="ivory"`.
- **Desktop Horizontal Pin:** Spacer span `3776` to `6937` (`pinTravel: 3161px`, measured `maxTravel: 3010px`). Studies stepped cleanly `01 / 05` → `02 / 05` → `03 / 05` → `04 / 05` → `05 / 05`; Studies `04` and `05` lazy-loaded on demand cleanly (`naturalWidth: 835`) before entering frame.
- **Reverse Scroll & Keyboard Controls:** Reverse-scrolling from `6937` back to `4698` synced `02 / 05`; focusing & activating `"Next conceptual study"` stepped cleanly to `03 / 05` without offscreen focus traps.
- **Rooms Transition:** Header shifted seamlessly from `charcoal` to `ivory` on entry into `#rooms-boundary`.
- **Mobile Horizontal Swipe (`390x844`):** `scrollTo` across native snap track updated indicator from `01 / 05` → `03 / 05` → `05 / 05`.
- **Reduced Motion:** Clicking `"Next conceptual study"` advanced `01 / 05` → `02 / 05` on unpinned static/scrollable desktop track.
- **Route Cleanup:** Navigated `/` → `/designs` (`"Room Design Catalogue"`) → `/` (`"Beyond spaces. Into living."`) with zero errors.

---

## 6. Visual Evidence Paths

All 18 PNG screenshots are saved under `docs/screenshots/phase-02d/`:
- `01-desktop-gallery-entrance.png`
- `02-desktop-gallery-study-01.png`
- `03-desktop-gallery-study-02.png`
- `04-desktop-gallery-study-03.png`
- `05-desktop-gallery-study-04.png`
- `06-desktop-gallery-study-05.png`
- `07-desktop-gallery-exit.png`
- `08-desktop-gallery-to-rooms.png`
- `09-mobile-gallery-entrance-390.png`
- `10-mobile-gallery-study-01-390.png`
- `11-mobile-gallery-study-03-390.png`
- `12-mobile-gallery-study-05-390.png`
- `13-mobile-gallery-exit-390.png`
- `14-tablet-gallery-768.png`
- `15-reduced-motion-desktop.png`
- `16-reduced-motion-mobile.png`
- `17-refined-hero-ivory-transition.png`
- `18-refined-mobile-philosophy.png`

---

## 7. Known Limitations & Remaining Content Gaps

1. **Conceptual Imagery Reuse / Quota Limit:** Invoking the image generator for bespoke muted-sage bedroom (`Study 03`), timber/glass study-desk (`Study 04`), and evening walnut dining (`Study 05`) assets returned `RESOURCE_EXHAUSTED` (HTTP 429, reset ~1h1m). Existing conceptual assets (`gallery-04-calm-suite`, `gallery-03-courtyard-villa`, `gallery-05-hospitality-lounge`) were paired to complete all 5 visual directions without inventing external sources or distorting aspect ratios.
2. **Completed Client Photography & Contacts:** Verified project entries (`PROJECTS_DATA`), verified founder name, email, office address, WhatsApp, and social URLs remain withheld (`[]` / `null`) awaiting client confirmation.
3. **Scroll Recordings Unavailable:** Continuous desktop and mobile video recordings were not captured because raw headless Chrome CDP without a frame encoder outputs discrete PNG frames; verified stepped screenshots and telemetry cover forward/reverse/reduced-motion/mobile interaction.
