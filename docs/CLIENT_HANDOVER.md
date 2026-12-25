# CLIENT HANDOVER — MAHESHWARI INTERIORS

**Status:** **Live non-indexable client-review deployment verified** *(not yet production-approved for search indexing or commercial launch)*  
**Verified App Checkpoint:** `5c8b3a4` — `fix: resolve route scroll restoration and refine final motion experiences`  
**Deployed GitHub Commit:** `7f9eda8` (`saidwarak99/Maheshwari-interiors`, branch `main`)  
**Live Non-Indexable URL:** `https://maheshwari-interiors.vercel.app`  
**Protected Unique Deployment URL:** `https://maheshwari-interiors-p8vat0998-sais-projects-458ae870.vercel.app` *(Vercel SSO Deployment Protection active)*  
**Deployment ID:** `dpl_3m2F1rRrqMcwJnZR4bdyzeYTAG9o` (`READY`, Node `26.x`, Edge `bom1` / `iad1`)  
**Production Domain:** `[PENDING CLIENT CONFIRMATION]`  
**Hosting Provider:** Vercel (`sais-projects-458ae870/maheshwari-interiors`) — **Hobby plan** *(non-commercial evaluation only; upgrade to Vercel Pro or commercial hosting before public commercial launch)*  
**Repository Remote:** `https://github.com/saidwarak99/Maheshwari-interiors.git` (`main`)

---

## 1. Implemented Features & Page Inventory

| Route | Experience | Status |
| --- | --- | --- |
| `/` | Cinematic 8-chapter Architectural Threshold homepage | Ready for preview |
| `/projects`, `/projects/[slug]` | Architectural portfolio (honest empty verified state + conceptual studies) | Ready for preview |
| `/designs`, `/designs/[slug]` | Intelligent design showroom with URL filtering & local shortlist | Ready for preview |
| `/saved` | Browser-local shortlist (`miw:saved:v1`, no account required) | Ready for preview |
| `/living-studio` | Opt-in interactive 3D Living Studio (`0` premature 3D requests; photographic fallback included) | Ready for preview |
| `/services` | Phase 6A interactive Services exhibition (Spatial Experiences, Material Atelier, Beyond Aesthetics blueprint) | Ready for preview |
| `/services/residential`, `/commercial`, `/office` | Phase 6B individually art-directed SSG service detail experiences | Ready for preview |
| `/studio` | Phase 6C five-section studio & philosophy story | Ready for preview |
| `/process` | Phase 6D four-stage design journey with scroll-linked timeline & clickable jump nav | Ready for preview |
| `/contact` | Phase 6E verified contact channels (WhatsApp, phone, email, studio address) | Ready for preview |
| `/consultation` | Phase 6E local draft builder with context prefill, validation, copy & WhatsApp/email handoff (no DB / no auto-send) | Ready for preview |
| `/privacy` | Editorial Privacy & Data Handling notice | Ready for preview |
| `/design-system` | Internal design token showcase | Blocked (`404`) in production |

**Cross-cutting engineering completed:**
- Global route scroll reset coordinator syncing Next.js 16 App Router, `Lenis`, and GSAP `ScrollTrigger` (instant top reset on forward navigation, Back/Forward restoration, query-filter preservation, `#hash` offset clearance).
- Restrained non-blocking architectural route transitions (`ivory` / `ink`, disabled under `prefers-reduced-motion`).
- Production security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, `poweredByHeader: false`).
- Origin-safe `robots.txt` (`Disallow: /` unless both `NEXT_PUBLIC_INDEXABLE=true` and a verified non-localhost `NEXT_PUBLIC_SITE_URL` are set).
- `NEXT_PUBLIC_SITE_URL=https://maheshwari-interiors.vercel.app` (verified live in canonical URLs & `sitemap.xml`; zero `localhost` URLs remain).
- `NEXT_PUBLIC_INDEXABLE=false` (verified live: `/robots.txt` returns `Disallow: /` and HTML emits `<meta name="robots" content="noindex, nofollow">`).
- `19/19` automated test files (`88/88` tests) passing, `npm audit --omit=dev` clean (**0 vulnerabilities**).
- Live Playwright check verified: `17/17` valid routes `200`, `3/3` blocked/invalid routes `404`, HSTS + security headers active, fonts (`manrope`, `instrumentSerif`) loaded, CLS `0.0011`, cold remote lab LCP `3600 ms`, scroll reset `0` on desktop & mobile drawer, Back/Forward restoration, consultation links (`wa.me` + `mailto:`), `0` console/page/failed/premature-3D errors.

---

## 2. Hosting & Environment Configuration (Vercel)

