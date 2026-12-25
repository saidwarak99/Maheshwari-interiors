# PHASE 06B REPORT — CINEMATIC EDITORIAL SERVICE EXPERIENCES

**Phase:** 6B — Individual Service Detail Routes (`/services/residential`, `/services/commercial`, `/services/office`)  
**Project:** Maheshwari Interiors  
**Baseline Checkpoint:** `4c684ba` (`feat: create cinematic interactive architectural services experience`)  
**Creative Direction:** Option A — Cinematic Editorial  
**Date:** 2026-12-25  
**Scope Executed:** Three individually art-directed service publications (`/services/residential`, `/services/commercial`, `/services/office`), six new bespoke conceptual Commercial/Workplace architectural assets with responsive WebP derivatives, sitemap integration, consultation grammar refinement, unit/integration test coverage, full production Playwright verification across 27 responsive checks, fresh screenshots, recordings, and comparison sheet (`zero` CMS/auth/DB, `zero` Three.js/WebGL on `/services/[slug]`, `zero` push/deploy, Phase 6C and later phases not started).

---

## 1. Initial Implementation Audit

- **Routes & Contracts:** Verified `SERVICES_DATA` (`src/content/data/services.ts`) defines `"residential"`, `"commercial"`, and `"office"` (preserving the `office` slug cleanly while displaying `"Workplace Interiors"`).
- **Dynamic Route (`src/app/services/[slug]/page.tsx`):** Replaced the single-column stub with `generateStaticParams()`, canonical `generateMetadata()`, `notFound()` protection for invalid slugs, and `ServiceDetailExperience` dispatch.
- **Showroom Link Audit (`src/features/catalogue/discovery.ts`):** Verified only existing `RoomCategory` slugs (`living-rooms`, `modular-kitchens`, `wardrobes`, `entrance-doors`) are used in `?room=` links; bedrooms and dining collections link to `/designs` without inventing unsupported queries.
- **Sitemap (`src/app/sitemap.ts`):** Added `/services/residential`, `/services/commercial`, and `/services/office` to sitemap output.

---

## 2. Creative Direction & Section-by-Section Implementation

### Part A — Residential Interiors (`/services/residential` — *The Art of Living*)
- **Identity:** Warm, daylight-driven, intimate domestic atmosphere (`ivory` → `mineral` → `ivory` → `mineral` → `ivory` → `ink`).
- **Component:** [ResidentialExperience.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/services/detail/ResidentialExperience.tsx)
- **Sections:**
  1. **01 · The Cinematic Entrance:** Single-line oversized headline (`The art of living.`), supporting copy, residential typology scope, and `hero-candidate-b-perspective` (`priority`) with `mobile-567w` portrait crop and `#residential-manifesto` anchor.
  2. **02 · A Home That Feels Like You:** Asymmetric two-scale magazine spread (`gallery-03-courtyard-villa` + `philosophy-01-dining-threshold`) exploring routines, light, and functionality.
  3. **03 · Spaces Within Spaces:** Varied architectural gallery (`16/10` Living feature, `4/5` & `4/3` Bedroom & Kitchen pair, `21/9` Dining panorama, Wardrobes & Complete Environments pair) linking to verified `/designs` routes.
  4. **04 · The Details of Home:** 5-frame editorial contact sheet (`FRAME 01`–`05`) covering timber joinery, soft upholstery, natural stone, plinth lighting, and brushed bronze hardware.
  5. **05 · From Imagination to Home:** Calm 4-column horizontal desktop process sequence (`Connect` → `Handover`) linking to `/process`.
  6. **06 · Your Next Chapter:** Closing twilight invitation linking to `/consultation?service=residential`, `/designs?room=living-rooms`, and `Commercial Interiors →`.

### Part B — Commercial Interiors (`/services/commercial` — *Spaces with Identity*)
- **Identity:** Bold, high-contrast, expressive evening/architectural atmosphere (`ink` → `ivory` → `charcoal` → `ink` → `ivory` → `ink`).
- **Component:** [CommercialExperience.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/services/detail/CommercialExperience.tsx)
- **Sections:**
  1. **01 · Spaces That Speak:** Full-bleed Ink (`#151513`) entrance featuring `service-commercial-hero` with directional scrims and lower architectural headline `Spaces with identity.`.
  2. **02 · The Experience of a Brand:** Centered manifesto `Identity becomes atmosphere.`, large `gallery-05-hospitality-lounge` spread, and 5 commercial design pillars (`Spatial Identity`, `Customer Experience`, `Material Choices`, `Architectural Lighting`, `Functional Movement`).
  3. **03 · Environments With Purpose:** Dark Charcoal varied gallery covering Hotels & Hospitality (`21/9`), Restaurants (`4/3`), Retail Spaces (`5/6`), and Convention & Gathering Environments (`16/10`).
  4. **04 · Material, Light and Character:** Dark Ink 2-column staggered study (`Character is constructed.`) showcasing monumental pivot portals, fluted bronze glazing, plinth luminance, and metal/timber joinery.
  5. **05 · Design With Intention:** 2×2 indexed commercial process grid linking to `/process` without outcome or schedule guarantees.
  6. **06 · Build Something Distinctive:** Closing CTA (`Discuss your commercial project` → `/consultation?service=commercial`, `Explore our work` → `/projects`, next discipline `Workplace Interiors →`).

