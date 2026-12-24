"use client";

import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import {
  applyCustomTintToObject,
  cloneUniqueMaterials,
  InteractiveStudioElement,
} from "../components/StudioSceneInteractions";
import { DRACO_DECODER_PATH, STUDIO_RUNTIME_ASSETS } from "../config/sceneConfig";
import {
  createInitialStudioOverrides,
  type EditableStudioElementId,
  type StudioOverridesMap,
} from "../config/studioComposerConfig";
import { OakDiningTable } from "../scene/ArchitecturalShell";
import { SculptedSofa } from "./SculptedSofa";
import type { StudioPbrSet } from "./useStudioTextures";

useGLTF.setDecoderPath(DRACO_DECODER_PATH);

interface InstancedDiningChairsProps {
  url: string;
  chairTintHex: string;
}

/**
 * Renders 4 instances of Dining Chair 02 in a single GPU InstancedMesh draw call
 * relative to the Dining Set center (-2.85, 0, -2.45) so moving or rotating moves all 4 together.
 */
function InstancedDiningChairs({ url, chairTintHex }: InstancedDiningChairsProps) {
  const gltf = useGLTF(url);
  const instancedRef = useRef<THREE.InstancedMesh>(null);

  const { geometry, material } = useMemo(() => {
    let foundGeo: THREE.BufferGeometry | null = null;
    let foundMat: THREE.Material | THREE.Material[] | null = null;
    gltf.scene.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (!foundGeo && m.isMesh) {
        foundGeo = m.geometry;
        const cloned = Array.isArray(m.material)
          ? m.material.map((x) => x.clone())
          : m.material.clone();
        const list = Array.isArray(cloned) ? cloned : [cloned];
        for (const item of list) {
          if (item instanceof THREE.MeshStandardMaterial) {
            item.userData.origMap = item.map ?? null;
            item.userData.origColor = item.color.getHex();
          }
        }
        foundMat = cloned;
      }
    });
    return { geometry: foundGeo, material: foundMat };
  }, [gltf.scene]);

  useEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;
    applyCustomTintToObject(mesh, chairTintHex, "#FFFFFF", true);
  }, [chairTintHex]);

  const placements = useMemo(
    () => [
      { pos: [-0.50, -0.002, -0.57] as [number, number, number], rotY: 0 },
      { pos: [0.50, -0.002, -0.57] as [number, number, number], rotY: 0 },
      { pos: [-0.50, -0.002, 0.57] as [number, number, number], rotY: Math.PI },
      { pos: [0.50, -0.002, 0.57] as [number, number, number], rotY: Math.PI },
    ],
    []
  );

  useEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    placements.forEach((p, idx) => {
      dummy.position.set(p.pos[0], p.pos[1], p.pos[2]);
      dummy.rotation.set(0, p.rotY, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [placements]);

  if (!geometry || !material) return null;

  return (
    <instancedMesh
      ref={instancedRef}
      args={[geometry, material, placements.length]}
      castShadow
      receiveShadow
      name="dining-chairs-instanced"
    />
  );
}

function configureMeshFlags(root: THREE.Object3D, castShadow: boolean) {
  root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      obj.castShadow = castShadow;
      obj.receiveShadow = true;
    }
  });
}

export interface HeroFurnitureEnsembleProps {
  textures: StudioPbrSet;
  overrides?: StudioOverridesMap;
  composerActive?: boolean;
  selectedId?: EditableStudioElementId | null;
  onSelectElement?: (id: EditableStudioElementId) => void;
  onStartDragElement?: (id: EditableStudioElementId, hitPoint: THREE.Vector3) => void;
}

/**
 * Renders verified CC0 hero furniture models & sculpted linen sofa cleanly grounded onto zones
 * with live material finish customization and spatial floor translation/rotation support.
 */
