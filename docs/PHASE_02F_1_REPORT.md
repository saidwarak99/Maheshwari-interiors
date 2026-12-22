# MAHESHWARI INTERIOR WORKS — PHASE 2F.1 REPORT
## Architectural Asset Correction & Final Cinematic Refinement

**Baseline Commit:** `510775e feat: refine responsive cinematic motion and implement atelier chapter`  
**Phase Status:** Verified cleanly across lint, types, Vitest, production build, and multi-viewport headless Chrome CDP  
**Testing Environment Note:** Browser QA ran against the local production server (`npm.cmd run start`) in headless Google Chrome via Chrome DevTools Protocol (CDP) emulation; physical handheld hardware was not tested.

---

## 1. Changes Implemented

1. **Four Bespoke Conceptual Assets Generated, Inspected, and Processed:**
   - **Asset A — Spaces to Think (Workspace):** Warm solid oak desk, ergonomic sculpted chair, integrated tall oak shelving, dark bronze glass partition, indoor greenery, soft natural daylight.
   - **Asset B — The Art of Gathering (Dining):** Solid walnut dining table, 6 cream bouclé/dark-timber dining chairs, minimalist linear warm pendant light, limewash plaster walls, honed travertine floor.
   - **Asset C — A Softer Retreat (Sage Bedroom):** Muted sage (`#77796B` palette) matte mineral plaster wall, natural walnut headboard with indirect cove lighting, layered ivory and sage linen bedding, minimalist bedside tables.
   - **Asset D — Wardrobes & Storage (Walk-in Wardrobe):** Floor-to-ceiling smoked oak and walnut cabinetry, tailored hanging rails, dark bronze fluted glass storage with warm recessed LED niche lighting, honed limestone central island.
   - Processed into `480w`, `768w`, `1152w`, and `mobile-576w` (3:4 portrait) `.webp` derivatives via `sharp` without upscaling; raw originals preserved in `assets-source/omcreative/` (gitignored per `.gitignore`), updated in `src/content/data/media.ts`, `src/content/data/homepageAssets.ts`, `src/content/data/gallery.ts`, `src/content/data/rooms.ts`, and `docs/content-audit/ASSET_MANIFEST.json`.
   - Generated review contact sheet at `docs/content-audit/IMAGE_CONTACT_SHEETS/07-phase-02f1-replacement-assets.png`.

2. **Mobile Hero Spacing Refinement (`ArchitecturalThresholdHero.tsx`):**
   - Tightened mobile scroll runway slightly (`h-[134svh]`), adjusted portrait frame cap (`max-h-[47svh]`) and compact support stack (`space-y-1.5`), and scaled/translated the expanding portal smoothly (`scale: 1.34, yPercent: 20`) while keeping `"Beyond spaces."` (`yRatio: 0.52`) and `"Into living."` (`yRatio: 0.61`) centered inside the expanded travertine arch without layout height collapse or blank ivory veils.

3. **Gallery Entrance Spacing & Customer-Facing Copy (`GallerySection.tsx`, `gallery.ts`, `rooms.ts`, `atelier.ts`):**
   - Reduced desktop initial Gallery separation cleanly (`intro` `lg:pb-4` + `stage` `lg:pt-5 lg:min-h-[calc(100svh-80px)]`, with pinned trigger `start: "top 80px"` preserving exact fixed header clearance).
   - Updated customer-facing phrasing across Gallery/Rooms/Atelier: `"Discover your style"`, `"Scroll to explore"`, `"Spaces for everyday living"`, `"Beautiful spaces for everyday living."`, `"Explore our curated interior concepts for inspiration."`, `"Conceptual interior study — presented for design inspiration."`, and removed `"subsequent phase"` wording from `atelier.ts`.

---

## 2. Before / After Comparison

