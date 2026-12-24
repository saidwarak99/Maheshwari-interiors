# PHASE 05B.1 REPORT — LIVING STUDIO RENDERING FOUNDATION & ARCHITECTURAL SHELL

**Phase:** 5B.1 — Asset Acquisition, Rendering Foundation & Architectural Shell  
**Project:** Maheshwari Interiors  
**Baseline Commit:** `cdfb2f7` (`docs: add Phase 5A Living Studio architecture and feasibility plan`)  
**Date:** 2026-12-24  
**Scope Executed:** Phase 5B.1 foundation & shell only (zero database, zero auth, zero customer tour controls/configurator UI exposed, Phase 5B.2 deferred pending approval).

---

## 1. Exact Installed Dependencies & Compatibility

Verified peer dependency alignment cleanly against **Next.js `16.5.3`**, **React `19.3.1`**, and **TypeScript `5.9.3`**:

- `three`: `^0.188.0` (`package.json`)
- `@types/three`: `^0.188.0` (`devDependencies`)
- `@react-three/fiber`: `^9.8.2` (`peerDependencies`: `react: '>=19 <19.4'`, `react-dom: '>=19 <19.4'` — resolves zero peer mismatch with `react@19.3.1`)
- `@react-three/drei`: `^10.7.9` (`@react-three/fiber: '^9.0.0'`, `react: '^19'`)
- Zero experimental WebGPU packages, zero external analytics, and zero runtime bloat added to homepage or showroom bundles.

---

## 2. Acquired CC0 Assets vs. Unavailable / Documented Gaps

### Successfully Acquired CC0 Assets (Detailed in `docs/living-studio/LIVING_STUDIO_ASSET_MANIFEST.json`)
- **Environment HDRI:** Poly Haven `glasshouse_interior_1k.hdr` (`1,636,636` B, CC0, Dario Barresi).
- **Hero Furniture & Props (Draco + `<=512px` WebP GLB, total `609,800` B):**
  - `modern-arm-chair-01.glb` (`Vibrant Nordic`, `8,916` tris, `109.0 KB`)
  - `modern-coffee-table-01.glb` (`Amin`, `4,504` tris, `46.4 KB`)
  - `modern-wooden-cabinet.glb` (`Patrik Pangerl`, `12,008` tris, `118.0 KB`)
  - `dining-chair-02.glb` (`James Ray Cock`, `2,421` tris, `66.0 KB`, instanced `4×`)
  - `modern-ceiling-lamp-01.glb` (`James Ray Cock`, `3,450` tris, `56.0 KB`)
  - `ceramic-vase-02.glb` (`James Ray Cock`, `2,782` tris, `62.7 KB`)
  - `potted-plant-02.glb` (`Rico Cilliers`, `5,570` tris, `151.6 KB`)
- **PBR Material Sets (`398,654` B across 15 WebP maps, CC0):**
  - `Travertine009` (ambientCG), `Beige Wall 001` (Poly Haven Warm Plaster), `Wood049` (ambientCG Natural Oak), `american_walnut_veneer` (Poly Haven Smoked Walnut), and `rough_linen` (Poly Haven Oatmeal Linen).

### Unavailable / Disclosed Architectural Items
1. **Minimalist Neutral Upholstered Sofa:** No clean modern oatmeal-linen sofa was available across unauthenticated CC0 sources (`Poly Haven` `sofa_02`/`sofa_03`/`Sofa_01` and `Khronos` `SheenWoodLeatherSofa` are Victorian tufted leather silhouettes; `Sketchfab` requires login; `pmndrs market` returned HTTP 404). Zone 02 displays a clean architectural low-profile neutral linen sofa blockout dressed in `Rough Linen` + `American Walnut` CC0 PBR textures pending Phase 5B.2 hero sofa sourcing.
2. **Dining Table:** Replaced rustic worn `wooden_table_02` with a proportioned `2.15m × 0.98m` architectural chamfered solid-oak tabletop on cylindrical fluted timber plinth legs dressed in verified ambientCG `Wood049`.

---

## 3. Architectural Shell & Modular Rendering Foundation

- **Verified Pavilion Dimensions (`src/features/living-studio/config/sceneConfig.ts`):** `11.5m` wide (`X: -5.75..+5.75`) × `8.5m` deep (`Z: -4.25..+4.25`) × `3.2m` clear soffit (`Y: 0..3.20`), real `0.24m` wall thickness.
- **Four Connected Zones (`src/features/living-studio/scene/ArchitecturalShell.tsx`):**
  1. **Zone 01 (Entrance):** Honed travertine threshold jambs framing a pivoted smoked-walnut entrance door with brushed dark bronze vertical pull hardware opening onto sunlit travertine flooring.
  2. **Zone 02 (Living Space):** Open-plan lounge anchored on a woven rug beneath twin floor-to-ceiling North curtain-wall glazing bays with slim dark mullions and matte sunlit terrace cyclorama.
  3. **Zone 03 (Dining Transition):** Solid oak pedestal dining table, 4 instanced `dining-chair-02` seats (`1` draw call), and flush-suspended opal globe pendant (`Y = 1.827m` origin aligning canopy cleanly to `3.00m` ceiling).
  4. **Zone 04 (Architectural Details):** Honed travertine vertical slab bordered by instanced fluted smoked walnut slats, concealed `2700K` LED vertical reveals, bronze ledge, and `modern-wooden-cabinet`.
