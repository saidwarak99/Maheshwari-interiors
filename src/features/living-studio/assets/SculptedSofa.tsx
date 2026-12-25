"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { StudioPbrSet } from "./useStudioTextures";

interface SculptOptions {
  crownHeight?: number;
  pinchEdge?: number;
  tiltSlope?: number;
}

function smoothPositionNormals(geo: THREE.BufferGeometry) {
  geo.computeVertexNormals();
  const posAttr = geo.getAttribute("position");
  const normAttr = geo.getAttribute("normal");
  const accum = new Map<string, [number, number, number]>();

  for (let i = 0; i < posAttr.count; i++) {
    const key = `${posAttr.getX(i).toFixed(4)}_${posAttr.getY(i).toFixed(4)}_${posAttr.getZ(i).toFixed(4)}`;
    const entry = accum.get(key);
    const nx = normAttr.getX(i);
    const ny = normAttr.getY(i);
    const nz = normAttr.getZ(i);
    if (entry) {
      entry[0] += nx;
      entry[1] += ny;
      entry[2] += nz;
    } else {
      accum.set(key, [nx, ny, nz]);
    }
  }

  for (let i = 0; i < posAttr.count; i++) {
    const key = `${posAttr.getX(i).toFixed(4)}_${posAttr.getY(i).toFixed(4)}_${posAttr.getZ(i).toFixed(4)}`;
    const sum = accum.get(key);
    if (!sum) continue;
    const len = Math.hypot(sum[0], sum[1], sum[2]) || 1;
    normAttr.setXYZ(i, sum[0] / len, sum[1] / len, sum[2] / len);
  }
  normAttr.needsUpdate = true;
}

/**
 * Builds organically sculpted upholstery from segmented RoundedBoxGeometry with subtle
 * pillow crowning, edge pinching, and tailored natural cushion sag so geometry never reads like stiff blocks.
 */
function buildSculptedCushion(
  args: [number, number, number, number, number],
  position: [number, number, number],
  rotation: [number, number, number] = [0, 0, 0],
  sculpt: SculptOptions = {}
): THREE.BufferGeometry {
  const [w, h, d, segs, radius] = args;
  const { crownHeight = 0.018, pinchEdge = 0.012, tiltSlope = 0 } = sculpt;

  const geo = new RoundedBoxGeometry(w, h, d, segs, radius);
  const posAttr = geo.getAttribute("position");
  const normAttr = geo.getAttribute("normal");
  const uvAttr = geo.getAttribute("uv");

  const halfW = Math.max(0.01, w / 2);
  const halfH = Math.max(0.01, h / 2);
  const halfD = Math.max(0.01, d / 2);
  const uvScale = 2.85;

  for (let i = 0; i < posAttr.count; i++) {
    let px = posAttr.getX(i);
    let py = posAttr.getY(i);
    let pz = posAttr.getZ(i);

    const ux = Math.min(1, Math.abs(px) / halfW);
    const uy = Math.min(1, Math.abs(py) / halfH);
    const uz = Math.min(1, Math.abs(pz) / halfD);

    // Subtle pillow crown toward face center & slight organic pinch near perimeter
    const centerBell = Math.cos(ux * Math.PI * 0.5) * Math.cos(uz * Math.PI * 0.5);
    const signY = py >= 0 ? 1 : -0.45;
    py += signY * crownHeight * centerBell;

    // Gentle cushion belly softening along Z front/back
    if (uy < 0.7) {
      const belly = (1 - uy) * pinchEdge;
      px *= 1 + belly * 0.12;
      pz *= 1 + belly * 0.12;
    }

    // Optional ergonomic slope from back to front
    if (tiltSlope !== 0) {
      py += (pz / halfD) * tiltSlope;
    }

    posAttr.setXYZ(i, px, py, pz);

    const nx = Math.abs(normAttr.getX(i));
    const ny = Math.abs(normAttr.getY(i));
    if (ny > 0.6) {
      uvAttr.setXY(i, px * uvScale, pz * uvScale);
    } else if (nx > 0.6) {
      uvAttr.setXY(i, pz * uvScale, py * uvScale);
    } else {
      uvAttr.setXY(i, px * uvScale, py * uvScale);
    }
  }

  posAttr.needsUpdate = true;
  uvAttr.needsUpdate = true;
  // Weld split RoundedBoxGeometry face-seam vertex normals so curved bevels shade smooth without facets
  smoothPositionNormals(geo);

  const nonIndexed = geo.index ? geo.toNonIndexed() : geo;
  if (geo !== nonIndexed) geo.dispose();

  const matrix = new THREE.Matrix4().compose(
    new THREE.Vector3(...position),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation)),
    new THREE.Vector3(1, 1, 1)
  );
  nonIndexed.applyMatrix4(matrix);
  return nonIndexed;
}

