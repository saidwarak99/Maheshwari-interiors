# Living Studio Experience Vision & Creative Direction

**Document:** `docs/living-studio/LIVING_STUDIO_EXPERIENCE.md`  
**Phase:** 5A — Spatial Experience Planning, Technical Architecture & Asset Feasibility  
**Brand Identity:** Maheshwari Interiors (`Architectural Ink #151513`, `Charcoal #35332F`, `Mineral #DDD8CF`, `Warm Ivory #F5F3EE`, `Taupe #A49B8C`)  
**Core Philosophy:** *Minimal when still. Cinematic when moving.*

---

## 1. Experience Mandate

**The Living Studio** (`/living-studio`) is an opt-in, interactive architectural exhibition—never a video game, configurator, or generic 3D template. It extends Homepage Chapter 05 (**The Atelier — "Step inside."**) from a passive editorial preview into a calm, spatially navigable conceptual residence.

Because Maheshwari Interiors designs real homes, commercial hospitality venues, and workspaces across Hyderabad, the Studio communicates three truths immediately:

1. **Conceptual Integrity:** The interactive 3D environment is an original *conceptual spatial exhibition* demonstrating proportion, daylight cadence, and material harmony—explicitly distinct from verified completed client projects on `/projects`.
2. **Respect for User Attention:** Zero 3D libraries, textures, or `.glb` bundles load on `/`, `/designs`, `/projects`, or even on `/living-studio` until the visitor clicks **Enter the Studio** (or chooses the always-available **Photographic Walkthrough**).
3. **Calm Architectural Pacing:** Camera glides follow measured architectural easing (`power2.inOut` / `cubic-bezier(0.22, 1, 0.36, 1)`) at restrained angular velocities—eliminating dizzying fly-throughs, floating neon UI widgets, or material-swapping gimmicks.

---

## 2. Sensory & Aesthetic Direction

| Dimension | Creative Direction | Explicitly Avoided |
| --- | --- | --- |
| **Atmosphere** | Quiet late-morning architectural residence; soft grazing daylight, calm shadows, tactile plaster, stone, and natural timber. | Harsh specular neon, pitch-black cyberpunk, sterile white void, exaggerated golden chrome. |
| **Spatial Composition** | One seamless open-plan conceptual apartment/residence linking Entrance -> Living -> Dining -> Architectural Details. | Disconnected teleport islands or miniature floating dollhouse plinths without spatial context. |
| **Typography** | `Instrument Serif` (regular & italic) for spatial chapter titles; `Manrope` (regular & medium) for concise viewpoint notes, labels, and HUD actions. | Bold sci-fi sans-serifs, oversized floating billboard cards blocking the room, long marketing essays. |
| **Color & Framing** | Entrance threshold opens on `#151513` (`Architectural Ink`) framing `atelier-living-studio-teaser-1344w.webp`, dissolving cleanly into the illuminated conceptual residence. Controls sit on translucent or matte `Ink`/`Charcoal` surfaces with `#F5F3EE` typography (`>= 4.5:1` contrast). | Glassmorphism neon glows, pill clutter, radar minimaps, FPS crosshairs, health/progress badges. |
| **Craft Details** | Subtle hotspot markers (`1px` refined architectural crosshair/ring) pause gently to reveal photographic close-ups & material notes matching **06 / The Details** and `/designs` taxonomy. | Confusing 3D product tags with prices, SKU counters, or add-to-cart flows. |

---

## 3. End-to-End Visitor Journey

1. **Discovery on Homepage (`05 / The Atelier`)**: Visitor views the Mineral (`#DDD8CF`) `Step inside.` chapter (`atelier-living-studio-teaser-1344w.webp`), reads the explicit `"Interactive 3D walkthrough coming soon / Conceptual architectural preview"` framing, and selects **Explore the Living Studio** (`/living-studio`). Zero 3D scripts preload before navigation.
2. **Living Studio Threshold (`/living-studio` Static Entrance)**:
   - Renders immediately with SSR HTML + crisp photographic poster (`atelier-living-studio-teaser-1344w.webp`), chapter title (*The Living Studio*), concise capability-aware readiness status, and two clear doors:
     - **Enter the Studio** — dynamically imports the isolated R3F/Three.js bundle, streams compressed spatial assets with honest progress (`%` / asset size), and transitions into **Stop 01 — Architectural Entrance**.
     - **Explore Photographic Tour** (always accessible, and promoted first on `prefers-reduced-motion` or unsupported/low-tier WebGL) — launches a zero-WebGL interactive perspective & architectural close-up walkthrough reusing curated showroom studies.
3. **Guided Architectural Exhibition (Default Mode Inside Studio)**:
   - Six choreographed viewpoints walk the visitor through the conceptual residence cleanly via **Next / Previous Viewpoint** controls, keyboard arrow keys (`Left`/`Right`), or chapter pills.
   - Any manual pointer drag, wheel tilt, or hotspot tap cleanly **interrupts** automatic camera transition without fighting user input.
4. **Architectural Hotspots & Material Inspection**:
   - Clicking one of the subtle architectural hotspots (`Honed Travertine Plinth`, `Fluted Walnut Threshold`, `Recessed Linear Ceiling Cove`, `Linen & Limewash Seating Bay`, `Dining Pendant & Oak Joinery`) glides the camera smoothly toward a framed angle and opens a restrained single-column architectural drawer featuring a paired high-resolution conceptual photograph and material provenance note.
5. **Free Exploration Toggle & Consultation Handoff**:
   - Visitors may toggle **Free Exploration** (bounded `OrbitControls` constrained strictly inside architectural walls and above floor elevation `y >= 0.45m`) or tap **Reset Viewpoint** at any time.
   - From any viewpoint or hotspot panel, visitors can select **Discuss This Space** -> routes cleanly to `/consultation?scene=atelier-residence-concept&stop=<stop-id>` (with zero stored personal data and full localhost-safe message drafting matching Phase 4C).
6. **Clean Exit & Memory Release**:
   - **Exit Studio** returns cleanly to the calm threshold or homepage/showroom, immediately unmounting the WebGL `<Canvas>` and disposing every GPU geometry, texture, HDRI PMREM target, and animation loop.
