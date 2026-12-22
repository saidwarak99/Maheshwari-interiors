# Phase 2B Completion Report — Cinematic Animation Engine & Architectural Threshold Hero

**Project:** Maheshwari Interior Works  
**Philosophy:** *Minimal when still. Cinematic when moving.*  
**Baseline Git Checkpoint:** `2efd7bb`  
**Phase:** 2B — Cinematic Animation Engine & Architectural Threshold Hero  
**Status:** Complete — awaiting creative review before Phase 2C (Full Homepage Chapters)

---

## 1. Git Baseline & Preflight

- Confirmed clean working tree on `main` at `2efd7bb feat: prepare cinematic homepage content and visual assets`.
- Reviewed all specifications (`PROJECT.md`, `DESIGN_SYSTEM.md`, `ANIMATION_SPEC.md`, `ARCHITECTURE.md`, `PHASE_02A_REPORT.md`, `PHASE_02B_ANIMATION_BRIEF.md`, `ASSET_REQUIREMENTS.md`, `TESTING_CHECKLIST.md`) and all six Phase 2A contact sheets.

---

## 2. Dependencies Installed

Checked compatibility against `next@16.5.3` and `react@19.3.1` and locked in `package-lock.json` (`0` vulnerabilities):

| Package | Installed Version | Role |
| --- | --- | --- |
| `gsap` | `3.15.1` | Animation engine & `ScrollTrigger` |
| `@gsap/react` | `2.1.2` | Strict-Mode safe `useGSAP` lifecycle hook |
| `lenis` | `1.3.32` | Desktop fine-pointer smooth scrolling |

*(Three.js, R3F, and Drei remain excluded until Phase 5.)*

---

## 3. Animation Architecture (`src/features/motion/`)

- `tokens.ts`: Centralized timing (`MOTION_DURATION`), easing (`MOTION_EASING`), stagger (`MOTION_STAGGER`), and responsive media queries (`MOTION_MEDIA_QUERIES`).
- `gsapSetup.ts`: Idempotent singleton `ensureGsapRegistered()` registering `ScrollTrigger` and `useGSAP`, configuring `ScrollTrigger.config({ ignoreMobileResize: true })`.
- `useReducedMotion.ts`: Reactive `(prefers-reduced-motion: reduce)` hook safe under SSR.
- `MotionProvider.tsx`: Mounted in `src/app/layout.tsx`; initializes **Lenis** strictly when `(min-width: 1024px) and (pointer: fine) and (hover: hover)` and reduced-motion is off, syncs with `gsap.ticker` (`lagSmoothing(0)`) and `ScrollTrigger.update`, preserves anchor jumps & keyboard scrolling, pauses inside open `[role='dialog']` drawers (`setScrollLocked`), refreshes `ScrollTrigger` after `document.fonts.ready`, orientation changes, and route navigation, and destroys listeners cleanly on unmount.
- `RevealMask.tsx`: Reusable SSR-visible overflow-masked editorial reveal primitive used in `PhilosophyBoundary`.

---

## 4. Component Structure & Hero Design Decisions

- **Hero Selection (`src/content/data/homepageAssets.ts`):** Marked **Candidate A — Architectural Threshold** (`hp-entrance-hero-a`) as `isSelectedHero: true`, while retaining Candidate B (residential/editorial) and Candidate C (material storytelling) in `HOMEPAGE_ASSET_CONFIG`. All assets retain `isTemporary: true` and `mediaKind: "conceptual-reference"`.
- **Single Semantic `<h1>` & Art-Directed `<picture>` (`src/features/home/ArchitecturalThresholdHero.tsx`):**
  - Uses ONE semantic `<h1>` (`"Beyond spaces. Into living."`) laid out via 12-column CSS grid (`lg:contents`) on desktop—placing *"Beyond spaces."* top-left (`cols 1–3`) and italic *"Into living."* lower-right (`cols 10–12`) outside the central `33%–67%` travertine arch—and stacked cleanly above the `3:4` portrait image on mobile.
  - Uses ONE `<picture>` with `<source media="(max-width: 1023px)">` and `<source media="(min-width: 1024px)">` so mobile and desktop browsers **never download both hero compositions**.
