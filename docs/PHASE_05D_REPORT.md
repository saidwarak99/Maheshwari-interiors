# PHASE 05D REPORT — FINAL ARCHITECTURAL REALISM & LIVING STUDIO POLISH

**Phase:** 5D — Botanical Flora, Architectural Furniture & Surface Realism, Mobile Framing, Interface Refinements & QA Verification  
**Project:** Maheshwari Interiors  
**Baseline Checkpoint:** `d5a2335` (Phase 5C)  
**Date:** 2026-12-24  
**Scope Executed:** `/living-studio` 3D architectural upgrades, Homepage Chapter 05 (`/`, Atelier) static WebP renders, `Architectural Render Walkthrough` fallback alignment, updated manifests & CC0 audit, and automated production verification (`zero` database, `zero` auth, `zero` remote push/deploy, Phase 6 not started).

---

## 1. Visual & Material Realism Upgrades (`docs/living-studio/ASSET_QUALITY_AUDIT.md`)

- **Courtyard Botanical Flora (`src/features/living-studio/assets/CourtyardExterior.tsx`):**
  - Replaced Phase 5C low-poly primitive trees and hedge strips with verified CC0 Poly Haven botanical models: **`courtyard-pachira-01.glb`** (`pachira_aquatica_01`, `144,488` B, `11,860` tris, **2 instanced instances**) and **`courtyard-shrub-02.glb`** (`shrub_02`, `62,476` B, `3,636` tris, **4 instanced border clusters in 1 draw call**), rendered with `alphaTest: 0.42` and `DoubleSide` inside the limestone planter beds.
- **Architectural Furniture & Vertex-Sculpted Upholstery (`HeroAssets.tsx`, `SculptedSofa.tsx`):**
  - Replaced `modern-arm-chair-01.glb` (`109,020` B · `8,916` tris) with Poly Haven CC0 **`mid-century-lounge-chair.glb`** (`88,124` B · `3,996` tris) for walnut shell + cognac leather warmth while saving `4,920` triangles and `20,896` B.
  - Replaced the flat-sided procedural sofa blockout in `SculptedSofa.tsx` with vertex-sculpted cushion crowns, edge pinching, recessed shadow seams, splayed walnut timber legs, and higher-resolution linen weaving (`uvScale = 2.6`) merged cleanly into **3 draw calls**.
- **Travertine Separation & Recessed Architectural Details (`useStudioTextures.ts`, `ArchitecturalShell.tsx`):**
  - Replaced warm yellowish `Travertine009` flooring with CC0 `ambientCG Travertine001` split into two distinct PBR material sets: desaturated pale alabaster staggered ashlar pavers **`travertine-honed-*`** (`4.6 × 3.4` repeat, `roughness: 0.96`) on floors and warm mineral vein-cut monolith slabs **`travertine-wall-*`** (`1.5 × 1.5` repeat, `roughness: 0.92`) on the Zone 04 feature wall and entrance jambs.
  - Added a recessed `1.8 cm` shadow-gap wall-floor skirting merged cleanly into the North sill buffer geometry (`mergedNorthSillsGeo`), and consolidated the West plaster relief triptych draw calls.
- **Static Floor Grounding & Copy Consistency (`LivingStudioSceneGraph.tsx`, `sceneConfig.ts`):**
  - Added static single-frame `<ContactShadows frames={1} resolution={512} opacity={0.34} blur={2.4} far={1.25} scale={[12, 9]} />` with soft penumbra directional daylight (`shadows="soft"`, `shadow-radius={3.5}`) across key furniture silhouettes.
  - Unified all copy and hotspot terminology consistently on honed & vein-cut travertine stone (removing leftover limestone-floor inconsistencies).

---

## 2. Mobile Camera Framing, Interface Polish & Homepage Renders

- **Dedicated Portrait Framing (`sceneConfig.ts`, `CameraChoreographer.tsx`):**
  - Added bespoke `mobilePosition` and `mobileTarget` coordinates across all 6 guided stops (`Stop 01` Entrance through `Stop 06` Closing) so narrow portrait viewports capture balanced depth without cropped foreground chairs or clipped tables.
- **Walkthrough & HUD Polish (`PhotographicFallbackView.tsx`, `LivingStudioFoundationClient.tsx`, `StudioHud.tsx`, `HotspotDetailPanel.tsx`, `HotspotPins.tsx`):**
  - Renamed the static fallback experience cleanly to **`Living Studio Architectural Render Walkthrough`** (`Render Walkthrough` / `Visual Tour` entry controls), capped mobile hotspot drawers cleanly (`max-h-[52svh]`), and improved pin and button contrast.
