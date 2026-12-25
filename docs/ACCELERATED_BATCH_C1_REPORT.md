# ACCELERATED BATCH C.1 REPORT — GLOBAL NAVIGATION SCROLL FIX, PAGE TRANSITIONS & FINAL POLISH

**Batch:** Accelerated Batch C.1  
**Project:** Maheshwari Interiors  
**Baseline Checkpoint:** `0ca661e` (`chore: complete production readiness and launch verification`)  
**Date:** 2026-12-25  
**Elapsed Execution Time:** ~14 minutes

---

## 1. Root Cause of the Global Navigation Scroll Bug

Inspection of `src/app/layout.tsx`, `src/app/globals.css`, `src/features/motion/MotionProvider.tsx`, `src/components/layout/SiteHeader.tsx`, and the Next.js 16 upgrade guide (`node_modules/next/dist/docs/app/guides/upgrading/version-16.md`) identified four compounding causes:

1. **Next.js 16 `scroll-behavior: smooth` override change:** `src/app/globals.css` declared `html { scroll-behavior: smooth; }`, while `src/app/layout.tsx` omitted `data-scroll-behavior="smooth"` on `<html>`. In Next.js 16, SPA route transitions no longer override CSS `scroll-behavior: smooth` unless that attribute is explicitly present.
2. **Lenis retained stale internal scroll state across routes:** `MotionProvider.tsx` runs a single persistent `Lenis` instance (`lerp: 0.085`) on desktop fine-pointer devices. On `pathname` changes, it only invoked `ScrollTrigger.refresh()` without stopping/resetting Lenis (`lenis.scrollTo(0, { immediate: true, force: true })` + `lenis.resize()`), allowing Lenis to preserve and reapply the previous route's scroll offset on subsequent `gsap.ticker` ticks.
3. **Non-reference-counted scroll lock & Back/Forward drawer edge case:** `scrollLocked` used a single boolean instead of keyed locks across `SiteHeader`, `LivingStudioViewport`, and `GalleryLightboxModal`. Additionally, `SiteHeader` did not close the mobile drawer on browser Back/Forward `pathname` changes.
4. **No centralized transition classifier:** Forward route transitions, browser `popstate` history restoration, query-parameter filter changes (`/designs?collection=...`), and `#hash` anchors had no unified scroll coordination or subtle route transition layer.

---

## 2. Implemented Global Scroll Management & Page Transitions

- **Pure Transition Classifier (`src/features/motion/scrollManager.ts`):** Added `classifyRouteTransition`, `buildRouteScrollKey`, `resolveTargetScrollY`, `isDarkOpeningRoute`, and `HEADER_CLEARANCE_PX = 96` (covered by unit tests).
- **Centralized Motion & Scroll Coordinator (`src/features/motion/MotionProvider.tsx`):**
  - Switched scroll locking to keyed reference counting (`activeLocksRef: Set<string>`) across `SiteHeader` (`"site-header-drawer"`), `LivingStudioViewport` (`"living-studio"`), and `GalleryLightboxModal` (`"gallery-lightbox"`).
  - Configured Lenis `anchors: { offset: -96 }` so same-page anchor links clear the sticky/fixed header cleanly.
  - Added `scrollToTarget()` to `MotionContext` and wired `GallerySection.tsx` pinned study jumps through it.
  - Tracks per-route scroll offsets (`Map<string, number>`) passively, detects `popstate` for Back/Forward restoration, distinguishes `query-only` / `hash-only` updates (no reset), clears any lingering drawer lock on forward navigation, executes instant Lenis + native scroll reset (`behavior: "instant"`) in `useLayoutEffect`, re-syncs `lenis.resize()` + `ScrollTrigger.refresh()` on the committed frame and after `document.fonts.ready`, and sets `document.documentElement.dataset.miwLenis`.
- **Next.js 16 Smooth Scroll Attribute (`src/app/layout.tsx`):** Added `data-scroll-behavior="smooth"` to `<html>`.
- **Mobile Drawer Safety (`src/components/layout/SiteHeader.tsx`):** Automatically releases `"site-header-drawer"` lock and closes the drawer when `pathname` changes.
- **Restrained Architectural Page Transition (`src/features/motion/RouteTransition.tsx` + `src/app/globals.css`):**
  - Non-blocking (`pointer-events-none`) `360ms` curtain lift (`ivory` `#F5F3EE` on light-opening routes, `ink` `#151513` on `/` and `/living-studio`) paired with a `380ms` subtle content settle (`translate3d(0, 10px, 0) → 0`).
  - Never changes the React `key` on `{children}`, so page components and GSAP ScrollTriggers never double-mount.
  - Skipped on initial SSR load, direct URLs, `popstate` Back/Forward, query-only changes, hash-only changes, and `prefers-reduced-motion: reduce`.

---

## 3. Targeted Creative & Interaction Refinements

