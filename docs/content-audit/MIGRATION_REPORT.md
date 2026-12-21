# Migration & Media Preparation Report — Phase 1.5

**Date:** 2026-12-22  
**Source Site:** `https://omcreative.in/`  
**Target Brand:** Maheshwari Interior Works

---

## 1. Source Access & Discovery Summary

An automated discovery pass (`crawl-omcreative.mjs`) probed `https://omcreative.in/`, `https://www.omcreative.in/`, `http://omcreative.in/`, `robots.txt`, `wp-sitemap.xml`, `sitemap.xml`, `sitemap_index.xml`, and public WordPress REST API endpoints (`/wp-json/wp/v2/{types,pages,posts,media}`).

- **`robots.txt` (`200 OK`, `22,098` bytes):** Confirmed the legacy site runs WordPress on InfinityFree/Epizy (`epiz_34073856`) with `google-site-kit` installed and declares `Sitemap: https://omcreative.in/wp-sitemap.xml`.
- **Anti-Bot Gate on All Content & Media Endpoints:** Every HTML, sitemap, and `wp-json` URL returned an `840–872` byte OpenResty response containing `/aes.js` (`slowAES.decrypt` setting `__test=` cookie and redirecting to `?i=1`). `curl.exe` encountered `schannel: server closed abruptly (missing close_notify)`.
- **Respecting Guidelines:** Per Phase 1.5 rules (*"Respect access restrictions. Do not bypass authentication, CAPTCHAs or access controls"*), no attempt was made to compute or bypass the anti-bot gate.

## 2. Image Discovery, Optimization & Contact Sheets

- **Images Discovered / Collected / Deduplicated / Optimized:** `0` / `0` / `0` / `0`.
- **Staging & Runtime Directories Prepared:**
  - `assets-source/omcreative/{projects,services,studio,materials,unclassified}` (raw originals ignored in `.gitignore` to keep Git clean)
  - `public/images/{projects,catalogue,services,studio,materials,editorial}`
  - `docs/content-audit/IMAGE_CONTACT_SHEETS/`
- Once raw image files or a WordPress `uploads` archive are placed in `assets-source/omcreative/`, SHA-256 deduplication, Sharp WebP/AVIF multi-size optimization, and visual contact sheet generation can run immediately without changing architecture.

## 3. Homepage Asset Selection (8 Chapters) & Hero Shortlist

| Chapter | Visual Requirement | Current Status |
| --- | --- | --- |
| 01. Entrance (Architectural Threshold Hero) | Strong architectural depth, doorway/arch framing, clear focal point, high-res desktop landscape + mobile portrait crops | **Gap Reported** — `0` source images available to shortlist (`Strongest` + `2 alternatives` pending source media delivery) |
| 02. Philosophy | Restrained interior composition supporting line-mask reading | **Gap Reported** |
| 03. Gallery | 3–5 completed real projects (landscape/editorial frames) | **Gap Reported** |
| 04. Rooms | Room-specific vignettes (living, kitchen, bedroom, office) | **Gap Reported** |
| 05. Atelier | Architectural portal still / Living Studio preview | **Gap Reported** |
| 06. Details | High-resolution material, stone, veneer & joinery close-ups | **Gap Reported** |
| 07. Studio | Consented studio / team / process imagery | **Gap Reported** |
| 08. Your Space | Calm closing consultation visual | **Gap Reported** |

## 4. Living Studio Preparation

- Could not inspect `https://omcreative.in/` pages for existing 3D renders, floor plans, or architectural visualizations due to the `/aes.js` gate.
- `src/content/data/services.ts` preserves the Phase 1 `LIVING_STUDIO_SCENES` typed contract with `assetIds: []` and `status: "placeholder-dev"`. No Three.js dependencies were installed and no photographs are assumed convertible into 3D geometry.
