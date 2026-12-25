import type { Metadata } from "next";
import { contentRepo } from "@content/repositories";
import {
  BEYOND_AESTHETICS_CONTENT,
  BeyondAesthetics,
  buildSpatialDisciplines,
  MATERIAL_ATELIER_CONTENT,
  MaterialAtelier,
  SERVICES_CLOSING_CONTENT,
  SERVICES_ENTRANCE_CONTENT,
  ServicesClosing,
  ServicesEntrance,
  SPATIAL_EXPERIENCES_HEADER,
  SpatialExperienceExplorer,
} from "@features/services";

export const metadata: Metadata = {
  title: "Services — Architectural & Interior Design",
  description:
    "Explore Residential, Commercial, and Workplace interior design & execution services across Hyderabad by Maheshwari Interiors.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services | Maheshwari Interiors",
    description:
      "Thoughtfully imagined Residential, Commercial, and Workplace interiors across Hyderabad.",
    url: "/services",
    type: "website",
  },
};

export default async function ServicesPage() {
  const [services, mediaList] = await Promise.all([
    contentRepo.services.listServices(),
    contentRepo.media.listMedia(),
  ]);

  const mediaById = new Map(mediaList.map((item) => [item.id, item]));
  const disciplines = buildSpatialDisciplines(services, mediaById);

  return (
    <>
      <ServicesEntrance content={SERVICES_ENTRANCE_CONTENT} />
      <SpatialExperienceExplorer
        header={SPATIAL_EXPERIENCES_HEADER}
        disciplines={disciplines}
      />
      <MaterialAtelier content={MATERIAL_ATELIER_CONTENT} />
      <BeyondAesthetics content={BEYOND_AESTHETICS_CONTENT} />
      <ServicesClosing content={SERVICES_CLOSING_CONTENT} />
    </>
  );
}
