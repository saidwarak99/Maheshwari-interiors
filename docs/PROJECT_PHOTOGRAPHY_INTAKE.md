# Project Photography Intake & Publishing Workflow — Maheshwari Interiors

**Status:** Active Guide (Phase 3B Readiness)  
**Staging Directory (Originals Outside Bundle):** `assets-source/client-projects/`  
**Optimized Output Directory:** `public/images/projects/<project-slug>/`

---

## 1. Purpose

Maheshwari Interiors strictly separates verified completed client commissions from conceptual inspiration imagery. Use this intake procedure whenever authentic completed residential, commercial, or office photography is delivered by the client or photographer.

---

## 2. Photography Technical Requirements

| Requirement | Standard |
| --- | --- |
| **Minimum Source Width** | `>= 1920px` (avoid blurry screenshots, compressed WhatsApp forwards, or watermarks) |
| **Primary Aspect Ratio** | Landscape `16:9` or `4:3` for Arrival cover and alternating horizontal/asymmetric Spatial Journey plates |
| **Optional Mobile Crop** | Vertical `4:5` or `3:4` where subject framing benefits (`mobileCoverMediaId`), or clean focal-point calibration on landscape sources |
| **Delivered Formats** | High-resolution uncompressed JPEG/PNG/TIFF in `assets-source/client-projects/<project-slug>/` |
| **Runtime Formats** | Optimized WebP (plus AVIF support via Next Image pipeline) at `480w`, `768w`, `1152w`, and `1600w` |
| **Visual Consistency** | Natural daylight/architectural lighting preferred; realistic textures; avoid oversaturation or stretched perspectives |

---

## 3. Staging & Room Naming Conventions

Organize raw camera exports per project slug inside `assets-source/client-projects/<project-slug>/` using clean room-based filenames:

```text
assets-source/client-projects/
  jubilee-residence/          # example folder name matching project slug
    01-cover-living-wide.jpg
    02-living-detail-oak.jpg
    03-kitchen-island.jpg
    04-master-bedroom.jpg
    05-walkin-wardrobe.jpg
```

---

## 4. Required Metadata & Client Permission Sign-Off

Every project requires explicit client verification before publication. Never guess missing details (`completionYear`, `areaSqFt`, `locationLabel`, `scopeSummary`) — leave unknown fields explicitly as `null`.

Required intake fields:

1. **Confirmed Project Title & Category** (`residential`, `commercial`, or `office`)
2. **Written Client Permission (`clientConfirmed: true`)** and optional approval reference/date (`clientApprovalRef`, `clientApprovedAt`)
3. **Privacy-Safe Location (`locationLabel`)**: Neighbourhood or city only (e.g., `Hyderabad` or `Banjara Hills, Hyderabad`) — never street numbers of private homes
4. **Verified Scope / Completion Year / Area** (optional — omit cleanly if unverified)
5. **Descriptive Alt Text & Optional Captions** per photograph (`imageCaptions`)

---

## 5. Optimization, Registration & Publishing Gate

A project only becomes publicly visible on `/projects`, `/projects/[slug]`, and `sitemap.xml` when **all six** governance flags hold (`isPublicVerifiedProject()` in `src/content/repositories/local.ts`):

1. `verified: true`
2. `published: true`
3. `publicationStatus: "published"`
4. `contentApprovalStatus: "approved"`
5. `sourceProvenance.clientConfirmed: true`
6. `sourceProvenance.verificationState: "verified-client-approved"`

After optimizing assets with Sharp into `public/images/projects/<project-slug>/`, register `MediaAsset` entries in `src/content/data/media.ts`, register the project record in `src/content/data/projects.ts`, record provenance in `docs/content-audit/ASSET_MANIFEST.json`, and run:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```
