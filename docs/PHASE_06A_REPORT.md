# PHASE 06A REPORT — THE ART OF SPACE: INTERACTIVE SERVICES EXPERIENCE

**Phase:** 6A — Services Exhibition Experience (`/services`)  
**Project:** Maheshwari Interiors  
**Baseline Checkpoint:** `bdb8949` (`feat: finalize living studio experience and production verification`)  
**Creative Direction:** Option E — Hybrid cinematic architectural exhibition, interactive editorial catalogue, architectural blueprint experience, and controlled tactile interactions.  
**Date:** 2026-12-25  
**Scope Executed:** `/services` five-section exhibition architecture, `?service=` consultation context integration, unit/integration test coverage, production browser verification, responsive audit (`360px`–`1920px` + `844×390` landscape), desktop/mobile screenshots and screen recordings (`zero` CMS/auth/DB, `zero` Three.js/WebGL on `/services`, `zero` push/deploy, Phase 6B/6C/6D/6E/7 not started).

---

## 1. Initial Audit Findings

1. **Placeholder Route (`src/app/services/page.tsx`):** Prior to Phase 6A, `/services` rendered a generic 3-column bordered card grid with basic metadata.
2. **Verified Services & Route Compatibility (`src/content/data/services.ts`, `src/app/services/[slug]/page.tsx`):** Three verified service definitions (`residential`, `commercial`, `office`) and dynamic detail routes (`/services/[slug]`) were intact and preserved cleanly.
3. **Consultation Service Context Gap (`src/app/consultation/page.tsx`, `src/features/consultation/index.ts`):** While `SERVICES_DATA` linked to `/consultation?service=residential|commercial|office`, `/consultation` did not yet resolve `?service=` query parameters. Added `resolveConsultationService` and `service` draft context formatting so service links carry discipline context end-to-end.
4. **Asset & 3D Isolation Audit:** Confirmed zero `/living-studio/` texture URLs are needed on `/services`, reusing existing high-resolution conceptual WebP studies under `public/images/editorial/`, `public/images/catalogue/`, `public/images/materials/`, and `public/images/studio/`.

---

## 2. Section-by-Section Implementation

### Section 01 — The Architectural Entrance ([ServicesEntrance.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/services/ServicesEntrance.tsx))
- **Surface:** Warm Ivory (`#F5F3EE`) harmonizing with the sticky `solid-ivory` `SiteHeader`.
- **Composition:** Asymmetric 12-column desktop spread featuring an `Instrument Serif` `<h1>` (`Spaces for every` / *`way of living.`*) bridging across a vertical architectural guide line onto an offset daylight architectural photograph (`hero-candidate-c-light-material`) with a warm ivory left-edge feather for crisp ink contrast (`>= 4.5:1`), paired with supporting copy and an `Explore services` anchor (`#spatial-experiences`).
- **Mobile:** Independent vertical stack (`hero-candidate-c-mobile-567w.webp`), no text-over-image overlap, clean sticky header clearance.

### Section 02 — Spatial Experiences ([SpatialExperienceExplorer.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/services/SpatialExperienceExplorer.tsx))
- **Surface:** Architectural Ink (`#151513`) cinematic exhibition stage.
- **Services:** Strictly backed by `SERVICES_DATA` (`01 Residential Interiors`, `02 Commercial Interiors`, `03 Workplace Interiors`), featuring editorial headlines (`Spaces to call home.`, `Spaces that define brands.`, `Spaces that inspire work.`), verified typologies, `/services/[slug]` links, and `/consultation?service=[slug]` CTAs.
- **Interaction:** Desktop WAI-ARIA `tablist` (`col-span-5`) paired with a `tabpanel` (`col-span-7`); mobile vertical 3-row numbered selector (`min-h-[54px]`) above the visual frame; live index badge (`01 / 03`–`03 / 03`) and `aria-live="polite"` screen-reader announcements. Hover preloads adjacent imagery without triggering unwanted switches.

