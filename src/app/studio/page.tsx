import type { Metadata } from "next";
import { contentRepo } from "@content/repositories";
import { StudioExperience } from "@features/studio/StudioExperience";

export const metadata: Metadata = {
  title: "Studio — Practice & Philosophy",
  description:
    "Maheshwari Interiors (formerly known as OM Creative Works) — our Hyderabad interior design philosophy, practice values, and thoughtful planning approach.",
  alternates: {
    canonical: "/studio",
  },
};

export default async function StudioPage() {
  const business = await contentRepo.business.getBusinessInfo();
  return <StudioExperience business={business} />;
}
