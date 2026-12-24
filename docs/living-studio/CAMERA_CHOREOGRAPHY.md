# Camera Choreography & Viewpoint Specification

**Document:** `docs/living-studio/CAMERA_CHOREOGRAPHY.md`  
**Total Curated Stops:** 6 Named Architectural Viewpoints  
**Transition Engine:** GSAP / damped quaternion-and-target interpolation inside Three.js `useFrame` (immediately interruptible on user pointer/touch/wheel input)

---

## 1. Camera Design Rules

1. **Human Eye-Level Discipline:** Architectural interiors feel monumental and honest around **`Y = 1.42m – 1.55m`** (seated/standing architectural photography height), avoiding elevated security-camera angles (`> 2.3m`) except for **Stop 06 (Closing Spatial Overview)**.
2. **Controlled Field of View:** Keep FOV between **`34°` and `46°`** on desktop (`48°–54°` vertical-safe adaptation on portrait mobile) to preserve vertical lines cleanly without fish-eye edge distortion (`>= 55°` prohibited).
3. **Spline & Wall-Safe Gliding:** Between distant stops (`01 -> 02 -> 04`), interpolate camera center along gentle interior curve waypoints rather than cutting blindly in straight lines through sofa backs or dining chairs.
4. **Reduced Motion (`prefers-reduced-motion: reduce`):** Transition duration snaps cleanly to **`0ms`** (`instant cut` or subtle `150ms` opacity crossfade) so visitors experience zero motion sickness.

---

## 2. Six Planned Architectural Viewpoints

> **Note:** Numeric `[x, y, z]` coordinates below are structural targets matching the `11.5m × 8.5m` zone blueprint in `SPATIAL_LAYOUT.md`; final offsets must be calibrated against exact loaded GLB bounds in Phase 5B.

### Stop 01 — `stop-entrance`: Architectural Entrance
- **Intended Composition:** Diagonal editorial reveal framed past the open walnut pivot threshold into the warm plaster & sunlit travertine living pavilion.
- **Target Position (Concept):** `cam: [-3.9, 1.52, 3.65]` looking at `target: [-0.8, 1.35, 0.2]`
- **FOV:** `42°` desktop / `50°` mobile
- **Transition Duration & Easing:** `1.8s` initial gentle settle on Studio entry; `1.4s` (`cubic-bezier(0.22, 1, 0.36, 1)`) returning from later stops.
- **Associated Hotspots:** `hotspot-walnut-pivot` (*Walnut Pivot Threshold*)
- **Mobile Adaptation:** Shift camera `+0.35m` backward along threshold axis (`Z + 0.35m`, FOV `50°`) so vertical portrait viewport shows full door jamb + travertine floor without horizontal crop squeezing.

### Stop 02 — `stop-living-overview`: Living Space Overview
- **Intended Composition:** Classic architectural one-point/three-quarter wide perspective across the linen sectional, travertine plinth table, north architectural windows, and floating joinery beyond.
- **Target Position (Concept):** `cam: [-2.6, 1.48, 2.25]` looking at `target: [0.9, 1.18, -0.75]`
- **FOV:** `44°` desktop / `52°` mobile
- **Transition Duration & Easing:** `1.5s`, architectural smooth-step (`power2.inOut`)
- **Associated Hotspots:** `hotspot-travertine-plinth` (*Honed Travertine Plinth*), `hotspot-ceiling-cove` (*Recessed Linear Cove*)
- **Mobile Adaptation:** Elevate camera subtly (`Y = 1.60m`) and widen FOV to `52°` to retain both coffee table foreground and window framing within `9:16` / `390×844`.

### Stop 03 — `stop-seating-material`: Seating & Material Perspective
- **Intended Composition:** Intimate low-angle study grazing across woven wool rug texture, tactile linen upholstery, and honed travertine slab edge bathed in window light.
- **Target Position (Concept):** `cam: [1.85, 1.12, 1.65]` looking at `target: [-0.85, 0.68, 0.35]`
- **FOV:** `36°` desktop / `44°` mobile
- **Transition Duration & Easing:** `1.4s`, slow deceleration (`power3.out`)
- **Associated Hotspots:** `hotspot-travertine-plinth`, `hotspot-linen-textile` (*Natural Woven Linen & Bouclé*)
- **Mobile Adaptation:** Center target cleanly on the plinth-to-sofa junction (`X - 0.15m`) so both materials remain centered vertically on narrow viewports.

### Stop 04 — `stop-dining-transition`: Dining Transition
- **Intended Composition:** Seamless spatial transition framing the smoked oak dining table, slim chairs, and sculptural pendant luminaire framed against the north glazed opening.
- **Target Position (Concept):** `cam: [0.35, 1.50, 0.25]` looking at `target: [-2.75, 1.25, -2.55]`
- **FOV:** `40°` desktop / `48°` mobile
- **Transition Duration & Easing:** `1.6s`, smooth arc clearing seating edge (`power2.inOut`)
- **Associated Hotspots:** `hotspot-dining-oak` (*Smoked Oak Table & Sculptural Pendant*)
- **Mobile Adaptation:** Pull back slightly toward `[0.65, 1.54, 0.55]` at `48°` FOV so overhead pendant light and table chairs fit cleanly above mobile HUD chrome.

### Stop 05 — `stop-architectural-detail`: Architectural Details & Joinery
- **Intended Composition:** Focused orthographic-feel composition examining vertical walnut fluting, indirect linear shelf LED wash, and matte mineral plaster corner reveal—acting as the bridge to Strategy C's photographic detail drawer.
- **Target Position (Concept):** `cam: [1.45, 1.46, -0.45]` looking at `target: [4.85, 1.42, -0.85]`
- **FOV:** `34°` desktop / `42°` mobile
- **Transition Duration & Easing:** `1.3s`, crisp architectural lock (`power3.out`)
- **Associated Hotspots:** `hotspot-fluted-joinery` (*Fluted Walnut & Concealed Lighting*)
- **Mobile Adaptation:** Add subtle `+0.4m` offset away from joinery wall so slim mobile screens avoid clipping upper niche reveals.

### Stop 06 — `stop-closing-overview`: Closing Spatial Overview
- **Intended Composition:** Calm elevated diagonal panorama from the North-East window corner looking back across the entire interconnected pavilion—reinforcing spatial coherence before presenting the subtle **Discuss This Space** consultation bridge.
- **Target Position (Concept):** `cam: [4.25, 1.95, -3.15]` looking at `target: [-1.25, 0.95, 0.85]`
- **FOV:** `46°` desktop / `54°` mobile
- **Transition Duration & Easing:** `1.7s`, unhurried closing glide (`power2.inOut`)
- **Associated Hotspots:** `hotspot-ceiling-cove`, `hotspot-walnut-pivot`
- **Mobile Adaptation:** Frame diagonally toward living-dining axis (`target: [-1.1, 1.0, 0.4]`) keeping consultation CTA uncluttered at bottom edge.