export function HeroFurnitureEnsemble({
  textures,
  overrides,
  composerActive = false,
  selectedId = null,
  onSelectElement,
  onStartDragElement,
}: HeroFurnitureEnsembleProps) {
  const activeOverrides = useMemo(
    () => overrides ?? createInitialStudioOverrides(),
    [overrides]
  );

  const models = STUDIO_RUNTIME_ASSETS.models;

  const armChairGltf = useGLTF(models.armChair);
  const coffeeTableGltf = useGLTF(models.coffeeTable);
  const cabinetGltf = useGLTF(models.woodenCabinet);
  const pendantGltf = useGLTF(models.pendantLamp);
  const vaseGltf = useGLTF(models.ceramicVase);
  const plantGltf = useGLTF(models.pottedPlant);

  const cloned = useMemo(() => {
    const chair = armChairGltf.scene.clone(true);
    const table = coffeeTableGltf.scene.clone(true);
    const cabinet = cabinetGltf.scene.clone(true);
    const pendant = pendantGltf.scene.clone(true);
    const vase = vaseGltf.scene.clone(true);
    const diningVase = vaseGltf.scene.clone(true);
    const plant = plantGltf.scene.clone(true);

    cloneUniqueMaterials(chair);
    cloneUniqueMaterials(table);
    cloneUniqueMaterials(cabinet);
    cloneUniqueMaterials(pendant);
    cloneUniqueMaterials(vase);
    cloneUniqueMaterials(diningVase);
    cloneUniqueMaterials(plant);

    configureMeshFlags(chair, true);
    configureMeshFlags(table, true);
    configureMeshFlags(cabinet, true);
    configureMeshFlags(vase, false);
    configureMeshFlags(diningVase, false);
    configureMeshFlags(plant, false);
    configureMeshFlags(pendant, false);

    return { chair, table, cabinet, pendant, vase, diningVase, plant };
  }, [
    armChairGltf.scene,
    coffeeTableGltf.scene,
    cabinetGltf.scene,
    pendantGltf.scene,
    vaseGltf.scene,
    plantGltf.scene,
  ]);

  // Apply live user tint customizations safely onto uniquely cloned materials
  useEffect(() => {
    applyCustomTintToObject(
      cloned.table,
      activeOverrides["coffee-table"].color,
      "#FFFFFF",
      true
    );
    applyCustomTintToObject(
      cloned.chair,
      activeOverrides.armchair.color,
      "#FFFFFF",
      true
    );
    applyCustomTintToObject(
      cloned.cabinet,
      activeOverrides.cabinet.color,
      "#FFFFFF",
      true
    );
    applyCustomTintToObject(
      cloned.plant,
      activeOverrides.plant.color,
      "#FFFFFF",
      true
    );
  }, [cloned, activeOverrides]);

  const handleSelect = (id: EditableStudioElementId) => onSelectElement?.(id);

  return (
    <group name="hero-furniture-ensemble">
      {/* Zone 02: Sculpted contemporary neutral linen modular sofa */}
      <InteractiveStudioElement
        id="sofa"
        composerActive={composerActive}
        selected={selectedId === "sofa"}
        override={activeOverrides.sofa}
        onSelectElement={handleSelect}
        onStartDragElement={onStartDragElement}
      >
        <SculptedSofa
          textures={textures}
          upholsteryColor={activeOverrides.sofa.color}
          bolsterColor={activeOverrides.sofa.secondaryColor ?? "#C9C2B4"}
        />
      </InteractiveStudioElement>

      {/* Zone 02: Coffee Table + Ceramic Vessel anchored atop it */}
      <InteractiveStudioElement
        id="coffee-table"
        composerActive={composerActive}
        selected={selectedId === "coffee-table"}
        override={activeOverrides["coffee-table"]}
        onSelectElement={handleSelect}
        onStartDragElement={onStartDragElement}
      >
        <primitive object={cloned.table} name="hero-coffee-table" />
        <primitive
          object={cloned.vase}
          position={[-0.02, 0.389, -0.23]}
          rotation={[0, 0.4, 0]}
          name="decor-ceramic-vase"
        />
      </InteractiveStudioElement>

      {/* Zone 02: Lounge Armchair */}
      <InteractiveStudioElement
        id="armchair"
        composerActive={composerActive}
        selected={selectedId === "armchair"}
        override={activeOverrides.armchair}
        onSelectElement={handleSelect}
        onStartDragElement={onStartDragElement}
      >
        <primitive object={cloned.chair} name="hero-lounge-chair" />
      </InteractiveStudioElement>

      {/* Zone 02 / Zone 04: Fluted Credenza */}
      <InteractiveStudioElement
        id="cabinet"
        composerActive={composerActive}
        selected={selectedId === "cabinet"}
        override={activeOverrides.cabinet}
        onSelectElement={handleSelect}
        onStartDragElement={onStartDragElement}
      >
        <primitive object={cloned.cabinet} name="hero-fluted-cabinet" />
      </InteractiveStudioElement>

      {/* Zone 02 Corner Greenery */}
      <InteractiveStudioElement
        id="plant"
        composerActive={composerActive}
        selected={selectedId === "plant"}
        override={activeOverrides.plant}
        onSelectElement={handleSelect}
        onStartDragElement={onStartDragElement}
      >
        <primitive object={cloned.plant} name="decor-potted-plant" />
      </InteractiveStudioElement>

      {/* Zone 03: Synchronized Oak Dining Ensemble (Table + 4 Chairs + Vessel + Opal Pendant) */}
      <InteractiveStudioElement
        id="dining-set"
        composerActive={composerActive}
        selected={selectedId === "dining-set"}
        override={activeOverrides["dining-set"]}
        onSelectElement={handleSelect}
        onStartDragElement={onStartDragElement}
      >
        <OakDiningTable
          textures={textures}
          tableColor={activeOverrides["dining-set"].color}
        />
        <InstancedDiningChairs
          url={models.diningChair}
          chairTintHex={activeOverrides["dining-set"].secondaryColor ?? "#FFFFFF"}
        />
        <primitive
          object={cloned.diningVase}
          position={[0, 0.771, 0]}
          scale={[0.82, 0.78, 0.82]}
          name="dining-table-vessel"
        />
        <primitive
          object={cloned.pendant}
          position={[0, 1.827, 0]}
          name="hero-dining-pendant"
        />
      </InteractiveStudioElement>
    </group>
  );
}
