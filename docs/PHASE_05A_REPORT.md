# PHASE 05A REPORT — THE LIVING STUDIO: PLANNING, FEASIBILITY & TECHNICAL ARCHITECTURE

**Phase:** 5A — Spatial Experience Planning, Technical Architecture & Asset Feasibility  
**Project:** Maheshwari Interiors  
**Baseline Git Commit:** `24cffaa` (`feat: enhance architectural showroom imagery and refine discovery experience`)  
**Date:** 2026-12-24  
**Status:** Planning & architecture complete (`0` application code edits, `0` new dependencies installed, `0` large 3D files downloaded; Phase 4C final-review screenshots preserved untouched).

---

## 1. Repository Findings

- **Routes & Homepage Integration:**
  - Homepage Chapter 05 (`src/features/home/AtelierSection.tsx` + `src/content/data/atelier.ts`) already introduces **The Atelier — "Step inside."** on Mineral `#DDD8CF`, linking via `/living-studio` without preloading Three.js or 3D assets.
  - Route `src/app/living-studio/page.tsx` currently renders a temporary Charcoal placeholder displaying `"Static Fallback Slot"`, `"Phase 5 / /living-studio"`, and a stub link `"Return to Phase 1 Overview"`.
- **Content Contracts & Scene Schema:**
  - `src/content/types.ts` defines `CameraStop`, `SceneHotspot`, and `LivingStudioScene`.
  - `src/content/data/services.ts` defines `LIVING_STUDIO_SCENES` (`id: "scene-atelier-threshold"`, `slug: "atelier-residence-concept"`, `assetIds: []`, 2 seed stops, 1 placeholder hotspot, `fallbackMediaId: "media-atelier-concept"`, `status: "placeholder-dev"`).
  - `src/content/repositories/local.ts` already exposes `contentRepo.scenes.listScenes()`, and `src/content/validation.ts` validates unique scene IDs/slugs at build time.
- **Design System & Motion Compatibility:**
  - `src/app/layout.tsx`, `src/app/globals.css`, and `src/design-system/tokens.ts` provide semantic surface tokens (`ivory`, `mineral`, `charcoal`, `ink`) and self-hosted `Manrope` + `Instrument Serif`.
  - `src/features/motion/MotionProvider.tsx` exposes `setScrollLocked(boolean)` to synchronize `document.body` overflow and desktop fine-pointer `Lenis` cleanly during immersive overlays.
- **Existing Dependencies & Local Tooling:**
  - `package.json` uses Next.js `16.5.3` (App Router / Turbopack), React `19.3.1`, TypeScript `5.9.3`, Tailwind CSS `4.3.5`, GSAP `3.15.1`, Lenis `1.3.32`, and Sharp `0.35.6`.
  - Blender is **not currently installed** locally (`C:\Program Files\Blender Foundation` missing).

---

## 2. Available Assets vs. Missing Assets

### Available Assets (Ready in Repository)
- **Atelier Conceptual Teaser:** `public/images/studio/atelier-living-studio-teaser-{480w,768w,1080w,1344w}.webp` (`media-atelier-concept`).
- **Curated Architectural & Material Studies (Photographic Tour & Hotspot Close-ups):**
  - Entrance Walnut Door (`media-door-01-walnut-pivot`), Living Pavilion (`media-room-living-rooms`), Dining Transition (`media-philosophy-01` / `media-gallery-05-dining`), and 06 / Details Material Studies (`material-01-natural-stone`, `material-02-timber-joinery`, `material-03-tactile-fabrics`, `material-04-architectural-finishes`).

### Missing Assets (Required for Phase 5B Implementation)
- **3D Scene Geometry & Props:** Zero `.glb`, `.gltf`, `.bin`, `.obj`, or `.fbx` files currently exist in the repository (`0` meshes ready).
- **Environment Lighting & Textures:** Zero `.hdr`, `.exr`, or `.ktx2` files exist locally; no local Draco WASM decoder directory (`public/draco/`) exists yet.
- **Authoring Toolchain:** Installing open-source Blender `4.x LTS` (or `@gltf-transform/cli`) will be required in Phase 5B to assemble/decimate and Draco-compress the single room `.glb`.