| Metric / Area | Before (Phase 2F `510775e`) | After (Phase 2F.1) |
|---|---|---|
| **Mobile Hero Remaining Dark Band** (`390×844` transition seam) | ~`200px` dark `#151513` space below expanded frame | **`68px`** balanced bottom margin across all 30px samples (`scrollY = 287..1187`) |
| **Gallery Heading-to-Control Gap** (`1440×900` desktop) | `101px` (`introPaddingBottom: 24px`, `stagePaddingTop: 86px`) | **`27px`** (`introPaddingBottom: 16px`, `stagePaddingTop: 20px`, `pin start: "top 80px"`) |
| **Gallery Study 03 (Bedroom)** | Neutral beige wall (`gallery-04-calm-suite`) | Dedicated muted-sage mineral wall suite (`gallery-03-sage-bedroom`) |
| **Gallery Study 04 & Rooms 05 (Workspace)** | Outdoor colonnade courtyard (`gallery-03-courtyard-villa`) | Dedicated contemporary home office (`gallery-04-workspace`) |
| **Gallery Study 05 & Rooms 04 (Dining)** | Lounge seating (`gallery-05-hospitality-lounge`) / Philosophy dining reuse | Dedicated 6-seat walnut dining room + linear pendant (`gallery-05-dining`) |
| **Rooms 06 (Wardrobes & Storage)** | Living room millwork corner (`your-space-twilight-sanctuary`) | Dedicated bespoke walk-in wardrobe (`room-06-walkin-wardrobe`) |
| **ESLint (`RoomPreview.tsx`)** | Clean | `next/image` component used with responsive `sizes`, **0 errors, 0 warnings** |

---

## 3. Generated Asset Inventory, Sizes & Provenance

All four additions carry `mediaKind: "conceptual-reference"`, `provenance: "ai-conceptual-placeholder"`, `replacementStatus: "temporary-awaiting-client-photography"`, and `isTemporary: true`.

| Asset | Raw Archive (`assets-source/omcreative/...`) | Orig Size & Dimensions | Optimized Variants (`public/images/catalogue/`) | Derivative Bytes |
|---|---|---|---|---|
| **Asset A** Workspace | `projects/gallery-04-workspace.jpg` (`sha256: af80559d...`) | 621,360 B (`1152×864`) | `gallery-04-workspace-{480w,768w,1152w,mobile-576w}.webp` | 22,464 / 45,344 / 87,760 / 38,224 B |
| **Asset B** Dining | `projects/gallery-05-dining.jpg` (`sha256: d46ca157...`) | 553,348 B (`1152×864`) | `gallery-05-dining-{480w,768w,1152w,mobile-576w}.webp` | 14,610 / 29,166 / 59,228 / 27,140 B |
| **Asset C** Sage Bedroom | `projects/gallery-03-sage-bedroom.jpg` (`sha256: 96095fd4...`) | 601,245 B (`1152×864`) | `gallery-03-sage-bedroom-{480w,768w,1152w,mobile-576w}.webp` | 16,738 / 39,122 / 81,792 / 40,754 B |
| **Asset D** Walk-in Wardrobe | `catalogue/room-06-walkin-wardrobe.jpg` (`sha256: 25b410c9...`) | 653,058 B (`1152×864`) | `room-06-walkin-wardrobe-{480w,768w,1152w,mobile-576w}.webp` | 22,144 / 48,344 / 102,236 / 44,272 B |

---

## 4. Technical & Browser Verification Results (Observed After Final Code Edit)

### Automated Checks
- `npm.cmd run lint` (`eslint`) — **Passed (0 errors, 0 warnings)**
- `npm.cmd run typecheck` (`tsc --noEmit`) — **Passed (0 errors)**
- `npm.cmd test` (`vitest run`) — **Passed (7 test files, 26 tests passed)**
- `npm.cmd run build` (`next build`) — **Passed (18 routes compiled cleanly)**

