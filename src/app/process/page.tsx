import type { Metadata } from "next";
import { contentRepo } from "@content/repositories";
import { ProcessJourney } from "@features/process/ProcessJourney";

export const metadata: Metadata = {
  title: "Process — From Thought to Form",
  description:
    "The four-stage design and execution workflow of Maheshwari Interiors: Connect, Design & Quote, Execute, and Handover.",
  alternates: {
    canonical: "/process",
  },
};

export default async function ProcessPage() {
  const business = await contentRepo.business.getBusinessInfo();
  return <ProcessJourney stages={business.processStages} brandName={business.brandName} />;
}
