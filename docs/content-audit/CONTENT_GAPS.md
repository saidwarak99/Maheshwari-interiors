# Content & Media Gaps — Phase 1.5 Audit

**Date:** 2026-12-22  
**Source Site:** `https://omcreative.in/` (blocked by host `/aes.js` anti-bot challenge)

---

## 1. Critical Blockers for Phase 2 (Cinematic Homepage)

| Gap ID | Missing Item | Needed For | Current Status |
| --- | --- | --- | --- |
| `GAP-MEDIA-01` | Architectural Threshold Hero photography (landscape desktop + portrait mobile crop, high-res) | Phase 2 Chapter 01 (Entrance) | **Missing** — 0 photos collected due to `/aes.js` gate |
| `GAP-MEDIA-02` | 3–5 completed real projects (6–12 photos each, room labels, project titles, approved descriptions) | Phase 2 Gallery & Phase 3 Portfolio | **Missing** |
| `GAP-MEDIA-03` | Material & joinery close-up photography (stone, veneer, plaster, hardware) | Phase 2 Chapter 06 (Details) | **Missing** |
| `GAP-MEDIA-04` | Studio / team / founder photography (with explicit consent) | Phase 2 Chapter 07 (Studio) & `/studio` | **Missing** |
| `GAP-MEDIA-05` | OpenGraph / social sharing photograph (`1200 × 630`) | Metadata & share previews | **Missing** |

## 2. Business & Copy Verification Gaps

| Gap ID | Missing Item | Required Before | Notes |
| --- | --- | --- | --- |
| `GAP-BIZ-01` | Verified phone number, WhatsApp Business number, email address, studio street address & hours | Phase 6 (`/contact`, `/consultation`) & Footer | Never fabricate; leave `null` until verified |
| `GAP-BIZ-02` | Official social media URLs (Instagram, etc.) | Footer & metadata | Empty array `[]` in `src/content/data/business.ts` |
| `GAP-BIZ-03` | Founder / leadership names, years of practice, factual company history | Phase 2 Studio teaser & `/studio` | Blocked from legacy site |
| `GAP-BIZ-04` | Confirmed service list & exact deliverables | `/services` & `/services/[slug]` | 6 provisional categories awaiting approval |
| `GAP-BIZ-05` | Authentic client testimonials & approval on old-brand wording | Trust elements | Do not alter authentic quotes automatically |

## 3. Catalogue & Living Studio Gaps

| Gap ID | Missing Item | Required Before | Notes |
| --- | --- | --- | --- |
| `GAP-CAT-01` | Licensed editorial / concept room images with provenance & license metadata | Phase 4 (`/designs`) | Separated strictly from real completed projects |
| `GAP-3D-01` | Coherent licensed GLB 3D scene + static architectural still fallback | Phase 5 (`/living-studio`) | Could not inspect legacy site for existing 3D renders/floor plans |