---

## 3. Comparison of the Three Implementation Strategies

| Dimension | Strategy A (Single Pre-Built GLB) | Strategy B (Pure Modular CC0 3D Assembly) | Strategy C (Hybrid Spatial + Photographic) |
| --- | --- | --- | --- |
| **Visual Realism** | Inconsistent post-decimation | Strong macro geometry; close-up textures soften under `< 4.5 MB` cap | **High overall** (coherent 3D room + crisp editorial detail plates) |
| **Asset Availability** | **Low** (no free CC0 GLB unites our exact 4 residential zones) | **High** (verified CC0 Poly Haven props + ambientCG PBR) | **Highest** (verified CC0 3D + existing verified WebP plates) |
| **Licensing** | Mixed (CC-BY attribution / uncertain sub-props) | **CC0 Public Domain** (zero attribution clutter) | **CC0 + first-party conceptual WebPs** |
| **Download Size** | Heavy (`15–65 MB` raw; hard to prune below `8 MB`) | Lean (`~3.2–4.5 MB` compressed) | **`0 MB` on fallback / `<= 3.8 MB` opt-in 3D** |
| **Complexity** | Medium (cleaning messy downloaded meshes) | Medium–High (lightmaps + shader tuning) | **Medium** (lean modular shell + proven UI patterns) |
| **Mobile Performance** | Poor (high draw calls & VRAM pressure) | Good with tight DPR/LOD limits | **Best** (low VRAM + instant zero-WebGL photographic tour) |
| **GPU Requirements** | High | Moderate | **Low–Moderate** |
| **Camera Navigation** | Risk of clipped corridors & blocked framing | **Exact geometric fit** | **Exact geometric fit** |
| **Brand Consistency** | Low | High | **Highest** |
| **Est. Implementation** | `10–14h` | `12–16h` | **`10–13h` (`Phase 5B + 5C`)** |
| **Cost** | `$0` (free listings) | `$0` | `$0` |

---

## 4. Recommended Strategy & Proposed Environment Layout

- **Recommended Strategy:** **Strategy C — Hybrid Spatial Experience** (modular CC0 architectural pavilion shell built per Strategy B principles paired with synchronized high-resolution architectural/material detail plates for tactile close-up inspection and a full zero-WebGL photographic tour fallback).
- **Proposed Single-Environment Layout (`~11.5m × 8.5m × 3.2m`):**
  1. **Zone 01 — Architectural Entrance:** Full-height walnut pivot door inside travertine jamb framing overlooking the sunlit living floor (`Stop 01`).
  2. **Zone 02 — Living Space:** Large-format travertine floor, neutral linen sofa, honed stone plinth table, asymmetric lounge chair, and north full-height window bays (`Stops 02 & 03`).
  3. **Zone 03 — Dining Transition:** Continuous flooring leading to sculpted oak dining table, minimal chairs, and pendant luminaire (`Stop 04`).
  4. **Zone 04 — Architectural Details:** Fluted walnut feature joinery wall with recessed niche illumination bridging into `06 / The Details` close-up photography (`Stop 05`), closing with a diagonal full-pavilion overview (`Stop 06`).

---

## 5. Licensing, Dependencies & Performance Budgets

- **Licensing Considerations:** Strictly restrict 3D props, PBR maps, and indoor HDRI selection to **CC0 (`Poly Haven`, `ambientCG`)** and first-party shell geometry so no third-party watermarks or public attribution obligations pollute Maheshwari Interiors' editorial UI; log checksums & sources in `docs/content-audit/ASSET_MANIFEST.json`.
- **Dependency Compatibility (`React 19.3.1` / `Next.js 16.5.3`):**
  - Target `three` (`^0.172.0`), `@types/three`, `@react-three/fiber` **`^9.0.0`**, and `@react-three/drei` **`^10.0.0`** (avoiding R3F v8 incompatibility with React 19 and avoiding experimental R3F v10 WebGPU beta).
  - Load exclusively via `next/dynamic(..., { ssr: false })` inside `src/features/living-studio/LivingStudioViewport.tsx`.
  - Host Draco WASM locally under `public/draco/` (zero third-party CDN script requests).
