# PHASE 05C REPORT — ARCHITECTURAL REALISM, CINEMATIC EXPERIENCE & CREATIVE ELEVATION

**Phase:** 5C — Architectural Realism, Camera Storytelling, Minimal HUD, Atelier Transformation & Verification  
**Project:** Maheshwari Interiors  
**Baseline Checkpoints:** `b44e600` (Phase 5B.2) + `39cf685` (Interactive Live Studio Composer)  
**Date:** 2026-12-24  
**Scope Executed:** Phase 5C refinements across `/living-studio`, Homepage Chapter 05 (`/`, Atelier), Photographic Fallback Tour, `/consultation` viewpoint handoff, and companion manifests/audits (zero database, zero auth, zero remote push/deploy, Phase 6 not started).

---

## 1. Visual & Architectural Realism Upgrades (`docs/living-studio/CREATIVE_REFINEMENT_REPORT.md`)

- **Lighting Calibration (`LivingStudioSceneGraph.tsx`, `LivingStudioViewport.tsx`):** Tuned ACES exposure (`0.88`), HDRI environment reflection intensity (`0.36`), hemisphere fill (`0.34`), `2048×2048` grazing warm sunlight shadows casting pergola & mullion patterns, opal pendant downlight, and soft Zone 04 recessed warm LED lighting.
- **Matte Honed Travertine & Zero Z-Fighting (`ArchitecturalShell.tsx`):** Removed artificial glossy `roughnessMap` reflections so flooring reads as serene honed mineral stone (`roughness: 0.90`, `envMapIntensity: 0.26`). Resolved co-planar geometry Z-fighting across north curtain sills, central pier, west dining wall, and Zone 04 slatted walnut wall; removed the obstructing wall box behind the entrance portal.
- **Landscaped Courtyard & Pleated Sheers (`CourtyardExterior.tsx`):** Added an exterior stone garden courtyard featuring horizon sky gradients, cedar perimeter batten screen, calm reflecting basalt water channel, overhead charcoal pergola louvers, organic smooth-canopy olive-sage specimen trees & border shrubs, and pleated sheer linen window drapes.
- **Tailored Sofa & Interior Styling (`SculptedSofa.tsx`, `ArchitecturalShell.tsx`):** Divided the backrest into three sculpted upholstered modules, increased woven fabric tiling & normal relief (`scale = 2.45`), recessed seat-deck shadow seams, preserved `Edit Studio` custom colour/placement interactions cleanly, and framed a 3-panel plaster relief triptych on the west dining wall.

---

## 2. Recomposed Camera Storytelling & Calibrated Hotspots

- **Six Recomposed Stops (`src/features/living-studio/config/sceneConfig.ts`):**
  1. `01` **Architectural Entrance** (`[-2.88, 1.54, 5.62]` -> `[-1.85, 1.22, -0.55]`) — walnut pivot doorway and travertine jambs opening onto the sunlit interior.
  2. `02` **Living Pavilion** (`[-3.25, 1.50, 2.75]` -> `[1.15, 0.98, -0.85]`) — primary hero frame connecting sofa, coffee table, lounge chair, glowing feature wall, sheer drapes, and landscaped garden.
  3. `03` **Material Experience** (`[1.05, 1.06, 2.52]` -> `[-0.52, 0.50, 0.72]`) — close detail study without cropped foreground chairs.
  4. `04` **Dining Experience** (`[0.42, 1.48, -0.22]` -> `[-2.85, 1.08, -2.50]`) — balanced oak pedestal dining composition with pendant, west triptych relief, and garden tree.
  5. `05` **Architectural Craftsmanship** (`[2.45, 1.42, 1.48]` -> `[5.38, 1.24, -0.58]`) — oblique 3/4 view emphasizing fluted timber shadows, warm coves, travertine veining, and credenza.
  6. `06` **Closing Overview** (`[4.85, 1.74, 3.45]` -> `[-1.45, 0.96, -0.75]`) — diagonal South-East wide spatial overview connecting entrance portal, living lounge, dining area, and garden courtyard.
- **Hotspots & Camera Control:** Moved `hotspot-travertine-floor` (`[2.15, 0.04, -1.65]`) cleanly onto open travertine off the coffee table, added raycast occlusion in `HotspotPins.tsx`, steered Entrance bezier transitions through the doorway (`-2.95, 1.52, 3.75`), and made `OrbitControls onStart` deterministically activate Free Explore (`CameraChoreographer.tsx`).

---

## 3. Minimal Studio HUD, Homepage Atelier, Photographic Fallback & Consultation

