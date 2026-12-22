# MAHESHWARI INTERIOR WORKS — PHASE 2F REPORT
## Cinematic Hero Corrections, Mobile Motion Parity & Chapter 05 — The Atelier

**Baseline Commit:** `2628d9b feat: refine cinematic gallery and implement architectural room explorer`  
**Phase Status:** Verified (conditional only on quota-blocked temporary conceptual images and unavailability of video screen-recording capture & physical handheld testing)  
**Testing Environment Note:** Browser verification ran in headless Google Chrome via Chrome DevTools Protocol (CDP) emulation against the local production server (`npm.cmd run start`); physical mobile hardware was not tested.

---

## 1. Root Cause Analysis — Blank White Screen After the Hero

The blank `#F5F3EE` Warm Ivory viewport observed between Chapter 01 (`#entrance-threshold`) and Chapter 02 (`#philosophy`) resulted from two compounding bugs:

1. **Fullscreen Opaque `ivoryVeil` While Pinned (`ArchitecturalThresholdHero.tsx`):** Stage 5 animated a full-screen `bg-[#F5F3EE]` overlay (`z-20`) from `opacity: 0` to `opacity: 1` during the final 10% of the pinned `ScrollTrigger` range while the hero stage remained pinned to `100svh`. Even before `#philosophy` began entering the bottom edge of the viewport, 100% of the screen became flat blank `#F5F3EE`.
2. **Delayed Below-Fold Typography Reveals + Top Padding (`PhilosophySection.tsx`):** `#philosophy` lines (`Spaces designed`, `around life.`) started hidden at `yPercent: 105` inside `overflow-hidden`, supporting copy started at `opacity: 0`, and the section opened with `lg:pt-24` (`96px` empty Warm Ivory), while triggers only fired once `#philosophy` reached `top 78%` (22% up from the bottom of the screen). Combined with the solid white hero pin exit, this created a ~300–450px blank ivory void on normal scrolling.

### Corrective Changes Applied
- Removed the fullscreen opaque `ivoryVeil` overlay and switched `ArchitecturalThresholdHero` to an `88–100%` subtle continuous exit (keeping architectural photography and converged headline visible cleanly up to pin release).
- Reduced `PhilosophySection` top spacing (`pt-12` mobile, `lg:pt-20`), set `start: "top 95%"` with immediate partial legibility (`yPercent: 52, opacity: 0.25 -> yPercent: 0, opacity: 1`) so Chapter 02 enters as soon as it crosses the bottom fold.
- Updated `SiteHeader.tsx` to switch from `ink` to `ivory` precisely when `#philosophy`'s Warm Ivory edge reaches the header height (`philosophyEl.getBoundingClientRect().top <= headerSwitchY`), ensuring smooth forward and reverse contrast.

---

## 2. Hero Typography Convergence Timeline (`ArchitecturalThresholdHero.tsx`)

Both `"Beyond spaces."` (left flank) and italic `"Into living."` (right flank) remain inside a single semantic `<h1>` and converge dynamically using viewport-relative center delta calculations (`measureConvergenceDelta`, recalculated on resize/refresh via `invalidateOnRefresh: true`):

- **`0–15%`:** Initial architectural portal (`clip-path: inset(11.5% 34%)`) with scroll cue and hairline border fading out cleanly (`y: -10`).
- **`15–50%`:** Aperture expands toward `inset(2% 6%)` (`scale: 1.05 -> 1.022`); secondary chrome (`eyebrow`, supporting paragraph, consultation link) fades out cleanly; `"Beyond spaces."` and `"Into living."` travel 72% inward toward screen center while subtle radial contrast scrim rises (`0.25 -> 0.44`).
- **`50–75%`:** Aperture settles at full bleed (`inset(0% 0%)`, `scale: 1.0`); both lines lock cleanly at horizontal center (`44%` and `56%` vertical centers, `#F5F3EE`, scrim `0.56`).
- **`75–88%`:** Composed full-bleed architectural moment (`scale: 1.06 -> 1.07` micro-settle) with converged centered headline clearly legible over the inner arch.
- **`88–100%`:** Subtle `y: -18`, `opacity: 0.94` release straight into `#philosophy` scrolling up underneath with zero blank frame.

---

## 3. Mobile Motion Parity Matrix (`docs/ANIMATION_SPEC.md` Updated)

