# Living Studio Phased Execution Plan (Phases 5B & 5C)

**Document:** `docs/living-studio/IMPLEMENTATION_PLAN.md`  
**Prerequisite:** Approval of Phase 5A (`docs/living-studio/*` + `docs/PHASE_05A_REPORT.md` at `24cffaa`).  
**Estimated Effort Remaining:** `10–13h` active engineering & optimization across Phase 5B and Phase 5C (within/refining the `10h` Living Studio envelope in `docs/IMPLEMENTATION_PLAN.md`).

---

## Phase 5B — Core Environment, Lazy 3D Engine & Fallback Implementation (~6–8h)

### Step 1 — Dependency Installation & Tooling Setup (`~0.5h`)
- Install `three`, `@types/three`, `@react-three/fiber@^9`, and `@react-three/drei@^10` verified strictly against `react@19.3.1` and `next@16.5.3` (`npm run build` check immediately after install).
- Copy local Draco WASM decoder from `node_modules/three/examples/jsm/libs/draco/gltf/` into `public/draco/` so zero external CDN calls are required.

### Step 2 — Architectural Environment Authoring & Optimization (`~2.5–3h`)
- Assemble the single `11.5m × 8.5m × 3.2m` conceptual residence shell (Entrance pivot doorway, Living pavilion + travertine plinth/sofa/armchair, Dining table + pendant, Fluted Walnut Joinery wall) using CC0 `Poly Haven` hero furniture models + `ambientCG` CC0 PBR textures + `1K` `Poly Haven` interior daylight HDRI.
- Optimize via `@gltf-transform/cli` (Draco geometry + `<= 1024px` WebP textures) targeting `<= 3.8 MB` GLB + `<= 450 KB` HDRI.
- Record raw downloads & hashes in `assets-source/living-studio/` and provenance in `docs/content-audit/ASSET_MANIFEST.json`.

### Step 3 — Scene Data Contract & Photographic Tour (`~1.5h`)
- Expand `LIVING_STUDIO_SCENES` (`src/content/data/services.ts` or modular `src/content/data/scenes.ts`) with verified calibrated 6 camera stops, hotspot anchors, material plates, and fallback media IDs; extend `src/content/validation.ts` and Vitest unit tests.
- Implement `PhotographicTourFallback.tsx` (`Step inside` Threshold + 6-stop photographic architectural tour + material drawer) so non-WebGL & mobile-first fallback is verified first.

### Step 4 — Lazy R3F Viewport, Camera Rig & Hotspot UI (`~2.5h`)
- Implement `capability.ts`, `LivingStudioViewport.tsx` (SSR-off dynamic chunk), `ArchitecturalScene.tsx`, `CameraRig.tsx` (6-stop guided transitions + instant drag interrupt + bounded Free Exploration orbit), `HotspotPins.tsx`, `HotspotDetailPanel.tsx`, and `StudioHud.tsx`.
- Wire `disposal.ts` + WebGL context-loss recovery + `MotionProvider` scroll-lock handoff + `/consultation?scene=...&stop=...` integration.

---

## Phase 5C — Profiling, Cross-Viewport Verification & Creative Refinement (~3.5–5h)

- **Camera Calibration & Collision Audit:** Verify every viewpoint and mobile FOV offset across `360px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, and `1920px` so zero furniture clipping, black frames, or HUD overlap occur.
- **Bundle & Network Verification:** Confirm `0` 3D requests on `/`, `/designs`, `/projects`, and `/living-studio` threshold load; measure actual transferred KB on opt-in Studio entry against `<= 4.5 MB` budget.
- **Stability & Memory Verification:** Test `Enter Studio -> Navigate 6 stops -> Open Hotspot -> Toggle Free Exploration -> Exit Studio` repeated 3× confirming clean WebGL disposal and zero console errors.
- **Fallback & Accessibility Verification:** Verify `prefers-reduced-motion: reduce`, simulated WebGL disabled/context loss, keyboard `ArrowLeft/Right`, `Tab`, and `Escape` focus restoration.
- **Checkpoint Gate:** Capture desktop/mobile screenshots in `docs/screenshots/phase-05/`, produce `docs/PHASE_05_REPORT.md`, run `lint`, `typecheck`, `test`, `build`, and await creative sign-off before Phase 6.
