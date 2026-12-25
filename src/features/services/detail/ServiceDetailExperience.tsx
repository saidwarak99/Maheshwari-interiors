import type { ProcessStage, ServiceItem } from "@content/types";
import { CommercialExperience } from "./CommercialExperience";
import { ResidentialExperience } from "./ResidentialExperience";
import { WorkplaceExperience } from "./WorkplaceExperience";

export interface ServiceDetailExperienceProps {
  service: ServiceItem;
  processStages: ProcessStage[];
}

/**
 * Dispatches verified service records cleanly to their individually art-directed
 * architectural publication experience.
 */
export function ServiceDetailExperience({
  service,
  processStages,
}: ServiceDetailExperienceProps) {
  if (service.slug === "commercial") {
    return <CommercialExperience service={service} processStages={processStages} />;
  }
  if (service.slug === "office") {
    return <WorkplaceExperience service={service} processStages={processStages} />;
  }
  return <ResidentialExperience service={service} processStages={processStages} />;
}
