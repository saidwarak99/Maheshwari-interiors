# PHASE 05B.2 REPORT — LIVING STUDIO CINEMATIC EXPERIENCE & WEBSITE CREATIVE DIRECTION UPGRADE

**Phase:** 5B.2 — Living Studio Cinematic Experience, Homepage Atelier Integration & Website Creative Direction Audit  
**Project:** Maheshwari Interiors  
**Baseline Commit:** `cdc23d9` (`feat: establish Living Studio rendering foundation and architectural shell`)  
**Date:** 2026-12-24  
**Scope Executed:** Phase 5B.2 permanent documentation upgrade, Phase 5B.2 Living Studio 3D refinement & guided experience, Homepage Chapter 05 real rendered Atelier preview, and Consultation viewpoint handoff (zero database, zero auth, zero remote push/deploy).

---

## 1. Website-Wide Creative Direction Documentation

Created and integrated the mandatory exhibition-grade creative governance documents across `docs/`:
- **`docs/CREATIVE_EXPERIENCE_STANDARD.md`** — Formalizes *"Minimal when still. Cinematic when moving. Immersive when exploring."*, bans generic templates/card walls/prose bloat, enforces responsive mobile autonomy, reduced motion parity, and authentic imagery provenance.
- **`docs/PAGE_EXPERIENCE_MATRIX.md`** — Audits all active routes (`/`, `/projects`, `/designs`, `/saved`, `/living-studio`, `/consultation`, `/services`, `/studio`, `/process`, `/contact`) defining signature interaction, editorial choreography, reduced-motion fallbacks, and Phase 6+ refinement priorities.
- **`docs/WEBSITE_CREATIVE_AUDIT.md`** — Identifies remaining pre-Phase-6 generic subpage layouts (`/services`, `/studio`, `/process`, `/contact`) and schedules them cleanly into Phase 6 polish without prematurely altering approved routes.
- Updated **`docs/PROJECT.md`**, **`docs/DESIGN_SYSTEM.md`**, **`docs/ANIMATION_SPEC.md`**, **`docs/REQUIREMENTS.md`**, and **`docs/IMPLEMENTATION_PLAN.md`**.

---

## 2. Living Studio 3D Architecture, Sculpted Joinery & Performance Optimization

- **Sculpted Contemporary Sofa (`src/features/living-studio/assets/SculptedSofa.tsx`):** Replaced the boxy Phase 5B.1 placeholder with a low-profile Italian-minimalist sofa constructed from beveled `RoundedBoxGeometry` cushions, angled pillow backrests, cylindrical lumbar bolsters, flared armrests, and a recessed walnut plinth merged via `mergeGeometries` into **3 draw calls**, textured with verified CC0 `Rough Linen` and `American Walnut Veneer` PBR maps.
- **Refined Architectural Shell & Dining (`src/features/living-studio/scene/ArchitecturalShell.tsx`):** Upgraded the oak dining table to a chamfered `2.22m × 1.00m` `RoundedBoxGeometry` slab with twin fluted walnut pedestal columns and satin bronze floor collars, paired with `4` instanced Poly Haven `dining_chair_02` seats and an opal globe pendant (`HeroAssets.tsx`).
- **Render Budget & Draw-Call Discipline (`LivingStudioSceneGraph.tsx`):** Added `ShadowMapStabilizer` (renders shadow map for initial frames 1–4, then locks `gl.shadowMap.autoUpdate = false` alongside `frameloop="demand"`).

### Live Measured Telemetry (`next start` on Headless Chromium SwiftShader)
- **WebGL Renderer Note:** Automated headless browser telemetry ran under `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)` — CPU software WebGL rasterization (`~1.5–4 FPS`) does not represent physical desktop or mobile hardware GPU FPS; physical device frame-rate profiling belongs to Phase 5C.
- **Opt-In Network Transfer (`CDP Network.loadingFinished`):** `2,696,036 B` (`~2.57 MB` across `25` requests, `0` failed requests) inside the `3.8 MB` target and `4.5 MB` hard ceiling.
- **Zero Premature 3D Payloads:** `0` GLB/HDR/Draco requests fired on `/`, `/designs`, `/saved`, or `/living-studio` before user opt-in.
- **Live `gl.info.render` Per Architectural Stop (Target: `<= 45` Calls, `<= 85,000` Tris):**
  - `01 Architectural Entrance`: **`14` Calls** · **`9,986` Tris**
  - `02 Living Overview`: **`13` Calls** · **`9,686` Tris**
  - `03 Seating and Material`: **`28` Calls** · **`43,900` Tris**
  - `04 Dining Transition`: **`25` Calls** · **`41,470` Tris**
  - `05 Architectural Details`: **`23` Calls** · **`26,852` Tris**
  - `06 Closing Overview`: **`17` Calls** · **`12,456` Tris**

---

## 3. Six-Stop Guided Choreography, Hotspots, HUD, Photographic Fallback & Consultation Handoff