export interface SculptedSofaProps {
  textures: StudioPbrSet;
  upholsteryColor?: string;
  bolsterColor?: string;
}

/**
 * Tailored contemporary Italian low-profile sofa featuring crown-sculpted cushions,
 * soft rolled armrests, natural linen weave relief, tucked shadow-line piping, and splayed walnut feet.
 */
export function SculptedSofa({
  textures,
  upholsteryColor = "#D8CFC3",
  bolsterColor = "#8E8A7A",
}: SculptedSofaProps) {
  const normalScale = useMemo(() => new THREE.Vector2(1.24, 1.24), []);

  const { plinthGeo, upholsteryGeo, seamTrimGeo, accentBolsterGeo } = useMemo(() => {
    // Floating recessed smoked-walnut architectural rail + 4 tapered round feet resting flush at Y=0
    const plinthParts: THREE.BufferGeometry[] = [
      buildSculptedCushion([2.54, 0.055, 0.90, 2, 0.014], [0, 0.095, 0.01], [0, 0, 0], {
        crownHeight: 0,
        pinchEdge: 0,
      }),
    ];
    const footCoords: Array<[number, number]> = [
      [-1.12, -0.34],
      [1.12, -0.34],
      [-1.12, 0.36],
      [1.12, 0.36],
    ];
    for (const [fx, fz] of footCoords) {
      const leg = new THREE.CylinderGeometry(0.026, 0.018, 0.075, 12).toNonIndexed();
      leg.translate(fx, 0.0375, fz);
      plinthParts.push(leg);
    }
    const plinth = mergeGeometries(plinthParts, false);
    plinthParts.forEach((p) => p.dispose());

    // Organic sculpted upholstery deck, rolled soft arms, crowned seat cushions, & pitched pillows
    const upholsteryParts: THREE.BufferGeometry[] = [
      // Softly beveled lower upholstered deck
      buildSculptedCushion([2.62, 0.145, 0.98, 3, 0.048], [0, 0.185, 0.02], [0, 0, 0], {
        crownHeight: 0.008,
        pinchEdge: 0.02,
      }),
      // Softly crowned tapered armrests
      buildSculptedCushion([0.22, 0.34, 0.97, 3, 0.075], [-1.20, 0.40, 0.02], [0, 0, -0.04], {
        crownHeight: 0.014,
        pinchEdge: 0.04,
      }),
      buildSculptedCushion([0.22, 0.34, 0.97, 3, 0.075], [1.20, 0.40, 0.02], [0, 0, 0.04], {
        crownHeight: 0.014,
        pinchEdge: 0.04,
      }),
      // Sculpted segmented low-profile back shell (curved corners, never sharp rectangular bars)
      buildSculptedCushion([0.74, 0.44, 0.21, 3, 0.068], [-0.73, 0.44, -0.37], [-0.05, 0, 0], {
        crownHeight: 0.014,
        pinchEdge: 0.03,
      }),
      buildSculptedCushion([0.74, 0.44, 0.21, 3, 0.068], [0.00, 0.44, -0.37], [-0.05, 0, 0], {
        crownHeight: 0.014,
        pinchEdge: 0.03,
      }),
      buildSculptedCushion([0.74, 0.44, 0.21, 3, 0.068], [0.73, 0.44, -0.37], [-0.05, 0, 0], {
        crownHeight: 0.014,
        pinchEdge: 0.03,
      }),
      buildSculptedCushion([0.24, 0.44, 0.22, 3, 0.075], [-1.19, 0.44, -0.36], [-0.05, 0.04, -0.03], {
        crownHeight: 0.012,
      }),
      buildSculptedCushion([0.24, 0.44, 0.22, 3, 0.075], [1.19, 0.44, -0.36], [-0.05, -0.04, 0.03], {
        crownHeight: 0.012,
      }),
      // 3 Plush deeply crowned seat cushions with subtle forward knee pitch
      buildSculptedCushion([0.70, 0.145, 0.82, 4, 0.062], [-0.73, 0.34, 0.10], [0, 0, 0], {
        crownHeight: 0.024,
        pinchEdge: 0.05,
        tiltSlope: 0.012,
      }),
      buildSculptedCushion([0.70, 0.145, 0.82, 4, 0.062], [0.00, 0.34, 0.10], [0, 0, 0], {
        crownHeight: 0.024,
        pinchEdge: 0.05,
        tiltSlope: 0.012,
      }),
      buildSculptedCushion([0.70, 0.145, 0.82, 4, 0.062], [0.73, 0.34, 0.10], [0, 0, 0], {
        crownHeight: 0.024,
        pinchEdge: 0.05,
        tiltSlope: 0.012,
      }),
      // 3 Pillowy tufted-feel loose back cushions with rolled crown centers
      buildSculptedCushion([0.69, 0.36, 0.18, 4, 0.072], [-0.73, 0.54, -0.18], [-0.21, 0, 0], {
        crownHeight: 0.028,
        pinchEdge: 0.06,
      }),
      buildSculptedCushion([0.69, 0.36, 0.18, 4, 0.072], [0.00, 0.54, -0.18], [-0.21, 0, 0], {
        crownHeight: 0.028,
        pinchEdge: 0.06,
      }),
      buildSculptedCushion([0.69, 0.36, 0.18, 4, 0.072], [0.73, 0.54, -0.18], [-0.21, 0, 0], {
        crownHeight: 0.028,
        pinchEdge: 0.06,
      }),
    ];

    const upholstery = mergeGeometries(upholsteryParts, false);
    upholsteryParts.forEach((p) => p.dispose());

    // Subtle tucked welt piping under seat cushions
    const seamParts: THREE.BufferGeometry[] = [
      buildSculptedCushion([2.18, 0.012, 0.94, 2, 0.005], [0, 0.258, 0.02], [0, 0, 0], {
        crownHeight: 0,
        pinchEdge: 0,
      }),
    ];
    const seams = mergeGeometries(seamParts, false);
    seamParts.forEach((s) => s.dispose());

    // Two soft crowned accent throw pillows
    const bolsterParts = [
      buildSculptedCushion([0.44, 0.28, 0.135, 3, 0.062], [-0.90, 0.48, -0.04], [-0.18, 0.48, 0.08], {
        crownHeight: 0.026,
        pinchEdge: 0.05,
      }),
      buildSculptedCushion([0.44, 0.28, 0.135, 3, 0.062], [0.90, 0.48, -0.04], [-0.18, -0.48, -0.08], {
        crownHeight: 0.026,
        pinchEdge: 0.05,
      }),
    ];
    const bolster = mergeGeometries(bolsterParts, false);
    bolsterParts.forEach((p) => p.dispose());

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
      {/* Recessed smoked walnut floating plinth & splayed feet */}
      <mesh geometry={plinthGeo} receiveShadow castShadow>
        <meshStandardMaterial
          map={textures.smokedWalnut.map}
          normalMap={textures.smokedWalnut.normalMap}
          roughnessMap={textures.smokedWalnut.roughnessMap}
          roughness={0.78}
          metalness={0.04}
          envMapIntensity={0.32}
        />
      </mesh>

      {/* Main organically sculpted textured linen upholstery */}
      <mesh geometry={upholsteryGeo} castShadow receiveShadow>
        <meshStandardMaterial
          color={upholsteryColor}
          map={textures.oatmealLinen.map}
          normalMap={textures.oatmealLinen.normalMap}
          normalScale={normalScale}
          roughnessMap={textures.oatmealLinen.roughnessMap}
          roughness={0.96}
          envMapIntensity={0.25}
        />
      </mesh>

      {/* Tailored recessed deck piping reveal */}
      <mesh geometry={seamTrimGeo} receiveShadow>
        <meshStandardMaterial color="#756E64" roughness={0.96} envMapIntensity={0.18} />
      </mesh>

      {/* Muted sage-taupe throw pillows */}
      <mesh geometry={accentBolsterGeo} castShadow receiveShadow>
        <meshStandardMaterial
          color={bolsterColor}
          map={textures.oatmealLinen.map}
          normalMap={textures.oatmealLinen.normalMap}
          normalScale={normalScale}
          roughnessMap={textures.oatmealLinen.roughnessMap}
          roughness={0.96}
          envMapIntensity={0.24}
        />
      </mesh>
    </group>
  );
}
