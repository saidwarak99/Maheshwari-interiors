# Content, Media & Migration Gaps — Phase 3A Audit

**Audit Date:** 2026-12-23
**Baseline Commit:** `4ad4823`
**Source Domain Status:**
- `https://omcreatives.in/` -> DNS `ENOTFOUND` (inactive/unregistered).
- `https://omcreative.in/` -> WordPress edge behind InfinityFree `/aes.js` anti-bot cookie challenge; `chrome_devtools` MCP also unable to connect (`DevToolsActivePort` ENOENT).

---

## 1. Exact Fallback Options to Supply Authentic Content (Step 8)

Because ordinary automated/browser extraction hit `ENOTFOUND` (`omcreatives.in`) and the `/aes.js` challenge + local browser socket restriction (`omcreative.in`), the client or operator can unblock **Phase 3B (Architectural Portfolio)** using any ONE of these four safe, zero-bypass paths:

| Priority | Fallback Input Option | What It Unblocks Immediately | Target Staging Path |
| --- | --- | --- | --- |
| `1` | **Authorized WordPress Export (`Tools -> Export -> All content` `.xml`)** from hosting account `epiz_34073856` | Full legacy pages, post copy, project descriptions, testimonials, and service wording | `assets-source/omcreative/exports/` |
| `2` | **Hosting Media Library Export (`wp-content/uploads/` ZIP)** | Highest-resolution original images already uploaded to `omcreative.in` | `assets-source/omcreative/projects/` & categorized room subfolders |
| `3` | **Original Camera / Architect Photography Folders** | Uncompressed JPEGs/PNGs organized by real project & room with completion confirmation | `assets-source/omcreative/{projects,living-rooms,bedrooms,kitchens,wardrobes,commercial,offices,studio,materials}/` |
| `4` | **Client-Provided Website Screenshots + Fact Sheet** | Verifiable text copy, service structure, office address, phone/WhatsApp/email, social links, testimonials | Client review doc / `docs/content-audit/` |

---

## 2. Portfolio Content & Asset Gaps Ahead of Phase 3B

| Gap ID | Missing Deliverable | Impact on Phase 3B | Governance Guardrail |
| --- | --- | --- | --- |
| `GAP-PORTFOLIO-01` | Minimum 3–5 completed real projects (with authentic project titles, scope, room tags, optional completion year & area) | `/projects` must stay honestly empty (`0` published items) until real projects are verified | Zero fabricated projects permitted; `isPublicVerifiedProject()` blocks unverified items |
| `GAP-PORTFOLIO-02` | 6–12 high-resolution original photographs per completed project across living, dining, kitchen, bedroom, wardrobe, commercial/office spaces | `/projects/[slug]` spatial chapter galleries cannot render authentic project architecture | Conceptual homepage assets cannot be relabeled as client commissions |
| `GAP-PORTFOLIO-03` | Explicit client written approval on legacy business stats (e.g., years in business, total projects) & customer testimonials referencing "OM Creative" | Prevents publishing unverified claims or altered customer quotes | Keep quotes strictly unedited or approved before publication |
| `GAP-PORTFOLIO-04` | Studio & leadership photography (`studio-practice-worktable` conceptual placeholder currently active in Chapter 07) | Needed for final `/studio` & Chapter 07 authentic transition | Maintain `"Conceptual studio study"` disclosure |
| `GAP-PORTFOLIO-05` | Verified direct endpoints (`email`, `whatsapp`, `officeAddress`, `googleMapsUrl`, social URLs) | Consultation handoff (`/consultation`) and footer contact directory remain limited to provisional `+91 9640155125` | All unverified endpoints remain explicitly `null` |
