# Portfolio Content Specification — Maheshwari Interiors

**Phase:** 3B — The Architectural Project Exhibition
**Updated:** 2026-12-23
**Contract Root:** `src/content/types.ts`, `src/content/repositories/contracts.ts`, `src/content/repositories/local.ts`

---

## 1. Purpose & Content Governance

All portfolio architecture preserves strict separation across three tiers so conceptual visuals and unverified legacy data can **never** masquerade as verified client commissions:

1. **A. Verified Completed Projects (`verified-client-approved`):** Authenticated commissions with written client permission, authentic project photography, verified optional metadata (`locationLabel`, never exact residential street addresses unless explicitly approved), `publicationStatus: "published"`, `contentApprovalStatus: "approved"`, `verified: true`, `published: true`, and `sourceProvenance.clientConfirmed: true`.
2. **B. Conceptual Architectural Studies (`conceptual-study`):** Curated architectural inspiration studies displayed separately under `/projects` (`Architectural Studies` band) and `/designs` using approved conceptual imagery clearly disclosed as non-client work. Category filters (`All projects`, `Residential`, `Commercial`, `Office`) operate strictly on **A. Verified Completed Projects**.
3. **C. Legacy Unverified & Internal Fixtures (`legacy-unverified` / `dev-placeholder-excluded`):** Authentic legacy files awaiting sign-off, internal stub `proj-dev-stub-01`, and isolated development template fixtures (`PORTFOLIO_TEST_FIXTURE_PROJECTS`). Never included in public `/projects` output, `sitemap.xml`, or static generation.

---

## 2. Typed Project Contract (`src/content/types.ts`)

| Interface / Field | Type | Required / Public Rule | Purpose |
| --- | --- | --- | --- |
| `Project.id` | `string` | Unique globally | Stable identifier (`proj-<slug>`) |
| `Project.slug` | `string` | Unique URL slug | Routes to `/projects/[slug]` |
| `Project.title` | `string` | Client-confirmed | Architectural project title (never fabricated) |
| `Project.summary` | `string` | Adapted brand editorial voice | Exhibition overview narrative |
| `Project.shortDescription` | `string` | Concise intro | Listing preview & case-study Arrival intro |
| `Project.category` | `"residential" \| "commercial" \| "office" \| "kitchens" \| "wardrobes"` | Verified typology | Powers `/projects` category filters |
| `Project.featured` | `boolean` | Public only when verified | Surfaces selected flagship works in `listFeaturedProjects()` |
| `Project.editorialNarrative` | `string[]` | Emotional architectural tone | Story paragraphs on `/projects/[slug]` (`Vision`) |
| `Project.rooms` | `ProjectRoom[]` | Room breakdown | Structured room taxonomy mapping (`roomCategoryId`) |
| `Project.spatialChapters` | `ProjectSpatialChapter[]` | Storytelling sequence | Ordered chapters (`01`, `02`, `03`) pairing room narrative with photography and material IDs |
| `Project.heroMediaId` | `string \| null` | Valid `MediaAsset.id` | Opening hero architectural frame on `/projects/[slug]` |
| `Project.mobileCoverMediaId` | `string \| null` | Valid `MediaAsset.id` or `null` | Optional mobile-proportioned cover frame |
| `Project.galleryMediaIds` | `string[]` | Valid `MediaAsset.id` array | Ordered exhibition gallery sequence for lightbox |
| `Project.materialIds` | `string[]` | Valid `MaterialSpec.id` array | Curated architectural palette summary (chapter hides if empty) |
| `Project.imageCaptions` | `Record<string, string>` | Keyed by `MediaAsset.id` | Optional editorial captions rendered beneath plates and inside lightbox |
| `Project.relatedProjectSlugs` | `string[]` | Valid `Project.slug` refs | Curated related works (chapter hides if empty) |
| `Project.verifiedMetadata` | `ProjectVerifiedMetadata` | All subfields nullable | `completionYear`, `areaSqFt`, `scopeSummary`, `locationLabel`, `clientApprovalRef`, `clientApprovedAt` |
| `Project.sourceProvenance` | `PortfolioSourceProvenance` | Enforced at build & runtime | Tracks `origin`, `sourceUrl`, `verificationState`, and `clientConfirmed` |
| `Project.seo` | `ProjectSeoMetadata` | `{ title: string \| null; description: string \| null }` | Custom per-project SEO title & meta description |
| `Project.publicationStatus` | `"draft" \| "published" \| "archived"` | Must be `"published"` | Controls publication gate without deleting drafts |
| `Project.contentApprovalStatus` | `"pending" \| "approved" \| "rejected"` | Must be `"approved"` | Enforces written client & editorial review sign-off |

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
