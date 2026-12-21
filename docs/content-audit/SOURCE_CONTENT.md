# Source Content Audit — `https://omcreative.in/`

**Extraction Attempt Date:** 2026-12-22  
**Target Source:** `https://omcreative.in/` (and `www.omcreative.in`)  
**Access Status:** Blocked by host anti-bot JavaScript cookie challenge (`/aes.js` `slowAES.decrypt` -> `?i=1`) on all HTML, sitemap, and `wp-json` endpoints.

---

## Verified Technical Observations Only

| Field | Source URL | Observed Value | Verification Status | Client Confirmation Required |
| --- | --- | --- | --- | --- |
| Authorized Legacy Domain | User / Phase 1.5 brief | `https://omcreative.in/` | Confirmed by client brief | No |
| New Target Brand Name | Phase 1 & 1.5 brief | `Maheshwari Interior Works` | Verified | No |
| Legacy CMS Platform | `https://omcreative.in/robots.txt` | WordPress (`wp-admin`, `wp-sitemap.xml`, `wp-content/plugins/google-site-kit`) | Observed in public `robots.txt` output | No |
| Legacy Hosting Edge | `https://omcreative.in/` & `robots.txt` | OpenResty edge (`epizy.com` / InfinityFree account `epiz_34073856`) with `/aes.js` bot-protection gate | Observed in HTTP response | Yes (for server export/access) |

---

## Requested Business & Content Claims (Status: Blocked / Pending Client Export)

Because all HTML pages, sitemaps (`wp-sitemap.xml`), and WordPress REST endpoints returned the anti-bot challenge page instead of website content, **none** of the following fields could be extracted without bypassing the access gate. Zero facts were guessed or fabricated:

| Content Category | Source URL | Extracted Information | Extraction Date | Verification Status | Client Confirmation Required |
| --- | --- | --- | --- | --- | --- |
| Original Company Name (exact wording) | `https://omcreative.in/` | *Blocked (`/aes.js` anti-bot gate)* — referred to as "OM Creative" in Phase 1.5 brief | 2026-12-22 | Unverified / Blocked | Yes |
| Company Introduction / Story | `https://omcreative.in/` | *Not accessible* | 2026-12-22 | Blocked | Yes |
| Founder & Team Information | `https://omcreative.in/` | *Not accessible* | 2026-12-22 | Blocked | Yes |
| Business History & Years of Experience | `https://omcreative.in/` | *Not accessible* | 2026-12-22 | Blocked | Yes |
| Completed Project & Client Statistics | `https://omcreative.in/` | *Not accessible* | 2026-12-22 | Blocked | Yes |
| Services & Descriptions | `https://omcreative.in/` | *Not accessible* | 2026-12-22 | Blocked | Yes |
| Project Names, Categories, Locations, Descriptions | `https://omcreative.in/` | *Not accessible* | 2026-12-22 | Blocked | Yes |
| Testimonials (authentic customer quotes) | `https://omcreative.in/` | *Not accessible* | 2026-12-22 | Blocked | Yes (explicit review required for legacy brand mentions) |
| Phone & WhatsApp Numbers | `https://omcreative.in/` | *Not accessible* | 2026-12-22 | Blocked | Yes |
| Email Address | `https://omcreative.in/` | *Not accessible* | 2026-12-22 | Blocked | Yes |
| Business Address & Hours | `https://omcreative.in/` | *Not accessible* | 2026-12-22 | Blocked | Yes |
| Official Social Media Links | `https://omcreative.in/` | *Not accessible* | 2026-12-22 | Blocked | Yes |

---

## How to Unblock Extraction Safely

1. **Recommended:** Export a WordPress XML (`Tools → Export → All content`) plus a zip of `wp-content/uploads/` (or raw original project photo folders) directly from the hosting control panel (`epiz_34073856`) and place them in `predev/` or `assets-source/`.
2. **Alternative:** Move or mirror the legacy WordPress files to a temporary un-gated URL/folder without the InfinityFree `/aes.js` challenge.
