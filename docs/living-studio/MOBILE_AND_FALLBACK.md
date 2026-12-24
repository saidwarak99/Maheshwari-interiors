# Mobile Experience, Accessibility & Photographic Fallback Specification

**Document:** `docs/living-studio/MOBILE_AND_FALLBACK.md`  
**Mandatory Principle:** No forced heavy 3D download on constrained mobile devices; equivalent spatial storytelling available to every visitor regardless of GPU, accessibility settings, or bandwidth.

---

## 1. Capability Detection & Decision Matrix (`capability.ts`)

Before mounting `<Canvas>`, evaluate synchronously and cleanly (zero telemetry tracking):

| Signal | Outcome | Behavior on `/living-studio` |
| --- | --- | --- |
| **`prefers-reduced-motion: reduce`** | **Prefer Photographic Tour** | Highlights **Explore Photographic Tour** as primary CTA; if user explicitly taps *Enter the Studio*, camera snaps instantaneously between viewpoints (`0ms` motion) with zero continuous float/sway. |
| **No WebGL2 Context / Software SwiftShader Flag / `hardwareConcurrency <= 2`** | **Photographic Tour Recommended** | Discloses WebGL limitation honestly without technical jargon; hides or marks 3D toggle as unavailable when WebGL fails completely and boots straight into Photographic Tour smoothly. |
| **Capable Mobile (`width < 1024px` + WebGL2 OK)** | **Opt-In Adaptive 3D + Mobile Controls** | Never auto-starts heavy 3D on route arrival. Explicit **Enter the Studio** loads mobile-tuned DPR (`<= 1.35`), portrait FOV offsets (`+6°–8°` per `CAMERA_CHOREOGRAPHY.md`), compact single-row dock, and quick fallback switch inside loader. |
| **Capable Desktop (`>= 1024px` + WebGL2 OK)** | **Opt-In Full Exhibition 3D** | Explicit **Enter the Studio** loads full guided 6-stop tour, desktop hotspot side drawer, keyboard arrows, and bounded Free Exploration. |

---

## 2. Touch Controls & Mobile Spatial ergonomics

- **Touch Gestures (Free Exploration Only):**
  - 1-finger drag: damped horizontal/vertical orbit inside bounded angles (`polar 55°–92°`).
  - 2-finger pinch: bounded radial dolly (`1.4m–6.2m`).
  - Explicit `touch-action: none` strictly scoped inside the WebGL `<canvas>` wrapper (`Hotspot` buttons & bottom HUD pill keep standard `touch-action: manipulation` with `>= 44×44px` hit areas).
- **Safe Viewport Geometry:**
  - Studio shell fills `100svh` (`min-h-[100svh]`) cleanly so iOS Safari / Android Chrome dynamic toolbars never clip bottom viewpoint navigation pills.
  - Zero horizontal overflow across `360px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, and `1920px`.
- **No Unintended Scroll Trapping:**
  - On mobile threshold / photographic tour mode, standard vertical scrolling works normally. `Lenis` never runs on touch devices.

---

## 3. Accessible Photographic Spatial Tour (`PhotographicTourFallback.tsx`)

The non-WebGL / photographic tour is a first-class architectural exhibition—not a broken error box:

1. **Same 6 Conceptual Zones & Narrative:** Maps 1-to-1 to all six stops (`01 Architectural Entrance` through `06 Closing Overview`) using existing optimized WebP compositions (`media-door-01-walnut-pivot`, `media-room-living-rooms`, `media-philosophy-01`, `media-gallery-05-dining`, `material-02-timber-joinery`, `media-atelier-concept`) paired with subtle non-animated or reduced-motion safe perspective transitions.
2. **Interactive Material Callouts:** Visitors can click material tabs/pins around each photograph to read exact material provenance (`Natural Stone`, `Timber & Joinery`, `Tactile Fabrics`, `Architectural Finishes`) and inspect related `/designs/[slug]` studies.
3. **Consultation Parity:** Identical **Discuss This Space ->** CTA routing to `/consultation?scene=atelier-residence-concept&stop=<stop-id>`.
4. **Full Keyboard & Screen-Reader Parity:** Semantic `<nav aria-label="Viewpoint sequence">`, `aria-live="polite"` announcing `"Viewpoint 2 of 6: Living Space Overview"`, `Escape` drawer handling, and visible `#F5F3EE` focus outlines (`>= 4.5:1` contrast).