- **Modular Codebase (`src/features/living-studio/`):** Clean separation across `config/`, `utils/` (`capability.ts`, `disposal.ts`), `assets/` (`useStudioTextures.ts`, `HeroAssets.tsx`), `scene/` (`ArchitecturalShell.tsx`, `LivingStudioSceneGraph.tsx`), `camera/` (`InspectionCameraControls.tsx`), `hooks/` (`useLivingStudioState.ts`), and `components/` (`LivingStudioFoundationClient.tsx`, `LivingStudioViewport.tsx`, `StudioErrorBoundary.tsx`, `PhotographicFallbackView.tsx`).
- **Dev-Only Inspection Bar:** Gated strictly to development mode or `?inspect=1`; hidden from normal production customer routes.

---

## 4. Measured Performance, Tests & Regression Results

- **Lint, Typecheck, Tests & Production Build (`after final edit`):**
  - `npm.cmd run lint`: Passed (`0` errors, `0` warnings; third-party `public/draco/**` excluded in `eslint.config.mjs`).
  - `npm.cmd run typecheck`: Passed (`0` errors).
  - `npm.cmd test`: **14 test files / 66 tests passed** (including `tests/living-studio.test.ts` validating disk budgets, DPR/dims constants, SSR capability guard, and Three.js disposal).
  - `npm.cmd run build`: Passed cleanly (`next build`, `/living-studio` static shell + SSR routes).
- **Live Browser & Regression Audit (`next start -p 3017`, Headless Chrome SwiftShader Software WebGL):**
  - *Renderer note:* Headless Chromium executed on `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)` — software rasterizer frame rate is not representative of hardware mobile/desktop GPU FPS; physical device FPS profiling belongs to Phase 5B.2/5C.
  - **Zero Premature 3D Requests:** `/` (Home), `/designs` (Showroom), `/saved` (Shortlist), `/consultation`, and initial `/living-studio` threshold load triggered **`0` 3D/GLB/HDRI/texture/Draco requests** (`overflow: false` across all tested routes).
  - **Opt-In Transfer Size:** **`2,696,036` bytes (`~2.57 MB`)** transferred across all 25 opt-in requests (`0` HTTP errors, `0` console errors, `0` page errors) — strictly below the `3.8 MB` target and `4.5 MB` maximum.
  - **Rendered Geometry & Draw Calls (Live `gl.info.render` HUD):**
    - Rendered Triangles across all 8 presets: **`35,634` (`entrance`) to `83,106`** (HUD readouts across `01`–`08`: `35,634`–`73,826`, all strictly within `<= 85,000` triangle target).
    - Draw Calls across views: **`35` (`entrance`, `material-sample`), `38` (`details`, `overview`), `50` (`top-down`), `55` (`hero-furniture`), `59` (`living`, `dining`)** — views looking away from outer shadowed clusters sit well inside `<= 45`, while wide-angle views combining shell walls + `directionalLight` shadow map pass hit `50–59` draw calls (`72` during full-room sweep).
  - **WebGL Failure & Resource Disposal Verified:** Simulated `getContext('webgl*') -> null` disabled `Enter the Studio` cleanly and switched smoothly into `PhotographicFallbackView`; `<- Exit Studio` unmounted `[data-living-studio-viewport]`, restored `body.overflow`, and navigated cleanly to `/`.

---

## 5. Captured Visual Audit Screenshots (`docs/screenshots/phase-05b1/`)

All 10 required renders were inspected directly after the final build:

1. `docs/screenshots/phase-05b1/01-architectural-shell-top-down.png`
2. `docs/screenshots/phase-05b1/02-entrance-perspective.png`
3. `docs/screenshots/phase-05b1/03-living-area-perspective.png`
4. `docs/screenshots/phase-05b1/04-dining-area-perspective.png`
5. `docs/screenshots/phase-05b1/05-architectural-details-perspective.png`
6. `docs/screenshots/phase-05b1/06-wide-angle-spatial-overview.png`
7. `docs/screenshots/phase-05b1/07-hero-furniture-asset-inspection.png`
8. `docs/screenshots/phase-05b1/08-material-sample-inspection.png`
9. `docs/screenshots/phase-05b1/09-desktop-loading-experience.png`
10. `docs/screenshots/phase-05b1/10-mobile-loading-fallback-experience.png`

---

## 6. Remaining Visual Limitations & Recommended Phase 5B.2 Refinements

1. **Draw-Call Consolidation (`50–59` wide-angle calls -> `<= 45`):** Merge static planar plaster walls or freeze `directionalLight` shadow map updates once furniture is static (`shadow.autoUpdate = false` on demand) and reduce sub-primitives on the sofa blockout to bring *every* angle strictly below `45` draw calls.
2. **Hero Sofa Upgrade:** Replace the `ArchitecturalSofaBlockout` seating silhouette with an approved neutral linen architectural sectional `.glb` model once sourced/authored.
3. **Final Calibration & Strategy C Experience Layer:** Implement the customer-facing 6-stop guided camera path (`CAMERA_CHOREOGRAPHY.md`), interruptible transitions, architectural hotspot pins (`HotspotDetailPanel` paired with existing high-resolution photography), mobile compact sheet HUD, `/consultation?scene=...&stop=...` bridge, and hardware GPU frame profiling.