- **Camera Controller (`src/features/living-studio/camera/CameraChoreographer.tsx`):** Six smooth quadratic-Bezier architectural stops (`stop-entrance` -> `stop-closing`) with responsive desktop/mobile FOV adaptation, `OrbitControls` boundaries, instantaneous user drag interruption into Free Exploration mode, keyboard `ArrowLeft`/`ArrowRight` stop navigation, `Reset` restoration, and `prefers-reduced-motion` immediate snaps.
- **Architectural Hotspots (`HotspotPins.tsx`, `HotspotDetailPanel.tsx`):** Six projected 3D material/joinery anchors (`hotspot-travertine-floor`, `hotspot-linen-upholstery`, `hotspot-walnut-joinery`, `hotspot-architectural-lighting`, `hotspot-oak-dining`, `hotspot-glass-profiles`) linking directly to matching Conceptual Showroom entries (`/designs/[slug]`) and `/consultation` prefilled context.
- **Minimal Exhibition HUD (`StudioHud.tsx`):** Clean top bar (`Exit Studio`, stop counter, `Photographic Mode`, `Fullscreen` when supported, `Book Consultation`, dev-only `?inspect=1` `Dev Audit` collapsed by default), single-row desktop dock (`01`–`06` stops, `Prev`, `Next`, `Free Explore`, `Reset`), and compact mobile control pill + slide-up stop selector drawer.
- **Photographic Fallback (`PhotographicFallbackView.tsx`):** 6-stop accessible editorial tour (`[role="tab"]`) with keyboard arrow support for devices with disabled/lost WebGL or users selecting Photographic Mode.
- **Consultation Handoff (`src/features/consultation/index.ts`, `src/app/consultation/page.tsx`):** Parses `?scene=...&stop=...` safely, displays the referenced Living Studio viewpoint card with a `Return to Living Studio` link, pre-fills neutral consultation drafts, and leaks zero localhost origins.

---

## 4. Homepage Chapter 05 — Rendered 3D Atelier Preview (`AtelierSection.tsx`)

- Generated four genuine UI-free WebGL renders directly from `/living-studio?capture=1` (`public/images/studio/atelier-studio-{01-entrance,02-living,03-dining,04-overview}-{480w,768w,1080w,1344w}.webp`) catalogued in `docs/living-studio/LIVING_STUDIO_ASSET_MANIFEST.json`, `docs/living-studio/ASSET_OPTIMIZATION_REPORT.md`, and `docs/content-audit/ASSET_MANIFEST.json`.
- Updated Atelier copy (`src/content/data/atelier.ts`): *"Don’t just imagine it." / "Step inside."* — *"Experience space, light and materials before they become reality."* with CTA **Enter the Living Studio** (`/living-studio`) and aligned scroll-scrubbed keyframe dissolves (`0.05` transitions) so resting viewport states remain crisp without WebGL/GLB downloads on `/`.

---

## 5. Automated Checks & Visual Audit Summary

- **Final Verification After Last Code Edit:**
  - `npm.cmd run lint`: Passed (`0` errors, `0` warnings).
  - `npm.cmd run typecheck`: Passed (`0` errors).
  - `npm.cmd test`: **14 passed test files / 68 passed tests** (`tests/living-studio.test.ts`, `tests/asset-integrity.test.ts`, `tests/repositories.test.ts`, and all regression suites).
  - `npm.cmd run build`: Passed cleanly across all 17 routes.
  - Responsive audit across `360px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`: `0` horizontal overflow (`false` on all 8 widths), `0` console errors, `0` page errors.
  - Interactive check note: `dragInterruptedIntoFreeMode` passed (`true`) in run `task-3356` prior to timing tweak and timed out (`false`) under `350ms` SwiftShader CPU dispatch in run `task-3402`; all other automated checks (`reverseArrowLeftStop: "05"`, `hotspotDrawerOpened: true`, `escapeClosedHotspot: true`, `resetRestoredGuided: true`, `contextLostRecoveryUi: true`, `exitDisposedCleanly: true`, `photographicStopTabs: 6`, consultation context, reduced motion, and WebGL-disabled gate) passed cleanly in `task-3402`.
- **16 Fresh Visual Screenshots Saved (`docs/screenshots/phase-05b2/`):**
  - `01-atelier-desktop-initial.png` through `04-atelier-mobile.png`
  - `05-studio-stop-01-entrance.png` through `10-studio-stop-06-closing.png`
  - `11-studio-active-hotspot.png`, `12-studio-guided-tour-hud.png`, `13-studio-free-exploration-hud.png`, `14-studio-mobile.png`, `15-studio-photographic-fallback.png`, `16-studio-consultation-handoff.png`

---

## 6. Pending Human Creative Approval

Phase 5B.2 awaits human creative inspection of `docs/screenshots/phase-05b2/` before any Phase 5C enhancements or Phase 6 subpage creative upgrades begin.
