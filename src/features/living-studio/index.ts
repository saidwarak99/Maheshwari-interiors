export { LivingStudioFoundationClient } from "./components/LivingStudioFoundationClient";
export {
  DEV_INSPECTION_PRESETS,
  INITIAL_STUDIO_CAMERA,
  PAVILION_DIMENSIONS,
  STUDIO_PERFORMANCE_BUDGET,
  STUDIO_RUNTIME_ASSETS,
} from "./config/sceneConfig";
export type {
  DevInspectionPresetId,
  InspectionPreset,
} from "./config/sceneConfig";
export { detectStudioCapability } from "./utils/capability";
export type { StudioCapabilityReport } from "./utils/capability";
