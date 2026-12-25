# ACCELERATED BATCH A REPORT — STUDIO, PROCESS, CONTACT & CONSULTATION

**Batch:** Accelerated Development Batch A (Phases 6C, 6D, 6E)  
**Project:** Maheshwari Interiors  
**Baseline Checkpoint:** `421362c` (`feat: create three cinematic editorial service experiences`)  
**Date:** 2026-12-25  
**Scope Executed:** `/studio` (Phase 6C), `/process` (Phase 6D), `/contact` and `/consultation` (Phase 6E), regression tests, full verification suite (`lint`, `typecheck`, `test`, `build`), single coordinated Chromium audit, essential screenshots, and Process animation recording (`zero` CMS/DB/auth/admin, `zero` new dependencies, `zero` WebGL/Three.js, `zero` new image generation, `zero` push/deploy).

---

## 1. Initial Audit Summary

- `/studio` and `/process` were previously minimal placeholder views using bare `Section` / `EditorialHeading` blocks.
- `/contact` already surfaced `BUSINESS_INFO.verifiedContacts` cleanly without dummy social URLs; refined visually into an editorial layout with material imagery.
- `/consultation` supported URL context (`service`, `project`, `design`, `designs`, `collection`, `scene`, `stop`, `hotspot`) and clipboard copying, but lacked an optional local draft builder exposing `validateConsultationDraft` and live message personalisation.

---

## 2. Implementation Summary

### Phase 6C — `/studio` (*The People Behind the Spaces*)
- **Files:** [src/app/studio/page.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/app/studio/page.tsx), [src/features/studio/StudioExperience.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/studio/StudioExperience.tsx)
- **Sections (5):**
  1. **Studio Entrance (`ivory`):** Asymmetric spread pairing `Spaces designed around life.`, heritage note (*formerly OM Creative Works*), CTAs (`/process`, `/consultation`), and `studio-practice-worktable-1152w.webp`.
  2. **Our Philosophy (`mineral`):** `philosophy-01-dining-threshold-1152w.webp` paired with verified introduction paragraphs and mission blockquote.
  3. **What Defines Our Work (`ivory`):** Numbered 3×2 editorial grid covering the 6 approved differentiators (`Experience`, `Personalization`, `Value`, `Execution`, `Transparency`, `Aftercare`) with zero unconfirmed statistics or fabricated claims.
  4. **The Studio Practice (`charcoal`):** Craft & planning spread (`material-02-timber-joinery`, `material-01-natural-stone`, `detail-honed-travertine-plaster`) with animated hairline divider. Team section omitted cleanly pending verified team info.
  5. **Closing (`ink`):** `Good spaces begin with understanding.` linking to `/consultation`, `/process`, and `/projects`.

### Phase 6D — `/process` (*From Thought to Form*)
- **Files:** [src/app/process/page.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/app/process/page.tsx), [src/features/process/ProcessJourney.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/process/ProcessJourney.tsx)
- **Sections (5):**
  1. **Entrance (`ivory`):** `From thought to form.` with `studio-practice-worktable-1152w.webp`.
  2. **Four-Stage Journey (`mineral`):** Scroll-linked vertical progress rail (`scaleY` scrubbed via GSAP ScrollTrigger on desktop; natural vertical sequence on mobile, zero pinning) mapping verified `BUSINESS_INFO.processStages` (`01 Connect` / Discover, `02 Design & Quote` / Design, `03 Execute` / Craft, `04 Handover` / Deliver) with supporting conceptual imagery and zero unverified timelines/payment guarantees.
  3. **From Concept to Detail (`ivory`):** Original stroke-drawn decorative SVG architectural linework (`01 Concept Lines → 02 Material Layering → 03 Finished Surface`) paired with stone, fabric, and plinth-lighting studies.
  4. **Clarity Throughout (`charcoal`):** Four concise pillars (`Clear communication`, `Material transparency`, `Coordinated workflow`, `Continued support`).
  5. **Closing (`ink`):** `Let's begin with your space.` linking to `/consultation` and `/services`.

### Phase 6E — `/contact` & `/consultation` (*Let's Imagine Together*)
- **Files:** [src/app/contact/page.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/app/contact/page.tsx), [src/app/consultation/page.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/app/consultation/page.tsx), [src/features/consultation/ConsultationWorkbench.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/consultation/ConsultationWorkbench.tsx), [src/features/consultation/CopyConsultationButton.tsx](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/src/features/consultation/CopyConsultationButton.tsx)
- **Contact:** Editorial split header featuring `detail-honed-travertine-plaster.webp`, WhatsApp (`+91 7036014390`, `+91 9640155125`), telephone, email (`21sminteriors@gmail.com`), Hyderguda/Attapur studio address, and Google Maps directions link read directly from `BUSINESS_INFO.verifiedContacts`. Null social links remain hidden; zero third-party map scripts embedded.
- **Consultation:** Preserves all URL query contexts (`service`, `project`, `design`, `designs`, `collection`, `scene`, `stop`, `hotspot`), adds an optional local client-side draft builder (`Your Name`, `Phone or Email`, `City / Neighbourhood`, optional discipline select, `Project Notes`) with inline validation (`validateConsultationDraft`), live message preview, safe clipboard error state, and WhatsApp/email draft handoff without auto-sending or persisting personal data.