- **Header Adaptation (`src/components/layout/SiteHeader.tsx`):**
  - Fixed over the dark `#151513` hero on `/` with light horizontal logo (`tone="light"`), Warm Ivory nav links, and light CTA; transitions to the `#F5F3EE` Warm Ivory header (`tone="dark"`) when `#philosophy-boundary` reaches `top <= 84px`. Pre-mounts both horizontal logos with CSS opacity toggle for zero swap flicker.
- **Temporary Philosophy Boundary (`src/features/home/PhilosophyBoundary.tsx`):**
  - Renders `Our Philosophy` / `Spaces designed around life.` on `#F5F3EE` Warm Ivory directly after the hero pin release.

---

## 5. Desktop, Mobile & Reduced-Motion Choreography

- **Desktop (`>= 1024px`):**
  - *Initial entrance:* Subtle masked reveal on the centered portrait-clipped aperture (`--miw-clip-x: 35% -> 33%`, `--miw-clip-y: 14.5% -> 11.5%`), staggered headline lines (`80ms`), supporting copy, and minimal `Scroll to enter` indicator. Content stays legible in SSR HTML without an artificial loader.
  - *Scroll expansion (`ScrollTrigger` `pin: true`, `end: "+=150%"`, `scrub: 0.75`):*
    - **Stage A (0–15%):** Scroll cue & portal hairline fade; aperture widens symmetrically.
    - **Stage B (15–55%):** `--miw-clip-x` and `--miw-clip-y` expand symmetrically to `0%` full bleed while eyebrow, *"Beyond spaces."*, *"Into living."*, and supporting text part outward and fade.
    - **Stage C (55–80%):** Full-bleed architectural immersion with gentle internal depth scale (`1.07 -> 1.0`).
    - **Stage D (80–100%):** Warm Ivory `#F5F3EE` transition veil rises smoothly (`opacity 0 -> 1`) into `Our Philosophy` without jump or blank gap on pin release.
- **Mobile (`< 1024px`):**
  - Dedicated `3:4` portrait crop (`567×756`), natural native touch scroll (zero scroll pinning), `min-h-[100svh]` to avoid mobile toolbar jumps, and subtle scroll-linked frame/depth progression (`scrub: 0.45`).
- **Reduced Motion:**
  - Lenis, pinning, scroll-linked scaling, and large typography movement are disabled; headline, frame, supporting copy, and consultation CTA render immediately at full `opacity: 1`.

---

## 6. Image Loading Strategy & Actual Performance Measurements

*(Measured in headless Chromium on local production build `next start` at `1440×900` and `360–1920px` viewports; physical mobile hardware was not tested.)*

- **Asset Request Isolation (Verified via CDP `Network.requestWillBeSent`):**
  - `360px`, `390px`, `430px`, `768px` requested **only** `/images/editorial/hero-candidate-a-mobile-567w.webp` (`28,492 B`).
  - `1024px` requested **only** `/images/editorial/hero-candidate-a-threshold-1080w.webp` (`25,370 B`).
  - `1440px` & `1920px` requested **only** `/images/editorial/hero-candidate-a-threshold-1344w.webp` (`40,518 B`).
  - `loading="eager"`, `fetchPriority="high"`, intrinsic `width`/`height` preserved (`CLS = 0`).
- **Measured Desktop Load Metrics (`1440×900` local production server):**
  - `DOMContentLoaded`: `223 ms`
  - `First Contentful Paint`: `468 ms`
  - `Load Event End`: `393 ms` (observed navigation entry)
  - `Cumulative Layout Shift (CLS)`: `0` across all 7 viewport widths

---

## 7. Actual Test & Browser Verification Results