- **Studio HUD (`StudioHud.tsx`):** Reduced top chrome (`<- Exit Studio`, `Edit Studio`, grouped `Options` popover, `Book Consultation`), eliminated redundant top chapter pill & bottom truncation ellipses, added a continuous 2px progress line, refined the `<= 44vh` mobile chapter sheet, and restricted `allowDevInspector` strictly to `NODE_ENV !== "production"` (`useLivingStudioState.ts`).
- **Homepage Atelier (`AtelierSection.tsx`, `src/content/data/atelier.ts`):** Regenerated all four responsive WebP renders (`public/images/studio/atelier-studio-01..04-{480w,768w,1080w,1344w}.webp`) from the elevated Phase 5C studio, introduced a doorway-inspired vertical threshold mask reveal (`inset(6% 24% 6% 24%) -> inset(0%)`), tightened spacing, and trimmed copy (`"Explore space, light and materials in our interactive 3D studio."` + crisp conceptual visualization disclosure) with zero WebGL/GLB requests on `/`.
- **Photographic Fallback & Consultation (`PhotographicFallbackView.tsx`, `src/app/consultation/page.tsx`):** Aligned Entrance, Living, Dining, and Closing fallback viewpoints with the actual Phase 5C studio renders; added referenced Living Studio viewpoint thumbnail beside concise intro copy and upfront WhatsApp/Email actions on `/consultation`.

---

## 4. Performance Comparison & Verification Metrics

| Metric / Budget | Phase 5B.2 Baseline (`b44e600`) | Phase 5C Measured (After Geometry Merge) | Budget Limit |
| --- | --- | --- | --- |
| **Premature 3D Requests (`/`, `/designs`, `/saved`, pre-click)** | `0` | **`0`** | `0` (Strict) |
| **Initial Opt-In 3D Transfer (`next start`)** | `2,696,036 B` (`~2.57 MB`) | **`2,696,036 B` (`~2.57 MB`)** | `<= 3.8 MB` target / `4.5 MB` cap |
| **Draw Calls (`gl.info.render.calls`) across Stops 01–06** | `14–28` | **`23–43`** *(Peak Stop 02: `43`; Closing: `23`)* | `<= 45` Max |
| **Rendered Triangles across Stops 01–06** | `9,686–43,900` | **`22,794–65,516`** *(Peak Stop 02: `65,516`)* | `<= 85,000` Max |
| **Production Dev Controls Exposed** | `?inspect=1` query override | **`false` (`0` dev buttons/inspectors)** | Strictly Hidden in Production |
| **Horizontal Overflow (`360px`–`1920px`)** | `0` (`false` across 8 widths) | **`0` (`false` across 8 widths)** | `0` Overflow |

- **Automated Checks (After Final Geometry Merge Edit):**
  - `npm.cmd run lint`: Passed (`0` errors, `0` warnings).
  - `npm.cmd run typecheck`: Passed (`0` errors).
  - `npm.cmd test`: **14 passed test files / 69 passed tests**.
  - `npm.cmd run build`: Passed cleanly (`next build` across 17 static/dynamic routes).
- **Interactive & Hardware Note:**
  - Headless Chromium executed under software WebGL (`ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)`). Actual hardware desktop/mobile GPU frame rates are **not marked hardware-verified** until tested on physical devices.
  - All functional browser assertions passed in production audit (`prodDevControlsHidden: true`, `hotspotOpened: true`, `dragInterruptedIntoFreeMode: true`, `resetRestoredGuided: true`, `photographicStopTabs: 6`, `0` console/page errors).

---

## 5. Screenshots & Remaining Limitations

- **Saved Visual Verification (`docs/screenshots/phase-05c/`):**
  - `01-atelier-desktop.png`, `02-atelier-mobile.png`
  - `03-studio-stop-01-entrance.png` through `08-studio-stop-06-closing.png`
  - `09-studio-active-hotspot.png`, `10-studio-desktop-navigation.png`
  - `11-studio-mobile-collapsed.png`, `12-studio-mobile-expanded.png`
  - `13-photographic-fallback.png`, `14-consultation-handoff.png`
  - Stage 1 comparison checkpoints retained in `docs/screenshots/phase-05c/stage1/`.
- **Known Limitations:**
  - Courtyard vegetation uses optimized procedural smooth-shaded canopies rather than external high-poly `.glb` foliage packs to keep total opt-in transfer at `2.57 MB` (`0` external license risk); hardware GPU FPS telemetry awaits physical device QA.
  - Pages outside Phase 5C (`/services`, `/studio`, `/process`, `/contact`) retain Phase 6/7 upgrade items documented inside `docs/PAGE_EXPERIENCE_MATRIX.md` and `docs/WEBSITE_CREATIVE_AUDIT.md`.

Phase 5C is complete and ready for human creative review before beginning Phase 6.
