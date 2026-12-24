import type {
  DesignItem,
  DesignStyle,
  MaterialSpec,
  MediaAsset,
  RoomCategory,
} from "@content/types";
import { isApprovedPublishedDesign } from "./discovery";

export interface ResolvedDesignMedia {
  media: MediaAsset;
  caption: string | null;
}

export interface ResolvedCatalogueDesign {
  design: DesignItem;
  collection: RoomCategory | null;
  coverMedia: ResolvedDesignMedia | null;
  mobileCoverMedia: ResolvedDesignMedia | null;
  galleryMedia: ResolvedDesignMedia[];
  styles: DesignStyle[];
  materials: MaterialSpec[];
}

export interface ResolvedCollectionCard {
  collection: RoomCategory;
  coverMedia: MediaAsset | null;
  designCount: number;
}

export interface AvailableShowroomFilterOptions {
  styles: DesignStyle[];
  materials: MaterialSpec[];
  colours: string[];
}

/**
 * Resolves a DesignItem's imagery, collection taxonomy, styles, and materials against typed pools.
 * Never invents missing metadata or stretches tiny cropped details into primary covers.
 */
export function resolveCatalogueDesign(
  design: DesignItem,
  collections: RoomCategory[],
  stylesPool: DesignStyle[],
  materialsPool: MaterialSpec[],
  mediaPool: MediaAsset[]
): ResolvedCatalogueDesign {
  const mediaById = new Map(mediaPool.map((m) => [m.id, m]));
  const styleById = new Map(stylesPool.map((s) => [s.id, s]));
  const materialById = new Map(materialsPool.map((m) => [m.id, m]));
  const collection = collections.find((c) => c.id === design.collectionId) ?? null;

  const resolveMedia = (id: string | null): ResolvedDesignMedia | null => {
    if (!id) return null;
    const media = mediaById.get(id);
    if (!media || !media.src) return null;
    return {
      media,
      caption: design.imageCaptions[id] ?? null,
    };
  };

  const coverMedia = resolveMedia(design.coverMediaId);
  const mobileCoverMedia = resolveMedia(design.mobileCoverMediaId) ?? coverMedia;

  const galleryIds =
    design.galleryMediaIds.length > 0 ? design.galleryMediaIds : design.mediaIds;
  const galleryMedia = galleryIds
    .map((id) => resolveMedia(id))
    .filter((item): item is ResolvedDesignMedia => Boolean(item));

  const styles = design.styleIds
    .map((id) => styleById.get(id))
    .filter((s): s is DesignStyle => Boolean(s));

  const materials = design.materialIds
    .map((id) => materialById.get(id))
    .filter((m): m is MaterialSpec => Boolean(m));

  return {
    design,
    collection,
    coverMedia,
    mobileCoverMedia,
    galleryMedia,
    styles,
    materials,
  };
}

/**
 * Resolves all 8 showroom collections for the Collection Navigator, counting only
 * approved/published designs and enforcing minimum natural resolution on covers.
 */
export function resolveCollectionCards(
  collections: RoomCategory[],
  designs: DesignItem[],
  mediaPool: MediaAsset[]
): ResolvedCollectionCard[] {
  const publishedDesigns = designs.filter(isApprovedPublishedDesign);
  const mediaById = new Map(mediaPool.map((m) => [m.id, m]));

  return [...collections]
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((collection) => {
      const candidateMedia = collection.coverMediaId
        ? mediaById.get(collection.coverMediaId) ?? null
        : null;
      // Guard against stretching small detail crops (< 800px) into collection hero frames
      const coverMedia =
        candidateMedia && candidateMedia.src && candidateMedia.width >= 800
          ? candidateMedia
          : null;
      const designCount = publishedDesigns.filter(
        (d) => d.collectionId === collection.id
      ).length;

      return {
        collection,
        coverMedia,
        designCount,
      };
    });
}

/**
 * Computes only Styles, Materials, and Colour Palette options that genuinely appear
 * inside published catalogue designs so dead zero-match filter toggles are never offered.
 */
export function deriveAvailableFilterOptions(
  designs: DesignItem[],
  stylesPool: DesignStyle[],
  materialsPool: MaterialSpec[]
): AvailableShowroomFilterOptions {
  const published = designs.filter(isApprovedPublishedDesign);
  const usedStyleIds = new Set<string>();
  const usedMaterialIds = new Set<string>();
  const usedColours: string[] = [];
  const seenColours = new Set<string>();

  for (const design of published) {
    for (const sId of design.styleIds) usedStyleIds.add(sId);
    for (const mId of design.materialIds) usedMaterialIds.add(mId);
    for (const colour of design.colourPaletteTags) {
      const clean = colour.trim();
      const key = clean.toLowerCase();
      if (clean && !seenColours.has(key)) {
        seenColours.add(key);
        usedColours.push(clean);
      }
    }
  }

  return {
    styles: stylesPool.filter((s) => usedStyleIds.has(s.id)),
    materials: materialsPool.filter((m) => usedMaterialIds.has(m.id)),
    colours: usedColours,
  };
}
