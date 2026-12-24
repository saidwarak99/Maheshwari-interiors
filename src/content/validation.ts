import type {
  DesignItem,
  DesignStyle,
  GalleryStudy,
  HomepageAssetConfig,
  LivingStudioScene,
  MaterialJournalStudy,
  MaterialSpec,
  MediaAsset,
  Project,
  RoomCategory,
  RoomExplorerItem,
  ServiceItem,
  StudioChapterContent,
  YourSpaceChapterContent,
} from "./types";

export interface ContentBundle {
  media: MediaAsset[];
  roomCategories: RoomCategory[];
  designStyles: DesignStyle[];
  materials: MaterialSpec[];
  projects: Project[];
  designs: DesignItem[];
  services: ServiceItem[];
  scenes: LivingStudioScene[];
  homepageAssets?: HomepageAssetConfig[];
  galleryStudies?: GalleryStudy[];
  roomExplorerItems?: RoomExplorerItem[];
  materialStudies?: MaterialJournalStudy[];
  studioContent?: StudioChapterContent;
  yourSpaceContent?: YourSpaceChapterContent;
}

export interface ValidationIssue {
  scope: string;
  message: string;
}

function assertUnique(items: Array<{ id: string; slug: string }>, scope: string, issues: ValidationIssue[]) {
  const ids = new Set<string>();
  const slugs = new Set<string>();
  for (const item of items) {
    if (!item.id.trim()) {
      issues.push({ scope, message: `Empty id detected in ${scope}.` });
    }
    if (ids.has(item.id)) {
      issues.push({ scope, message: `Duplicate id "${item.id}" in ${scope}.` });
    }
    ids.add(item.id);

    if (!item.slug.trim()) {
      issues.push({ scope, message: `Empty slug on "${item.id}" in ${scope}.` });
    }
    if (slugs.has(item.slug)) {
      issues.push({ scope, message: `Duplicate slug "${item.slug}" in ${scope}.` });
    }
    slugs.add(item.slug);
  }
}

/**
 * Validates content integrity: unique IDs/slugs, valid media & taxonomy references,
 * and enforces that unverified projects cannot be marked published for public display.
 */