| Chapter | Desktop Behavior (`>= 1024px`) | Mobile Behavior (`< 1024px`) | Reduced Motion Fallback |
|---|---|---|---|
| **01 / The Entrance** | `pin: true` (`+=118%`), full aperture expansion & inward headline convergence | Native CSS `sticky` inside `h-[142svh]` runway (`pin: false`), image `scale: 1 -> 1.24`, opposing headline convergence to center | Static layout (`h-auto min-h-[100svh]`), clear typography, zero scroll motion |
| **02 / The Philosophy** | Masked line reveals (`top 95%`), clip-path photo reveal, internal vertical parallax | Masked line reveals (`top 95%`), clip-path photo reveal, native touch-scrubbed image depth (`scale: 1.07 -> 1.0`) | Immediate `opacity: 1`, transforms & clips cleared |
| **03 / The Gallery** | Pinned horizontal exhibition track (`ScrollTrigger`), internal image parallax, Prev/Next + progress | Native CSS `scroll-snap-x` horizontal swipe, compact controls, subtle arrival depth reveal without trapping touch scroll | Static manually scrollable track, Prev/Next functional |
| **04 / The Rooms** | WAI-ARIA vertical tablist + `650ms` rectangular mask wipe over persistent outgoing layer | Horizontal `44px` touch strip + identical `650ms` rectangular mask wipe (`onPointerDown` prefetch) | Immediate swap without clip mask or scaling |
| **05 / The Atelier** | Masked `"Step / inside."` reveal + Mineral portal expansion (`inset(3.5% 11%)` → full, `scale: 0.94 -> 1`) + internal depth | Masked reveal + native touch-scrubbed portal expansion (`inset(2% 6%)` → full, `scale: 0.92 -> 1`) + depth | Immediate full-width unclipped portal & copy |

---

## 4. Chapter 05 — The Atelier & Chapter 06 Boundary

- **Files Created:**
  - [atelier.ts](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/content/data/atelier.ts) — Typed copy, explicit preview status disclosure, and `/living-studio` link.
  - [AtelierSection.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/home/AtelierSection.tsx) — Mineral `#DDD8CF` chapter (`05 / THE ATELIER`, `Step inside.`, `"Experience space before it becomes reality."`, responsive 480w–1344w isometric preview visual, desktop & mobile scroll-linked portal expansion + depth).
  - [DetailsBoundary.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/home/DetailsBoundary.tsx) — Compact Warm Ivory `#F5F3EE` anchor for `06 / THE DETAILS` (`"Beauty in the details."`).
- **Updated Files:** `ArchitecturalThresholdHero.tsx`, `PhilosophySection.tsx`, `GallerySection.tsx`, `RoomSelector.tsx`, `SiteHeader.tsx` (`ink` → `ivory` → `charcoal` → `ivory` → `mineral` → `ivory`), `src/app/page.tsx`, `src/content/types.ts`, `src/content/repositories/contracts.ts`, `src/content/repositories/local.ts`, `tests/repositories.test.ts`, `docs/ANIMATION_SPEC.md`, `docs/TESTING_CHECKLIST.md`. Removed temporary `AtelierBoundary.tsx`.

---

## 5. Asset Replacement Check & Quota Blocker

A single preflight check with `image-generator` for the dedicated Workspace scene returned:
> `RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Your quota will reset after 8m39s.`

Per instructions, generation was not retried and Phase 2F proceeded cleanly while retaining explicit temporary labels on:
- Gallery Study `03` (`A Softer Retreat` — Bedroom) & Rooms `03` Bedrooms (`gallery-04-calm-suite-1152w.webp`)
- Gallery Study `04` & Rooms `05` Workspaces (`gallery-03-courtyard-villa-1152w.webp` corridor temporary reference)
- Gallery Study `05` Dining (`gallery-05-hospitality-lounge-1152w.webp` temporary reference)
- Rooms `06` Wardrobes & storage (`your-space-twilight-sanctuary-1344w.webp` millwork temporary reference)

---

## 6. Test, Build & Browser Verification Results

### Static Checks & Unit Tests (After Final Edit)
- `npm.cmd run lint` (`eslint`) — **Passed (0 errors/warnings)**
- `npm.cmd run typecheck` (`tsc --noEmit`) — **Passed (0 errors)**
- `npm.cmd test` (`vitest run`) — **Passed (7 test files, 26 tests passed)**
- `npm.cmd run build` (`next build`) — **Passed (18 routes built cleanly)**

