import type { Metadata } from "next";
import { contentRepo } from "@content/repositories";
import { SavedShortlistClient } from "@features/catalogue";
import { getPublicEnv } from "@lib/env";

export const metadata: Metadata = {
  title: "Saved Shortlist",
  description:
    "Review your saved architectural showroom concepts locally inside your browser and share your preferences with Maheshwari Interiors.",
  alternates: {
    canonical: "/saved",
  },
};

export default async function SavedDesignsPage() {
  const [publishedDesigns, collections, mediaPool, business] = await Promise.all([
    contentRepo.catalogue.listDesigns(),
    contentRepo.catalogue.listRoomCategories(),
    contentRepo.media.listMedia(),
    contentRepo.business.getBusinessInfo(),
  ]);
  const { publicSiteOrigin } = getPublicEnv();

  return (
    <SavedShortlistClient
      publishedDesigns={publishedDesigns}
      collections={collections}
      mediaPool={mediaPool}
      whatsappDigits={business.verifiedContacts.whatsapp.value}
      siteUrl={publicSiteOrigin ?? ""}
    />
  );
}
