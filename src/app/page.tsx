import { contentRepo } from "@content/repositories";
import { ArchitecturalThresholdHero } from "@features/home/ArchitecturalThresholdHero";
import { AtelierSection } from "@features/home/AtelierSection";
import { DetailsSection, type ResolvedMaterialStudy } from "@features/home/DetailsSection";
import { GallerySection, type ResolvedGalleryStudy } from "@features/home/GallerySection";
import { PhilosophySection } from "@features/home/PhilosophySection";
import type { ResolvedExplorerRoom } from "@features/home/roomSelection";
import { RoomsSection } from "@features/home/RoomsSection";
import { StudioSection } from "@features/home/StudioSection";
import { YourSpaceSection } from "@features/home/YourSpaceSection";

export default async function HomePage() {
  const [
    business,
    selectedHero,
    philosophyAssets,
    galleryChapter,
    galleryAssets,
    roomsChapter,
    roomsAssets,
    atelierChapter,
    atelierAssets,
    detailsChapter,
    detailsAssets,
    studioChapter,
    studioAssets,
    publishedStats,
    yourSpaceChapter,
    yourSpaceAssets,
  ] = await Promise.all([
    contentRepo.business.getBusinessInfo(),
    contentRepo.media.getSelectedHeroAsset(),
    contentRepo.media.listHomepageAssets("philosophy"),
    contentRepo.gallery.getGalleryChapter(),
    contentRepo.media.listHomepageAssets("gallery"),
    contentRepo.rooms.getRoomsChapter(),
    contentRepo.media.listHomepageAssets("rooms"),
    contentRepo.atelier.getAtelierChapter(),
    contentRepo.media.listHomepageAssets("atelier"),
    contentRepo.details.getDetailsChapter(),
    contentRepo.media.listHomepageAssets("details"),
    contentRepo.studio.getStudioChapter(),
    contentRepo.media.listHomepageAssets("studio"),
    contentRepo.business.listPublishedBusinessStats(),
    contentRepo.yourSpace.getYourSpaceChapter(),
    contentRepo.media.listHomepageAssets("your-space"),
  ]);

  const philosophyPrimary = philosophyAssets[0];
  const atelierAsset = atelierAssets.find(
    (item) => item.id === atelierChapter.homepageAssetId
  );
  const studioAsset = studioAssets.find(
    (item) => item.id === studioChapter.homepageAssetId
  );
  const yourSpaceAsset = yourSpaceAssets.find(
    (item) => item.id === yourSpaceChapter.homepageAssetId
  );

  if (!selectedHero || !philosophyPrimary || !atelierAsset || !studioAsset || !yourSpaceAsset) {
    throw new Error("Required homepage hero, philosophy, atelier, studio, or closing assets are missing.");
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

  const detailsAssetById = new Map(detailsAssets.map((item) => [item.id, item]));
  const resolvedMaterials: ResolvedMaterialStudy[] = detailsChapter.studies.map((study) => {
    const asset = detailsAssetById.get(study.homepageAssetId);
    if (!asset) {
      throw new Error(`Missing material asset "${study.homepageAssetId}" for "${study.slug}".`);
    }
    return { ...study, asset };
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
      <AtelierSection content={atelierChapter} asset={atelierAsset} />
      <DetailsSection content={detailsChapter} studies={resolvedMaterials} />
      <StudioSection
        content={studioChapter}
        asset={studioAsset}
        publishedStats={publishedStats}
      />
      <YourSpaceSection content={yourSpaceChapter} asset={yourSpaceAsset} />
    </>
  );
}
