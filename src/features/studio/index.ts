import { contentRepo } from "@content/repositories";

/**
 * Living Studio feature boundary.
 * Three.js / React Three Fiber / Drei will be lazy-loaded only in Phase 5
 * after licensed GLB assets are verified.
 */
export const studioSceneService = contentRepo.scenes;