- **Regenerated Homepage & Fallback Renders (`public/images/studio/atelier-studio-*.webp`):**
  - Captured fresh UI-free WebGL frames directly from `/living-studio?capture=1` across all 4 responsive sequences (`480w`, `768w`, `1080w`, `1344w`, `570,232` B total across all 16 WebP files) for Homepage Chapter 05 (`/`, Atelier), Walkthrough tabs, and Consultation viewpoint handoff.

---

## 3. Performance Comparison & Verification Metrics

| Metric / Budget | Phase 5C Baseline (`d5a2335`) | Phase 5D Verified Result | Budget Limit |
| --- | --- | --- | --- |
| **Premature 3D Requests (`/`, `/designs`, `/saved`, threshold `/living-studio`)** | `0` | **`0`** | `0` (Strict) |
| **Initial Opt-In 3D Network Transfer (`next start -p 3021`)** | `2,696,036 B` (`~2.57 MB`) | **`2,870,372 B` (`~2.74 MB`)** *(30 requests, 0 failed)* | `<= 3.8 MB` target / `4.5 MB` cap |
| **Settled Single-Pass Draw Calls (`gl.info.render.calls`)** | `23–43` | **`28–44`** *(Measured across settled stops)* | `<= 45` Max |
| **Settled Single-Pass Triangles** | `22,794–65,516` | **`34,626–68,068`** *(Measured across settled stops)* | `<= 85,000` Max |
| **Production Dev Controls Exposed (`?inspect=1`)** | `false` (`0` dev controls) | **`false` (`0` dev buttons/inspectors)** | Strictly Hidden in Production |
| **Horizontal Overflow (`360px`–`1920px`)** | `0` (`false` across 8 widths) | **`0` (`false` across 8 widths)** | `0` Overflow |

- **Automated Verification Commands (Post-Final Code Edit):**
  - `npm.cmd run lint`: Passed (`0` errors, `0` warnings).
  - `npm.cmd run typecheck`: Passed (`0` errors).
  - `npm.cmd test`: **14 passed test files / 69 passed tests**.
  - `npm.cmd run build`: Passed cleanly (`next build` across 17 static/dynamic routes).
- **Production Functional & Visual Audit (`verify-phase-05d.mjs`, `next start -p 3021`):**
  - `hotspotOpened: true`
  - `editStudioOpenedAndApplied: true` *(confirmed `(1)` active override count with Sage tint)*
  - `dragInterruptedIntoFreeMode: true`
  - `resetRestoredGuided: true`
  - `walkthroughHeading: "Living Studio Architectural Render Walkthrough"` (`walkthroughTabs: 6`)
  - `consultationCheck: { hasThumbnail: true, hasReferencedHeading: true, hasCopyButton: true, overflow: false }`
  - `consoleErrors: []`, `pageErrors: []`
- **Hardware & Telemetry Notes (Honest Disclosure):**
  - Headless browser verification ran under CPU software WebGL (`ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)`). Actual hardware GPU frame pacing on physical laptops/phones remains **untested until physical device QA**.
  - Note that during initial mount when `<ContactShadows frames={1}>` executes its one-time ortho ground-shadow bake pass alongside main scene rendering, a single transient startup frame reports `65` calls / `123,654` triangles before all subsequent settled navigation and free-orbit frames stabilize at `28–44` calls / `34,626–68,068` triangles.

---

## 4. Saved Phase 5D Visual Artifacts

All 20 Phase 5D review images are saved inside `docs/screenshots/phase-05d/`:
- Before / After Comparison Sheet: [comparison-before-after.png](file:///C:/Users/sravy/OneDrive/Desktop/Interiors/docs/screenshots/phase-05d/comparison-before-after.png)
- Desktop 6 Guided Stops (`1440×900`): `desktop-01-01-entrance.png` through `desktop-06-06-closing.png`
- Mobile 6 Guided Stops (`390×844`): `mobile-01-01-entrance.png` through `mobile-06-06-closing.png`
- Homepage Atelier & Interactive UI Checks: `13-atelier-desktop.png`, `14-atelier-mobile.png`, `15-active-hotspot.png`, `16-mobile-expanded-selector.png`, `17-edit-studio-active.png`, `18-render-walkthrough.png`, `19-consultation-handoff.png`