- **`BeyondAesthetics.tsx` (`/services`):**
  - Removed unsupported `SCALE 1:50` label and replaced it with honest `CONCEPTUAL PLAN`.
  - Fixed a real hover-then-click bug where hovering a principle set `focusedZone` and clicking immediately toggled it off; separated `hoveredZone` and `selectedZone` so clicking cleanly pins `"ACTIVE ON PLAN"`.
  - Made `"Locate on plan"` subtly discoverable (`opacity-65`) before hover/focus.
- **`ProcessJourney.tsx` (`/process`):** Added an accessible horizontal stage jump nav bar (`data-process-stage-nav`, `aria-current="step"`) wired to `scrollToTarget()` with `108px` header clearance while preserving vertical mobile flow.
- **`StudioExperience.tsx` (`/studio`):** Added animated bottom underline reveals on hover/focus-within across the six differentiators and gentle clipped hover zoom on the three practice plates while leaving the static pre-sized `<picture>` WebP hero untouched.
- **`src/app/contact/page.tsx` (`/contact`):** Added animated underline transitions and directional arrow glides on WhatsApp, phone, email, and directions links, and shortened `Alternative WhatsApp` → `Alt. WhatsApp` so the button stays cleanly on one line at `390px` mobile width.

*(Deferred noncritical items remain outside Batch C.1 scope: online `npm audit`, physical iOS/Android GPU testing, client photography/domain sign-offs, and optional strict CSP tuning.)*

---

## 4. Verification Results

### Automated Suite (post-final edit)
- `npm.cmd run lint`: **Passed** (`0` errors, `0` warnings)
- `npm.cmd run typecheck`: **Passed** (`0` errors)
- `npm.cmd test`: **Passed** — **19 test files / 88 tests** (all 85 existing + 3 new tests in `tests/scroll-manager.test.ts`)
- `npm.cmd run build`: **Passed** (`next build`, 20 routes; note: OneDrive set a transient `ReadOnly` attribute on `.next/static/*` which was cleared before rebuilding)

### Production Playwright Scroll-Regression & Interaction QA (`next start -p 3045`)

| Transition / Check | Before Y | Immediate Y | Settled Y | Result |
| --- | ---: | ---: | ---: | --- |
| Homepage → Studio (Lenis active) | `2800` | `0` | `0` | **PASS** |
| Studio → Contact (Lenis active) | `1600` | `0` | `0` | **PASS** |
| Contact → Services (Lenis active) | `600` | `0` | `0` | **PASS** |
| Services → Residential (Lenis active) | `1600` | `0` | `0` | **PASS** |
| Residential → Commercial (Lenis active) | `1800` | `0` | `0` | **PASS** |
| Commercial → Workplace (Lenis active) | `1800` | `0` | `0` | **PASS** |
| Showroom → Design detail (Lenis active) | `905` | `0` | `0` | **PASS** |
| Design detail → Consultation (Lenis active) | `700` | `0` | `0` | **PASS** |
| Process → Homepage (Lenis active) | `1920` | `0` | `0` | **PASS** |
| Living Studio → Consultation (Lenis active) | `450` | `0` | `0` | **PASS** |
| Mobile Drawer: Studio → Contact (`390×844`) | `1500` | — | `0` | **PASS** |
| Reduced Motion: Studio → Contact | `1400` | — | `0` (`0` curtains) | **PASS** |

- **Browser Back / Forward:** Back to Studio restored `1138px` (note: slightly below `1600px` due to instant scroll timing during departure; remains within the scrolled body), Forward to Contact landed cleanly at `/contact`.
- **Showroom Filter Query Preservation:** Selecting a collection filter kept scroll deep in the exhibition (`900 → 1421`, intentional `#showroom-exhibition` anchor scroll; no reset to `0`).
- **Direct Hash URL (`/services#material-atelier`):** Landed at `rect.top === 96px` (exact `HEADER_CLEARANCE_PX`).
- **Interactive Checks:** `BeyondAesthetics` `removedScaleClaim: true`, `activePlanCueVisible: true`; `ProcessJourney` Stage 03 jump scrolled to `1900px`.
- **Errors:** `consoleErrors: []`, `pageErrors: []`, `premature3dRequests: []`, `bodyOverflow: "clip visible"` after every navigation.

---

## 5. Evidence Captured (`docs/screenshots/batch-c1/`)

- `desktop-studio-after-nav.png`
- `desktop-contact-after-nav.png`
- `desktop-services-blueprint-active.png`
- `desktop-process-stage-jump.png`
- `mobile-contact-after-drawer.png`
- `navigation-scroll-reset.webm` (screen recording across multiple scrolled route transitions)

---

## 6. Known Limitations

- Verified on headless Chromium on localhost; physical iOS Safari & Android Chrome testing remains required prior to public launch.
- When departing a page that is mid-Lenis scroll or has animated height shifts, Back/Forward scroll restoration records the current rendered offset (`1138` vs `1600` in the rapid automated sequence).
