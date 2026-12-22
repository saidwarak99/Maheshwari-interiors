# Phase 2C Completion Report — The Philosophy & Cinematic Hero Refinement

**Project:** Maheshwari Interior Works  
**Philosophy:** *Minimal when still. Cinematic when moving.*  
**Baseline Git Checkpoint:** `306d911`  
**Phase:** 2C — The Philosophy & Cinematic Hero Refinement  
**Status:** Complete — awaiting creative review before Phase 2D (The Gallery)

---

## 1. Preflight Findings

- Verified clean Git tree on `main` at `306d911 feat: implement cinematic architectural threshold hero`.
- Inspected Phase 2B implementation (`MotionProvider`, `gsapSetup`, `tokens`, `SiteHeader`, `ArchitecturalThresholdHero`, `PhilosophyBoundary`, `SiteFooter`) and all Phase 2B desktop/mobile screenshots.
- Identified three specific areas for refinement in Phase 2C:
  1. Desktop hero headline scale was undersized relative to the dark Architectural Ink flanks (`61.9px` at `1440px`).
  2. Hero scroll expansion completed at `55%`, leaving `50%`, `75%`, and full-immersion checkpoints visually too similar.
  3. Header bar during immersion and dev-oriented footer/boundary links needed editorial refinement and production-facing copy.

---

## 2. Hero Refinements & Before-and-After Design Decisions

| Area | Phase 2B State | Phase 2C Refinement |
| --- | --- | --- |
| **Desktop Headline Scale** | `clamp(2.75rem, 4.3vw, 5.25rem)` (`61.9px` at `1440px`) | Scaled to `clamp(3.25rem, 5.15vw, 5.85rem)` (`74.2px` at `1440px`, +19.9%; `65.9px` at `1280px`; `93.6px` at `1920px`) with `lg:max-w-[21.5vw]` guaranteeing zero overlap into the `34%–66%` portal at all widths including `1920px` |
| **Image Scrim & Luminance** | `from-[#151513]/35` to `/45`, easing to `0.25` | Lightened to `from-[#151513]/22` to `/18`, easing to `0.15` so travertine, sunlight, and interior living room remain vivid |
| **Scroll Timeline** | `end: "+=150%"`, expansion finished at `55%` | Tightened to `end: "+=135%"` (`1215px` at `900px` vh) and redistributed: `0–15%` (`34% -> 29.5%`), `15–60%` (`29.5% -> 8%`), `60–80%` (`8% -> 0%` full bleed), `80–90%` brief immersion, `90–100%` Warm Ivory exit veil |
| **Header Presentation** | Solid `bg-[#151513]/70` + `backdrop-blur-sm` + filled `Start a project` block | Lightweight gradient scrim over hero, removed `backdrop-blur-sm`, refined hairline `Start a project` button, solid opaque `#F5F3EE` on scrolled/light chapters |
| **Mobile Hero Framing** | `pt-24 pb-10`, `h-20` header | Compact `h-16` mobile header, `pt-20 pb-7 gap-4`, `max-h-[46svh] aspect-[3/4]` portrait frame with native scroll depth |

---

## 3. Chapter 02 — The Philosophy (`src/features/home/PhilosophySection.tsx`)

- **Centralized Copy (`src/content/data/business.ts`):** Added typed `philosophyChapter` containing `02 / THE PHILOSOPHY`, offset two-line heading (`Spaces designed` / *`around life.`*), `"Every space begins with a story."`, two brand narrative paragraphs, `"Thoughtfully imagined. / Carefully crafted."`, discreet conceptual-reference caption, and `"Discover our approach →"` linking to `/studio`.
- **Desktop Editorial Composition:** 12-column asymmetric grid pairing an 8-column offset headline + 3-column supporting statement above a 7-column `4:3` `next/image` dining-threshold study (`1152×864`) and vertically offset 4-column editorial body + hairline divider + CTA.
- **Mobile Composition:** Independent reading sequence (chapter label → headline → supporting statement → `4:3` image & caption → body paragraphs → editorial phrase & CTA).
- **Development Content Removed:** Replaced `PhilosophyBoundary` with `PhilosophySection` and `GalleryBoundary`, removed `Design System (Dev)` from `navigation.ts` footer links (retaining `/design-system` for internal testing), and replaced `"Minimal when still. Cinematic when moving."` in `SiteFooter.tsx` with customer-facing copy.

---

## 4. Philosophy Animation Timeline & Exit Boundary

- **Headline Reveal:** Two overflow-masked line spans (`pb-[0.12em] -mb-[0.12em]` preventing descender clipping) translating `yPercent: 105 -> 0` over `1.0s` (`power3.out`, `0.12s` stagger, `start: "top 78%"`, `once: true`), remaining SSR-visible without JS.
- **Image Reveal & Parallax:** Architectural vertical clip-path reveal (`inset(14% 0% 0% 0%) -> inset(0% 0% 0% 0%)`, `1.05s`) paired with restrained desktop-only parallax (`scale: 1.08 -> 1.06`, `yPercent: -4 -> 4`, `scrub: 0.6`).
- **Supporting Content:** Single entrance lift (`y: 20 -> 0`, `opacity: 0 -> 1`, `0.85s`, `once: true`) without continuous distraction while reading.
- **Exit Boundary (`src/features/home/GalleryBoundary.tsx`):** Compact Charcoal (`#35332F`) structural boundary (`03 / The Gallery`) preparing the Warm Ivory → Charcoal transition for Phase 2D without a large blank void.
- **Reduced Motion:** `gsap.matchMedia()` clears all animations/clip-paths/parallax immediately under `prefers-reduced-motion: reduce`.

