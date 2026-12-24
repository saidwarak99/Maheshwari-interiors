# Living Studio Creative Refinement Report — Phase 5C

**Date:** 2026-12-24  
**Baseline:** `b44e600` (Phase 5B.2) + `39cf685` (Interactive Studio Composer)  
**Scope:** Architectural realism, camera storytelling, minimal exhibition HUD, hotspot calibration, homepage Atelier elevation, photographic walkthrough & consultation refinement.

---

## 1. Visual Realism & Architectural Fixes

1. **Lighting & Tone Calibration (`LivingStudioSceneGraph.tsx`, `LivingStudioViewport.tsx`):**
   - Lowered HDRI ambient saturation (`environmentIntensity: 0.58 -> 0.36`), hemisphere fill (`0.52 -> 0.34`), and ACES exposure (`0.96 -> 0.88`) to eliminate washed-out plaster blowout.
   - Upgraded directional daylight shadow resolution (`1024 -> 2048px`) with crisp pergola louver & glazing mullion floor shadows, complemented by warm dining pendant (`2700K`) and Zone 04 cove grazing fills.
2. **Matte Honed Travertine (`ArchitecturalShell.tsx`):**
   - Removed the semi-gloss specular streak caused by `travertine.roughnessMap` + bright environment map; tuned honed limestone flooring and jambs strictly to matte mineral (`roughness: 0.90`, `envMapIntensity: 0.26`, subtle `normalScale: 0.32`).
3. **Eliminated Z-Fighting & Co-Planar Artifacts (`ArchitecturalShell.tsx`):**
   - Split the North curtain-wall sill cleanly on either side of the central pier (`[-2.47, +2.47]` width `4.24m`), eliminated the West plaster relief overlap seam cleanly in favor of a framed 3-panel plaster triptych, separated East slatted slats (`Z <= -1.96`, `Z >= 1.06`) cleanly clear of the feature stone backing (`5.595`), and removed the artificial doorway blocker panel behind the South entrance portal.
4. **Landscaped Architectural Courtyard & Sheers (`CourtyardExterior.tsx`):**
   - Replaced empty white exterior planes with a landscaped stone courtyard featuring horizon sky gradients, limestone planter walls, cedar vertical battens, dark reflecting basalt water channel, overhead charcoal pergola louvers, multi-branch organic olive-sage specimen canopies, border planting mounds, and pleated sheer linen curtains along the north glazing flanks.
5. **Tailored Sofa Upholstery (`SculptedSofa.tsx`):**
   - Refactored the sofa backrest into three individually chamfered upholstered modules with metric fabric weave tiling (`scale = 2.45`), heightened woven normals (`normalScale = 0.95`), recessed horizontal seat-deck piping, and muted sage-taupe accent pillows.

---

## 2. Camera Storytelling & Hotspot Calibration (`sceneConfig.ts`, `CameraChoreographer.tsx`, `HotspotPins.tsx`)

- **Stop 01 — Architectural Entrance:** Positioned gracefully at the arrival threshold (`[-2.88, 1.54, 5.62]` -> `[-1.85, 1.22, -0.55]`) framing the honed travertine jambs & open smoked-walnut pivot door looking directly into the residence.
- **Stop 02 — Living Pavilion:** Balanced hero living showcase (`[-3.25, 1.50, 2.75]`) displaying the tailored linen sofa, coffee table ceramic, lounge chair, glowing feature wall, sheer curtains, and courtyard canopy.
- **Stop 03 — Material Experience:** Intimate weave/stone/oak close-up without awkward foreground dining crop (`[1.05, 1.06, 2.52]` -> `[-0.52, 0.50, 0.72]`).
- **Stop 04 — Dining Experience:** Centered oak dining ensemble beneath the opal globe alongside framed West triptych relief and north garden views (`[0.42, 1.48, -0.22]`).
- **Stop 05 — Architectural Craftsmanship:** Angled 3/4 oblique composition capturing fluted walnut shadow relief, 2700K LED channels, bronze ledge, and credenza (`[2.45, 1.42, 1.48]`).
- **Stop 06 — Closing Overview:** Sweeping South-East corner architectural perspective connecting entrance portal, lounge, dining set, and landscaped garden courtyard (`[4.85, 1.74, 3.45]`).
- **Hotspots & Camera Control:** Relocated `hotspot-travertine-floor` (`[2.15, 0.04, -1.65]`) onto open honed travertine clearly off the rug/coffee table, implemented targeted raycast occlusion in `HotspotProjector`, routed Entrance Bezier glides cleanly through the open portal (`(-2.95, 1.52, 3.75)`), and made OrbitControls `onStart` deterministically exit Guided mode.

---

## 3. Minimal HUD, Atelier, Photographic Walkthrough & Consultation Handoff

- **Studio HUD (`StudioHud.tsx`):** Consolidated secondary controls inside an `Options` menu, eliminated redundant top counter pills & ellipsis truncation, added a continuous 2px architectural chapter progress line, tightened the mobile selector sheet (`max-h-[44vh]`), preserved **Edit Studio** live finish/placement customization, and disabled dev inspection strictly in production builds (`NODE_ENV !== "production"`).
- **Atelier & Walkthrough (`AtelierSection.tsx`, `atelier.ts`, `PhotographicFallbackView.tsx`):** Regenerated all four responsive WebP renders (`atelier-studio-01..04`) directly from the elevated Phase 5C studio, added a doorway-inspired threshold reveal, trimmed copy cleanly (`"Explore space, light and materials in our interactive 3D studio."`), and synced Photographic Tour + `/consultation` thumbnails (`src/app/consultation/page.tsx`) directly with the improved renders.