### Automated Checks (Post-Final Edit)
- `npm.cmd run lint`: Passed (`0` errors, `0` warnings).
- `npm.cmd run typecheck`: Passed (`0` errors).
- `npm.cmd test`: `5` files, `16/16` tests passed (`tokens-contrast`, `content-validation`, `repositories`, `features-contracts`, `asset-integrity`).
- `npm.cmd run build`: Passed (`Next.js 16.5.3`, `18` static/dynamic routes).

### Browser Verification (Headless Chrome CDP on `http://localhost:3000`)
- **Viewport Widths (`360px`, `390px`, `430px`, `768px`, `1024px`, `1440px`, `1920px`):** `0` horizontal overflow (`scrollWidth <= innerWidth`), `1` semantic `<h1>` (`"Beyond spaces. Into living."`), `CLS = 0`.
- **Scroll Progression & Pin Release (`1440×900`):** Document height `3187px` (`1837px` static + `1350px` pin travel); `#philosophy-boundary` reached cleanly at `2250px` with header `data-surface="ivory"`.
- **Reverse Scroll:** Returning to `y = 0` restored `header[data-surface="ink"]` and `h1` `opacity: 1`.
- **Keyboard & Menu Interaction:** `PageDown` scrolled cleanly (`y = 787` with Lenis active); mobile drawer opened (`role="dialog"`), closed on `Escape`, and restored focus to `[aria-controls="site-navigation-drawer"]`.
- **Route Navigation & Resize / Orientation:** Navigating `/` → `/design-system` → `/` restored exact `3187px` height without duplicate triggers; `1440 -> 768 -> 1440` resize and `390x844 -> 844x390` orientation change had `0` overflow.
- **Reduced Motion:** `1837px` static desktop height (no pin travel), `h1` `opacity: 1` on both desktop and mobile.
- **Console & Page Errors:** `0` console errors, `0` uncaught page errors.

---

## 8. Screenshot Evidence (`docs/screenshots/phase-02b/`)

- Desktop Initial Hero: `docs/screenshots/phase-02b/desktop-01-initial-hero.png`
- Desktop ~25% Progress: `docs/screenshots/phase-02b/desktop-02-progress-25.png`
- Desktop ~50% Progress: `docs/screenshots/phase-02b/desktop-03-progress-50.png`
- Desktop ~75% Progress: `docs/screenshots/phase-02b/desktop-04-progress-75.png`
- Desktop Full Immersion: `docs/screenshots/phase-02b/desktop-05-full-immersion.png`
- Desktop Philosophy Transition: `docs/screenshots/phase-02b/desktop-06-philosophy-transition.png`
- Mobile Initial Hero (`390px`): `docs/screenshots/phase-02b/mobile-01-initial-hero-390.png`
- Mobile Intermediate Scroll: `docs/screenshots/phase-02b/mobile-02-intermediate-scroll.png`
- Mobile Expanded State: `docs/screenshots/phase-02b/mobile-03-expanded-state.png`
- Mobile Philosophy Transition: `docs/screenshots/phase-02b/mobile-04-philosophy-transition.png`
- Reduced Motion Desktop: `docs/screenshots/phase-02b/reduced-motion-desktop-1440.png`
- Reduced Motion Mobile: `docs/screenshots/phase-02b/reduced-motion-mobile-390.png`

*(Continuous video scroll recordings were not captured because headless Chrome screencast recording was not invoked in Phase 2B.)*

---

## 9. Known Limitations & Phase 2C Readiness

- **Conceptual Hero Asset Resolution:** Temporary conceptual hero asset is `1344×756` (`567×756` mobile crop); replace with `>= 1920×1080` client photography when available.
- **Emulated Mobile vs Physical Hardware:** Verified in Chromium headless device emulation; physical iOS Safari and Android Chrome touch/60fps checks remain pending real-device testing.
- **Remaining Homepage Chapters:** Only Chapter 01 (`The Entrance`) and the temporary `PhilosophyBoundary` are implemented. Ready for **Phase 2C** upon creative review approval.
