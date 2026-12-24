# Catalogue Asset Audit & Gap Report — Phase 4A

**Audit Date:** 2026-12-24  
**Project:** Maheshwari Interiors  
**Audited Manifest & Directories:** `src/content/data/media.ts`, `docs/content-audit/ASSET_MANIFEST.json`, `public/images/`  
**Governance Status:** Zero new images generated in Phase 4A; zero unverified client claims; every existing showroom image retains explicit conceptual provenance (`ai-conceptual-placeholder`).

---

## 1. Existing Inventory Audit by Collection

| # | Collection | ID (`slug`) | Reusable Existing Conceptual Assets (`MediaAsset.id`) | Used Elsewhere? | Mobile Variant Ready? | Coverage Status |
| --- | --- | --- | --- | --- | --- | --- |
| **1** | **Living spaces** | `room-living-rooms` (`living-rooms`) | `media-room-living-rooms` (`gallery-01-living-pavilion-1152w.webp`), `media-gallery-03-courtyard` (`gallery-03-courtyard-villa-1152w.webp`), `media-hero-b-perspective`, `media-philosophy-01` | Gallery 01, Rooms 01, Philosophy (`gallery-03-courtyard` currently spare) | Only `media-hero-b-perspective` has `567w` mobile crop; `gallery-01` and `gallery-03-courtyard` use 480w/768w/1152w landscape | **Conceptual Ready** (lacks real client photos) |
| **2** | **Main doors** | `room-entrance-doors` (`entrance-doors`) | *None dedicated.* (`media-hero-a-threshold` & `media-hero-c-light-material` show plaster archways/interior doorways, not custom main entrance doors) | Entrance Hero | No | **Missing Photography** (`coverMediaId: null`) |
| **3** | **Profile lighting** | `room-architectural-lighting` (`architectural-lighting`) | `media-gallery-04-suite` (`gallery-04-calm-suite-1152w.webp`), `media-detail-plinth-lighting` (`detail-recessed-plinth-lighting.webp` `640×480` derived crop) | `gallery-04-suite` is currently spare on homepage | No dedicated mobile crop | **Partial Conceptual** (needs dedicated linear LED cove / wall profile photography) |
| **4** | **Glass profiles** | `room-glass-profiles` (`glass-profiles`) | `media-gallery-05-lounge` (`gallery-05-hospitality-lounge-1152w.webp`), `media-detail-fluted-glass` (`detail-fluted-bronze-glass.webp` `380×506` crop), `media-gallery-04-workspace` | `gallery-05-lounge` is spare; `gallery-04-workspace` used in Gallery 04 & Rooms 05 | No dedicated high-res vertical crop (`380w` crop too small for primary hero) | **Partial Conceptual** (needs full-res bronze fluted partition & sliding profile imagery) |
| **5** | **Modular kitchens** | `room-modular-kitchens` (`modular-kitchens`) | `media-room-modular-kitchens` (`gallery-02-monolith-kitchen-1152w.webp`) | Homepage Gallery 02 & Rooms 02 | 480w/768w/1152w landscape only (no dedicated portrait mobile crop) | **Conceptual Ready** (1 study only; lacks L-shaped/parallel variants) |
| **6** | **Home theatres** | `room-home-theatres` (`home-theatres`) | *None.* | N/A | No | **Missing Photography** (`coverMediaId: null`) |
| **7** | **TV cabinets** | `room-tv-units` (`tv-units`) | *None dedicated.* (`media-room-living-rooms` has a distant background console only) | N/A | No | **Missing Photography** (`coverMediaId: null`) |
| **8** | **Wardrobe designs** | `room-wardrobes` (`wardrobes`) | `media-room-walkin-wardrobe` (`room-06-walkin-wardrobe-1152w.webp`), `material-02-timber-joinery` (`864×1152`) | Homepage Rooms 06 & Details 02 | Yes (`room-06-walkin-wardrobe-mobile-576w.webp`) | **Conceptual Ready** (needs sliding/hinged shutter variations) |

---

## 2. Exact Asset Generation / Photography Intake Brief for Next Phase (Phase 4B)

Before implementing the full Phase 4B showroom gallery grid across all 8 collections, the following targeted assets should be sourced (either authentic client photography via `docs/PROJECT_PHOTOGRAPHY_INTAKE.md` or explicitly approved conceptual imagery):

1. **Main doors (`room-entrance-doors`):**
   - *Priority 1 (Required):* 1–2 landscape `4:3` architectural compositions (`>= 1344×1008`) showing solid teak or smoked oak double/pivot main entrance door with understated bronze pull hardware, stone threshold jamb, and soft daylight.
2. **Home theatres (`room-home-theatres`):**
   - *Priority 1 (Required):* 1–2 landscape `4:3` dark Architectural Ink (`#151513`) acoustic lounge photographs showing fabric acoustic wall panels, recessed linear step lighting, low-glare cinema screen integration, and tiered deep linen seating.
3. **TV cabinets (`room-tv-units`):**
   - *Priority 1 (Required):* 1–2 landscape `4:3` architectural compositions focused cleanly on a low-slung floating walnut/travertine media unit with fluted paneling, concealed cable management, and warm backlight cove.
4. **Profile lighting (`room-architectural-lighting`):**
   - *Priority 2 (Recommended):* 1 full-resolution (`1152×864+`) conceptual or client photograph focused on architectural recessed magnetic tracks, ceiling cove strips, and staircase handrail LED washes (replacing reliance on the `640×480` cropped plinth derivative).
5. **Glass profiles (`room-glass-profiles`):**
   - *Priority 2 (Recommended):* 1 full-resolution (`1152×864+`) sliding slim-aluminium fluted or smoke-tinted glass partition separating living and dining or kitchen zones (supplementing the `380×506` crop).
6. **Additional Diversity in Modular Kitchens & Wardrobe Designs:**
   - *Priority 3 (Optional Enhancement):* 1 L-shaped warm ivory/oak kitchen study and 1 sliding tinted-glass wardrobe study so collections display multiple distinct spatial interpretations.
7. **Mobile Crops (`576×720` or `4:5` vertical derivatives):**
   - Generate non-destructive responsive mobile variants where wide `4:3` showroom hero crops center off-subject on narrow viewports (`360px`–`430px`).

---

## 3. Compliance Confirmation

- Every existing showroom image currently in `DESIGNS_DATA` carries `provenance: "conceptual-placeholder"`, `referenceClassification: "conceptual-study"`, and `verified: false`.
- Zero authentic client project claims, unverified prices, material product SKUs, or unapproved external photographs are present anywhere in the catalogue.