### Part C — Workplace Interiors (`/services/office` — *Designed Around People*)
- **Identity:** Structured, light-filled, grid-driven architectural clarity (`ivory` → `mineral` → `ivory` → `charcoal` → `ivory` → `ink`), strictly preserving the `/services/office` slug.
- **Component:** [WorkplaceExperience.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/services/detail/WorkplaceExperience.tsx)
- **Sections:**
  1. **01 · Designed Around People:** Drafting-bordered architectural grid entrance combining coordinate column, scope tags (`Conference Halls`, `Working Spaces`, `Office Desk Spaces`), and split multi-panel studio imagery (`service-workplace-hero` + `service-workplace-collaborative`).
  2. **02 · A Better Way to Work:** Split Mineral manifesto (`Space shapes the working day.`) pairing collaborative lounge imagery with 5 numbered structural observations (`Focus`, `Collaboration`, `Comfort`, `Movement`, `Adaptability`) without productivity/wellbeing guarantees.
  3. **03 · Different Spaces, Different Purposes:** Staggered multi-span grid showcasing Open Working Spaces, Conference Halls, Focused Desk Zones, Reception & Collaborative Lounges, and Acoustic & Partition Thresholds.
  4. **04 · The Architecture of Everyday Work:** Charcoal precision study pairing an interactive/scroll-drawn conceptual workplace zoning diagram (`Zone 01`–`04`, labeled illustrative without fabricated scales) with acoustic fluted oak, glazed partition, and joinery hardware plates.
  5. **05 · From Concept to Workplace:** Stepped phase matrix (`Phase 01`–`04`) linking to `/process`.
  6. **06 · The Next Working Environment:** Closing invitation linking to `/consultation?service=office`, `/designs`, and `Residential Interiors →`.

---

## 3. Shared Technical & Motion Architecture

- **Files (`src/features/services/detail/`):** `serviceDetailContent.ts`, `serviceDetailMotion.ts`, `EditorialImage.tsx`, `ServiceProcessPreview.tsx`, `ServiceClosing.tsx`, `ResidentialExperience.tsx`, `CommercialExperience.tsx`, `WorkplaceExperience.tsx`, `ServiceDetailExperience.tsx`, `index.ts`.
- **Distinct Motion Identities:**
  - *Residential:* Soft masked line reveal (`0.85s`), bottom architectural clip expansion (`0.95s`), gentle scroll parallax (`y: -18`), differential two-scale manifesto parallax (`±22–26px`), alternating left/right gallery masks.
  - *Commercial:* Centered curtain panel reveal (`1.05s`, `scale 1.06 -> 1`), centerline divider draw, directional gallery wipes (`bottom` / `right` / `left`).
  - *Workplace:* Crisp grid rule draws (`0.55s`), staggered panel grid reveals, conceptual workplace zoning SVG `strokeDashoffset` draw (`0.85s`).
  - All animations scope via `useGSAP()` + `gsap.matchMedia()`, defer to `MotionProvider` (zero duplicate Lenis instances), and settle instantaneously under `prefers-reduced-motion: reduce`.
- **Consultation Polish:** Updated `buildCatalogueConsultationMessage` (`src/features/consultation/index.ts`) so vowel-initial service titles render grammatically (`"discuss an Office Interior Design project"`).

---

## 4. Asset Sources & Licensing

- **Six New Conceptual Architectural Assets Generated & Optimized (`public/images/services/`, archived under `assets-source/services-6b/`):**
  - `service-commercial-hero` (`1344×756` + `mobile-576w`)
  - `service-commercial-restaurant` (`1152×864`)
  - `service-commercial-retail` (`1152×864`)
  - `service-workplace-hero` (`1344×756` + `mobile-576w`)
  - `service-workplace-conference` (`1152×864`)
  - `service-workplace-collaborative` (`1152×864`)
