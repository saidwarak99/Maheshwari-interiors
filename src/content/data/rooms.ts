import type { RoomsChapterContent } from "../types";

/**
 * Chapter 04 — The Rooms ("Find your kind of space.") interactive architectural
 * room typology data. Conceptual categories only; kept strictly separate from
 * PROJECTS_DATA (verified completed commissions).
 */
export const ROOMS_CHAPTER_CONTENT: RoomsChapterContent = {
  chapterLabel: "04 / THE ROOMS",
  secondaryLabel: "Spaces for everyday living",
  headingLine1: "Find your",
  headingLine2: "kind of space.",
  supportingCopy:
    "Beautiful spaces for everyday living. From quiet mornings to shared evenings, explore interiors designed around the way you live.",
  ctaLabel: "Explore collection",
  disclosure: "Explore our curated interior concepts for inspiration.",
  defaultRoomSlug: "living",
  rooms: [
    {
      id: "room-explorer-living",
      slug: "living",
      displayNumber: "01",
      name: "Living rooms",
      headline: "Made for connection.",
      description:
        "Natural textures, comfortable proportions and thoughtful spaces for everyday moments.",
      visualDirection:
        "Contemporary living room, natural oak, sculptural seating, warm daylight and textured fabrics.",
      disclosure: "Conceptual interior study — presented for design inspiration.",
      homepageAssetId: "hp-rooms-living",
      mediaId: "media-hero-b-perspective",
      catalogueHref: "/designs?room=living",
      classification: "conceptual-room-direction",
      isVerifiedCompletedProject: false,
      published: true,
      status: "placeholder-dev",
    },
    {
      id: "room-explorer-kitchens",
      slug: "kitchens",
      displayNumber: "02",
      name: "Modular kitchens",
      headline: "Where function meets form.",
      description:
        "Considered storage, intuitive layouts and beautifully integrated materials.",
      visualDirection:
        "Functional modern kitchen, stone island, walnut cabinetry, integrated appliances and architectural lighting.",
      disclosure: "Conceptual interior study — presented for design inspiration.",
      homepageAssetId: "hp-rooms-kitchens",
      mediaId: "media-room-modular-kitchens",
      catalogueHref: "/designs?room=kitchens",
      classification: "conceptual-room-direction",
      isVerifiedCompletedProject: false,
      published: true,
      status: "placeholder-dev",
    },
    {
      id: "room-explorer-bedrooms",
      slug: "bedrooms",
      displayNumber: "03",
      name: "Bedrooms",
      headline: "A quieter kind of living.",
      description:
        "Soft textiles, calming tones and personal spaces designed for rest.",
      visualDirection:
        "Muted sage, linen bedding, natural timber and indirect lighting.",
      disclosure: "Conceptual interior study — presented for design inspiration.",
      homepageAssetId: "hp-rooms-bedrooms",
      mediaId: "media-gallery-03-sage-bedroom",
      catalogueHref: "/designs?room=bedrooms",
      classification: "conceptual-room-direction",
      isVerifiedCompletedProject: false,
      published: true,
      status: "placeholder-dev",
    },
    {
      id: "room-explorer-dining",
      slug: "dining",
      displayNumber: "04",
      name: "Dining spaces",
      headline: "The art of being together.",
      description:
        "Inviting tables, sculptural lighting and spaces for shared experiences.",
      visualDirection:
        "Dining table, elegant dining chairs, warm materials and sculptural lighting.",
      disclosure: "Conceptual interior study — presented for design inspiration.",
      homepageAssetId: "hp-rooms-dining",
      mediaId: "media-gallery-05-dining",
      catalogueHref: "/designs?room=dining",
      classification: "conceptual-room-direction",
      isVerifiedCompletedProject: false,
      published: true,
      status: "placeholder-dev",
    },
    {
      id: "room-explorer-workspaces",
      slug: "workspaces",
      displayNumber: "05",
      name: "Workspaces",
      headline: "Space for better thinking.",
      description:
        "Focused environments balancing functionality, daylight and comfort.",
      visualDirection:
        "Premium desk, functional storage, glass, timber and greenery.",
      disclosure: "Conceptual interior study — presented for design inspiration.",
      homepageAssetId: "hp-rooms-workspaces",
      mediaId: "media-gallery-04-workspace",
      catalogueHref: "/designs?room=workspaces",
      classification: "conceptual-room-direction",
      isVerifiedCompletedProject: false,
      published: true,
      status: "placeholder-dev",
    },
    {
      id: "room-explorer-wardrobes",
      slug: "wardrobes",
      displayNumber: "06",
      name: "Wardrobes & storage",
      headline: "Everything in its place.",
      description:
        "Thoughtful organization, bespoke joinery and seamless architectural details.",
      visualDirection:
        "Bespoke wardrobe cabinetry, integrated lighting, refined timber finishes and organized storage.",
      disclosure: "Conceptual interior study — presented for design inspiration.",
      homepageAssetId: "hp-rooms-wardrobes",
      mediaId: "media-room-walkin-wardrobe",
      catalogueHref: "/designs?room=wardrobes",
      classification: "conceptual-room-direction",
      isVerifiedCompletedProject: false,
      published: true,
      status: "placeholder-dev",
    },
  ],
};
