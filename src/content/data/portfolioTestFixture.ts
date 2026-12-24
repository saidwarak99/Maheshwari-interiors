import type { Project } from "../types";

/**
 * ISOLATED TEST & DEVELOPMENT FIXTURE ONLY (Phase 3B).
 *
 * Strictly NEVER included in PROJECTS_DATA, localContentRepositories, sitemap.xml,
 * or any production build route. Used exclusively for automated unit testing of
 * portfolio rendering/filtering and isolated development-only visual template review.
 * Visual assets referenced belong solely to approved conceptual inspiration imagery.
 */
export const PORTFOLIO_TEST_FIXTURE_PROJECTS: Project[] = [
  {
    id: "fixture-proj-01",
    slug: "fixture-quiet-pavilion",
    title: "The Quiet Pavilion",
    summary:
      "Schema test fixture illustrating a complete residential exhibition record using existing conceptual studies.",
    shortDescription:
      "Warm oak, honed travertine, and daylight-calibrated living rooms arranged around calm architectural proportions.",
    category: "residential",
    featured: true,
    editorialNarrative: [
      "This isolated template fixture verifies the two-column architectural Vision narrative, specification table layout, and multi-chapter spatial storytelling rhythm.",
      "No completed Maheshwari Interiors client project photography has been supplied yet; existing conceptual study imagery is reused strictly as template layout proof.",
    ],
    rooms: [
      {
        id: "fixture-room-01",
        projectId: "fixture-proj-01",
        slug: "living-pavilion",
        title: "Living Pavilion",
        roomCategoryId: "room-living-rooms",
        summary:
          "Soft mineral limewash walls paired with wide timber joinery and balanced natural light.",
        materialIds: ["mat-limewash", "mat-taupe-travertine"],
        mediaIds: ["media-room-living-rooms"],
        verified: false,
      },
    ],
    spatialChapters: [
      {
        id: "fixture-ch-01",
        chapterNumber: "01",
        title: "Threshold & Living Core",
        narrative:
          "Generous proportions open directly toward soft morning light, framing travertine hearth details and bespoke oak storage.",
        roomCategoryId: "room-living-rooms",
        mediaIds: ["media-room-living-rooms"],
        materialIds: ["mat-limewash", "mat-taupe-travertine"],
      },
      {
        id: "fixture-ch-02",
        chapterNumber: "02",
        title: "Monolith Kitchen & Dining",
        narrative:
          "A sculptural stone island anchors the culinary workspace while fluted walnut tall cabinetry conceals utility zones.",
        roomCategoryId: "room-modular-kitchens",
        mediaIds: ["media-room-modular-kitchens"],
        materialIds: ["mat-charred-timber"],
      },
      {
        id: "fixture-ch-03",
        chapterNumber: "03",
        title: "Private Retreat & Dressing",
        narrative:
          "Muted sage plaster, layered neutral linens, and recessed bronze glass wardrobe profiles establish quiet restorative calm.",
        roomCategoryId: "room-wardrobes",
        mediaIds: ["media-gallery-03-sage-bedroom"],
        materialIds: ["mat-fluted-glass"],
      },
    ],
    heroMediaId: "media-room-living-rooms",
    mobileCoverMediaId: "media-room-living-rooms",
    galleryMediaIds: [
      "media-room-living-rooms",
      "media-room-modular-kitchens",
      "media-gallery-03-sage-bedroom",
      "media-room-walkin-wardrobe",
    ],
    mediaIds: [
      "media-room-living-rooms",
      "media-room-modular-kitchens",
      "media-gallery-03-sage-bedroom",
      "media-room-walkin-wardrobe",
    ],
    materialIds: ["mat-limewash", "mat-taupe-travertine", "mat-charred-timber", "mat-fluted-glass"],
    imageCaptions: {
      "media-room-living-rooms": "Template fixture frame — existing conceptual living pavilion asset.",
      "media-room-modular-kitchens": "Template fixture frame — existing conceptual stone island asset.",
      "media-gallery-03-sage-bedroom": "Template fixture frame — existing conceptual sage retreat asset.",
      "media-room-walkin-wardrobe": "Template fixture frame — existing conceptual wardrobe asset.",
    },
    relatedProjectSlugs: ["fixture-atelier-workspace", "fixture-gathering-lounge"],
    locationNote: null,
    verifiedMetadata: {
      completionYear: null,
      areaSqFt: null,
      scopeSummary: "Spatial Architecture & Custom Joinery (Test Fixture)",
      locationLabel: null,
      clientApprovalRef: null,
      clientApprovedAt: null,
    },
    sourceProvenance: {
      origin: "internal-dev-stub",
      sourceUrl: null,
      verificationState: "dev-placeholder-excluded",
      clientConfirmed: false,
    },
    seo: {
      title: "The Quiet Pavilion — Fixture Preview",
      description: "Isolated layout fixture preview for architectural project exhibition template.",
    },
    publicationStatus: "draft",
    contentApprovalStatus: "pending",
    verified: false,
    published: false,
    status: "placeholder-dev",
  },
  {
    id: "fixture-proj-02",
    slug: "fixture-atelier-workspace",
    title: "Spaces to Think Atelier",
    summary:
      "Schema test fixture validating office category filtering and sparse optional metadata omission.",
    shortDescription:
      "Timber writing desks, bronze glass partitions, and calibrated daylight inside a quiet contemporary workplace.",
    category: "office",
    featured: true,
    editorialNarrative: [
      "Demonstrates workspace category filtering and how optional fields such as Location, Area, and Completion Year cleanly omit themselves when null rather than showing invented values.",
    ],
    rooms: [
      {
        id: "fixture-room-02",
        projectId: "fixture-proj-02",
        slug: "study-workplace",
        title: "Executive Study",
        roomCategoryId: "room-glass-profiles",
        summary: "Fluted glazing paired with custom oak tables and indoor greenery.",
        materialIds: ["mat-charred-timber", "mat-fluted-glass"],
        mediaIds: ["media-gallery-04-workspace"],
        verified: false,
      },
    ],
    spatialChapters: [
      {
        id: "fixture-ch-04",
        chapterNumber: "01",
        title: "Daylight Study & Partitions",
        narrative:
          "Slim glazed partitions preserve visual depth while acoustic walnut cabinetry anchors focused daily work.",
        roomCategoryId: "room-glass-profiles",
        mediaIds: ["media-gallery-04-workspace"],
        materialIds: ["mat-fluted-glass", "mat-charred-timber"],
      },
    ],
    heroMediaId: "media-gallery-04-workspace",
    mobileCoverMediaId: null,
    galleryMediaIds: ["media-gallery-04-workspace", "media-philosophy-01"],
    mediaIds: ["media-gallery-04-workspace", "media-philosophy-01"],
    materialIds: ["mat-fluted-glass", "mat-charred-timber"],
    imageCaptions: {
      "media-gallery-04-workspace": "Template fixture frame — existing conceptual workspace study.",
    },
    relatedProjectSlugs: ["fixture-quiet-pavilion"],
    locationNote: null,
    verifiedMetadata: {
      completionYear: null,
      areaSqFt: null,
      scopeSummary: null,
      locationLabel: null,
      clientApprovalRef: null,
      clientApprovedAt: null,
    },
    sourceProvenance: {
      origin: "internal-dev-stub",
      sourceUrl: null,
      verificationState: "dev-placeholder-excluded",
      clientConfirmed: false,
    },
    seo: {
      title: null,
      description: null,
    },
    publicationStatus: "draft",
    contentApprovalStatus: "pending",
    verified: false,
    published: false,
    status: "placeholder-dev",
  },
  {
    id: "fixture-proj-03",
    slug: "fixture-gathering-lounge",
    title: "The Art of Gathering Venue",
    summary:
      "Schema test fixture validating commercial hospitality filtering and alternating alignment.",
    shortDescription:
      "Expressive architectural lighting and sculptural walnut dining compositions designed for unhurried hospitality.",
    category: "commercial",
    featured: false,
    editorialNarrative: [
      "Verifies the third asymmetric exhibition row alignment and commercial category filtering tab.",
    ],
    rooms: [],
    spatialChapters: [
      {
        id: "fixture-ch-05",
        chapterNumber: "01",
        title: "Warm Evening Dining Hall",
        narrative:
          "Low-glare pendant luminaires illuminate natural stone and walnut seating beneath tranquil mineral plaster ceilings.",
        roomCategoryId: "room-architectural-lighting",
        mediaIds: ["media-gallery-05-dining"],
        materialIds: ["mat-taupe-travertine", "mat-charred-timber"],
      },
    ],
    heroMediaId: "media-gallery-05-dining",
    mobileCoverMediaId: null,
    galleryMediaIds: ["media-gallery-05-dining", "media-room-modular-kitchens"],
    mediaIds: ["media-gallery-05-dining", "media-room-modular-kitchens"],
    materialIds: ["mat-taupe-travertine", "mat-charred-timber"],
    imageCaptions: {
      "media-gallery-05-dining": "Template fixture frame — existing conceptual dining interior.",
    },
    relatedProjectSlugs: ["fixture-quiet-pavilion"],
    locationNote: null,
    verifiedMetadata: {
      completionYear: null,
      areaSqFt: null,
      scopeSummary: null,
      locationLabel: null,
      clientApprovalRef: null,
      clientApprovedAt: null,
    },
    sourceProvenance: {
      origin: "internal-dev-stub",
      sourceUrl: null,
      verificationState: "dev-placeholder-excluded",
      clientConfirmed: false,
    },
    seo: {
      title: null,
      description: null,
    },
    publicationStatus: "draft",
    contentApprovalStatus: "pending",
    verified: false,
    published: false,
    status: "placeholder-dev",
  },
];
