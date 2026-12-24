"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

function createTransformedGeo(
  geo: THREE.BufferGeometry,
  position: [number, number, number],
  rotation: [number, number, number] = [0, 0, 0],
  scale: [number, number, number] = [1, 1, 1]
): THREE.BufferGeometry {
  const nonIndexed = geo.index ? geo.toNonIndexed() : geo;
  if (geo !== nonIndexed) geo.dispose();
  const matrix = new THREE.Matrix4().compose(
    new THREE.Vector3(...position),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation)),
    new THREE.Vector3(...scale)
  );
  nonIndexed.applyMatrix4(matrix);
  return nonIndexed;
}

function createSkyHorizonTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 4;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, "#C4D1DA");
    grad.addColorStop(0.48, "#DFE4E4");
    grad.addColorStop(0.84, "#EDE7DD");
    grad.addColorStop(1.0, "#DDD5C6");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 4, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Restrained Mediterranean/Japanese architectural courtyard outside North glazing & South portico.
 * Replaces block hedges and angular trunks with organic smooth-canopy olive specimens,
 * sculpted boulder plantings, cedar garden battens, and sheer linen curtains.
 */
export function CourtyardExterior() {
  const pergolaRef = useRef<THREE.InstancedMesh>(null);
  const louverX = useMemo(() => {
    const xs: number[] = [];
    for (let x = -4.8; x <= 4.8; x += 0.48) {
      xs.push(Number(x.toFixed(2)));
    }
    return xs;
  }, []);

  const skyTexture = useMemo(() => createSkyHorizonTexture(), []);

  const {
    trunkGeo,
    foliageGeo,
    courtyardStoneGeo,
    gardenCedarGeo,
    waterChannelGeo,
    sheerCurtainGeo,
    mergedSkyGeo,
  } = useMemo(() => {
    // Organic multi-branch tapering trunks positioned smoothly off-center to frame glazing
    const trunkParts: THREE.BufferGeometry[] = [
      // Specimen olive tree left courtyard (visible gracefully beside dining mullion)
      createTransformedGeo(new THREE.CylinderGeometry(0.052, 0.095, 1.45, 10), [-2.75, 0.72, -6.95], [0.06, 0, -0.08]),
      createTransformedGeo(new THREE.CylinderGeometry(0.036, 0.052, 1.05, 9), [-2.55, 1.72, -6.92], [-0.08, 0, -0.32]),
      createTransformedGeo(new THREE.CylinderGeometry(0.034, 0.048, 0.95, 9), [-2.98, 1.68, -7.02], [0.1, 0, 0.36]),
      createTransformedGeo(new THREE.CylinderGeometry(0.025, 0.036, 0.75, 8), [-2.35, 2.35, -6.82], [-0.05, 0, -0.52]),
      createTransformedGeo(new THREE.CylinderGeometry(0.024, 0.035, 0.72, 8), [-3.22, 2.28, -7.08], [0.14, 0, 0.54]),

      // Secondary architectural tree on right garden flank
      createTransformedGeo(new THREE.CylinderGeometry(0.048, 0.085, 1.35, 10), [3.35, 0.66, -7.35], [-0.05, 0, 0.06]),
      createTransformedGeo(new THREE.CylinderGeometry(0.032, 0.046, 0.92, 8), [3.12, 1.55, -7.32], [0.06, 0, 0.35]),
      createTransformedGeo(new THREE.CylinderGeometry(0.032, 0.046, 0.92, 8), [3.58, 1.58, -7.40], [-0.08, 0, -0.34]),
    ];
    const trunks = mergeGeometries(trunkParts, false);
    trunkParts.forEach((g) => g.dispose());

    // Organic smooth-shaded cloud foliage clusters + botanical planting mounds (zero blocky boxes)
    const leafParts: THREE.BufferGeometry[] = [];
    const canopyClusters: Array<{ pos: [number, number, number]; scale: [number, number, number] }> = [
      // Left specimen olive crown (airy asymmetrical silhouette)
      { pos: [-2.75, 2.65, -6.95], scale: [0.68, 0.36, 0.62] },
      { pos: [-2.22, 2.52, -6.78], scale: [0.58, 0.32, 0.55] },
      { pos: [-3.28, 2.48, -7.08], scale: [0.56, 0.30, 0.52] },
      { pos: [-2.52, 2.95, -6.92], scale: [0.52, 0.28, 0.50] },
      { pos: [-3.02, 2.84, -7.04], scale: [0.48, 0.26, 0.45] },
      { pos: [-1.85, 2.28, -6.72], scale: [0.42, 0.24, 0.40] },
      // Right specimen olive crown
      { pos: [3.35, 2.42, -7.35], scale: [0.65, 0.34, 0.58] },
      { pos: [2.88, 2.28, -7.24], scale: [0.52, 0.28, 0.48] },
      { pos: [3.78, 2.30, -7.45], scale: [0.54, 0.29, 0.48] },
      { pos: [3.28, 2.72, -7.36], scale: [0.46, 0.25, 0.44] },
      // Softly mounded garden border shrubs (instead of box blocks)
      { pos: [-3.85, 0.38, -7.85], scale: [0.62, 0.32, 0.48] },
      { pos: [-3.15, 0.44, -7.92], scale: [0.74, 0.36, 0.52] },
      { pos: [-2.35, 0.35, -7.80], scale: [0.58, 0.28, 0.45] },
      { pos: [2.35, 0.36, -7.88], scale: [0.64, 0.30, 0.46] },
      { pos: [3.15, 0.42, -7.94], scale: [0.72, 0.35, 0.50] },
      { pos: [3.92, 0.34, -7.84], scale: [0.55, 0.28, 0.44] },
    ];
    for (const c of canopyClusters) {
      leafParts.push(
        createTransformedGeo(new THREE.SphereGeometry(1, 14, 10), c.pos, [0, 0, 0], c.scale)
      );
    }
    const foliage = mergeGeometries(leafParts, false);
    leafParts.forEach((g) => g.dispose());

    // Stone terrace deck, limestone perimeter garden wall & stepped planter curbs
    const stoneParts: THREE.BufferGeometry[] = [
      createTransformedGeo(new THREE.BoxGeometry(15.6, 0.14, 5.8), [0, -0.09, -7.05]),
      createTransformedGeo(new THREE.BoxGeometry(15.8, 1.45, 0.28), [0, 0.68, -9.05]),
      createTransformedGeo(new THREE.BoxGeometry(0.28, 1.45, 5.4), [-6.3, 0.68, -6.5]),
      createTransformedGeo(new THREE.BoxGeometry(0.28, 1.45, 5.4), [6.3, 0.68, -6.5]),
      createTransformedGeo(new THREE.BoxGeometry(4.2, 0.20, 0.92), [-3.05, 0.06, -7.90]),
      createTransformedGeo(new THREE.BoxGeometry(4.2, 0.20, 0.92), [3.10, 0.06, -7.90]),
      // Generous sunlit arrival South landing court outside pivot portal
      createTransformedGeo(new THREE.BoxGeometry(8.5, 0.14, 4.6), [-3.15, -0.09, 6.55]),
    ];
    const stone = mergeGeometries(stoneParts, false);
    stoneParts.forEach((g) => g.dispose());

    // Warm architectural cedar garden batten screen accent on back boundary wall
    const battenParts: THREE.BufferGeometry[] = [];
    for (let bx = -1.6; bx <= 1.6; bx += 0.16) {
      battenParts.push(
        createTransformedGeo(new THREE.BoxGeometry(0.065, 1.38, 0.06), [bx, 0.72, -8.88])
      );
    }
    const cedar = mergeGeometries(battenParts, false);
    battenParts.forEach((g) => g.dispose());

    // Calm dark basalt reflecting basin outside North glazing
    const water = createTransformedGeo(new THREE.BoxGeometry(7.2, 0.04, 1.12), [0.35, -0.01, -5.65]);

    // Vertical pleated sheer linen drapes tucked calmly along North glazing edges
    const drapeParts: THREE.BufferGeometry[] = [];
    for (const xBase of [-4.44, 4.44]) {
      for (let i = -2; i <= 2; i++) {
        const offset = i * 0.072;
        drapeParts.push(
          createTransformedGeo(
            new THREE.CylinderGeometry(0.035, 0.040, 2.86, 10),
            [xBase + offset, 1.46, -4.08]
          )
        );
      }
    }
    const sheers = mergeGeometries(drapeParts, false);
    drapeParts.forEach((g) => g.dispose());

    const skyNorth = createTransformedGeo(new THREE.PlaneGeometry(30, 13), [0, 3.2, -12.0]);
    const skySouth = createTransformedGeo(
      new THREE.PlaneGeometry(24, 13),
      [-3.15, 3.2, 11.2],
      [0, Math.PI, 0]
    );
    const skyMerged = mergeGeometries([skyNorth, skySouth], false);
    skyNorth.dispose();
    skySouth.dispose();

    return {
      trunkGeo: trunks,
      foliageGeo: foliage,
      courtyardStoneGeo: stone,
      gardenCedarGeo: cedar,
      waterChannelGeo: water,
      sheerCurtainGeo: sheers,
      mergedSkyGeo: skyMerged,
    };
  }, []);

  useEffect(() => {
    const inst = pergolaRef.current;
    if (!inst) return;
    const dummy = new THREE.Object3D();
    louverX.forEach((x, idx) => {
      dummy.position.set(x, 2.98, -5.05);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      inst.setMatrixAt(idx, dummy.matrix);
    });
    inst.instanceMatrix.needsUpdate = true;
    inst.computeBoundingSphere();
  }, [louverX]);

  useEffect(() => {
    return () => {
      trunkGeo.dispose();
      foliageGeo.dispose();
      courtyardStoneGeo.dispose();
      gardenCedarGeo.dispose();
      waterChannelGeo.dispose();
      sheerCurtainGeo.dispose();
      mergedSkyGeo.dispose();
      skyTexture.dispose();
    };
  }, [
    trunkGeo,
    foliageGeo,
    courtyardStoneGeo,
    gardenCedarGeo,
    waterChannelGeo,
    sheerCurtainGeo,
    mergedSkyGeo,
    skyTexture,
  ]);

  return (
    <group name="landscaped-courtyard-exterior">
      {/* Merged horizon sky backdrop panels */}
      <mesh geometry={mergedSkyGeo} name="exterior-sky-backdrop">
        <meshBasicMaterial map={skyTexture} />
      </mesh>

      {/* Limestone terrace & perimeter garden boundary wall */}
      <mesh geometry={courtyardStoneGeo} receiveShadow castShadow name="courtyard-limestone-terrace">
        <meshStandardMaterial color="#D8D0C2" roughness={0.93} envMapIntensity={0.26} />
      </mesh>

      {/* Warm vertical cedar garden batten screen breaking up back wall */}
      <mesh geometry={gardenCedarGeo} receiveShadow castShadow name="courtyard-cedar-screen">
        <meshStandardMaterial color="#7C634E" roughness={0.85} envMapIntensity={0.3} />
      </mesh>

      {/* Calm reflecting stone water channel */}
      <mesh geometry={waterChannelGeo} receiveShadow name="courtyard-reflecting-basin">
        <meshStandardMaterial color="#3F4647" roughness={0.14} metalness={0.22} envMapIntensity={0.85} />
      </mesh>

      {/* Overhead exterior charcoal bronze pergola louvers filtering daylight */}
      <instancedMesh
        ref={pergolaRef}
        args={[undefined, undefined, louverX.length]}
        castShadow
        name="courtyard-pergola-louvers"
      >
        <boxGeometry args={[0.055, 0.09, 1.55]} />
        <meshStandardMaterial color="#2C2A27" roughness={0.62} metalness={0.4} />
      </instancedMesh>

      {/* Multi-branched organic trunks */}
      <mesh geometry={trunkGeo} castShadow receiveShadow name="courtyard-trees-trunks">
        <meshStandardMaterial color="#58493C" roughness={0.9} />
      </mesh>

      {/* Smooth olive-sage canopies & border shrubs */}
      <mesh geometry={foliageGeo} castShadow receiveShadow name="courtyard-trees-foliage">
        <meshStandardMaterial color="#67725A" roughness={0.9} envMapIntensity={0.22} />
      </mesh>

      {/* Flanking pleated sheer linen drapes framing glazing edges */}
      <mesh geometry={sheerCurtainGeo} receiveShadow name="north-sheer-curtains">
        <meshStandardMaterial
          color="#EDE8DF"
          transparent
          opacity={0.80}
          roughness={0.96}
          envMapIntensity={0.2}
        />
      </mesh>
    </group>
  );
}