### Browser QA (`next start` + Headless Chrome CDP across 8 Viewports)
- **Viewports Tested (`360×800`, `390×844`, `430×932`, `768×1024`, `1024×768`, `1280×720`, `1440×900`, `1920×1080`):** `0` horizontal overflow (`scrollWidth <= innerWidth`), `0` eager broken images, `5` fonts loaded, `0` console errors, `0` page errors, `0` failed network requests, `no3dInitialRequests: true`.
- **Desktop Checks (`1440×900`):** Hero initial/expanded/Philosophy continuity verified; Gallery entrance spacing (`gapHeadingToControlBarPx: 27`), Sage Bedroom (`03 / 05`), Workspace (`04 / 05`), Dining (`05 / 05`), and reverse scroll (`01 / 05`) verified; all 6 Rooms (`naturalWidth: 806` via `next/image`), `ArrowDown` keyboard tab switching (`"Where function meets form."`), and Atelier portal expansion verified.
- **Mobile Checks (`390×844`):** Closely spaced sampling (`30px` steps from `scrollY = 287` to `1187`) measured uniform **`68px` remaining dark margin** (`darkGapPx: 68`) between the expanded hero bottom edge (`imgBottom`) and Philosophy top (`philTop`); native Gallery swipe reached `04 / 05` Workspace & `05 / 05` Dining cleanly; Wardrobe room selection (`"Everything in its place."`, `imgLoaded: true`) and mobile Atelier portal expansion verified cleanly.
- **Reduced Motion:** Verified `heroImgVisible: true` and `galleryStatic: true` under `prefers-reduced-motion: reduce`.

---

## 5. Visual Evidence (`docs/screenshots/phase-02f-1/` & Contact Sheet)

- **Replacement Assets Contact Sheet:** `docs/content-audit/IMAGE_CONTACT_SHEETS/07-phase-02f1-replacement-assets.png`
- **Screenshots (`docs/screenshots/phase-02f-1/`):**
  1. `01-desktop-hero-initial.png`
  2. `02-desktop-hero-expanded.png`
  3. `03-desktop-hero-to-philosophy.png`
  4. `04-mobile-hero-initial.png`
  5. `05-mobile-hero-expanded.png`
  6. `06-mobile-hero-to-philosophy.png`
  7. `07-desktop-gallery-entrance.png`
  8. `08-gallery-sage-bedroom.png`
  9. `09-gallery-workspace.png`
  10. `10-gallery-dining.png`
  11. `11-mobile-gallery-workspace.png`
  12. `12-mobile-gallery-dining.png`
  13. `13-desktop-rooms-wardrobe.png`
  14. `14-mobile-rooms-wardrobe.png`
  15. `15-desktop-atelier-expanded.png`
  16. `16-mobile-atelier-expanded.png`

---

## 6. Decisions Made & Remaining Limitations

- **Independent Implementation Decisions:**
  - Retained previous alternate concepts (`media-gallery-03-courtyard`, `media-gallery-04-suite`, `media-gallery-05-lounge`) in `MEDIA_ASSETS` and `ASSET_MANIFEST.json` (marked clearly as alternate concepts rather than used by Gallery/Rooms) so `asset-integrity.test.ts` continues validating every asset on disk cleanly without orphaned files.
  - Switched `GallerySection` desktop pin from `start: "top top"` (`lg:pt-[86px]`) to `start: "top 80px"` (`lg:pt-5 lg:min-h-[calc(100svh-80px)]`) so tightening initial heading-to-control separation preserves clean header clearance when pinned.
  - Switched `RoomPreview.tsx` back to `next/image` inside the 4:3 frame (instead of a 3:4 portrait override inside a 4:3 container) so mobile viewports never crop furniture silhouettes vertically while serving responsive WebP widths.
- **Remaining Limitations:** Physical mobile hardware testing and continuous MP4/WebM recording were not performed in this environment; real client project photography and unverified client contact fields (`email`, `officeAddress`, `whatsapp`, `googleMapsUrl`, socials, `founderName`) remain withheld awaiting client sign-off.
