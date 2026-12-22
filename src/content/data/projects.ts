import type { Project } from "../types";

/**
 * Local project records.
 * Strictly NO fabricated completed projects are marked verified or published.
 * Public repository queries filter to (verified === true && published === true),
 * ensuring an honest empty portfolio state until real client projects are supplied.
 */
export const PROJECTS_DATA: Project[] = [
  {
    id: "proj-dev-stub-01",
    slug: "dev-placeholder-residence",
    title: "Development Placeholder Residence (Unverified)",
    summary:
      "Internal development schema fixture only. Excluded from public portfolio output until real client project photography and approvals are provided.",
    category: "residential",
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
    mediaIds: ["media-placeholder-threshold"],
    locationNote: null,
    verified: false,
    published: false,
    status: "placeholder-dev",
  },
];
