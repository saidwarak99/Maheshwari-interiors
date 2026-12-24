# Catalogue Asset Audit & Gap Report — Phase 4C

**Audit Date:** 2026-12-24  
**Project:** Maheshwari Interiors  
**Audited Manifest & Directories:** `src/content/data/media.ts`, `src/content/data/taxonomy.ts`, `src/content/data/designs.ts`, `docs/content-audit/ASSET_MANIFEST.json`, `public/images/catalogue/`  
**Governance Status:** Six bespoke conceptual assets generated via `image-generator` (inspected individually and archived in `assets-source/showroom/`); two spare verified conceptual architectural assets repurposed for Lighting and Glass collections; zero fabricated client projects or unverified photography.

---

## 1. Current Inventory Audit by Collection (14 Conceptual Studies Total)

| # | Collection | ID (`slug`) | Active Conceptual Studies | Assigned Primary Media (`MediaAsset.id`) | Mobile Crop Ready? | Coverage Status |
| --- | --- | --- | --- | --- | --- | --- |
| **1** | **Living spaces** | `room-living-rooms` (`living-rooms`) | **2 Studies** (`01` Ivory & Honed Travertine Living, `02` Courtyard Timber Living) | `media-room-living-rooms`, `media-gallery-03-courtyard` | Responsive WebP (`480w`, `768w`, `1152w`) | **Conceptual Ready** (lacks client photography) |
| **2** | **Main doors** | `room-entrance-doors` (`entrance-doors`) | **2 Studies** (`01` Sculptural Walnut Pivot Entrance, `02` Fluted Oak & Bronze Entrance) | `media-door-01-walnut-pivot`, `media-door-02-fluted-oak` *(Phase 4C New)* | Yes (`576×720` mobile crops generated) | **Conceptual Ready** (dedicated bespoke assets) |
| **3** | **Profile lighting** | `room-architectural-lighting` (`architectural-lighting`) | **2 Studies** (`01` Indirect Suite Wash & Reading Cove, `02` Recessed Ceiling Cove & Arch Wash) | `media-gallery-04-suite`, `media-hero-b-perspective` *(repurposed conceptual interior studies)* | `media-hero-b-perspective` has `567w` mobile crop; `gallery-04` has `480w/768w/1152w` | **Conceptual Ready (1 Architectural Joinery Gap)** |
| **4** | **Glass profiles** | `room-glass-profiles` (`glass-profiles`) | **2 Studies** (`01` Bronze-Framed Architectural Glass Arch, `02` Acoustic Glazed Studio Partition) | `media-gallery-05-lounge`, `media-gallery-04-workspace` *(repurposed conceptual studies)* | Responsive WebP (`480w`, `768w`, `1152w`) | **Conceptual Ready** (distinct high-res spatial assets) |
| **5** | **Modular kitchens** | `room-modular-kitchens` (`modular-kitchens`) | **1 Study** (`01` Smoked Oak & Mineral Kitchen) | `media-room-modular-kitchens` | Responsive WebP (`480w`, `768w`, `1152w`) | **1 Study Active (Second Kitchen Gap)** |
| **6** | **Home theatres** | `room-home-theatres` (`home-theatres`) | **2 Studies** (`01` Dark Walnut Acoustic Cinema, `02` Charcoal Architectural Media Lounge) | `media-theatre-01-walnut-cinema`, `media-theatre-02-charcoal-lounge` *(Phase 4C New)* | Yes (`576×720` mobile crops generated) | **Conceptual Ready** (dedicated bespoke assets) |
| **7** | **TV cabinets** | `room-tv-units` (`tv-units`) | **2 Studies** (`01` Floating Smoked Oak TV Cabinet, `02` Ivory Plaster & Walnut Entertainment Wall) | `media-tv-01-smoked-oak`, `media-tv-02-ivory-walnut` *(Phase 4C New)* | Yes (`576×720` mobile crops generated) | **Conceptual Ready** (dedicated bespoke assets) |
| **8** | **Wardrobe designs** | `room-wardrobes` (`wardrobes`) | **1 Study** (`01` Illuminated Walk-In Wardrobe) | `media-room-walkin-wardrobe` | Yes (`576×720` mobile crop) | **1 Study Active (Second Wardrobe Gap)** |

---

## 2. Resolved Priority Gaps in Phase 4C

The three previously empty collections now carry two dedicated, non-duplicated conceptual studies each (`1152×864` landscape + `576×720` mobile crop + WebP breakpoints):

1. **Main doors (`room-entrance-doors`):** `showroom-main-doors-01-walnut-pivot` + `showroom-main-doors-02-fluted-oak`.
2. **Home theatres (`room-home-theatres`):** `showroom-home-theatres-01-walnut-cinema` + `showroom-home-theatres-02-charcoal-lounge`.
3. **TV cabinets (`room-tv-units`):** `showroom-tv-cabinets-01-smoked-oak` + `showroom-tv-cabinets-02-ivory-walnut`.

All 8 collections now carry `assetCoverage: "conceptual-ready"` and visible architectural photography in the Collection Navigator (`0` missing-asset placeholder cards).

---

## 3. Remaining Genuine Asset Gaps (Due to Image-Generation Quota/Capacity Limit)

During Phase 4C generation, the underlying image-generation backend (`gemini-nano-banana-3`) returned transient HTTP 503 ("No capacity available") responses on the remaining three conceptual asset requests. Rather than duplicating existing photos or fabricating placeholders, those slots remain honestly open:

1. **Modular kitchens — Second Study (`modular-kitchens` 02):**
   - *Intended direction:* L-shaped warm white oak and honed limestone kitchen with integrated pocket cabinetry and soft morning daylight.
2. **Wardrobe designs — Second Study (`wardrobes` 02):**
   - *Intended direction:* Full-height sliding bronze tinted-glass wardrobe system with warm linear internal illumination and brushed bronze channels.
3. **Profile lighting — Dedicated Joinery Detail Study (`architectural-lighting` upgrade):**
   - *Intended direction:* Close architectural interior study highlighting custom aluminium LED joinery channels along ceiling coves, walnut shelving, or staircase treads (would upgrade `02 Recessed Ceiling Cove & Arch Wash` from a wide architectural perspective to a dedicated profile-lighting study).

---

## 4. Compliance Confirmation

- Every asset in `DESIGNS_DATA` retains `provenance: "conceptual-placeholder"`, `referenceClassification: "conceptual-study"`, and `verified: false`.
- Zero authentic client projects, fabricated dimensions/prices, or unauthorized external scrapes exist anywhere in the codebase or asset folders.
