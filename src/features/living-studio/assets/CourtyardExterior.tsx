"use client";

import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { DRACO_DECODER_PATH, STUDIO_RUNTIME_ASSETS } from "../config/sceneConfig";

useGLTF.setDecoderPath(DRACO_DECODER_PATH);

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
    grad.addColorStop(0.0, "#C7D4DD");
    grad.addColorStop(0.52, "#E1E5E4");
    grad.addColorStop(0.86, "#EEE8DD");
    grad.addColorStop(1.0, "#DFD8CA");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 4, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function prepareLeafMaterial(srcMat: THREE.Material): THREE.Material {
  const m = srcMat.clone();
  if (m instanceof THREE.MeshStandardMaterial) {
    m.alphaTest = 0.42;
    m.transparent = false;
    m.side = THREE.DoubleSide;
    m.roughness = 0.84;
    m.envMapIntensity = 0.28;
    m.needsUpdate = true;
  }
  return m;
}

/**
 * Natural architectural courtyard pairing genuine CC0 Poly Haven Pachira trees & border shrubs
 * cleanly inside limestone planter beds alongside cedar screening, reflecting basalt basin,
 * pergola shading louvers, and soft translucent linen curtains.
 */
export function CourtyardExterior() {
  const pergolaRef = useRef<THREE.InstancedMesh>(null);
  const shrubInstRef = useRef<THREE.InstancedMesh>(null);
  const treeBarkInstRef = useRef<THREE.InstancedMesh>(null);
  const treeLeafInstRef = useRef<THREE.InstancedMesh>(null);

  const pachiraGltf = useGLTF(STUDIO_RUNTIME_ASSETS.models.courtyardTree);
  const shrubGltf = useGLTF(STUDIO_RUNTIME_ASSETS.models.courtyardShrub);

  const louverX = useMemo(() => {
    const xs: number[] = [];
    for (let x = -4.8; x <= 4.8; x += 0.48) {
      xs.push(Number(x.toFixed(2)));
    }
    return xs;
  }, []);

  const treePlacements = useMemo(
    () => [
      { pos: [-2.75, 0.16, -6.95] as [number, number, number], rotY: 0, scale: [1.85, 1.95, 1.85] as [number, number, number] },
      { pos: [3.25, 0.16, -7.25] as [number, number, number], rotY: 1.8, scale: [1.65, 1.75, 1.65] as [number, number, number] },
    ],
    []
  );

  const shrubPlacements = useMemo(
    () => [
      { pos: [-3.75, 0.14, -7.85] as [number, number, number], rotY: 0.3, scale: 1.25 },
      { pos: [-2.45, 0.14, -7.86] as [number, number, number], rotY: 2.1, scale: 1.28 },
      { pos: [2.45, 0.14, -7.86] as [number, number, number], rotY: 0.8, scale: 1.25 },
      { pos: [3.75, 0.14, -7.85] as [number, number, number], rotY: 2.9, scale: 1.22 },
    ],
    []
  );

  // Extract primary tallest CC0 Pachira bark + leaf mesh pair centered at (0,0,0)
  const extractedTree = useMemo(() => {
    let barkMesh: THREE.Mesh | null = null;
    let leavesMesh: THREE.Mesh | null = null;
    pachiraGltf.scene.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (!m.isMesh) return;
      if (obj.name.includes("bark_d")) barkMesh = m;
      if (obj.name.includes("leaves_d")) leavesMesh = m;
    });
    if (!barkMesh || !leavesMesh) return null;
    return {
      barkGeo: (barkMesh as THREE.Mesh).geometry,
      barkMat: ((barkMesh as THREE.Mesh).material as THREE.Material).clone(),
      leafGeo: (leavesMesh as THREE.Mesh).geometry,
      leafMat: prepareLeafMaterial((leavesMesh as THREE.Mesh).material as THREE.Material),
    };
  }, [pachiraGltf.scene]);

  // Extract primary CC0 Shrub mesh for 6x GPU instanced border beds (1 draw call total)
  const extractedShrub = useMemo(() => {
    let sMesh: THREE.Mesh | null = null;
    shrubGltf.scene.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (m.isMesh && obj.name.includes("shrub_02_b")) sMesh = m;
    });
    if (!sMesh) return null;
    return {
      geo: (sMesh as THREE.Mesh).geometry,
      mat: prepareLeafMaterial((sMesh as THREE.Mesh).material as THREE.Material),
    };
  }, [shrubGltf.scene]);

  const skyTexture = useMemo(() => createSkyHorizonTexture(), []);

  const {
    courtyardStoneGeo,
    gardenCedarGeo,
    waterChannelGeo,
    sheerCurtainGeo,
    mergedSkyGeo,
  } = useMemo(() => {
    const stoneParts: THREE.BufferGeometry[] = [
      createTransformedGeo(new THREE.BoxGeometry(15.6, 0.14, 5.8), [0, -0.09, -7.05]),
      createTransformedGeo(new THREE.BoxGeometry(15.8, 1.45, 0.28), [0, 0.68, -9.05]),
      createTransformedGeo(new THREE.BoxGeometry(0.28, 1.45, 5.4), [-6.3, 0.68, -6.5]),
      createTransformedGeo(new THREE.BoxGeometry(0.28, 1.45, 5.4), [6.3, 0.68, -6.5]),
      // Left & Right raised travertine planter wells with recessed dark soil bed top
      createTransformedGeo(new THREE.BoxGeometry(4.3, 0.20, 1.05), [-3.05, 0.06, -7.85]),
      createTransformedGeo(new THREE.BoxGeometry(4.3, 0.20, 1.05), [3.10, 0.06, -7.85]),
      createTransformedGeo(new THREE.CylinderGeometry(0.58, 0.62, 0.24, 18), [-2.75, 0.08, -6.95]),
      createTransformedGeo(new THREE.CylinderGeometry(0.54, 0.58, 0.24, 18), [3.25, 0.08, -7.25]),
      // Generous sunlit arrival South landing court
      createTransformedGeo(new THREE.BoxGeometry(8.5, 0.14, 4.6), [-3.15, -0.09, 6.55]),
    ];
    const stone = mergeGeometries(stoneParts, false);
    stoneParts.forEach((g) => g.dispose());

    const battenParts: THREE.BufferGeometry[] = [];
    for (let bx = -1.6; bx <= 1.6; bx += 0.16) {
      battenParts.push(
        createTransformedGeo(new THREE.BoxGeometry(0.065, 1.38, 0.06), [bx, 0.72, -8.88])
      );
    }
    const cedar = mergeGeometries(battenParts, false);
    battenParts.forEach((g) => g.dispose());

    const water = createTransformedGeo(new THREE.BoxGeometry(7.2, 0.04, 1.12), [0.35, -0.01, -5.65]);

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
      courtyardStoneGeo: stone,
      gardenCedarGeo: cedar,
      waterChannelGeo: water,
      sheerCurtainGeo: sheers,
      mergedSkyGeo: skyMerged,
    };
  }, []);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    if (pergolaRef.current) {
      louverX.forEach((x, idx) => {
        dummy.position.set(x, 2.98, -5.05);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        pergolaRef.current!.setMatrixAt(idx, dummy.matrix);
      });
      pergolaRef.current.instanceMatrix.needsUpdate = true;
      pergolaRef.current.computeBoundingSphere();
    }

    if (shrubInstRef.current) {
      shrubPlacements.forEach((s, idx) => {
        dummy.position.set(s.pos[0], s.pos[1], s.pos[2]);
        dummy.rotation.set(0, s.rotY, 0);
        dummy.scale.set(s.scale, s.scale, s.scale);
        dummy.updateMatrix();
        shrubInstRef.current!.setMatrixAt(idx, dummy.matrix);
      });
      shrubInstRef.current.instanceMatrix.needsUpdate = true;
      shrubInstRef.current.computeBoundingSphere();
    }

    if (treeBarkInstRef.current && treeLeafInstRef.current) {
      treePlacements.forEach((t, idx) => {
        dummy.position.set(t.pos[0], t.pos[1], t.pos[2]);
        dummy.rotation.set(0, t.rotY, 0);
        dummy.scale.set(t.scale[0], t.scale[1], t.scale[2]);
        dummy.updateMatrix();
        treeBarkInstRef.current!.setMatrixAt(idx, dummy.matrix);
        treeLeafInstRef.current!.setMatrixAt(idx, dummy.matrix);
      });
      treeBarkInstRef.current.instanceMatrix.needsUpdate = true;
      treeBarkInstRef.current.computeBoundingSphere();
      treeLeafInstRef.current.instanceMatrix.needsUpdate = true;
      treeLeafInstRef.current.computeBoundingSphere();
    }
  }, [louverX, shrubPlacements, treePlacements]);

  useEffect(() => {
    return () => {
      courtyardStoneGeo.dispose();
      gardenCedarGeo.dispose();
      waterChannelGeo.dispose();
      sheerCurtainGeo.dispose();
      mergedSkyGeo.dispose();
      skyTexture.dispose();
      extractedTree?.barkMat.dispose();
      extractedTree?.leafMat.dispose();
      extractedShrub?.mat.dispose();
    };
  }, [
    courtyardStoneGeo,
    gardenCedarGeo,
    waterChannelGeo,
    sheerCurtainGeo,
    mergedSkyGeo,
    skyTexture,
    extractedTree,
    extractedShrub,
  ]);

  return (
    <group name="landscaped-courtyard-exterior">
      <mesh geometry={mergedSkyGeo} name="exterior-sky-backdrop">
        <meshBasicMaterial map={skyTexture} />
      </mesh>

      <mesh geometry={courtyardStoneGeo} receiveShadow castShadow name="courtyard-limestone-terrace">
        <meshStandardMaterial color="#DBD4C8" roughness={0.93} envMapIntensity={0.22} />
      </mesh>

      <mesh geometry={gardenCedarGeo} receiveShadow castShadow name="courtyard-cedar-screen">
        <meshStandardMaterial color="#79604B" roughness={0.85} envMapIntensity={0.28} />
      </mesh>

      <mesh geometry={waterChannelGeo} receiveShadow name="courtyard-reflecting-basin">
        <meshStandardMaterial color="#3F4749" roughness={0.14} metalness={0.22} envMapIntensity={0.85} />
      </mesh>

      <instancedMesh
        ref={pergolaRef}
        args={[undefined, undefined, louverX.length]}
        castShadow
        name="courtyard-pergola-louvers"
      >
        <boxGeometry args={[0.055, 0.09, 1.55]} />
        <meshStandardMaterial color="#2C2A27" roughness={0.62} metalness={0.4} />
      </instancedMesh>

      {/* Authentic Poly Haven CC0 Instanced Botanical Trees (2 draw calls total across bark & leaves) */}
      {extractedTree && (
        <>
          <instancedMesh
            ref={treeBarkInstRef}
            args={[extractedTree.barkGeo, extractedTree.barkMat, treePlacements.length]}
            castShadow
            receiveShadow
            name="courtyard-trees-bark-instanced"
          />
          <instancedMesh
            ref={treeLeafInstRef}
            args={[extractedTree.leafGeo, extractedTree.leafMat, treePlacements.length]}
            castShadow
            receiveShadow
            name="courtyard-trees-leaves-instanced"
          />
        </>
      )}

      {/* Authentic Poly Haven CC0 Instanced Botanical Border Shrubs (1 draw call) */}
      {extractedShrub && (
        <instancedMesh
          ref={shrubInstRef}
          args={[extractedShrub.geo, extractedShrub.mat, shrubPlacements.length]}
          castShadow
          receiveShadow
          name="courtyard-shrubs-instanced"
        />
      )}

      <mesh geometry={sheerCurtainGeo} receiveShadow name="north-sheer-curtains">
        <meshStandardMaterial
          color="#EDE8DF"
          transparent
          opacity={0.78}
          roughness={0.96}
          envMapIntensity={0.2}
        />
      </mesh>
    </group>
  );
}
