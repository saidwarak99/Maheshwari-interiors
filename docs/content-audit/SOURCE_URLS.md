# Source URLs Discovery Log — `omcreative.in`

**Discovery Date:** 2026-12-22  
**Authorized Source Domain:** `https://omcreative.in/`  
**Outcome:** **BLOCKED by Host Anti-Bot Challenge (`/aes.js` / `__test` cookie gate)**

---

## Probe Results

| URL | Method / Client | HTTP Status | Content-Type | Payload Size | Observed Result |
| --- | --- | --- | --- | --- | --- |
| `https://omcreative.in/` | `curl.exe -sSL` | N/A | N/A | 0 B | `curl: (56) schannel: server closed abruptly (missing close_notify)` |
| `https://www.omcreative.in/` | `curl.exe -sSL` | N/A | N/A | 0 B | `curl: (56) schannel: server closed abruptly (missing close_notify)` |
| `https://omcreative.in/` | Node `fetch` | `200` | `text/html` | `840 B` | OpenResty edge returns `/aes.js` `slowAES.decrypt` anti-bot cookie challenge redirecting to `/?i=1` |
| `https://www.omcreative.in/` | Node `fetch` | `200` | `text/html` | `844 B` | Same `/aes.js` anti-bot cookie challenge redirecting to `/?i=1` |
| `http://omcreative.in/` | Node `fetch` | `200` | `text/html` | `840 B` | Same `/aes.js` anti-bot cookie challenge |
| `http://www.omcreative.in/` | Node `fetch` | `200` | `text/html` | `844 B` | Same `/aes.js` anti-bot cookie challenge |
| `https://omcreative.in/robots.txt` | Node `fetch` | `200` | `text/html; charset=UTF-8` | `22,098 B` | PHP `Deprecated:` warnings (`epizy.com/epiz_34073856/htdocs/wp-content/plugins/google-site-kit/...`) followed by `User-agent: *`, `Disallow: /wp-admin/`, `Sitemap: https://omcreative.in/wp-sitemap.xml` |
| `https://omcreative.in/wp-sitemap.xml` | Node `fetch` | `200` | `text/html` | `854 B` | Gated by `/aes.js` anti-bot challenge |
| `https://omcreative.in/sitemap.xml` | Node `fetch` | `200` | `text/html` | `851 B` | Gated by `/aes.js` anti-bot challenge |
| `https://omcreative.in/sitemap_index.xml` | Node `fetch` | `200` | `text/html` | `857 B` | Gated by `/aes.js` anti-bot challenge |
| `https://omcreative.in/wp-json/wp/v2/types` | Node `fetch` | `200` | `text/html` | `859 B` | Gated by `/aes.js` anti-bot challenge |
| `https://omcreative.in/wp-json/wp/v2/pages?per_page=100` | Node `fetch` | `200` | `text/html` | `872 B` | Gated by `/aes.js` anti-bot challenge |
| `https://omcreative.in/wp-json/wp/v2/posts?per_page=100` | Node `fetch` | `200` | `text/html` | `872 B` | Gated by `/aes.js` anti-bot challenge |
| `https://omcreative.in/wp-json/wp/v2/media?per_page=100` | Node `fetch` | `200` | `text/html` | `872 B` | Gated by `/aes.js` anti-bot challenge |

## Compliance Note

In strict accordance with project guidelines (*"Respect access restrictions. Do not bypass authentication, CAPTCHAs or access controls"* and *"Never solve, click through, wait out, compute, or bypass an anti-bot challenge or proof-of-work gate"*), the `/aes.js` challenge was **not** solved or bypassed. Page-level discovery (`About`, `Services`, `Portfolio`, `Gallery`, `Contact`, `Testimonials`) could not proceed automatically and requires client-provided export or un-gated access.