### Section 03 — The Material Atelier ([MaterialAtelier.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/services/MaterialAtelier.tsx))
- **Surface:** Mineral (`#DDD8CF`).
- **Composition:** Asymmetric staggered 2-column material moodboard (`01 Natural Wood`, `02 Stone & Travertine`, `03 Fabric & Upholstery`, `04 Glass`, `05 Metal Finishes`, `06 Architectural Surfaces`) with varied aspect ratios (`3/4`, `4/3`, `16/10`), fine annotation hairlines, and color swatches paired with a sticky Selected Material Inspection Desk.
- **Interaction:** Selecting any plate updates the large preview, detail plate inset, tactile characteristics, spatial applications, and surface character. Includes lightweight CSS `scale(1.58)` surface grain magnification via pointer-tracked `transform-origin` on hover and an explicit `Inspect surface grain` (`aria-pressed`) toggle for keyboard and touch users. Labeled as conceptual material inspiration.

### Section 04 — Beyond Aesthetics ([BeyondAesthetics.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/services/BeyondAesthetics.tsx))
- **Surface:** Warm Ivory (`#F5F3EE`).
- **Composition:** Desktop sticky left architectural drawing plate (`lg:sticky lg:top-24`) combining an original 4-layer decorative SVG plan (`axes`, `envelope`, `joinery`, `lighting`) with `studio-practice-worktable-1152w.webp`, paired with four grounded principles (`Personalization`, `Functionality`, `Craftsmanship & Transparency`, `Coordinated Execution & Support`) and direct links to `/process` and `/studio`. Clicking or hovering a principle highlights its corresponding blueprint zone (`Locate on plan`).

### Section 05 — Your Space, Your Story ([ServicesClosing.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/services/ServicesClosing.tsx))
- **Surface:** Architectural Ink (`#151513`).
- **Composition:** Full-bleed twilight sanctuary background (`your-space-twilight-sanctuary`) with directional readability scrims, oversized serif headline (`Every great space` / *`begins with a conversation.`*), primary `Start a project` CTA (`/consultation`) with stationary hit target and inner arrow glide, and secondary `Explore our designs` CTA (`/designs`).

---

## 3. Animation Choreography & Motion Integration

- Integrated cleanly with existing `MotionProvider` (`Lenis` on desktop fine-pointer only + `ScrollTrigger.refresh()`), using scoped `useGSAP()` and `gsap.matchMedia()` across `desktopPin`, `mobileFlow`, and `reducedMotion`.
- **Entrance (`ServicesEntrance`):** Horizontal/vertical hairlines scale (`0–450ms`), masked H1 lines (`140–920ms`), rectangular image `clipPath` reveal (`240–1090ms`), supporting block (`480–1080ms`), plus scroll scrub depth (`y: 0 -> -22`).
- **Spatial Explorer (`SpatialExperienceExplorer`):** Outgoing image remains mounted underneath while incoming frame wipes via `clipPath: inset(0% 0% 0% 100%) -> inset(0%)` (`580ms`, `power2.inOut`) + scale `1.04 -> 1`; rapid clicks cancel prior timelines via `tl.kill()`.
- **Beyond Aesthetics ("From line to life"):** Scroll-scrubbed `strokeDashoffset` across 4 SVG layers (`start: "top 78%"`, `end: "center 36%"`) resolving to `0` (`blueprintMaxRemainingOffset: 0` verified in Chromium) alongside studio photograph `clipPath` reveal.
- **Reduced Motion:** `prefers-reduced-motion: reduce` clears transforms/clip-paths immediately and renders completed blueprint strokes (`strokeDashoffset: 0`).

---

## 4. Component Architecture

- `src/app/services/page.tsx` — Server Component loading repository services & media and exporting SEO metadata + canonical `/services`.
- `src/features/services/servicesContent.ts` — CMS-ready typed content contracts and `buildSpatialDisciplines()`.
- `src/features/services/servicesMotion.ts` — Shared `animateMaskedLines()` and `getNextServiceTabIndex()`.
- `src/features/services/ServicesEntrance.tsx`
- `src/features/services/SpatialExperienceExplorer.tsx`
- `src/features/services/MaterialAtelier.tsx`
- `src/features/services/BeyondAesthetics.tsx`
- `src/features/services/ServicesClosing.tsx`
- `src/features/services/index.ts`
- Consultation updates: `src/features/consultation/index.ts`, `src/app/consultation/page.tsx`.

---

## 5. Asset Sources & Licensing

