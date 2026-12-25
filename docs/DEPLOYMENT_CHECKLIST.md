# DEPLOYMENT CHECKLIST — MAHESHWARI INTERIORS

**Prepared In:** Accelerated Batch C (`e0b5f03` baseline)  
**Architecture:** Database-free, auth-free Next.js 16 App Router (static/SSG/dynamic SSR) + opt-in client-side Three.js Living Studio (`/living-studio`).

---

## 1. Hosting & Build Configuration

- **Recommended Hosting:** Commercial-appropriate Next.js hosting (e.g., Vercel or Node.js container host running Node `>= 20`, tested on Node `v24.14.0`). Verify commercial plan terms against actual business usage before launching.
- **Install Command:** `npm ci`
- **Build Command:** `npm run build`
- **Start Command (self-hosted Node):** `npm run start`
- **Output Verification:** Confirm `next build` reports `0` errors across all 20 routes, including SSG `/services/residential`, `/services/commercial`, `/services/office`.

---

## 2. Required Environment Variables

| Variable | Preview / Staging | Production (After Client Approval) | Notes |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Unset or preview URL | `https://<YOUR_VERIFIED_DOMAIN>` | Must be a valid non-localhost HTTPS origin; never hardcode placeholder domains. |
| `NEXT_PUBLIC_INDEXABLE` | `false` | `true` | `robots.ts` enforces `Disallow: /` unless BOTH `NEXT_PUBLIC_INDEXABLE=true` AND a non-localhost `NEXT_PUBLIC_SITE_URL` are set. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional / blank | Optional override | Centralized default lives in `src/content/data/business.ts`. |
| `NEXT_PUBLIC_STUDIO_EMAIL` | Optional / blank | Optional override | Centralized default lives in `src/content/data/business.ts`. |

No secret keys, database credentials, or authentication tokens are used.

---

## 3. Domain, HTTPS, SEO & Security Verification

- [ ] Point DNS for `<YOUR_VERIFIED_DOMAIN>` to hosting provider and confirm TLS/HTTPS certificate is active (redirect HTTP → HTTPS).
- [ ] Confirm `NEXT_PUBLIC_SITE_URL=https://<YOUR_VERIFIED_DOMAIN>` is set prior to production build/runtime.
- [ ] Confirm `/robots.txt` returns `Allow: /`, `Disallow: /design-system`, and `Sitemap: https://<YOUR_VERIFIED_DOMAIN>/sitemap.xml` **only** in production (`Disallow: /` on previews).
- [ ] Confirm `/sitemap.xml` lists all public pages and excludes `/design-system`.
- [ ] Confirm `/design-system` returns HTTP `404` in production.
- [ ] Confirm HTTP response headers include:
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `X-Frame-Options: SAMEORIGIN`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - No `X-Powered-By` header.
- [ ] Verify Open Graph / social share previews (`title`, `description`, `favicon`, `apple-icon`) on `<YOUR_VERIFIED_DOMAIN>`.

---

## 4. Physical-Device Testing Checklist (Owner / QA)

- [ ] **iOS Safari (iPhone):** Homepage hero scroll, sticky header contrast, mobile menu open/close, `/services` Material Atelier quick-inspect jump, `/consultation` WhatsApp draft link handoff, `/living-studio` opt-in load & pinch/orbit smoothness.
- [ ] **Android Chrome:** Scroll smoothness on `/process` timeline, `/designs` showroom filtering & `localStorage` saved shortlist persistence, `/living-studio` frame rate & thermal behavior.
- [ ] **Tablet (iPad / Landscape):** Verify `/services/residential`, `/services/commercial`, `/services/office` composition and touch target comfort (`>= 44×44px`).
- [ ] **External Handoff Test:** Confirm WhatsApp and `mailto:` links open the native draft composer cleanly without auto-sending.

---

## 5. Client Approval Checklist (Required Before Production Indexing)

- [ ] Confirm official brand name wording (`Maheshwari Interiors`, formerly `OM Creative Works`) and master logo SVG/raster.
- [ ] Confirm phone/WhatsApp (`+91 7036014390`, `+91 9640155125`), email (`21sminteriors@gmail.com`), and Hyderguda/Attapur studio address.
- [ ] Supply verified official social profile URLs (currently hidden as `null`).
- [ ] Supply authentic completed project photography (`docs/PROJECT_PHOTOGRAPHY_INTAKE.md`) or approve conceptual imagery disclosures for initial launch.
- [ ] Sign off on legacy practice statistics (`13+`, `80+`, `200+`, `10+`), testimonials, founder/team bios, and commercial/warranty terms before publishing them.
- [ ] Approve final legal wording on `/privacy` if jurisdiction-specific disclosures are desired.

---

## 6. Rollback Procedure

1. Keep the previous verified production deployment/build artifact immutable on the hosting platform.
2. If a post-deploy regression appears, trigger instant rollback to the prior deployment (`e0b5f03` / previous green release tag) in the host dashboard or redeploy the prior commit cleanly with `git checkout <previous-tag> && npm ci && npm run build`.
3. Immediately set `NEXT_PUBLIC_INDEXABLE=false` if any unintended content or domain misconfiguration reaches production.