export function validateContentBundle(bundle: ContentBundle): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  const mediaIds = new Set<string>();
  for (const media of bundle.media) {
    if (mediaIds.has(media.id)) {
      issues.push({ scope: "media", message: `Duplicate media id "${media.id}".` });
    }
    mediaIds.add(media.id);
    if (!media.alt.trim()) {
      issues.push({ scope: "media", message: `Missing alt text on media "${media.id}".` });
    }
  }

  assertUnique(bundle.roomCategories, "roomCategories", issues);
  assertUnique(bundle.designStyles, "designStyles", issues);
  assertUnique(bundle.materials, "materials", issues);
  assertUnique(bundle.projects, "projects", issues);
  assertUnique(bundle.designs, "designs", issues);
  assertUnique(bundle.services, "services", issues);
  assertUnique(bundle.scenes, "scenes", issues);

  const roomIds = new Set(bundle.roomCategories.map((r) => r.id));
  const styleIds = new Set(bundle.designStyles.map((s) => s.id));
  const materialIds = new Set(bundle.materials.map((m) => m.id));

  const projectSlugs = new Set(bundle.projects.map((p) => p.slug));

  for (const project of bundle.projects) {
    if (
      (project.published || project.publicationStatus === "published") &&
      (!project.verified ||
        !project.published ||
        project.publicationStatus !== "published" ||
        project.contentApprovalStatus !== "approved" ||
        !project.sourceProvenance.clientConfirmed ||
        project.sourceProvenance.verificationState !== "verified-client-approved")
    ) {
      issues.push({
        scope: "projects",
        message: `Project "${project.slug}" is published without verification.`,
      });
    }
    if (project.heroMediaId && !mediaIds.has(project.heroMediaId)) {
      issues.push({
        scope: "projects",
        message: `Unknown heroMediaId "${project.heroMediaId}" on project "${project.slug}".`,
      });
    }
    if (project.mobileCoverMediaId && !mediaIds.has(project.mobileCoverMediaId)) {
      issues.push({
        scope: "projects",
        message: `Unknown mobileCoverMediaId "${project.mobileCoverMediaId}" on project "${project.slug}".`,
      });
    }
    for (const mId of project.galleryMediaIds) {
      if (!mediaIds.has(mId)) {
        issues.push({
          scope: "projects",
          message: `Unknown galleryMediaIds entry "${mId}" on project "${project.slug}".`,
        });
      }
    }
    for (const matId of project.materialIds) {
      if (!materialIds.has(matId)) {
        issues.push({
          scope: "projects",
          message: `Unknown material "${matId}" on project "${project.slug}".`,
        });
      }
    }
    for (const relSlug of project.relatedProjectSlugs) {
      if (!projectSlugs.has(relSlug)) {
        issues.push({
          scope: "projects",
          message: `Unknown relatedProjectSlugs entry "${relSlug}" on project "${project.slug}".`,
        });
      }
    }
    for (const mId of project.mediaIds) {
      if (!mediaIds.has(mId)) {
        issues.push({ scope: "projects", message: `Unknown media "${mId}" on project "${project.slug}".` });
      }
    }
    for (const chapter of project.spatialChapters) {
      if (!roomIds.has(chapter.roomCategoryId)) {
        issues.push({
          scope: "projects",
          message: `Unknown roomCategoryId "${chapter.roomCategoryId}" on chapter "${chapter.id}".`,
        });
      }
      for (const mId of chapter.mediaIds) {
        if (!mediaIds.has(mId)) {
          issues.push({
            scope: "projects",
            message: `Unknown media "${mId}" on chapter "${chapter.id}".`,
          });
        }
      }
      for (const matId of chapter.materialIds) {
        if (!materialIds.has(matId)) {
          issues.push({
            scope: "projects",
            message: `Unknown material "${matId}" on chapter "${chapter.id}".`,
          });
        }
      }
    }
    for (const room of project.rooms) {
      if (!roomIds.has(room.roomCategoryId)) {
        issues.push({
          scope: "projects",
          message: `Unknown roomCategoryId "${room.roomCategoryId}" on room "${room.slug}".`,
        });
      }
      for (const matId of room.materialIds) {
        if (!materialIds.has(matId)) {
          issues.push({
            scope: "projects",
            message: `Unknown material "${matId}" on room "${room.slug}".`,
          });
        }
      }
    }
  }

  const designIds = new Set(bundle.designs.map((d) => d.id));

  for (const design of bundle.designs) {
    if (!roomIds.has(design.roomCategoryId)) {
      issues.push({
        scope: "designs",
        message: `Unknown roomCategoryId "${design.roomCategoryId}" on design "${design.slug}".`,
      });
    }
    if (design.collectionId !== design.roomCategoryId) {
      issues.push({
        scope: "designs",
        message: `Mismatched collectionId "${design.collectionId}" vs roomCategoryId "${design.roomCategoryId}" on design "${design.slug}".`,
      });
    }
    if (
      (design.published || design.publicationStatus === "published") &&
      (design.contentApprovalStatus !== "approved" || design.publicationStatus !== "published" || !design.published)
    ) {
      issues.push({
        scope: "designs",
        message: `Design "${design.slug}" cannot be published without approved contentApprovalStatus.`,
      });
    }
    if (design.coverMediaId && !mediaIds.has(design.coverMediaId)) {
      issues.push({
        scope: "designs",
        message: `Unknown coverMediaId "${design.coverMediaId}" on design "${design.slug}".`,
      });
    }
    if (design.mobileCoverMediaId && !mediaIds.has(design.mobileCoverMediaId)) {
      issues.push({
        scope: "designs",
        message: `Unknown mobileCoverMediaId "${design.mobileCoverMediaId}" on design "${design.slug}".`,
      });
    }
    for (const relId of design.relatedDesignIds) {
      if (!designIds.has(relId)) {
        issues.push({
          scope: "designs",
          message: `Unknown relatedDesignId "${relId}" on design "${design.slug}".`,
        });
      }
    }
    for (const sId of design.styleIds) {
      if (!styleIds.has(sId)) {
        issues.push({ scope: "designs", message: `Unknown style "${sId}" on design "${design.slug}".` });
      }
    }
    for (const matId of design.materialIds) {
      if (!materialIds.has(matId)) {
        issues.push({ scope: "designs", message: `Unknown material "${matId}" on design "${design.slug}".` });
      }
    }
    for (const mId of design.galleryMediaIds) {
      if (!mediaIds.has(mId)) {
        issues.push({
          scope: "designs",
          message: `Unknown galleryMediaIds entry "${mId}" on design "${design.slug}".`,
        });
      }
    }
    for (const mId of design.mediaIds) {
      if (!mediaIds.has(mId)) {
        issues.push({ scope: "designs", message: `Unknown media "${mId}" on design "${design.slug}".` });
      }
    }
  }

  for (const scene of bundle.scenes) {
    if (!mediaIds.has(scene.fallbackMediaId)) {
      issues.push({
        scope: "scenes",
        message: `Unknown fallbackMediaId "${scene.fallbackMediaId}" on scene "${scene.slug}".`,
      });
    }
    for (const stop of scene.cameraStops) {
      if (!roomIds.has(stop.roomCategoryId)) {
        issues.push({
          scope: "scenes",
          message: `Unknown roomCategoryId "${stop.roomCategoryId}" on cameraStop "${stop.id}".`,
        });
      }
    }
  }

  if (bundle.homepageAssets) {
    const slotIds = new Set<string>();
    for (const item of bundle.homepageAssets) {
      if (slotIds.has(item.id)) {
        issues.push({ scope: "homepageAssets", message: `Duplicate id "${item.id}".` });
      }
      slotIds.add(item.id);
      if (!mediaIds.has(item.mediaId)) {
        issues.push({
          scope: "homepageAssets",
          message: `Unknown mediaId "${item.mediaId}" on homepage asset "${item.id}".`,
        });
      }
      if (!item.alt.trim()) {
        issues.push({ scope: "homepageAssets", message: `Missing alt on "${item.id}".` });
      }
      if (item.roomCategoryId && !roomIds.has(item.roomCategoryId)) {
        issues.push({
          scope: "homepageAssets",
          message: `Unknown roomCategoryId "${item.roomCategoryId}" on "${item.id}".`,
        });
      }
    }
  }

  if (bundle.galleryStudies) {
    assertUnique(bundle.galleryStudies, "galleryStudies", issues);
    const hpIds = new Set((bundle.homepageAssets ?? []).map((h) => h.id));
    for (const study of bundle.galleryStudies) {
      if (study.classification !== "conceptual-study" || study.isVerifiedCompletedProject) {
        issues.push({
          scope: "galleryStudies",
          message: `Gallery study "${study.slug}" must remain classified as a conceptual study.`,
        });
      }
      if (!mediaIds.has(study.mediaId)) {
        issues.push({
          scope: "galleryStudies",
          message: `Unknown mediaId "${study.mediaId}" on gallery study "${study.slug}".`,
        });
      }
      if (bundle.homepageAssets && !hpIds.has(study.homepageAssetId)) {
        issues.push({
          scope: "galleryStudies",
          message: `Unknown homepageAssetId "${study.homepageAssetId}" on gallery study "${study.slug}".`,
        });
      }
    }
  }

  if (bundle.roomExplorerItems) {
    assertUnique(bundle.roomExplorerItems, "roomExplorerItems", issues);
    const hpIds = new Set((bundle.homepageAssets ?? []).map((h) => h.id));
    for (const room of bundle.roomExplorerItems) {
      if (
        room.classification !== "conceptual-room-direction" ||
        room.isVerifiedCompletedProject
      ) {
        issues.push({
          scope: "roomExplorerItems",
          message: `Room explorer category "${room.slug}" must remain classified as a conceptual room direction.`,
        });
      }
      if (!mediaIds.has(room.mediaId)) {
        issues.push({
          scope: "roomExplorerItems",
          message: `Unknown mediaId "${room.mediaId}" on room explorer "${room.slug}".`,
        });
      }
      if (bundle.homepageAssets && !hpIds.has(room.homepageAssetId)) {
        issues.push({
          scope: "roomExplorerItems",
          message: `Unknown homepageAssetId "${room.homepageAssetId}" on room explorer "${room.slug}".`,
        });
      }
      if (!room.catalogueHref.startsWith("/designs?room=")) {
        issues.push({
          scope: "roomExplorerItems",
          message: `Invalid catalogueHref "${room.catalogueHref}" on room explorer "${room.slug}".`,
        });
      }
    }
  }

  if (bundle.materialStudies) {
    assertUnique(bundle.materialStudies, "materialStudies", issues);
    const hpIds = new Set((bundle.homepageAssets ?? []).map((h) => h.id));
    for (const study of bundle.materialStudies) {
      if (
        study.classification !== "conceptual-material-study" ||
        study.isVerifiedCompletedProject
      ) {
        issues.push({
          scope: "materialStudies",
          message: `Material study "${study.slug}" must remain classified as a conceptual material study.`,
        });
      }
      if (!mediaIds.has(study.mediaId)) {
        issues.push({
          scope: "materialStudies",
          message: `Unknown mediaId "${study.mediaId}" on material study "${study.slug}".`,
        });
      }
      if (bundle.homepageAssets && !hpIds.has(study.homepageAssetId)) {
        issues.push({
          scope: "materialStudies",
          message: `Unknown homepageAssetId "${study.homepageAssetId}" on material study "${study.slug}".`,
        });
      }
    }
  }

  if (bundle.studioContent) {
    const s = bundle.studioContent;
    const hpIds = new Set((bundle.homepageAssets ?? []).map((h) => h.id));
    if (s.classification !== "conceptual-studio-study" || s.isVerifiedCompletedProject) {
      issues.push({
        scope: "studioContent",
        message: "Studio chapter imagery must remain classified as a conceptual studio study.",
      });
    }
    if (!mediaIds.has(s.mediaId)) {
      issues.push({ scope: "studioContent", message: `Unknown mediaId "${s.mediaId}" on studio chapter.` });
    }
    if (bundle.homepageAssets && !hpIds.has(s.homepageAssetId)) {
      issues.push({
        scope: "studioContent",
        message: `Unknown homepageAssetId "${s.homepageAssetId}" on studio chapter.`,
      });
    }
    if (s.processStages.length !== 4) {
      issues.push({ scope: "studioContent", message: "Studio chapter must define four proposed process stages." });
    }
  }

  if (bundle.yourSpaceContent) {
    const y = bundle.yourSpaceContent;
    const hpIds = new Set((bundle.homepageAssets ?? []).map((h) => h.id));
    if (y.classification !== "conceptual-closing-study" || y.isVerifiedCompletedProject) {
      issues.push({
        scope: "yourSpaceContent",
        message: "Your Space chapter imagery must remain classified as a conceptual closing study.",
      });
    }
    if (!mediaIds.has(y.mediaId)) {
      issues.push({ scope: "yourSpaceContent", message: `Unknown mediaId "${y.mediaId}" on Your Space chapter.` });
    }
    if (bundle.homepageAssets && !hpIds.has(y.homepageAssetId)) {
      issues.push({
        scope: "yourSpaceContent",
        message: `Unknown homepageAssetId "${y.homepageAssetId}" on Your Space chapter.`,
      });
    }
  }

  return issues;
}
