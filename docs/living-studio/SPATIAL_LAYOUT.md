# Spatial Layout & Architectural Zoning Specification

**Document:** `docs/living-studio/SPATIAL_LAYOUT.md`  
**Scene ID:** `scene-atelier-threshold` (`atelier-residence-concept`)  
**Coordinate Convention:** Right-handed Y-up metric (`1 Three.js unit = 1.0 meter`, floor finish `Y = 0.00m`, clear soffit/slab ceiling `Y = 3.20m`)

---

## 1. Single Coherent Environment Architecture

All four proposed conceptual zones are unified into **one continuous open-plan architectural pavilion** (`~11.5m × 8.5m × 3.2m`, approximate area `~97 m²`) rather than four disconnected scenes. Keeping one continuous room eliminates mid-tour reloads, maintains natural daylight bounce and spatial orientation across viewpoints, and stays well inside mobile GPU triangle and texture budgets.

```text
NORTH (-Z: -4.25m)  ┌──────────[ Floor-to-Ceiling Architectural Windows ]──────────┐
                    │                                                             │
  Z = -2.2m         │   [ZONE 03: DINING]              [ZONE 04: FEATURE JOINERY] │
                    │   Sculptural Oak Table           Fluted Walnut Media/Display│
                    │   + 4-6 Chairs                   + Recessed Linear Cove     │
                    │   + Sculptural Pendant                                      │
  Z = +0.5m         │                                                             │
                    │   [ZONE 02: LIVING SPACE]                                   │
  WEST (-X: -5.75m) │   Low Linen Sectional Sofa                                  │ EAST (+X: +5.75m)
                    │   Honed Travertine Plinth Coffee Table                      │
                    │   Neutral Boucle Lounge Chair + Woven Wool Rug              │
  Z = +3.2m         │                                                             │
                    ├────[ Walnut Pivot Door ]──┐                                 │
SOUTH (+Z: +4.25m)  │   [ZONE 01: ENTRANCE]     └── Plaster Reveal Wall           │
                    └─────────────────────────────────────────────────────────────┘
```

*(Exact vertex coordinates are provisional planning geometry; final camera targets will be calibrated directly against the assembled GLB bounding boxes in Phase 5B.)*

---

## 2. Zone-by-Zone Architectural Breakdown

### Zone 01 — Architectural Entrance (Arrival Threshold)
- **Bounds (Approx.):** `X: [-4.8, -1.6]`, `Z: [+2.4, +4.2]`, framing view diagonally NE toward sunlit living pavilion (`+X, -Z`).
- **Architectural Elements:**
  - Full-height (`2.85m`) **solid walnut pivot entrance door** recessed into a chamfered **honed travertine jamb surround**, echoing Phase 4C `showroom-main-doors-01-walnut-pivot`.
  - Matte **Mineral Limewash Plaster** flanking walls (`Warm Ivory` / `Mineral` neutral albedo).
  - Subtle **shadow-gap baseboard** (`15mm` recessed reveal) and warm grazing cove strip (`2700K` low-intensity linear accent).
- **Camera Protection:** Interior entrance lobby has `>= 1.8m` clearance behind camera stop `01` so FOV framing (`42°`) captures door hardware, stone reveal, and a teasing sightline into Zone 02 without clipping through the South wall.

### Zone 02 — Living Space (Primary Gathering Pavilion)
- **Bounds (Approx.):** `X: [-3.2, +2.6]`, `Z: [-0.8, +2.4]`.
- **Architectural Elements:**
  - Continuous **large-format honed travertine floor** (`1200×1200mm` subtly grooved stone slabs with low-sheen roughness `~0.68–0.78`).
  - **North Curtain Wall / Architectural Windows:** Two tall slim dark-bronze aluminium window bays opening onto soft exterior daylight wash (blurred skybox/backdrop card—no cluttered exterior polygon neighborhood).
  - **Furniture Ensemble:** Restrained low-profile neutral linen sofa anchored on a wide flat-weave rug, paired with a sculptural **travertine plinth coffee table** (`1.4m × 0.85m`) and single asymmetric lounge armchair facing East joinery.
  - Ceiling perimeter includes a stepped plaster **recessed architectural ceiling cove** (`3.00m -> 3.20m`).

### Zone 03 — Dining Transition (North-West Open Zone)
- **Bounds (Approx.):** `X: [-4.8, -0.6]`, `Z: [-3.8, -1.2]`.
- **Architectural Elements:**
  - **Direct Spatial Continuity:** Shares exact travertine flooring, window rhythm, and plaster wall plane with Zone 02, separated only by rug framing and overhead lighting cadence.
  - **Dining Ensemble:** Solid smoked oak rectangular/oval sculptural dining table (`~2.2m`) with clean slender dining chairs + refined matte ceramic vessel centerpiece.
  - **Overhead Feature:** Restrained linear or minimalist organic **architectural pendant luminaire** (`Chandelier` / modern suspended bar) creating vertical focal rhythm against north daylight.

### Zone 04 — Architectural Details (East Wall Feature Joinery & Material Bay)
- **Bounds (Approx.):** `X: [+2.8, +5.4]`, `Z: [-3.4, +1.8]`.
- **Architectural Elements:**
  - **Full-Height Fluted Walnut & Matte Plaster Joinery Wall** incorporating a floating horizontal timber console, integrated open niche shelving with concealed warm LED wash, and subtle bronze shadow trims—tying visually to Showroom **TV cabinets**, **Wardrobes**, and **06 / The Details**.
  - Designed cleanly for tight focal stops (`34°–38°` FOV) inspecting joinery fluting, honed travertine edge bevels, and warm recessed cove lighting—paired in Strategy C with clickable high-resolution material detail close-ups.

---

## 3. Navigation Bounds & Collision Envelope

Even during **Free Exploration**, the camera controller clamps spherical orbit and target translation cleanly inside a safe architectural volume:
- **Camera Center Bounds:** `X in [-4.5, +4.5]`, `Z in [-3.4, +3.4]`, `Y in [0.90m, 2.55m]`.
- **Orbit Distance Clamp:** Minimum `1.4m`, Maximum `6.2m`; polar angle clamped between `55°` (`~0.96 rad`, avoiding ceiling penetration) and `92°` (`~1.60 rad`, keeping floor horizontal plane natural).
- **Target Translation:** Strictly disabled or clamped inside `[ -2.8..+2.8, 0.55..1.65, -2.2..+2.2 ]` so visitors never lose the room or drift behind exterior back-faces.