- **Framework Preset:** Next.js (`16.5.3`, Turbopack)
- **Install Command:** `npm ci`
- **Build Command:** `npm run build`
- **Node.js Version:** `20.x` or `22.x` / `24.x` (locally verified on Node `v24.14.0`, npm `11.9.0`)
- **Application Root:** `.` (repository root; `package-lock.json` committed)

### Environment Variables

| Variable | Preview | Production (After Approval) |
| --- | --- | --- |
| `NEXT_PUBLIC_INDEXABLE` | `false` | `true` *(only after explicit go-live approval)* |
| `NEXT_PUBLIC_SITE_URL` | Actual assigned `https://<preview>.vercel.app` | `https://<YOUR_VERIFIED_DOMAIN>` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional override | Optional override |
| `NEXT_PUBLIC_STUDIO_EMAIL` | Optional override | Optional override |

> **Note:** Setting `NEXT_PUBLIC_INDEXABLE=false` keeps the site out of search engines, **not private**. Enable Vercel Deployment Protection (password / SSO) during client review if confidentiality is required.

---

## 3. Domain Connection Instructions (After Client Approval)

1. In Vercel Project Settings → **Domains**, add the client's verified custom domain (and `www` redirect if desired).
2. Configure DNS records as shown by Vercel and verify active HTTPS/TLS certificate.
3. Update `NEXT_PUBLIC_SITE_URL` to `https://<YOUR_VERIFIED_DOMAIN>` and (only with client sign-off) change `NEXT_PUBLIC_INDEXABLE` to `true`.
4. Trigger a clean production redeploy and confirm `/robots.txt` emits `Allow: /` and `Sitemap: https://<YOUR_VERIFIED_DOMAIN>/sitemap.xml`.

---

## 4. Content Update Instructions (Current Database-Free Architecture)

All structured content lives under `src/content/data/`:
- `business.ts` — Brand details, phone, WhatsApp, email, office address, social URLs.
- `services.ts` — Residential, Commercial, and Workplace (`office`) service definitions.
- `designs.ts` & `collections.ts` — Showroom concept items and room categories.
- `projects.ts` — Completed client projects (add verified photos and records here once received; see `docs/PROJECT_PHOTOGRAPHY_INTAKE.md`).
- `navigation.ts` — Primary/secondary menus and footer link groups.
- `process.ts` — Four-stage design process copy.

After any content edit, run `npm run lint && npm run typecheck && npm test && npm run build` before deploying.

---

## 5. Physical-Device Owner Testing Checklist

*(Not yet executed on physical hardware — complete on real devices after preview deploy.)*

- [ ] **Android Chrome:** Homepage hero scroll, mobile drawer open/close + scroll reset to top, `/designs` filters & saved shortlist persistence, `/services` Material Atelier inspection, `/process` jump nav & timeline, `/living-studio` opt-in load/frame rate, WhatsApp/email draft links.
- [ ] **iPhone Safari:** Sticky header contrast, safe-area framing, mobile drawer scroll-lock release, route transitions, `/services/residential`, `/commercial`, `/office` spacing & touch targets (`>= 44×44px`), `/living-studio` orbit/pinch & photographic fallback.
- [ ] **Desktop Chrome:** Route scroll reset across Studio → Contact → Services → Living Studio, Back/Forward scroll restoration, `BeyondAesthetics` hover-and-click active plan pin, `Consultation` validation & copy-message button, live `robots.txt` / headers check.

---

## 6. Outstanding Client Information & Approvals

- Official production domain (`NEXT_PUBLIC_SITE_URL`) and explicit approval to enable search indexing (`NEXT_PUBLIC_INDEXABLE=true`).
- Verified completed client project photographs (or explicit approval to launch with clearly labeled conceptual studies).
- Official social media URLs (currently omitted where unconfirmed).
- Founder / team information and portraits (if desired; currently omitted to avoid fabrication).
- Final confirmation of phone numbers (`+91 7036014390`, `+91 9640155125`), email (`21sminteriors@gmail.com`), and Hyderguda, Attapur studio address.
- Commercial terms, warranty language, legacy statistics confirmation, and testimonials (if desired).
- Final content & `/privacy` legal sign-off.

---

## 7. Known Limitations & Rollback Procedure

- **Limitations:** No backend/CMS/database (consultations open native WhatsApp/email drafts; saved designs use browser `localStorage`). Physical iOS/Android GPU testing and live Core Web Vitals telemetry remain pending post-preview deployment.
- **Rollback Procedure:** In Vercel → **Deployments**, locate the previous green deployment (e.g., prior tag before the faulty release) and select **Promote to Production / Instant Rollback**. Set `NEXT_PUBLIC_INDEXABLE=false` immediately if any unintended content or origin issue appears.
- **Optional Future CMS Scope:** Not implemented. If the client later requests self-serve editing for completed projects, showroom items, or copy, evaluate a separate Phase/Batch integrating a headless CMS without changing existing route contracts.
