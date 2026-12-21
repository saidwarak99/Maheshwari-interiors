# Brand Asset Manifest — Maheshwari Interior Works

This manifest documents every brand asset prepared during Phase 1 from the approved master logo (`logo/Maheshwari Interior Works Logo.png`).

> [!IMPORTANT]
> **Vector (SVG) Limitation Notice:** No native vector master (`.svg`, `.ai`, `.eps`) was provided in the repository, and no vector-tracing tool (`inkscape`/`potrace`) is installed. In accordance with Phase 1 rules prohibiting fake raster-embedded SVGs or arbitrary logo redesigns, true vector SVGs were **not** fabricated. High-resolution, cleanly anti-aliased transparent PNGs and multi-resolution ICO/PNG icons are used temporarily until the designer supplies an original vector master.

## Approved Source Asset

| ID | File Path | Format | Dimensions | Color Profile | Status | Intended Usage |
| --- | --- | --- | --- | --- | --- | --- |
| `miw-source-master` | `logo/Maheshwari Interior Works Logo.png` | PNG (24-bit RGB) | `1536 × 1024` | Warm ivory `#F9F4EE` bg, dark ink + warm taupe | Approved, untouched | Original client-approved source file |
| `miw-brand-original` | `brand/original/maheshwari-interior-works-logo.png` | PNG (24-bit RGB) | `1536 × 1024` | Identical copy of source | Preserved copy | Archival brand master inside `brand/` |

## Prepared Derivative Assets

| ID | Brand Export Path | Public / App Path | Format | Dimensions | Intended Usage |
| --- | --- | --- | --- | --- | --- |
| `miw-logo-transparent` | `brand/exports/miw-logo-transparent.png` | `public/brand/miw-logo-transparent.png` | PNG (32-bit RGBA) | `1221 × 631` | Stacked logo with original colors preserved on transparent background |
| `miw-logo-dark` | `brand/exports/miw-logo-dark.png` | `public/brand/miw-logo-dark.png` | PNG (32-bit RGBA) | `1221 × 631` | Stacked full lockup for light backgrounds (`#F5F3EE`, `#DDD8CF`) |
| `miw-logo-light` | `brand/exports/miw-logo-light.png` | `public/brand/miw-logo-light.png` | PNG (32-bit RGBA) | `1221 × 631` | Stacked full lockup for dark backgrounds (`#151513`, `#35332F`) |
| `miw-logo-horizontal-dark` | `brand/exports/miw-logo-horizontal-dark.png` | `public/brand/miw-logo-horizontal-dark.png` | PNG (32-bit RGBA) | `999 × 180` | Primary horizontal navigation lockup on light headers |
| `miw-logo-horizontal-light` | `brand/exports/miw-logo-horizontal-light.png` | `public/brand/miw-logo-horizontal-light.png` | PNG (32-bit RGBA) | `999 × 180` | Primary horizontal navigation lockup on dark headers / menu overlay |
| `miw-monogram-dark` | `brand/exports/miw-monogram-dark.png` | `public/brand/miw-monogram-dark.png` | PNG (32-bit RGBA) | `512 × 512` | Standalone architectural M doorway monogram on light backgrounds |
| `miw-monogram-light` | `brand/exports/miw-monogram-light.png` | `public/brand/miw-monogram-light.png` | PNG (32-bit RGBA) | `512 × 512` | Standalone architectural M doorway monogram on dark backgrounds |
| `miw-favicon-ico` | `brand/exports/favicon.ico` | `src/app/favicon.ico` | ICO (PNG-backed 16/32/48) | `16×16`, `32×32`, `48×48` | Browser tab favicon on `#F5F3EE` Warm Ivory tile |
| `miw-favicon-32` | `brand/exports/favicon-32x32.png` | `public/favicon-32x32.png` | PNG (32-bit RGBA) | `32 × 32` | Standard PNG browser icon fallback |
| `miw-favicon-48` | `brand/exports/favicon-48x48.png` | `public/favicon-48x48.png` | PNG (32-bit RGBA) | `48 × 48` | High-density PNG browser icon fallback |
| `miw-apple-touch-icon` | `brand/exports/apple-touch-icon.png` | `src/app/apple-icon.png` | PNG (32-bit RGBA) | `180 × 180` | iOS/iPadOS home screen touch icon on `#F5F3EE` Warm Ivory tile |
| `miw-icon-512` | `brand/exports/icon-512.png` | `public/brand/icon-512.png` | PNG (32-bit RGBA) | `512 × 512` | High-resolution app/manifest monogram tile on `#F5F3EE` |

## Pending Client / Designer Deliverables

- **True Vector Master (`.svg` / `.ai` / `.eps`)** for the architectural `M` doorway monogram, `MAHESHWARI` wordmark, and `INTERIOR WORKS` lockup so optimized resolution-independent SVGs can replace the temporary PNG marks.
