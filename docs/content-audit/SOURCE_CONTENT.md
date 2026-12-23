# Source Content Audit — OM Creative Migration (`omcreatives.in` / `omcreative.in`)

**Audit Dates:** 2026-12-22 (Phase 1.5) & 2026-12-23 (Phase 3A)
**Domains Evaluated:** `https://omcreatives.in/` (`ENOTFOUND`), `https://omcreative.in/` (Active hosting edge gated by `/aes.js` anti-bot challenge)
**Target Rebrand Identity:** Maheshwari Interior Works

---

## 1. Domain & Technical Attribution Summary

| Field | Source | Observed Fact | Verification Status | Client Confirmation Needed |
| --- | --- | --- | --- | --- |
| Active Legacy Domain | HTTP/DNS check (`2026-12-23`) | `https://omcreative.in/` (resolves cleanly; `omcreatives.in` is `ENOTFOUND`) | Verified DNS/HTTP | Confirm primary legacy domain |
| Legacy CMS Edge | `https://omcreative.in/robots.txt` | WordPress (`wp-admin`, `wp-sitemap.xml`, `epizy.com` / `epiz_34073856`) | Observed directly | Yes (hosting panel export) |
| Target Brand Name | Client Brief | Maheshwari Interior Works | Client confirmed | Approved |
| Service Region | Phase 2A Client Directive | Hyderabad | Client confirmed | Approved |
| Primary Industry | Phase 2A Client Directive | Interior Design & Execution | Client confirmed | Approved |
| Telephone (Legacy Provisional) | Phase 2A Client Directive | `+91 9640155125` | Provisional legacy contact | Confirm before production launch |
| Unverified Contact Fields | Phase 2A Policy | `email`, `officeAddress`, `whatsapp`, `googleMapsUrl`, social URLs, `founderName` = `null` | Intentionally nulled | Yes |

---

## 2. Blocked Legacy Website Fields (Zero Extraction Possible)

All HTML, sitemap, and `wp-json` endpoints on `https://omcreative.in/` remain behind the `/aes.js` `slowAES` gate, and `omcreatives.in` returned `ENOTFOUND`. Per strict zero-fabrication rules, **zero** values were invented for the fields below:

| Content Category | Source URL | Extraction Status | Client Fallback Required |
| --- | --- | --- | --- |
| Company history & introduction | `https://omcreative.in/` | **Blocked (`/aes.js` gate)** | WordPress XML export / approved company profile |
| Founder & team details | `https://omcreative.in/about` | **Blocked (`/aes.js` gate)** | Client written bio & consented studio photos |
| Years of experience & project stats | `https://omcreative.in/` | **Blocked (`/aes.js` gate)** | Written factual verification before displaying numbers |
| Legacy service pages & copy | `https://omcreative.in/services` | **Blocked (`/aes.js` gate)** | Client service deliverables sheet |
| Design & execution process (legacy wording) | `https://omcreative.in/` | **Blocked (`/aes.js` gate)** | Client sign-off on Phase 2H proposed 4-stage copy |
| Completed project names, locations & descriptions | `https://omcreative.in/portfolio` | **Blocked (`/aes.js` gate)** | Folder/ZIP of real completed projects + client sign-off |
| Client testimonials | `https://omcreative.in/` | **Blocked (`/aes.js` gate)** | Original unaltered quotes + client sign-off on OM Creative wording |
| Email addresses, WhatsApp, studio street address, social links | `https://omcreative.in/contact` | **Blocked (`/aes.js` gate)** | Verified business directory sheet |

---

## 3. Authorized Approved Editorial Copy Retained (Maheshwari Interior Works)

Existing client-approved Phase 2A–2H brand copy inside `src/content/data/` remains active for the homepage narrative, clearly marked as `"provisional-pending-client"` / conceptual wherever appropriate:
- **Tagline:** *Spaces designed around life.*
- **Hero:** *Beyond spaces. Into living.*
- **Primary Services (3 Core Areas):** Residential Interiors, Commercial Interiors, Workplace Interiors
- **Design Showroom Categories (8 Categories):** Living rooms, Modular kitchens, Home theatres, Wardrobes, TV units, Entrance doors, Architectural lighting, Glass profiles
