import { contentRepo } from "@content/repositories";
import { ArchitecturalThresholdHero } from "@features/home/ArchitecturalThresholdHero";
import { AtelierBoundary } from "@features/home/AtelierBoundary";
import { GallerySection, type ResolvedGalleryStudy } from "@features/home/GallerySection";
import { PhilosophySection } from "@features/home/PhilosophySection";
import type { ResolvedExplorerRoom } from "@features/home/roomSelection";
import { RoomsSection } from "@features/home/RoomsSection";

export default async function HomePage() {
  const [
    business,
    selectedHero,
    philosophyAssets,
    galleryChapter,
    galleryAssets,
    roomsChapter,
    roomsAssets,
  ] = await Promise.all([
    contentRepo.business.getBusinessInfo(),
    contentRepo.media.getSelectedHeroAsset(),
    contentRepo.media.listHomepageAssets("philosophy"),
    contentRepo.gallery.getGalleryChapter(),
    contentRepo.media.listHomepageAssets("gallery"),
    contentRepo.rooms.getRoomsChapter(),
    contentRepo.media.listHomepageAssets("rooms"),
  ]);

  const philosophyPrimary = philosophyAssets[0];

  if (!selectedHero || !philosophyPrimary) {
    throw new Error("Required homepage hero or philosophy assets are missing.");
  }

  const galleryAssetById = new Map(galleryAssets.map((item) => [item.id, item]));
  const resolvedStudies: ResolvedGalleryStudy[] = galleryChapter.studies.map((study) => {
    const asset = galleryAssetById.get(study.homepageAssetId);
    if (!asset) {
      throw new Error(`Missing gallery asset "${study.homepageAssetId}" for "${study.slug}".`);
    }
    return { ...study, asset };
  });

  const roomAssetById = new Map(roomsAssets.map((item) => [item.id, item]));
  const resolvedRooms: ResolvedExplorerRoom[] = roomsChapter.rooms.map((room) => {
    const asset = roomAssetById.get(room.homepageAssetId);
    if (!asset) {
      throw new Error(`Missing room explorer asset "${room.homepageAssetId}" for "${room.slug}".`);
    }
    return { ...room, asset };
  });

  return (
    <>
      <ArchitecturalThresholdHero
        heroAsset={selectedHero}
        supportingHeadline={business.supportingHeadline}
        serviceRegion={business.serviceRegion}
      />
      <PhilosophySection content={business.philosophyChapter} asset={philosophyPrimary} />
      <GallerySection content={galleryChapter} studies={resolvedStudies} />
      <RoomsSection content={roomsChapter} rooms={resolvedRooms} />
      <AtelierBoundary />
    </>
  );
}