---

## 5. Verification & Performance Results (Post-Final Edit)

### Automated Checks
- `npm.cmd run lint`: Passed (`0` errors, `0` warnings).
- `npm.cmd run typecheck`: Passed (`0` errors).
- `npm.cmd test`: `5` test files, `16/16` tests passed (`tokens-contrast`, `content-validation`, `repositories`, `features-contracts`, `asset-integrity`).
- `npm.cmd run build`: Passed (`Next.js 16.5.3`, `18` static/dynamic routes).

### Browser Verification (Headless Chromium Emulation on `http://localhost:3000` Production Build)
*(Physical mobile/desktop hardware was not tested; results below are from headless Chrome CDP.)*

- **All 8 Viewports (`360`, `390`, `430`, `768`, `1024`, `1280`, `1440`, `1920`):**
  - Horizontal overflow: `false` across all 8 widths.
  - Hero portal text collision (`heroPortalCollision`): `false` across all 8 widths.
  - Responsive asset isolation: `360–768px` requested only `hero-candidate-a-mobile-567w.webp`; `1024px` requested only `hero-candidate-a-threshold-1080w.webp`; `1280–1920px` requested only `hero-candidate-a-threshold-1344w.webp`.
  - Cumulative Layout Shift (`CLS`): `0` across all 8 widths.
- **Performance (`1440×900` production build):** `DOMContentLoaded: 14 ms` (warm cache), `First Contentful Paint: 64 ms`, `Load: 21 ms`, `CLS: 0`.
- **Scroll, Transitions & Cleanup:**
  - `docH`: `4155px` (`pinDistance: 1215px`, `philosophyTop: 2115px`, `galleryTop: 3375px`).
  - Header switched cleanly from `data-surface="ink"` at `y = 0` to `data-surface="ivory"` on `#philosophy` and reversed cleanly back to `"ink"` at `y = 0`.
  - Keyboard `PageDown` scrolled cleanly (`y = 787` with Lenis active); mobile menu opened & closed on `Escape`; navigating `/` → `/studio` → `/` restored exact `4155px` height without duplicate triggers.
  - Reduced motion rendered `2940px` static desktop height (`4155 - 1215`) with immediate `opacity: 1`.
  - Console, page, and HTTP errors: `0`.

---

## 6. Files Created and Modified

- **Created:** `src/features/home/PhilosophySection.tsx`, `src/features/home/GalleryBoundary.tsx`, `docs/PHASE_02C_REPORT.md`, `docs/screenshots/phase-02c/*.png` (15 screenshots)
- **Modified:** `src/app/page.tsx`, `src/components/layout/{SiteHeader,SiteFooter}.tsx`, `src/content/types.ts`, `src/content/data/{business,navigation}.ts`, `src/features/home/ArchitecturalThresholdHero.tsx`, `tests/repositories.test.ts`
- **Removed:** `src/features/home/PhilosophyBoundary.tsx`

---

## 7. Asset Limitations & Remaining Issues

- Hero (`1344×756` / `567×756`) and Philosophy 01 (`1152×864`) remain temporary conceptual assets (`isTemporary: true`); `Philosophy 02` dedicated portrait remains pending quota reset or client photography.
- Video scroll recordings were not generated (not supported natively via headless script); 15 verified PNG screenshots cover every requested state.

---

## 8. Screenshot Paths (`docs/screenshots/phase-02c/`)

1. `docs/screenshots/phase-02c/01-desktop-hero-initial.png`
2. `docs/screenshots/phase-02c/02-desktop-hero-25.png`
3. `docs/screenshots/phase-02c/03-desktop-hero-50.png`
4. `docs/screenshots/phase-02c/04-desktop-hero-75.png`
5. `docs/screenshots/phase-02c/05-desktop-hero-full-immersion.png`
6. `docs/screenshots/phase-02c/06-desktop-hero-to-philosophy.png`
7. `docs/screenshots/phase-02c/07-desktop-philosophy-opening.png`
8. `docs/screenshots/phase-02c/08-desktop-philosophy-composition.png`
9. `docs/screenshots/phase-02c/09-desktop-philosophy-exit.png`
10. `docs/screenshots/phase-02c/10-mobile-hero-390.png`
11. `docs/screenshots/phase-02c/11-mobile-philosophy-opening.png`
12. `docs/screenshots/phase-02c/12-mobile-philosophy-image-body.png`
13. `docs/screenshots/phase-02c/13-mobile-philosophy-cta.png`
14. `docs/screenshots/phase-02c/14-reduced-motion-desktop-1440.png`
15. `docs/screenshots/phase-02c/15-reduced-motion-mobile-390.png`
