import type { Material, Object3D, Texture, WebGLRenderer } from "three";

const TEXTURE_SLOTS = [
  "map",
  "normalMap",
  "roughnessMap",
  "metalnessMap",
  "aoMap",
  "emissiveMap",
  "alphaMap",
  "bumpMap",
  "displacementMap",
] as const;

export function disposeMaterialAndTextures(material: Material) {
  const matRecord = material as unknown as Record<string, unknown>;
  for (const slot of TEXTURE_SLOTS) {
    const tex = matRecord[slot];
    if (tex && typeof (tex as Texture).dispose === "function") {
      (tex as Texture).dispose();
    }
  }
  material.dispose();
}

/**
 * Recursively disposes GPU geometries, materials, and texture slots inside a scene subtree.
 */
export function disposeObject3D(root: Object3D | null | undefined) {
  if (!root) return;
  root.traverse((obj) => {
    const mesh = obj as unknown as {
      geometry?: { dispose?: () => void };
      material?: Material | Material[];
    };
    if (mesh.geometry && typeof mesh.geometry.dispose === "function") {
      mesh.geometry.dispose();
    }
    if (Array.isArray(mesh.material)) {
      for (const m of mesh.material) {
        if (m) disposeMaterialAndTextures(m);
      }
    } else if (mesh.material) {
      disposeMaterialAndTextures(mesh.material);
    }
  });
}

export function disposeStudioRenderer(gl: WebGLRenderer | null | undefined) {
  if (!gl) return;
  try {
    gl.renderLists.dispose();
    gl.dispose();
  } catch {
    // Ignore double disposal after context loss
  }
}