### Browser QA (`next start` + Headless Chrome CDP)
- **All 8 Viewports (`360×800`, `390×844`, `430×932`, `768×1024`, `1024×768`, `1280×720`, `1440×900`, `1920×1080`):** Zero horizontal overflow (`scrollWidth <= innerWidth`), zero eager broken images, 5 loaded font faces, zero console/page/network errors.
- **No Initial 3D Assets:** `no3dInitialRequests: true` (zero Three.js / `.glb` / `.gltf` / `.hdr` / WebGL requests on initial homepage load).
- **Desktop Hero Convergence (`1440×900`):** Left/Right center deltas converged cleanly from `-574px` / `+592px` (`0%`) → `-507px` / `+521px` (`25%`) → `-166px` / `+161px` (`50%`) → `-8px` / `-7px` (`75%`–`96%`).
- **Continuity Sample (`heroContinuitySample`):** Across 13 sequential `90px` scroll samples spanning `scrollY = 903` to `1983`, `hasVisibleContent` remained `true` at 100% of samples (`heroInView` overlapped `philInView` from `scrollY = 1263` through `1803`).
- **Mobile Hero Convergence (`390×844`):** Left/Right deltas converged from `-84px` / `+105px` (`0%`) → `-42px` / `+52px` (`50%`) → `-1px` / `+1px` (`94%`) with `overflow: false`.
- **Mobile Motion Parity:** Mobile Gallery horizontal swipe updated indicator (`02 / 05`); Room Explorer mask wipe preserved outgoing layer and settled cleanly on `"Where function meets form."`; Atelier expanded smoothly on scroll.
- **Atelier Scroll & Header Switching (`1440×900`):** Portal `clipPath` progressed from `inset(2.3573% 7.4087%)` (`scale(0.9596)`) intermediate to `inset(0.4229% 1.3291%)` (`scale(0.9928)`, `imgLoaded: true`) near final settlement; header switched cleanly across `ink` → `ivory` → `charcoal` → `ivory` → `mineral` → `ivory`; reverse scroll returned cleanly to `ink`; keyboard `ArrowDown` on tablist advanced cleanly; route check `/living-studio` → `/` left zero errors.
- **Reduced Motion (`prefers-reduced-motion: reduce`):** Atelier reported `clipPath: "none"`, `transform: "none"`, full heading visible cleanly.

---

## 7. Visual Evidence (`docs/screenshots/phase-02f/`)

All 22 sequential screenshots saved under `docs/screenshots/phase-02f/`:
1. `01-desktop-hero-initial.png`
2. `02-desktop-hero-25.png`
3. `03-desktop-hero-50.png`
4. `04-desktop-hero-75.png`
5. `05-desktop-hero-expanded-headline.png`
6. `06-desktop-hero-exit.png`
7. `07-desktop-philosophy-entering.png`
8. `08-desktop-philosophy-visible.png`
9. `09-mobile-hero-initial-390.png`
10. `10-mobile-hero-intermediate-390.png`
11. `11-mobile-hero-expanded-headline-390.png`
12. `12-mobile-hero-to-philosophy-390.png`
13. `13-mobile-gallery-interaction-390.png`
14. `14-mobile-rooms-transition-390.png`
15. `15-desktop-atelier-intro.png`
16. `16-desktop-atelier-portal-intermediate.png`
17. `17-desktop-atelier-final.png`
18. `18-mobile-atelier-intro-390.png`
19. `19-mobile-atelier-intermediate-390.png`
20. `20-mobile-atelier-final-390.png`
21. `21-atelier-to-details-transition.png`
22. `22-reduced-motion-experience.png`

---

## 8. Known Limitations & Remaining Blockers

- **Recording / Physical Device Limits:** Continuous video recordings are not included because headless Chrome CDP lacks a standalone frame-to-video encoder here; stepped PNG frames and numerical scroll telemetry validate every transition. Physical iOS/Android Safari testing remains pending device availability.
- **Pending Asset Replacements & Client Details:** Bespoke Workspace, Dining, Bedroom (sage accents), and Walk-in Wardrobe photography remain awaiting quota/client assets; completed project archives and unverified business contact endpoints stay `[]` / `null`.

**Local Git Checkpoint:** Created as `feat: refine responsive cinematic motion and implement atelier chapter` immediately after this report.
