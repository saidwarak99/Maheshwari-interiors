# Portfolio Asset Audit & Homepage Replacement Plan — Phase 3A

**Audit Date:** 2026-12-23
**Baseline Commit:** `4ad4823`
**Audit Contact Sheet:** [10-phase-03a-homepage-asset-audit.png](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/content-audit/IMAGE_CONTACT_SHEETS/10-phase-03a-homepage-asset-audit.png)

---

## 1. Extracted Source Media & Staging Directory Status

- **Legacy Assets Extracted from `omcreatives.in` / `omcreative.in`:** **0 images** (`omcreatives.in` DNS `ENOTFOUND`; `omcreative.in` blocked behind `/aes.js` edge anti-bot challenge; local `chrome_devtools` MCP `DevToolsActivePort` ENOENT).
- **Staging Tree Prepared (`assets-source/omcreative/`):** All required category directories are provisioned via `.gitkeep`:
  `projects/`, `living-rooms/`, `bedrooms/`, `kitchens/`, `wardrobes/`, `commercial/`, `offices/`, `studio/`, `materials/`, `unclassified/`, plus `catalogue/` and `editorial/`.
- **SHA-256 Deduplication Audit:**
  - `assets-source/`: `20` archived AI-conceptual raw originals (`12,071,418 B`), **`0` SHA-256 duplicates**.
  - `public/images/`: `80` runtime assets (`3,225,894 B` total binary images, **`0` SHA-256 duplicates**; `2,841,666 B` tracked across Sharp variant manifests).

---

## 2. Step 7 — Homepage Conceptual Imagery Replacement Recommendations

The table below reviews all active homepage visual assets against future authentic client photography. **No approved homepage imagery was altered automatically during Phase 3A.** Replacement requires explicit human approval and resolution-matched originals.

| Homepage Chapter | Active Asset ID & Resolution | Current Role | Phase 3A Recommendation | Criteria for Replacement Photo |
| --- | --- | --- | --- | --- |
| `01 / The Entrance` | `hp-entrance-hero-a` (`1344×756` / `567×756`) | Architectural Threshold Hero | **High-Priority Replace w/ Client Flagship Residence** | Wide horizontal architectural threshold / doorway / arch with central depth (`>= 1920px` wide) + clean 3:4 portrait crop |
| `02 / The Philosophy` | `hp-philosophy-01` (`1152×864`) | Warm spatial dining threshold | **Replace w/ Completed Residential Space** | Warm natural daylight interior showing spatial transition (`>= 1200px`) + room for future second portrait companion |
| `03 / The Gallery` | `hp-gallery-01`..`05` (`1152×864` + mobile `576×768`) | Five conceptual studies | **Replace progressively as verified projects arrive (1 study per real project)** | Landscape 4:3 (`>= 1344px` wide) across distinct residential, kitchen, bedroom, workspace & dining spaces |
| `04 / The Rooms` | `hp-rooms-living`..`wardrobes` (`1152×864`) | Six curated typology directions | **Retain conceptual directions OR swap category-by-category once authentic room photography clears** | High-res landscape & portrait framing avoiding cluttered props |
| `05 / The Atelier` | `hp-atelier-teaser` (`1344×756`) | 3D Isometric Spatial Teaser | **Retain conceptual 3D visual** | Replace only with verified Living Studio 3D scene render during Phase 5 |
| `06 / The Details` | `hp-details-stone`..`finishes` (`1152×864` & `864×1152`) | Material Journal macro textures | **Keep conceptual macro studies OR swap if real client stone/joinery workshop shots exist** | Uncluttered directional-light macro photography matching stone (`4:3`), joinery (`3:4`), fabrics (`4:3`), hardware (`4:3`) |
| `07 / The Studio` | `hp-studio-worktable` (`1152×864`) | Studio worktable & material sample spread | **High-Priority Replace w/ Authentic Studio Photo** | Consented authentic photograph of Hyderabad studio table / drafting setup without unconsented individuals |
| `08 / Your Space` | `hp-your-space-closing` (`1344×756` & `512×640`) | Closing twilight sanctuary | **Replace w/ Completed Evening Architectural Interior** | Warm twilight glazing & serene seating (`16:9` desktop `>= 1600px`, `4:5` mobile framing without heavy ceiling) |
