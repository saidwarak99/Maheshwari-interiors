"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { StudioPbrSet } from "./useStudioTextures";

function buildPart(
  args: [number, number, number, number, number],
  position: [number, number, number],
  rotation: [number, number, number] = [0, 0, 0]
): THREE.BufferGeometry {
  const geo = new RoundedBoxGeometry(args[0], args[1], args[2], args[3], args[4]);
  const nonIndexed = geo.index ? geo.toNonIndexed() : geo;
  if (geo !== nonIndexed) geo.dispose();

  const matrix = new THREE.Matrix4();
  const quat = new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation));
  matrix.compose(new THREE.Vector3(...position), quat, new THREE.Vector3(1, 1, 1));
  nonIndexed.applyMatrix4(matrix);
  return nonIndexed;
}

export interface SculptedSofaProps {
  textures: StudioPbrSet;
  upholsteryColor?: string;
  bolsterColor?: string;
}

/**
 * Procedural architectural Italian-minimalist sofa constructed from smooth RoundedBoxGeometry
 * cushions, contoured wrap-around frame, and merged BufferGeometry for 3-draw-call efficiency.
 */
export function SculptedSofa({
  textures,
  upholsteryColor = "#EAE2D6",
  bolsterColor = "#C9C2B4",
}: SculptedSofaProps) {
  const { plinthGeo, upholsteryGeo, accentBolsterGeo } = useMemo(() => {
    const plinth = buildPart([2.56, 0.11, 0.94, 2, 0.015], [0, 0.065, 0.01]);

    // Continuous sculpted frame + 3 seat cushions + 3 angled ergonomic back pillows
    const upholsteryParts: THREE.BufferGeometry[] = [
      // Lower upholstered deck base
      buildPart([2.64, 0.17, 1.00, 3, 0.04], [0, 0.20, 0.02]),
      // Wrap-around back frame
      buildPart([2.64, 0.46, 0.22, 3, 0.045], [0, 0.46, -0.37]),
      // Wide tailored left & right architectural armrests
      buildPart([0.24, 0.34, 1.00, 3, 0.05], [-1.20, 0.41, 0.02]),
      buildPart([0.24, 0.34, 1.00, 3, 0.05], [1.20, 0.41, 0.02]),
      // 3 Deep sculpted seat cushions with subtle architectural French-seam reveals
      buildPart([0.70, 0.15, 0.80, 4, 0.055], [-0.72, 0.355, 0.09]),
      buildPart([0.70, 0.15, 0.80, 4, 0.055], [0.00, 0.355, 0.09]),
      buildPart([0.70, 0.15, 0.80, 4, 0.055], [0.72, 0.355, 0.09]),
      // 3 Angled loose back cushions with subtle pitch
      buildPart([0.69, 0.36, 0.17, 4, 0.055], [-0.72, 0.56, -0.19], [-0.19, 0, 0]),
      buildPart([0.69, 0.36, 0.17, 4, 0.055], [0.00, 0.56, -0.19], [-0.19, 0, 0]),
      buildPart([0.69, 0.36, 0.17, 4, 0.055], [0.72, 0.56, -0.19], [-0.19, 0, 0]),
    ];

    const upholstery = mergeGeometries(upholsteryParts, false);
    for (const p of upholsteryParts) p.dispose();

    // Two understated oatmeal-sage bolster cushions resting flush on seat cushion edge
    const bolsterParts = [
      buildPart([0.42, 0.24, 0.12, 3, 0.045], [-0.90, 0.48, -0.05], [-0.14, 0.42, 0.06]),
      buildPart([0.42, 0.24, 0.12, 3, 0.045], [0.90, 0.48, -0.05], [-0.14, -0.42, -0.06]),
    ];
    const bolster = mergeGeometries(bolsterParts, false);
    for (const p of bolsterParts) p.dispose();

    return {
      plinthGeo: plinth,
      upholsteryGeo: upholstery,
      accentBolsterGeo: bolster,
    };
  }, []);

  useEffect(() => {
    return () => {
      plinthGeo.dispose();
      upholsteryGeo.dispose();
      accentBolsterGeo.dispose();
    };
  }, [plinthGeo, upholsteryGeo, accentBolsterGeo]);

  return (
    <group name="conceptual-sculpted-sofa">
      {/* Recessed smoked walnut floating architectural plinth */}
      <mesh geometry={plinthGeo} receiveShadow castShadow>
        <meshStandardMaterial
          map={textures.smokedWalnut.map}
          normalMap={textures.smokedWalnut.normalMap}
          roughnessMap={textures.smokedWalnut.roughnessMap}
          roughness={0.76}
          metalness={0.04}
        />
      </mesh>

      {/* Main oatmeal-linen upholstery with fabric micro-weave normals */}
      <mesh geometry={upholsteryGeo} castShadow receiveShadow>
        <meshStandardMaterial
          color={upholsteryColor}
          map={textures.oatmealLinen.map}
          normalMap={textures.oatmealLinen.normalMap}
          roughnessMap={textures.oatmealLinen.roughnessMap}
          roughness={0.94}
        />
      </mesh>

      {/* Restrained muted taupe-sage bolster pillows */}
      <mesh geometry={accentBolsterGeo} castShadow receiveShadow>
        <meshStandardMaterial
          color={bolsterColor}
          map={textures.oatmealLinen.map}
          normalMap={textures.oatmealLinen.normalMap}
          roughnessMap={textures.oatmealLinen.roughnessMap}
          roughness={0.95}
        />
      </mesh>
    </group>
  );
}