- Zero new images generated (`0` unverified files); all 14 visual assets are existing verified conceptual WebP studies tracked in [ASSET_MANIFEST.json](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/content-audit/ASSET_MANIFEST.json) (`phase6aServicesNotes` updated).
- Zero `public/living-studio/` assets or Three.js dependencies imported or requested on `/services`.

---

## 6. Verification Results (Post-Final Edit)

### Automated Checks
- `npm.cmd run lint`: **Passed** (`0` errors, `0` warnings).
- `npm.cmd run typecheck`: **Passed** (`0` errors).
- `npm.cmd test`: **Passed** — **15 test files / 74 tests passed** (including 5 new tests in [tests/services.test.ts](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/tests/services.test.ts)).
- `npm.cmd run build`: **Passed** (`next build` across 17 static/dynamic routes).

### Production Browser Audit (`next start -p 3036` via Playwright Chromium)
- **Console / Page Errors:** `0` console errors, `0` uncaught page errors.
- **Premature 3D / Living Studio Requests:** `0` (`livingStudioRequestsOnServices: []`).
- **Responsive & Header Clearance Matrix (`0px` horizontal overflow across all 9 tests):**
  - `360×800`, `390×844`, `430×932`, `768×1024`, `1024×768`, `1280×800`, `1440×900`, `1920×1080`, `844×390` (mobile landscape): all `overflowPx: 0` and `headerCleared: true`.
- **Laboratory Performance Metrics (Headless Chromium on localhost production build):**
  - **LCP:** `188 ms` (target `<= 2500 ms`)
  - **CLS:** `0.0007` (target `<= 0.1`)
  - **DOM Interactive / Load End:** `158 ms` / `192 ms`
  - **JS Transfer:** `226,638 B` (~221 KiB); **Image Transfer:** `468,451 B` (~457 KiB); **Total Resources:** `56`.
  - *(Note: Lab measurements only; real-user field INP and physical-device frame rates require field telemetry / physical hardware testing.)*
- **Functional & Regression Checks:**
  - Rapid service clicks & keyboard `ArrowDown` switching (`Commercial` -> `Workplace` / `03 / 03`), Material selection (`Stone & Travertine` + zoom), Blueprint stroke completion (`maxRemainingOffset: 0`, reduced-motion `0`), `/consultation?service=office` context rendering, `/services/residential`, `/process`, browser Back/Forward, and `/`, `/designs`, `/living-studio` threshold regressions all verified passing.

---

## 7. Screenshot & Recording Deliverables (`docs/screenshots/phase-06a/`)

- **Desktop (`1440×900`):** `desktop-full-services.png`, `desktop-01-entrance.png`, `desktop-02-residential.png`, `desktop-03-commercial.png`, `desktop-04-workplace.png`, `desktop-05-material-default.png`, `desktop-06-material-alternate.png`, `desktop-07-beyond-aesthetics.png`, `desktop-08-closing.png`, `desktop-09-keyboard-focus.png`, `desktop-10-reduced-motion.png`.
- **Tablet (`768×1024`):** `tablet-01-services.png`.
- **Mobile (`390×844`):** `mobile-full-services.png`, `mobile-01-entrance.png`, `mobile-02-service-selector.png`, `mobile-03-alternate-service.png`, `mobile-04-material-atelier.png`, `mobile-05-beyond-aesthetics.png`, `mobile-06-closing.png`.
- **Screen Recordings:** `services-interactions-desktop.webm`, `services-interactions-mobile.webm`.

---

## 8. Known Limitations, Client Dependencies & Phase 6B Recommendations

- **Limitations:** Browser verification ran in headless Chromium; physical mobile device touch feel, Safari iOS inertial sticky behavior, and field Core Web Vitals remain deferred to physical-device testing.
- **Client Dependencies:** All interior photography on `/services` remains conceptual editorial imagery pending client project photography (`PROJECT_PHOTOGRAPHY_INTAKE.md`) and written sign-off on commercial terms / provisional copy.
- **Recommendations for Phase 6B (`/services/[slug]`):** Elevate individual service detail routes (`residential`, `commercial`, `office`) with spatial typology breakdowns, curated room/material pairings, and direct showroom design cross-links reusing the structured `SERVICES_DATA` contract.
