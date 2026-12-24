"use client";

import type { ThreeEvent } from "@react-three/fiber";
import type { ReactNode } from "react";
import * as THREE from "three";
import {
  getEditableElementSpec,
  type EditableStudioElementId,
  type StudioElementOverride,
} from "../config/studioComposerConfig";

export interface InteractiveStudioElementProps {
  id: EditableStudioElementId;
  composerActive: boolean;
  selected: boolean;
  override: StudioElementOverride;
  applySpatialTransform?: boolean;
  onSelectElement: (id: EditableStudioElementId) => void;
  onStartDragElement?: (id: EditableStudioElementId, hitPoint: THREE.Vector3) => void;
  children: ReactNode;
}

/**
 * Wraps any 3D element (furniture group or structural envelope) so clicking selects it in the Studio Composer
 * and dragging movable items glides smoothly across the studio floor plane.
 */
export function InteractiveStudioElement({
  id,
  composerActive,
  selected,
  override,
  applySpatialTransform = true,
  onSelectElement,
  onStartDragElement,
  children,
}: InteractiveStudioElementProps) {
  const spec = getEditableElementSpec(id);
  const rotRad = (override.rotationYDeg * Math.PI) / 180;

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    if (!composerActive) return;
    event.stopPropagation();
    onSelectElement(id);
    if (spec.movable && event.button === 0 && onStartDragElement) {
      onStartDragElement(id, event.point);
    }
  };

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    if (!composerActive) return;
    event.stopPropagation();
    if (typeof document !== "undefined") {
      document.body.style.cursor = spec.movable ? "grab" : "pointer";
    }
  };

  const handlePointerOut = () => {
    if (typeof document !== "undefined") {
      document.body.style.cursor = "";
    }
  };

  return (
    <group
      name={`studio-editable-${id}`}
      position={applySpatialTransform ? override.position : undefined}
      rotation={applySpatialTransform ? [0, rotRad, 0] : undefined}
      scale={applySpatialTransform ? [override.scale, override.scale, override.scale] : undefined}
      onPointerDown={handlePointerDown}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {children}
      {composerActive && selected && spec.movable && (
        <mesh
          position={[0, 0.022, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          name={`selection-ring-${id}`}
        >
          <ringGeometry args={[0.72, 0.77, 48]} />
          <meshBasicMaterial color="#F5F3EE" transparent opacity={0.85} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
}

/**
 * Helper to apply true custom pigment colour onto cloned GLTF materials while keeping PBR normal/roughness maps intact.
 */
export function applyCustomTintToObject(
  root: THREE.Object3D,
  hexColor: string,
  defaultHex: string,
  useSolidWhenCustomized: boolean
) {
  const isCustom = hexColor.toUpperCase() !== defaultHex.toUpperCase();
  const nextTint = new THREE.Color(hexColor);

  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || !mesh.material) return;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];

    for (const mat of mats) {
      if (!(mat instanceof THREE.MeshStandardMaterial)) continue;

      if (mat.userData.origMap === undefined) {
        mat.userData.origMap = mat.map ?? null;
        mat.userData.origColor = mat.color.getHex();
      }

      if (!isCustom) {
        if (mat.map !== mat.userData.origMap) {
          mat.map = mat.userData.origMap;
          mat.needsUpdate = true;
        }
        mat.color.setHex(mat.userData.origColor);
      } else {
        if (useSolidWhenCustomized && mat.map !== null) {
          mat.map = null;
          mat.needsUpdate = true;
        }
        mat.color.copy(nextTint);
      }
    }
  });
}

/**
 * Deep-clones materials on a Three.js hierarchy so mutating one piece's colour
 * never affects cached useGLTF assets or sibling models (e.g., two ceramic vases).
 */
export function cloneUniqueMaterials(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || !mesh.material) return;
    const cloned = Array.isArray(mesh.material)
      ? mesh.material.map((m) => m.clone())
      : mesh.material.clone();
    const list = Array.isArray(cloned) ? cloned : [cloned];
    for (const m of list) {
      if (m instanceof THREE.MeshStandardMaterial) {
        m.userData.origMap = m.map ?? null;
        m.userData.origColor = m.color.getHex();
      }
    }
    mesh.material = cloned;
  });
}