---

## 3. Reused & New Assets

- **New Assets Generated:** `0`.
- **Reused Verified Conceptual WebP Assets:** `studio-practice-worktable-1152w.webp`, `philosophy-01-dining-threshold-1152w.webp`, `hero-candidate-c-light-material-1344w.webp`, `gallery-01-living-pavilion-1152w.webp`, `material-01-natural-stone-1152w.webp`, `material-02-timber-joinery-864w.webp`, `material-03-tactile-fabrics-1152w.webp`, `detail-honed-travertine-plaster.webp`, `detail-recessed-plinth-lighting.webp`.

---

## 4. Verification Results (Post-Final Edit)

- **Automated Checks:**
  - `npm.cmd run lint`: **Passed** (`0` errors, `0` warnings).
  - `npm.cmd run typecheck`: **Passed** (`0` errors).
  - `npm.cmd test`: **Passed** — **17 passed test files / 82 passed tests** (including 3 new tests in [batch-a.test.ts](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/tests/batch-a.test.ts)).
  - `npm.cmd run build`: **Passed** (`next build` across 20 routes).
- **Production Browser Verification (`next start -p 3040` via Headless Chromium):**
  - **Console / Page Errors:** `0` console errors, `0` page errors.
  - **Premature 3D / Living Studio Requests:** `0` (`[]`).
  - **Responsive Overflow (`28` checks: `4` routes × `7` viewports `360px`, `390px`, `768px`, `1024px`, `1440px`, `1920px`, `844×390` landscape):** `0px` horizontal overflow on all `28` checks.
  - **Lab Performance (Headless Chromium localhost):**
    - `/studio`: `LCP: 3512 ms` *(cold first `/_next/image` transform)*, `CLS: 0`, `domInteractive: 698 ms`
    - `/contact`: `LCP: 208 ms`, `CLS: 0`, `domInteractive: 117 ms`
    - `/consultation`: `LCP: 736 ms`, `CLS: 0`, `domInteractive: 660 ms`
    - `/process`: `4` stages rendered cleanly, `reducedMotionProcessOk: true`
  - **Functional & Regression Smoke Checks:** `contactChannelsOk: true`, `consultationContextAndDraftOk: true`, `reducedMotionProcessOk: true`, and HTTP `200` + H1 verified across `/`, `/projects`, `/designs`, `/saved`, `/living-studio`, `/services`, `/services/residential`, `/services/commercial`, `/services/office`.

---

## 5. Essential Screenshots & Recording (`docs/screenshots/batch-a/`)

- [studio-desktop-full.png](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/screenshots/batch-a/studio-desktop-full.png)
- [studio-mobile-full.png](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/screenshots/batch-a/studio-mobile-full.png)
- [process-desktop-full.png](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/screenshots/batch-a/process-desktop-full.png)
- [process-mobile-full.png](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/screenshots/batch-a/process-mobile-full.png)
- [process-interaction-desktop.png](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/screenshots/batch-a/process-interaction-desktop.png)
- [process-animation-desktop.webm](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/screenshots/batch-a/process-animation-desktop.webm)
- [contact-desktop.png](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/screenshots/batch-a/contact-desktop.png)
- [contact-mobile.png](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/screenshots/batch-a/contact-mobile.png)
- [consultation-desktop.png](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/screenshots/batch-a/consultation-desktop.png)
- [consultation-mobile.png](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/screenshots/batch-a/consultation-mobile.png)

---

## 6. Known Limitations, Client Dependencies & Batch B Priorities

- **Limitations:** Lab Chromium metrics do not replace physical mobile device testing or field Core Web Vitals (INP). In `studio-mobile-full.png`, lazy-loaded Section 04 plates were captured prior to viewport scroll; they render normally on scroll and desktop.
- **Client Dependencies:** Verified founder/team profiles & portraits (if desired on `/studio`), verified official social URLs, confirmed commercial terms/payment milestones/warranty language, and authentic completed project photography (`PROJECT_PHOTOGRAPHY_INTAKE.md`).
- **Deferred Creative Improvements & Batch B Priorities:**
  1. Global Phase 7 creative audit & refinement (typography variation, mobile Material Atelier polish, optional adaptive header on dark-hero subpages like `/services/commercial`, and static `<picture>` WebP delivery for `/studio` LCP).
  2. Physical-device cross-browser QA (iOS Safari, Android Chrome).
  3. Final pre-launch production checklist, domain/SEO canonical verification, and optional CMS decision once client confirms scope.
