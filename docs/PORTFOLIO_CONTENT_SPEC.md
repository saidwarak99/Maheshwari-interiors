# Portfolio Content Specification — Maheshwari Interiors

**Phase:** 3A — Authentic Business Content Migration & Portfolio Readiness
**Updated:** 2026-12-23
**Contract Root:** `src/content/types.ts`, `src/content/repositories/contracts.ts`, `src/content/repositories/local.ts`

---

## 1. Purpose & Content Governance

All portfolio architecture preserves strict separation across three tiers so conceptual visuals and unverified legacy data can **never** masquerade as verified client commissions:

1. **Verified Completed Projects (`verified-client-approved`):** Authenticated commissions with written client permission, authentic project photography, real location granularity (`locationLabel`, never exact residential street coordinates unless explicitly approved), and `verified: true`, `published: true`, `sourceProvenance.clientConfirmed: true`.
2. **Legacy Unverified Assets (`legacy-unverified`):** Authentic files recovered from prior websites (`omcreative.in`) or archives awaiting title, date, or ownership confirmation. Kept strictly hidden from public routes (`isPublicVerifiedProject() === false`).
3. **Conceptual & Development Assets (`dev-placeholder-excluded` / `conceptual-study`):** Internal development fixtures (`proj-dev-stub-01`) and editorial conceptual studies (`GALLERY_CHAPTER_CONTENT`, `DETAILS_CHAPTER_CONTENT`, etc.). Never listed inside `/projects`.

---

## 2. Typed Project Contract (`src/content/types.ts`)

| Interface / Field | Type | Required / Public Rule | Purpose |
| --- | --- | --- | --- |
| `Project.id` | `string` | Unique globally | Stable identifier (`proj-<slug>`) |
| `Project.slug` | `string` | Unique URL slug | Routes to `/projects/[slug]` |
| `Project.title` | `string` | Client-confirmed | Architectural project title (never fabricated) |
| `Project.summary` | `string` | Adapted brand editorial voice | Concise 1–2 sentence exhibition introduction |
| `Project.category` | `"residential" \| "commercial" \| "office" \| "kitchens" \| "wardrobes"` | Verified typology | Powers `/projects` category filters |
| `Project.featured` | `boolean` | Public only when verified | Surfaces selected flagship works in `listFeaturedProjects()` |
| `Project.editorialNarrative` | `string[]` | Emotional architectural tone | Story paragraphs on `/projects/[slug]` |
| `Project.rooms` | `ProjectRoom[]` | Room breakdown | Structured room taxonomy mapping (`roomCategoryId`) |
| `Project.spatialChapters` | `ProjectSpatialChapter[]` | Storytelling sequence | Ordered chapters (`01`, `02`, `03`) pairing room narrative with photography and material IDs |
| `Project.heroMediaId` | `string \| null` | Valid `MediaAsset.id` | Opening hero architectural frame on `/projects/[slug]` |
| `Project.galleryMediaIds` | `string[]` | Valid `MediaAsset.id` array | Ordered exhibition gallery sequence |
| `Project.materialIds` | `string[]` | Valid `MaterialSpec.id` array | Curated architectural palette summary |
| `Project.relatedProjectSlugs` | `string[]` | Valid `Project.slug` refs | Author-curated related works (with deterministic category fallback in `listRelatedProjects()`) |
| `Project.verifiedMetadata` | `ProjectVerifiedMetadata` | All subfields nullable | `completionYear`, `areaSqFt`, `scopeSummary`, `locationLabel`, `clientApprovalRef`, `clientApprovedAt` |
| `Project.sourceProvenance` | `PortfolioSourceProvenance` | Enforced at build & runtime | Tracks `origin`, `sourceUrl`, `verificationState`, and `clientConfirmed` |

---

## 3. Repository Access Methods (`PortfolioRepository`)

Implemented in `src/content/repositories/local.ts` with backend-agnostic async signatures:

- `listPublishedProjects(category?: ProjectCategory): Promise<Project[]>`
- `listFeaturedProjects(): Promise<Project[]>`
- `getPublishedProjectBySlug(slug: string): Promise<Project | null>`
- `listRelatedProjects(slug: string, limit?: number): Promise<Project[]>`
- `getProjectSpatialChapters(slug: string): Promise<ProjectSpatialChapter[]>`
- `getProjectGalleryMedia(slug: string): Promise<MediaAsset[]>`
- `getProjectMaterials(slug: string): Promise<MaterialSpec[]>`

Every query applies `isPublicVerifiedProject(project)`, ensuring zero draft, unverified legacy, or stub records reach rendered pages.

---

## 4. Rebranding & Emotional Storytelling Guidelines (Step 5)

- **Voice Transition:** Shift any future legacy *OM Creative* brochure copy toward restrained architectural clarity (**Minimal when still. Cinematic when moving.**).
- **Avoid:** Keyword stuffing (`"best luxury turnkey interior designers in Hyderabad"`), exclamation marks, unverified `"100+ projects delivered"` banners, or superlatives.
- **Quotes & Testimonials Rule:** Never silently rewrite `"OM Creative"` into `"Maheshwari Interior Works"` inside customer quotes; retain authentic wording with explicit client approval or paraphrase externally with attribution.