- **Performance Budgets (`docs/living-studio/PERFORMANCE_BUDGET.md`):**
  - `0` 3D requests on `/`, `/designs`, `/projects`, or `/living-studio` initial paint before clicking **Enter the Studio**.
  - Total compressed initial Studio transfer **`<= 4.5 MB`** (`<= 3.8 MB` target), **`<= 85,000` triangles**, **`<= 45` draw calls**, texture resolution capped **`<= 1024px` desktop / `<= 512px` mobile**, DPR capped `<= 1.75` desktop / `<= 1.35` mobile, explicit resource disposal on unmount, and graceful WebGL context-loss fallback.

---

## 6. Implementation Estimate, Technical Risks & Approval Gates

- **Estimated Effort (Phase 5B + 5C):** **`10–13h` active engineering** (`Phase 5B` core build `~6.5–8h`; `Phase 5C` calibration/profiling/QA `~3.5–5h`).
- **Key Technical Risks:**
  1. *Local Blender Absence:* Parametric Three.js shell assembly works cleanly without Blender, whereas baked Ambient Occlusion lightmaps require installing open-source Blender `4.x LTS` locally during Phase 5B.
  2. *Mobile Safari WebGL VRAM Caps:* Mitigated by `512px` mobile texture limits, `dpr <= 1.35`, baked contact shadows instead of multiple dynamic shadow maps, and zero forced 3D auto-entry.
  3. *Camera Clipping on Narrow Viewports:* Mitigated via per-stop mobile FOV/distance offsets (`CAMERA_CHOREOGRAPHY.md`) and bounded `OrbitControls` hull clamping.

### Decisions Requiring Creative Approval Before Starting Phase 5B

1. **Approve Strategy C (Hybrid Spatial + Photographic)** as the official Phase 5B architecture.
2. **Confirm 4-Zone Single-Residence Spatial Layout & 6 Camera Stops** (`Entrance -> Living Overview -> Seating & Material -> Dining Transition -> Feature Joinery -> Closing Overview`).
3. **Authorize Installing R3F v9 Stack & Sourcing Open CC0 Assets** (`three`, `@react-three/fiber@^9`, `@react-three/drei@^10`, plus downloading & optimizing Poly Haven / ambientCG CC0 assets into `assets-source/living-studio/` and `public/models/living-studio/`).
4. **Confirm Blender `4.x LTS` vs. Pure Modular TypeScript Assembly Preference** if baked AO lightmaps are desired in Phase 5B.

---

## 7. Full Living Studio Planning Suite (`docs/living-studio/`)

1. [LIVING_STUDIO_EXPERIENCE.md](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/living-studio/LIVING_STUDIO_EXPERIENCE.md)
2. [SPATIAL_LAYOUT.md](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/living-studio/SPATIAL_LAYOUT.md)
3. [ASSET_FEASIBILITY.md](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/living-studio/ASSET_FEASIBILITY.md)
4. [ASSET_REQUIREMENTS.md](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/living-studio/ASSET_REQUIREMENTS.md)
5. [CAMERA_CHOREOGRAPHY.md](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/living-studio/CAMERA_CHOREOGRAPHY.md)
6. [INTERACTION_SPEC.md](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/living-studio/INTERACTION_SPEC.md)
7. [TECHNICAL_ARCHITECTURE.md](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/living-studio/TECHNICAL_ARCHITECTURE.md)
8. [PERFORMANCE_BUDGET.md](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/living-studio/PERFORMANCE_BUDGET.md)
9. [MOBILE_AND_FALLBACK.md](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/living-studio/MOBILE_AND_FALLBACK.md)
10. [IMPLEMENTATION_PLAN.md](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/living-studio/IMPLEMENTATION_PLAN.md)
