export { LivingStudioFoundationClient } from "./components/LivingStudioFoundationClient";
export {
  ARCHITECTURAL_HOTSPOTS,
  DEV_INSPECTION_PRESETS,
  GUIDED_CAMERA_STOPS,
  INITIAL_STUDIO_CAMERA,
  PAVILION_DIMENSIONS,
  STUDIO_PERFORMANCE_BUDGET,
  STUDIO_RUNTIME_ASSETS,
} from "./config/sceneConfig";
export type {
  DevInspectionPresetId,
  InspectionPreset,
  StudioGuidedStop,
  StudioHotspotItem,
} from "./config/sceneConfig";
export { detectStudioCapability } from "./utils/capability";
export type { StudioCapabilityReport } from "./utils/capability";