- All generated assets are recorded with SHA-256 checksums, dimensions, variants, and `ai-conceptual-placeholder` provenance in [ASSET_MANIFEST.json](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/content-audit/ASSET_MANIFEST.json) and [media.ts](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/content/data/media.ts). Zero `/living-studio/` assets or Three.js dependencies are loaded on any `/services/[slug]` route.

---

## 5. Verification Results (Post-Final Edit)

### Automated Suite
- `npm.cmd run lint`: **Passed** (`0` errors, `0` warnings).
- `npm.cmd run typecheck`: **Passed** (`0` errors).
- `npm.cmd test`: **Passed** — **16 passed test files / 79 passed tests**, including 5 new tests in [service-details.test.ts](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/tests/service-details.test.ts).
- `npm.cmd run build`: **Passed** (`next build`, static SSG pages generated for `/services/residential`, `/services/commercial`, `/services/office`).

### Production Browser Audit (`next start -p 3038` via Headless Chromium)
- **Console / Page Errors:** `0` console errors, `0` page errors.
- **Premature 3D / Living Studio Requests:** `0` (`[]`).
- **Responsive Overflow & Header Clearance (`27` checks across `3` routes × `9` viewports: `360px`–`1920px` + `844×390` landscape):** `0px` horizontal overflow and `headerCleared: true` across all `27` checks.
- **Per-Route Lab Performance (Headless Chromium on localhost):**
  - `/services/residential`: `LCP: 496 ms`, `CLS: 0`, `JS: 244,969 B`, `Images (initial): 128,471 B`, `H1 count: 1`
  - `/services/commercial`: `LCP: 260 ms`, `CLS: 0`, `JS: 244,969 B`, `Images (initial): 119,185 B`, `H1 count: 1`
  - `/services/office`: `LCP: 256 ms`, `CLS: 0`, `JS: 244,969 B`, `Images (initial): 106,867 B`, `H1 count: 1`
  - *(Note: Lab measurements only; real-user field INP and physical-device frame rates require field telemetry / physical device verification.)*
- **Functional & Regression Checks:** Verified Phase 6A -> Residential -> Commercial -> Office chain navigation, browser Back/Forward, invalid slug `404`, `/consultation?service=residential|commercial|office`, `/designs?room=living-rooms`, reduced-motion diagram completion, and `/`, `/living-studio` threshold regressions.

---

## 6. Screenshot & Recording Deliverables (`docs/screenshots/phase-06b/`)

- **Comparison Sheet:** [comparison-three-services.png](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/screenshots/phase-06b/comparison-three-services.png)
- **Residential (`residential/`):** `desktop-full.png`, `desktop-01-entrance.png`–`desktop-06-closing.png`, `mobile-full.png`, `mobile-01-entrance.png`–`mobile-04-closing.png`, `desktop-recording.webm`, `mobile-recording.webm`.
- **Commercial (`commercial/`):** `desktop-full.png`, `desktop-01-entrance.png`–`desktop-06-closing.png`, `mobile-full.png`, `mobile-01-entrance.png`–`mobile-04-closing.png`, `desktop-recording.webm`.
- **Workplace (`workplace/`):** `desktop-full.png`, `desktop-01-entrance.png`–`desktop-06-closing.png`, `mobile-full.png`, `mobile-01-entrance.png`–`mobile-04-closing.png`, `desktop-recording.webm`.
- **Cross-Cutting (`docs/screenshots/phase-06b/`):** `tablet-residential.png`, `tablet-commercial.png`, `tablet-workplace.png`, `reduced-motion-workplace.png`, `keyboard-focus-residential.png`, `consultation-residential.png`, `consultation-commercial.png`, `consultation-office.png`.

---

## 7. Known Limitations, Client Dependencies & Phase 6C / Phase 7 Notes

- **Limitations:** Headless Chromium verification does not establish physical-device touch feel, iOS Safari inertial scrolling, or field Core Web Vitals.
- **Client Dependencies:** All photography across all three service pages remains conceptual AI architectural studies pending authentic client photography (`PROJECT_PHOTOGRAPHY_INTAKE.md`) and written sign-off on provisional service copy & commercial terms.
- **Deferred to Phase 7 Audit:** Retain existing Phase 6A deferrals plus verify across mobile Safari/Android hardware whether Commercial's dark-hero entrance benefits from an adaptive dark sticky header on non-home routes.
- **Recommendations for Phase 6C (`/studio`):** Elevate the Studio page into an architectural practice story uniting the Maheshwari Interiors / former OM Creative Works heritage, verified Hyderabad studio details, and direct pathways into `/process` and `/living-studio`.
