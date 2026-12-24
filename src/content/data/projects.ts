import type { Project } from "../types";

/**
 * Local project records.
 * Strictly NO fabricated completed projects are marked verified or published.
 * Public repository queries filter strictly to verified, client-confirmed, published records,
 * keeping legacy unverified assets and internal dev stubs completely excluded from public routes.
 */
export const PROJECTS_DATA: Project[] = [
  {
    id: "proj-dev-stub-01",
    slug: "dev-placeholder-residence",
    title: "Development Placeholder Residence (Unverified)",
    summary:
      "Internal development schema fixture only. Excluded from public portfolio output until real client project photography and approvals are provided.",
    shortDescription:
      "Internal development schema fixture pending authentic client photography.",
    category: "residential",
    featured: false,
    editorialNarrative: [
      "Schema fixture verifying editorial storytelling chapters ahead of client-verified project photography.",
    ],
    rooms: [
      {
        id: "proj-room-dev-01",
        projectId: "proj-dev-stub-01",
        slug: "living-threshold",
        title: "Living Threshold (Placeholder)",
        roomCategoryId: "room-living-rooms",
        summary: "Schema fixture verifying room-by-room project chapter structure.",
        materialIds: ["mat-limewash", "mat-charred-timber"],
        mediaIds: ["media-placeholder-threshold"],
        verified: false,
      },
    ],
    spatialChapters: [
      {
        id: "proj-ch-dev-01",
        chapterNumber: "01",
        title: "Threshold & Living Core (Schema Fixture)",
        narrative: "Demonstrates structured spatial storytelling chapter contracts.",
        roomCategoryId: "room-living-rooms",
        mediaIds: ["media-placeholder-threshold"],
        materialIds: ["mat-limewash", "mat-charred-timber"],
      },
    ],
    heroMediaId: "media-placeholder-threshold",
    mobileCoverMediaId: null,
    galleryMediaIds: ["media-placeholder-threshold"],
    mediaIds: ["media-placeholder-threshold"],
    materialIds: ["mat-limewash", "mat-charred-timber"],
    imageCaptions: {},
    relatedProjectSlugs: [],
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
