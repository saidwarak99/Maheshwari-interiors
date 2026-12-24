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

  // Compute metric UVs so fabric weave renders crisply without stretching across cushions
  const posAttr = nonIndexed.getAttribute("position");
  const normAttr = nonIndexed.getAttribute("normal");
  const uvAttr = nonIndexed.getAttribute("uv");
  const scale = 2.45;
  for (let i = 0; i < posAttr.count; i++) {
    const px = posAttr.getX(i);
    const py = posAttr.getY(i);
    const pz = posAttr.getZ(i);
    const nx = Math.abs(normAttr.getX(i));
    const ny = Math.abs(normAttr.getY(i));
    if (ny > 0.6) {
      uvAttr.setXY(i, px * scale, pz * scale);
    } else if (nx > 0.6) {
      uvAttr.setXY(i, pz * scale, py * scale);
    } else {
      uvAttr.setXY(i, px * scale, py * scale);
    }
  }
  uvAttr.needsUpdate = true;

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
 * Tailored contemporary Italian sofa crafted with separated plush cushions,
 * stitched shadow-gap piping grooves, angled lumbar pillows, and floating walnut plinth.
 */
export function SculptedSofa({
  textures,
  upholsteryColor = "#D4C9BA",
  bolsterColor = "#8B8878",
}: SculptedSofaProps) {
  const normalScale = useMemo(() => new THREE.Vector2(0.95, 0.95), []);

  const { plinthGeo, upholsteryGeo, seamTrimGeo, accentBolsterGeo } = useMemo(() => {
    const plinth = buildPart([2.58, 0.10, 0.94, 2, 0.015], [0, 0.06, 0.01]);

    // Tailored structural shell + distinct separated seat & tilted backrest cushions
    const upholsteryParts: THREE.BufferGeometry[] = [
      // Upholstered lower deck
      buildPart([2.64, 0.16, 1.00, 3, 0.035], [0, 0.19, 0.02]),
      // 3 Modular sculpted backrest shells with natural architectural gap separation (no proud strips)
      buildPart([0.72, 0.48, 0.21, 3, 0.04], [-0.73, 0.46, -0.375]),
      buildPart([0.72, 0.48, 0.21, 3, 0.04], [0.00, 0.46, -0.375]),
      buildPart([0.72, 0.48, 0.21, 3, 0.04], [0.73, 0.46, -0.375]),
      // Tailored corner wrap ends meeting armrests seamlessly
      buildPart([0.23, 0.48, 0.21, 3, 0.04], [-1.205, 0.46, -0.375]),
      buildPart([0.23, 0.48, 0.21, 3, 0.04], [1.205, 0.46, -0.375]),
      // Tailored armrests with soft radius chamfer
      buildPart([0.23, 0.36, 1.00, 3, 0.045], [-1.205, 0.41, 0.02]),
      buildPart([0.23, 0.36, 1.00, 3, 0.045], [1.205, 0.41, 0.02]),
      // 3 Deep plush seat cushions with visible spacing seams
      buildPart([0.70, 0.155, 0.81, 4, 0.058], [-0.73, 0.348, 0.095]),
      buildPart([0.70, 0.155, 0.81, 4, 0.058], [0.00, 0.348, 0.095]),
      buildPart([0.70, 0.155, 0.81, 4, 0.058], [0.73, 0.348, 0.095]),
      // 3 Soft pitched back pillows
      buildPart([0.69, 0.37, 0.175, 4, 0.06], [-0.73, 0.56, -0.19], [-0.19, 0, 0]),
      buildPart([0.69, 0.37, 0.175, 4, 0.06], [0.00, 0.56, -0.19], [-0.19, 0, 0]),
      buildPart([0.69, 0.37, 0.175, 4, 0.06], [0.73, 0.56, -0.19], [-0.19, 0, 0]),
    ];

    const upholstery = mergeGeometries(upholsteryParts, false);
    for (const p of upholsteryParts) p.dispose();

    // Subtle recessed tailoring seams strictly along horizontal deck & seat cushion gaps
    const seamParts: THREE.BufferGeometry[] = [
      buildPart([2.20, 0.012, 0.96, 1, 0.004], [0, 0.268, 0.02]),
      buildPart([0.012, 0.08, 0.76, 1, 0.004], [-0.365, 0.33, 0.09]),
      buildPart([0.012, 0.08, 0.76, 1, 0.004], [0.365, 0.33, 0.09]),
    ];
    const seams = mergeGeometries(seamParts, false);
    for (const s of seamParts) s.dispose();

    // Layered moss-taupe bolster pillows
    const bolsterParts = [
      buildPart([0.44, 0.26, 0.125, 3, 0.048], [-0.91, 0.49, -0.05], [-0.16, 0.44, 0.08]),
      buildPart([0.44, 0.26, 0.125, 3, 0.048], [0.91, 0.49, -0.05], [-0.16, -0.44, -0.08]),
    ];
    const bolster = mergeGeometries(bolsterParts, false);
    for (const p of bolsterParts) p.dispose();

    return {
      plinthGeo: plinth,
      upholsteryGeo: upholstery,
      seamTrimGeo: seams,
      accentBolsterGeo: bolster,
    };
  }, []);

  useEffect(() => {
    return () => {
      plinthGeo.dispose();
      upholsteryGeo.dispose();
      seamTrimGeo.dispose();
      accentBolsterGeo.dispose();
    };
  }, [plinthGeo, upholsteryGeo, seamTrimGeo, accentBolsterGeo]);

  return (
    <group name="conceptual-sculpted-sofa">
      {/* Recessed smoked walnut floating plinth */}
      <mesh geometry={plinthGeo} receiveShadow castShadow>
        <meshStandardMaterial
          map={textures.smokedWalnut.map}
          normalMap={textures.smokedWalnut.normalMap}
          roughnessMap={textures.smokedWalnut.roughnessMap}
          roughness={0.78}
          metalness={0.04}
          envMapIntensity={0.35}
        />
      </mesh>

      {/* Main textured oatmeal-linen upholstery with heightened weave normals */}
      <mesh geometry={upholsteryGeo} castShadow receiveShadow>
        <meshStandardMaterial
          color={upholsteryColor}
          map={textures.oatmealLinen.map}
          normalMap={textures.oatmealLinen.normalMap}
          normalScale={normalScale}
          roughnessMap={textures.oatmealLinen.roughnessMap}
          roughness={0.96}
          envMapIntensity={0.28}
        />
      </mesh>

      {/* Tailored shadow-gap French piping trim */}
      <mesh geometry={seamTrimGeo} receiveShadow>
        <meshStandardMaterial color="#8A8277" roughness={0.95} envMapIntensity={0.2} />
      </mesh>

      {/* Muted sage-taupe accent pillows */}
      <mesh geometry={accentBolsterGeo} castShadow receiveShadow>
        <meshStandardMaterial
          color={bolsterColor}
          map={textures.oatmealLinen.map}
          normalMap={textures.oatmealLinen.normalMap}
          normalScale={normalScale}
          roughnessMap={textures.oatmealLinen.roughnessMap}
          roughness={0.96}
          envMapIntensity={0.26}
        />
      </mesh>
    </group>
  );
}
