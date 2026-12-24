"use client";

import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { DRACO_DECODER_PATH, STUDIO_RUNTIME_ASSETS } from "../config/sceneConfig";
import type { StudioPbrSet } from "./useStudioTextures";

useGLTF.setDecoderPath(DRACO_DECODER_PATH);

interface InstancedDiningChairsProps {
  url: string;
}

/**
 * Renders 4 instances of Dining Chair 02 in a single GPU InstancedMesh draw call.
 * Uses measured model bounds (`minY = 0.002`) grounded cleanly on `Y = 0`.
 */
function InstancedDiningChairs({ url }: InstancedDiningChairsProps) {
  const gltf = useGLTF(url);
  const instancedRef = useRef<THREE.InstancedMesh>(null);

  const primaryMesh = useMemo(() => {
    let found: THREE.Mesh | null = null;
    gltf.scene.traverse((obj) => {
      if (!found && (obj as THREE.Mesh).isMesh) {
        found = obj as THREE.Mesh;
      }
    });
    return found;
  }, [gltf.scene]);

  const placements = useMemo(
    () => [
      { pos: [-3.35, -0.002, -3.02] as [number, number, number], rotY: 0 },
      { pos: [-2.35, -0.002, -3.02] as [number, number, number], rotY: 0 },
      { pos: [-3.35, -0.002, -1.88] as [number, number, number], rotY: Math.PI },
      { pos: [-2.35, -0.002, -1.88] as [number, number, number], rotY: Math.PI },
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

  if (!primaryMesh) return null;

  return (
    <instancedMesh
      ref={instancedRef}
      args={[(primaryMesh as THREE.Mesh).geometry, (primaryMesh as THREE.Mesh).material, placements.length]}
      castShadow
      receiveShadow
      name="dining-chairs-instanced"
    />
  );
}

/**
 * Low-profile architectural linen sofa placeholder (Phase 5B.1 Living Space seating anchor).
 * Explicitly marked conceptual blockout pending bespoke minimalist CC0 sofa GLB approval in Phase 5B.2.
 */
function ArchitecturalSofaBlockout({ textures }: { textures: StudioPbrSet }) {
  return (
    <group position={[-1.25, 0, 0.85]} rotation={[0, Math.PI / 2, 0]} name="conceptual-sofa-blockout">
      {/* Recessed smoked walnut floating plinth */}
      <mesh position={[0, 0.06, 0]} receiveShadow>
        <boxGeometry args={[2.46, 0.12, 0.90]} />
        <meshStandardMaterial
          map={textures.smokedWalnut.map}
          normalMap={textures.smokedWalnut.normalMap}
          roughnessMap={textures.smokedWalnut.roughnessMap}
          roughness={0.78}
          metalness={0.04}
        />
      </mesh>
      {/* Upholstered deck & base */}
      <mesh position={[0, 0.21, 0.02]} castShadow receiveShadow>
        <boxGeometry args={[2.54, 0.18, 0.96]} />
        <meshStandardMaterial
          color="#EAE3D8"
          map={textures.oatmealLinen.map}
          normalMap={textures.oatmealLinen.normalMap}
          roughnessMap={textures.oatmealLinen.roughnessMap}
          roughness={0.94}
        />
      </mesh>
      {/* Split seat cushions */}
      {[-0.60, 0.60].map((cx) => (
        <mesh key={cx} position={[cx, 0.36, 0.08]} receiveShadow>
          <boxGeometry args={[1.16, 0.13, 0.82]} />
          <meshStandardMaterial
            color="#EFE9DF"
            map={textures.oatmealLinen.map}
            normalMap={textures.oatmealLinen.normalMap}
            roughnessMap={textures.oatmealLinen.roughnessMap}
            roughness={0.95}
          />
        </mesh>
      ))}
      {/* Continuous tailored architectural backrest */}
      <mesh position={[0, 0.54, -0.37]} castShadow receiveShadow>
        <boxGeometry args={[2.54, 0.50, 0.20]} />
        <meshStandardMaterial
          color="#E7E0D4"
          map={textures.oatmealLinen.map}
          normalMap={textures.oatmealLinen.normalMap}
          roughnessMap={textures.oatmealLinen.roughnessMap}
          roughness={0.94}
        />
      </mesh>
      {/* Low sculptural side armrests */}
      {[-1.17, 1.17].map((ax) => (
        <mesh key={ax} position={[ax, 0.44, 0.02]} receiveShadow>
          <boxGeometry args={[0.20, 0.30, 0.96]} />
          <meshStandardMaterial
            color="#E7E0D4"
            map={textures.oatmealLinen.map}
            normalMap={textures.oatmealLinen.normalMap}
            roughnessMap={textures.oatmealLinen.roughnessMap}
            roughness={0.94}
          />
        </mesh>
      ))}
      {/* Soft architectural lumbar cushions */}
      {[-0.62, 0.62].map((px) => (
        <mesh key={px} position={[px, 0.55, -0.21]} rotation={[-0.22, 0, 0]} receiveShadow>
          <boxGeometry args={[0.98, 0.32, 0.14]} />
          <meshStandardMaterial
            color="#F2ECE2"
            map={textures.oatmealLinen.map}
            normalMap={textures.oatmealLinen.normalMap}
            roughnessMap={textures.oatmealLinen.roughnessMap}
            roughness={0.96}
          />
        </mesh>
      ))}
    </group>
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

/**
 * Renders verified CC0 hero furniture models cleanly grounded onto architectural zones.
 */
export function HeroFurnitureEnsemble({ textures }: { textures: StudioPbrSet }) {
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
    const plant = plantGltf.scene.clone(true);

    configureMeshFlags(chair, true);
    configureMeshFlags(table, true);
    configureMeshFlags(cabinet, true);
    configureMeshFlags(vase, false);
    configureMeshFlags(plant, false);
    configureMeshFlags(pendant, false);

    return { chair, table, cabinet, pendant, vase, plant };
  }, [
    armChairGltf.scene,
    coffeeTableGltf.scene,
    cabinetGltf.scene,
    pendantGltf.scene,
    vaseGltf.scene,
    plantGltf.scene,
  ]);

  return (
    <group name="hero-furniture-ensemble">
      {/* Zone 02: Conceptual low-profile linen sofa anchor */}
      <ArchitecturalSofaBlockout textures={textures} />

      {/* Zone 02: Verified Poly Haven Modern Coffee Table 01 (height 0.39m) */}
      <primitive
        object={cloned.table}
        position={[0.32, 0.015, 0.85]}
        rotation={[0, 0, 0]}
        name="hero-coffee-table"
      />

      {/* Zone 02: Restrained Ceramic Vase 02 placed cleanly atop coffee table surface (Y = 0.015 + 0.39) */}
      <primitive
        object={cloned.vase}
        position={[0.30, 0.404, 0.62]}
        rotation={[0, 0.4, 0]}
        name="decor-ceramic-vase"
      />

      {/* Zone 02: Verified Poly Haven Modern Arm Chair 01 angled cleanly toward conversation zone */}
      <primitive
        object={cloned.chair}
        position={[1.52, 0.015, 2.02]}
        rotation={[0, -2.55, 0]}
        name="hero-lounge-chair"
      />

      {/* Zone 02 / Zone 04: Verified Poly Haven Fluted Wooden Cabinet along East Details Feature Wall */}
      <primitive
        object={cloned.cabinet}
        position={[5.26, 0, -0.45]}
        rotation={[0, -Math.PI / 2, 0]}
        name="hero-fluted-cabinet"
      />

      {/* Zone 02 North-East glazed corner greenery */}
      <primitive
        object={cloned.plant}
        position={[4.62, 0, -3.15]}
        rotation={[0, -0.8, 0]}
        name="decor-potted-plant"
      />

      {/* Zone 03: Instanced Dining Chairs around the custom Natural Oak dining slab */}
      <InstancedDiningChairs url={models.diningChair} />

      {/* Zone 03: Sculptural Opal Globe & Metal Pendant suspended flush from Y = 3.00m soffit */}
      <primitive
        object={cloned.pendant}
        position={[-2.85, 1.827, -2.45]}
        name="hero-dining-pendant"
      />
    </group>
  );
}
