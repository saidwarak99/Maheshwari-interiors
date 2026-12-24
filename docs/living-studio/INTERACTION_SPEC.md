# Interaction & Editorial HUD Specification

**Document:** `docs/living-studio/INTERACTION_SPEC.md`  
**Design System Alignment:** `Warm Ivory #F5F3EE`, `Mineral #DDD8CF`, `Taupe #A49B8C`, `Charcoal #35332F`, `Architectural Ink #151513` · `Instrument Serif` + `Manrope` · Zero bold SaaS badges, zero gradients, minimum `44×44px` interactive targets.

---

## 1. Navigation & Interaction States

### State A — Studio Entrance Threshold (`/living-studio` Default Load)
- Zero 3D scripts downloaded automatically.
- Full-bleed dark `#151513` canvas framing `atelier-living-studio-teaser-1344w.webp` alongside editorial typography:
  - Eyebrow: `THE LIVING STUDIO / CONCEPTUAL 3D EXHIBITION`
  - Headline: *Step inside a* ***considered residence.*** (`Instrument Serif`)
  - Explicit disclosure: *"Conceptual spatial visualization — distinct from verified completed client commissions."*
- Two clean actions:
  1. **Enter the Studio** (`#F5F3EE` fill / `#151513` ink) — initiates lazy download & mounts WebGL experience (or hides behind warning note if device explicitly lacks WebGL, directing smoothly to Photographic Tour).
  2. **Explore Photographic Tour** (`1px` subtle border action) — zero-WebGL spatial perspective walkthrough using crisp conceptual photographs.

### State B — Loading & Honest Progress Overlay
- Triggered only after clicking **Enter the Studio**.
- Displays real byte/asset progress (`Loading architectural environment · 64%`), estimated total payload (`~3.4 MB`), and an **Always-available Cancel -> Switch to Photographic Tour** button so users never feel trapped by slow mobile data.

### State C — Guided Architectural Tour *(Default Inside Studio)*
- Camera smoothly glides through the **6 named viewpoints** (`01 / 06` through `06 / 06`).
- Interacting with **Next / Previous**, keyboard `ArrowLeft` / `ArrowRight`, or clicking a numbered viewpoint tab updates active state cleanly.
- **Interruptibility Rule:** The instant the user touches, drags, wheels, or clicks a hotspot during an automatic camera glide, the tween cancels immediately (`activeTween.kill()`) so user input never fights the camera.

### State D — Free Exploration Mode
- Toggled via **Free Exploration** (`Guided Tour` ↔ `Free Exploration`).
- Enables bounded pointer drag-to-orbit (`OrbitControls`) + restrained scroll/pinch zoom clamped strictly inside room bounds (`SPATIAL_LAYOUT.md §3`).
- Clicking **Reset Viewpoint** returns cleanly to the current active stop's exact `camera` + `target` framing.

### State E — Architectural Hotspots & Photographic Detail Drawer
- Subtle `28×28px` ring markers (`44×44px` invisible hit target, `1px` crisp ivory outline + center dot) rendered cleanly only when the active hotspot is facing the camera and unobstructed.
- Selecting a hotspot:
  1. Glides camera smoothly to the hotspot's optimal inspection offset.
  2. Opens a clean single-column editorial drawer (`#151513` matte background on desktop side sheet / compact bottom sheet on mobile) displaying:
     - Material/Element Category + `Conceptual Material Study` badge
     - `Instrument Serif` title (e.g., *Honed Travertine Plinth*)
     - High-resolution Strategy C editorial plate (`natural-stone`, `timber-joinery`, etc.)
     - Direct link to related `/designs/[slug]` showroom study (where applicable)
     - **Discuss This Space ->** CTA routing to `/consultation?scene=atelier-residence-concept&stop=<stop-id>`
- Closing (`Escape` or `×`) restores focus cleanly to the originating hotspot trigger or viewpoint control.

### State F — Utility Controls & Consultation Bridge
- **Fullscreen Toggle:** Shown *only* when `document.fullscreenEnabled` is truthy (`hidden` on iOS Safari where Fullscreen API is unsupported for arbitrary containers).
- **Exit Studio:** Always fixed in top-left (`<- Exit Studio`), immediately dismounting `<Canvas>`, cancelling `requestAnimationFrame` callbacks, and returning to threshold or previous route.
- **Global `Escape` Precedence:**
  1. Close active Hotspot Detail Drawer first (restoring focus).
  2. Exit Fullscreen if active.
  3. Collapse mobile viewpoint sheet if open.

---

## 2. Desktop vs Mobile UI Architecture

### Desktop Layout (`>= 1024px`)
- **Top Chrome (`inset-x: var(--gutter-x)`, top `24px`, minimal single row):**
  - Left: `<- Exit Studio` pill + `CONCEPTUAL 3D EXHIBITION` subtle label.
  - Right: `Photographic Mode` subtle text link · `Fullscreen` icon-button · **Book Consultation** button (`/consultation?scene=...&stop=...`).
- **Bottom Editorial Dock (Centered, max-width `1080px`, `1px` hairline border `#45423D`):**
  - Left block: Active Viewpoint Index (`02 / 06`) + `Instrument Serif` title (*Living Space Overview*) + 1-line architectural note.
  - Center/Right block: `Prev` / `Next` hairline buttons · Guided/Free toggle · `Reset` action · clean compact `01..06` selector dots/tabs.
- **Hotspot Inspection Drawer:** Anchored right edge (`360px` wide), opaque `#151513` with `1px` border `#45423D` (zero heavy blur over WebGL canvas to protect GPU fill-rate).

### Mobile Layout (`< 1024px`)
- **Canvas Height:** Clean `100svh` viewport (strict `touch-action: none` inside canvas area only during active Free Exploration; standard scroll/swipe outside canvas when in Threshold or Photographic Mode).
- **Top Minimal Bar:** Compact `<- Exit` (`44×44px`) on left; **Viewpoints** drawer toggle + **Consult** compact link on right (leaving central `>= 72%` of screen cleanly visible).
- **Bottom Compact Pill Dock (`16px` safe-area margin):** Single slim row showing `< Prev` · `02 / 06 · Living Space` (opens crisp bottom sheet list of all 6 viewpoints & Free/Reset controls) · `Next >`.
- **Hotspot Sheet:** Clean bottom sheet (`max-height: 52svh`), swipe/tap dismissible, exposing crisp Strategy C photograph + `Discuss This Space`.

---

## 3. Keyboard Controls Map (Accessible Non-Pointer Support)

| Key | Action |
| --- | --- |
| `Tab` / `Shift + Tab` | Navigate cleanly between Exit, Viewpoint buttons, Hotspot buttons, Mode toggle, Consultation CTA |
| `ArrowLeft` / `ArrowRight` | Step to Previous / Next architectural viewpoint (when canvas/dock focused and no input active) |
| `W / A / S / D` or Arrow Keys in Free Mode | Subtle bounded dolly/pan within room safety hull (optional phase refinement) |
| `R` | Reset to active viewpoint framing |
| `F` | Toggle fullscreen (desktop browsers supporting `requestFullscreen`) |
| `Escape` | Close Hotspot Drawer -> exit Fullscreen -> restore focus cleanly |
| `Enter` / `Space` | Activate focused hotspot, mode toggle, or viewpoint stop |
