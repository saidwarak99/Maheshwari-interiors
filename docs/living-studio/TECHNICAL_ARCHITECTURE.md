# Technical Architecture & Next.js Compatibility Specification

**Document:** `docs/living-studio/TECHNICAL_ARCHITECTURE.md`  
**Stack Baseline:** Next.js `16.5.3` (App Router, Turbopack), React `19.3.1`, TypeScript `5.9.3` (strict mode), GSAP `3.15.1`, Lenis `1.3.32`

---

## 1. Package Compatibility Evaluation (React 19.3.1 & Next 16.5.3)

| Package | Recommended Target Version (Phase 5B Install) | Compatibility Findings | Rationale |
| --- | --- | --- | --- |
| `three` | `^0.172.0` (verified peer alignment with R3F v9) | ESM native; fully supported in Next.js 16 Turbopack client boundaries | Stable WebGL2 renderer without experimental WebGPU regressions on Safari/Android |
| `@types/three` | Matching `three` minor (`^0.172.0`) | Required for TypeScript strict mode (`tsconfig.json`) | Zero `any` leaks across camera vectors & GLTF nodes |
| `@react-three/fiber` | **`^9.0.0`** (React 19 stable baseline) | R3F v8 crashes under React `19.3.1` internals; v9 is built specifically for React 19; avoid R3F v10 WebGPU beta | Stable production WebGL rendering & strict-mode safe `<Canvas>` lifecycle |
| `@react-three/drei` | **`^10.0.0`** (paired with R3F v9) | Matches R3F v9 + React 19 peer dependencies cleanly | Only tree-shaken helpers used (`useGLTF`, `OrbitControls`, `Environment`, `Html` or custom projected 2D overlays) |
| `three-stdlib` / Draco | Bundled cleanly via `three/examples/jsm/` or Drei + local `/public/draco/` WASM | Self-hosted decoders avoid external `gstatic.com` CSP/offline dependency | Ensures reliable offline/local decompression & CSP strictness |

*Explicitly excluded:* No `@react-three/postprocessing` bloom/SSAO chains (high GPU cost for negligible architectural gain over baked AO + ACESFilmic tone mapping), no Zustand unless local React Context/reducer proves insufficient, and no Three.js imports anywhere in Server Components or homepage modules.

---

## 2. Lenis, GSAP & Adaptive Header Integration

1. **Isolated Client Boundary:** `/living-studio` renders inside `src/app/living-studio/page.tsx` (Server Component reading `contentRepo.scenes` and resolving photographic fallbacks/related showroom designs). Only clicking **Enter the Studio** calls `dynamic(() => import("@features/living-studio/LivingStudioViewport"), { ssr: false })`.
2. **Lenis Coexistence:** `MotionProvider` (`src/features/motion/MotionProvider.tsx`) runs Lenis only on desktop fine-pointer scrollable pages and already supports `setScrollLocked(true/false)`. When **The Living Studio** active canvas is open (`100dvh` fixed experience), it calls `setScrollLocked(true)` on mount and **always restores `setScrollLocked(false)` on unmount/Exit Studio**, preventing wheel events inside the canvas from scrolling background document height.
3. **Zero Polluted Header Chrome:** While `activeStudioView === "webgl"` or full immersion HUD is active, the Living Studio workspace provides its own dedicated minimal top bar (or coordinates cleanly with `SiteHeader`) so sticky homepage navigation never collides with the 3D viewport controls.
4. **GSAP Scope:** Any HTML drawer/transition animations inside `/living-studio` use `@gsap/react`'s `useGSAP` cleanup cleanly; 3D camera damping executes inside R3F's `useFrame(state, delta)` with clamped `Math.min(delta, 0.05)` so tab switching never causes huge teleport jumps.

---

## 3. Proposed Modular Directory Structure (`src/features/living-studio/`)

```text
src/features/living-studio/
  index.ts                        # Barrel exporting SSR-safe LivingStudioExperience entry + types
  types.ts                        # Internal studio state, capability tier, camera tween & hotspot projection types
  LivingStudioExperience.tsx      # Client orchestrator: Threshold -> Opt-In Loader -> WebGL / Photographic mode switch
  capability.ts                   # WebGL2 check, hardwareConcurrency/deviceMemory heuristics, reduced-motion guard
  LivingStudioViewport.tsx        # Lazy-loaded dynamic target (imports Three/R3F Canvas & ErrorBoundary)
  ArchitecturalScene.tsx          # R3F scene graph: GLB/modular room loader, PMREM HDRI, subtle shadow lights, disposals
  CameraRig.tsx                   # 6-stop damped camera + target controller, smooth arc waypoints & instant user interrupt
  HotspotPins.tsx                 # World-space to viewport 2D projection overlays (clean DOM accessibility + contrast)
  StudioHud.tsx                   # Editorial desktop dock + mobile compact sheet UI (Prev/Next, Guided/Free, Reset, Exit)
  HotspotDetailPanel.tsx          # Strategy C architectural close-up photograph & Consultation bridge drawer
  PhotographicTourFallback.tsx    # Zero-WebGL interactive conceptual walkthrough using curated architectural stills
  disposal.ts                     # Recursive geometry/material/texture/WebGLRenderTarget cleanup utilities
```

---

## 4. Content Contract & Consultation Integration

Extend existing `LivingStudioScene`, `CameraStop`, and `SceneHotspot` types inside `src/content/types.ts` (in Phase 5B) cleanly with additive optional fields so Phase 1–4 validation stays 100% green:
- `CameraStop`: add `position: [number, number, number]`, `target: [number, number, number]`, `fovDesktop: number`, `fovMobile: number`, `transitionSeconds: number`, `fallbackMediaId: string`, `hotspotIds: string[]`.
- `SceneHotspot`: add `anchor: [number, number, number]`, `normal: [number, number, number]`, `photoMediaId: string`, `relatedDesignSlug?: string`.
- `LivingStudioScene`: add `modelUrl: string | null`, `hdrUrl: string | null`, `estimatedPayloadKb: number`.
- **Content Validation (`src/content/validation.ts`):** Verify that every `fallbackMediaId` and hotspot `photoMediaId` resolves to `MEDIA_ASSETS`, and that every `relatedDesignSlug` exists in published `DESIGNS_DATA`.
- **Consultation Handoff (`src/features/consultation/index.ts`):** Add support for `?scene=<slug>&stop=<stopId>` (validated against `LIVING_STUDIO_SCENES` so invalid query params are silently ignored) prepopulating a clean draft referencing the visited Living Studio zone without localhost leaks or personal data persistence.
