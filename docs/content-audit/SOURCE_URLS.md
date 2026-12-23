# Source URLs Discovery Log — OM Creative Domains (Phase 1.5 & Phase 3A)

**Initial Discovery Date:** 2026-12-22 (Phase 1.5)
**Phase 3A Domain & Browser Audit Date:** 2026-12-23
**Candidate Source Domains Audited:**
1. `https://omcreatives.in/` (and `https://www.omcreatives.in/`)
2. `https://omcreative.in/` (and `https://www.omcreative.in/`)

---

## 1. Active Domain Determination & Probe Results

| URL | Method / Client | Outcome / Status | Server / Error | Observed Result |
| --- | --- | --- | --- | --- |
| `https://omcreatives.in/` | `fetch` (`redirect: "manual"`) | Failed (`fetch failed`) | DNS `ENOTFOUND` | Domain does not resolve in DNS; not active. |
| `https://www.omcreatives.in/` | `fetch` (`redirect: "manual"`) | Failed (`fetch failed`) | DNS `ENOTFOUND` | Subdomain does not resolve in DNS; not active. |
| `https://omcreatives.in/robots.txt` | `fetch` | Failed (`fetch failed`) | DNS `ENOTFOUND` | Host unreachable. |
| `https://omcreatives.in/wp-json/wp/v2/pages` | `fetch` | Failed (`fetch failed`) | DNS `ENOTFOUND` | Host unreachable. |
| `https://omcreative.in/` | `fetch` (`redirect: "manual"`) | `200` (Challenge HTML) | `openresty` | Returns `840 B` `/aes.js` `slowAES.decrypt` anti-bot cookie gate (`/?i=1`). Active client domain on InfinityFree (`epiz_34073856`). |
| `https://www.omcreative.in/` | `fetch` (`redirect: "manual"`) | `200` (Challenge HTML) | `openresty` | Returns `844 B` `/aes.js` anti-bot cookie gate. |
| `https://omcreative.in/robots.txt` | Node `fetch` (Phase 1.5) | `200` (`22,098 B`) | Apache / PHP | Reveals WordPress install (`/wp-admin/`, `wp-sitemap.xml`, `epiz_34073856`). |
| `https://omcreative.in/wp-sitemap.xml` & `wp-json/*` | Node `fetch` (Phase 1.5) | `200` (`854–872 B`) | `openresty` | All gated by `/aes.js` anti-bot gate. |

---

## 2. Phase 3A Browser Agent Attempt

- **Subagent Role:** `Phase 3A Source Website Auditor` (`browser`)
- **Outcome:** Stopped cleanly.
- **Exact Blocker:** `chrome_devtools` MCP could not connect to the user's Chrome instance:
  `Could not find DevToolsActivePort for chrome at C:\Users\sravy\AppData\Local\Google\Chrome\User Data\DevToolsActivePort (ENOENT)`.

## 3. Security & Anti-Bot Compliance

- **Neither domain yielded extractable pages.** `omcreatives.in` fails DNS (`ENOTFOUND`), making `omcreative.in` the active domain. Because `omcreative.in` enforces `/aes.js` `slowAES` bot protection across HTML, sitemaps, and REST APIs, and Chrome remote debugging was unavailable on the user profile, extraction stopped immediately without computing, waiting out, or bypassing the `/aes.js` gate.
- Page-level crawling (`Home`, `About`, `Services`, `Portfolio`, `Gallery`, `Testimonials`, `Contact`) remains blocked until provided via an authorized fallback export (see [CONTENT_GAPS.md](file:///c:/Users/sravy/OneDrive/Desktop/Interiors/docs/content-audit/CONTENT_GAPS.md)).
