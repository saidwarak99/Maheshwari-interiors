"use client";

import type { ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { PAVILION_DIMENSIONS } from "../config/sceneConfig";
import type { EditableStudioElementId, StudioOverridesMap } from "../config/studioComposerConfig";
import { CourtyardExterior } from "../assets/CourtyardExterior";
import type { StudioPbrSet } from "../assets/useStudioTextures";
import { InteractiveStudioElement } from "../components/StudioSceneInteractions";

export interface ArchitecturalShellProps {
  textures: StudioPbrSet;
  hideCeiling?: boolean;
  overrides?: StudioOverridesMap;
  composerActive?: boolean;
  selectedId?: EditableStudioElementId | null;
  onSelectElement?: (id: EditableStudioElementId) => void;
  onStartDragElement?: (id: EditableStudioElementId, hitPoint: THREE.Vector3) => void;
}

function makeTransformedBox(
  size: [number, number, number],
  pos: [number, number, number]
): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(size[0], size[1], size[2]);
  const nonIndexed = geo.index ? geo.toNonIndexed() : geo;
  if (geo !== nonIndexed) geo.dispose();

  // Compute clean tri-planar metric UVs so plaster/travertine seams tile naturally across merged walls
  const posAttr = nonIndexed.getAttribute("position");
  const normAttr = nonIndexed.getAttribute("normal");
  const uvAttr = nonIndexed.getAttribute("uv");
  const scale = 0.25;
  for (let i = 0; i < posAttr.count; i++) {
    const wx = posAttr.getX(i) + pos[0];
    const wy = posAttr.getY(i) + pos[1];
    const wz = posAttr.getZ(i) + pos[2];
    const nx = Math.abs(normAttr.getX(i));
    const ny = Math.abs(normAttr.getY(i));
    if (ny > 0.6) {
      uvAttr.setXY(i, wx * scale, wz * scale);
    } else if (nx > 0.6) {
      uvAttr.setXY(i, wz * scale, wy * scale);
    } else {
      uvAttr.setXY(i, wx * scale, wy * scale);
    }
  }
  uvAttr.needsUpdate = true;

  nonIndexed.translate(pos[0], pos[1], pos[2]);
  return nonIndexed;
}

/**
 * Coherent 11.5m x 8.5m x 3.2m four-zone conceptual residential pavilion.
 * Merges static same-material plaster and travertine geometries and instances slats/mullions
 * to remain cleanly below 45 draw calls while preserving crisp architectural lighting.
 */
export function ArchitecturalShell({
  textures,
  hideCeiling = false,
  overrides,
  composerActive = false,
  selectedId = null,
  onSelectElement,
  onStartDragElement,
}: ArchitecturalShellProps) {
  const { width, depth, height, wallThickness } = PAVILION_DIMENSIONS;
  const slatsRef = useRef<THREE.InstancedMesh>(null);
  const mullionsRef = useRef<THREE.InstancedMesh>(null);

  const travertineNormalScale = useMemo(() => new THREE.Vector2(0.32, 0.32), []);
  const wallNormalScale = useMemo(() => new THREE.Vector2(0.45, 0.45), []);

  const flutedWallSlats = useMemo(() => {
    const slats: number[] = [];
    for (let z = -2.45; z <= 1.55; z += 0.14) {
      const rounded = Number(z.toFixed(2));
      if (rounded <= -1.96 || rounded >= 1.06) {
        slats.push(rounded);
      }
    }
    return slats;
  }, []);

  const curtainMullionsX = useMemo(() => [-4.6, -2.47, -0.35, 0.35, 2.47, 4.6], []);

  const {
    mergedPlasterNoCeilingGeo,
    mergedCeilingGeo,
    mergedTravertineJambsGeo,
    mergedNorthSillsGeo,
    mergedNorthGlassGeo,
    mergedLedChannelsGeo,
    mergedArtworkReliefGeo,
  } = useMemo(() => {
    const plasterBoxes = [
      // West wall cleanly continuous (zero co-planar embedded relief seam)
      makeTransformedBox([wallThickness, height, depth + wallThickness], [-5.75, height / 2, 0]),
      // East wall
      makeTransformedBox([wallThickness, height, depth + wallThickness], [5.75, height / 2, 0]),
      // South walls framing Entrance portal (X: -4.25..-2.05)
      makeTransformedBox([7.8, height, wallThickness], [1.85, height / 2, 4.25]),
      makeTransformedBox([1.5, height, wallThickness], [-5.0, height / 2, 4.25]),
      makeTransformedBox([2.2, 0.34, wallThickness], [-3.15, 3.03, 4.25]),
      // North end corners + central structural pier + header
      makeTransformedBox([1.15, height, wallThickness], [-5.18, height / 2, -4.25]),
      makeTransformedBox([1.15, height, wallThickness], [5.18, height / 2, -4.25]),
      makeTransformedBox([0.70, height, wallThickness], [0, height / 2, -4.25]),
      makeTransformedBox([9.25, 0.32, wallThickness], [0, 3.04, -4.25]),
    ];
    const plasterNoCeil = mergeGeometries(plasterBoxes, false);
    for (const g of plasterBoxes) g.dispose();

    const ceilingBoxes = [
      makeTransformedBox([width + 0.2, 0.08, depth + 0.2], [0, 3.22, 0]),
      makeTransformedBox([10.5, 0.08, 7.5], [0, 3.04, 0]),
    ];
    const ceiling = mergeGeometries(ceilingBoxes, false);
    for (const g of ceilingBoxes) g.dispose();

    // Travertine jambs proud cleanly by 1cm + East Zone 04 feature stone backing cleanly clear of slats
    const jambBoxes = [
      makeTransformedBox([0.14, 2.86, 0.30], [-4.18, 1.43, 4.25]),
      makeTransformedBox([0.14, 2.86, 0.30], [-2.12, 1.43, 4.25]),
      makeTransformedBox([0.05, 2.94, 2.86], [5.595, 1.54, -0.45]),
    ];
    const travertineJambs = mergeGeometries(jambBoxes, false);
    for (const g of jambBoxes) g.dispose();

    const sillBoxes = [
      makeTransformedBox([4.24, 0.07, wallThickness + 0.01], [-2.47, 0.035, -4.25]),
      makeTransformedBox([4.24, 0.07, wallThickness + 0.01], [2.47, 0.035, -4.25]),
      // 1.8cm architectural floor-to-wall shadow-gap skirting trims (ground wall junctions)
      makeTransformedBox([0.02, 0.022, depth - 0.1], [-5.62, 0.011, 0]),
      makeTransformedBox([0.02, 0.022, depth - 0.1], [5.62, 0.011, 0]),
      makeTransformedBox([7.7, 0.022, 0.02], [1.85, 0.011, 4.12]),
      makeTransformedBox([1.4, 0.022, 0.02], [-5.0, 0.011, 4.12]),
    ];
    const sills = mergeGeometries(sillBoxes, false);
    for (const g of sillBoxes) g.dispose();

    const glassBoxes = [
      makeTransformedBox([4.24, 2.82, 0.01], [-2.47, 1.48, -4.25]),
      makeTransformedBox([4.24, 2.82, 0.01], [2.47, 1.48, -4.25]),
    ];
    const glass = mergeGeometries(glassBoxes, false);
    for (const g of glassBoxes) g.dispose();

    const ledBoxes = [
      makeTransformedBox([0.024, 2.86, 0.022], [5.605, 1.52, -1.92]),
      makeTransformedBox([0.024, 2.86, 0.022], [5.605, 1.52, 1.02]),
    ];
    const leds = mergeGeometries(ledBoxes, false);
    for (const g of ledBoxes) g.dispose();

    const reliefBoxes = [
      makeTransformedBox([0.014, 0.56, 0.34], [0.024, -0.02, -0.44]),
      makeTransformedBox([0.014, 0.64, 0.34], [0.024, 0.04, 0.0]),
      makeTransformedBox([0.014, 0.56, 0.34], [0.024, -0.02, 0.44]),
    ];
    const reliefs = mergeGeometries(reliefBoxes, false);
    for (const g of reliefBoxes) g.dispose();

    return {
      mergedPlasterNoCeilingGeo: plasterNoCeil,
      mergedCeilingGeo: ceiling,
      mergedTravertineJambsGeo: travertineJambs,
      mergedNorthSillsGeo: sills,
      mergedNorthGlassGeo: glass,
      mergedLedChannelsGeo: leds,
      mergedArtworkReliefGeo: reliefs,
    };
  }, [width, depth, height, wallThickness]);

  useEffect(() => {
    return () => {
      mergedPlasterNoCeilingGeo.dispose();
      mergedCeilingGeo.dispose();
      mergedTravertineJambsGeo.dispose();
      mergedNorthSillsGeo.dispose();
      mergedNorthGlassGeo.dispose();
      mergedLedChannelsGeo.dispose();
      mergedArtworkReliefGeo.dispose();
    };
  }, [
    mergedPlasterNoCeilingGeo,
    mergedCeilingGeo,
    mergedTravertineJambsGeo,
    mergedNorthSillsGeo,
    mergedNorthGlassGeo,
    mergedLedChannelsGeo,
    mergedArtworkReliefGeo,
  ]);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    if (slatsRef.current) {
      flutedWallSlats.forEach((z, idx) => {
        dummy.position.set(5.57, 1.50, z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        slatsRef.current!.setMatrixAt(idx, dummy.matrix);
      });
      slatsRef.current.instanceMatrix.needsUpdate = true;
    }
    if (mullionsRef.current) {
      curtainMullionsX.forEach((mx, idx) => {
        dummy.position.set(mx, 1.48, -4.25);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        mullionsRef.current!.setMatrixAt(idx, dummy.matrix);
      });
      mullionsRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [flutedWallSlats, curtainMullionsX]);

  const plasterColor = overrides?.["plaster-walls"]?.color ?? "#EFECE4";
  const travertineTint = overrides?.["travertine-stone"]?.color ?? "#F0EBE1";
  const rugColor = overrides?.rug?.color ?? "#DCD4C6";
  const rugOverride = overrides?.rug ?? {
    color: "#E5DED2",
    position: [0.45, 0.008, 0.95] as [number, number, number],
    rotationYDeg: 0,
    scale: 1,
  };
  const darkMetalColor = "#24221F";
  const bronzeColor = "#4C443B";

  const handleSelectSurface =
    (id: EditableStudioElementId) => (event: ThreeEvent<PointerEvent>) => {
      if (!composerActive || !onSelectElement) return;
      event.stopPropagation();
      onSelectElement(id);
    };

  return (
    <group name="architectural-shell">
      {/* === 1. HONED MATTE ASHLAR TRAVERTINE FLOOR SLAB === */}
      <mesh
        position={[0, -0.06, 0]}
        receiveShadow
        name="floor-travertine-slab"
        onPointerDown={handleSelectSurface("travertine-stone")}
      >
        <boxGeometry args={[width + 0.24, 0.12, depth + 0.24]} />
        <meshStandardMaterial
          color={travertineTint}
          map={textures.travertineFloor.map}
          normalMap={textures.travertineFloor.normalMap}
          normalScale={travertineNormalScale}
          roughnessMap={textures.travertineFloor.roughnessMap}
          roughness={0.93}
          metalness={0.0}
          envMapIntensity={0.20}
        />
      </mesh>

      {/* Landscaped Architectural Courtyard, Pergola Shading, Sky & Sheers */}
      <CourtyardExterior />

      {/* === 2. MERGED MINERAL PLASTER ENCLOSURE (1 draw call) === */}
      <mesh
        geometry={mergedPlasterNoCeilingGeo}
        castShadow
        receiveShadow
        name="merged-plaster-walls"
        onPointerDown={handleSelectSurface("plaster-walls")}
      >
        <meshStandardMaterial
          color={plasterColor}
          map={textures.plaster.map}
          normalMap={textures.plaster.normalMap}
          normalScale={wallNormalScale}
          roughness={0.95}
          envMapIntensity={0.24}
        />
      </mesh>

      {/* Restrained Minimalist Plaster Relief Triptych on West Dining Wall (2 draw calls total) */}
      <group position={[-5.605, 1.56, -2.45]} name="west-dining-wall-artwork">
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.026, 1.12, 1.62]} />
          <meshStandardMaterial color={bronzeColor} roughness={0.46} metalness={0.62} />
        </mesh>
        <mesh geometry={mergedArtworkReliefGeo} receiveShadow>
          <meshStandardMaterial
            color="#D0C8B8"
            map={textures.oatmealLinen.map}
            normalMap={textures.oatmealLinen.normalMap}
            roughness={0.94}
          />
        </mesh>
      </group>

      {/* === 3. MERGED VEIN-CUT TRAVERTINE JAMBS & FEATURE STONE WALL SLAB === */}
      <mesh
        geometry={mergedTravertineJambsGeo}
        receiveShadow
        name="merged-travertine-features"
        onPointerDown={handleSelectSurface("travertine-stone")}
      >
        <meshStandardMaterial
          color={travertineTint}
          map={textures.travertineWall.map}
          normalMap={textures.travertineWall.normalMap}
          normalScale={travertineNormalScale}
          roughnessMap={textures.travertineWall.roughnessMap}
          roughness={0.91}
          metalness={0.0}
          envMapIntensity={0.24}
        />
      </mesh>

      {/* Zone 04: Instanced Fluted Walnut Joinery + Linear Cove Channels + Bronze Shelf */}
      <group name="details-fluted-walnut-joinery">
        <instancedMesh
          ref={slatsRef}
          args={[undefined, undefined, flutedWallSlats.length]}
          receiveShadow
          castShadow
          name="details-walnut-slats-instanced"
        >
          <boxGeometry args={[0.055, 2.98, 0.062]} />
          <meshStandardMaterial
            color="#7E644E"
            map={textures.smokedWalnut.map}
            normalMap={textures.smokedWalnut.normalMap}
            roughnessMap={textures.smokedWalnut.roughnessMap}
            roughness={0.78}
            envMapIntensity={0.38}
          />
        </instancedMesh>

        <mesh geometry={mergedLedChannelsGeo} name="details-linear-led-channel">
          <meshStandardMaterial
            color="#FFF0D4"
            emissive="#FFCE8A"
            emissiveIntensity={2.1}
            roughness={0.45}
          />
        </mesh>

        <mesh position={[5.42, 1.38, -0.45]} castShadow receiveShadow name="details-bronze-ledge">
          <boxGeometry args={[0.32, 0.045, 2.25]} />
          <meshStandardMaterial color={bronzeColor} roughness={0.44} metalness={0.68} />
        </mesh>
      </group>

      {/* === 4. ZONE 01 ENTRANCE THRESHOLD PORTAL + OPEN WALNUT PIVOT DOOR === */}
      <group name="zone-01-entrance-portal">
        <group position={[-4.02, 0, 4.22]} rotation={[0, 1.08, 0]}>
          <mesh position={[0.72, 1.41, 0]} castShadow receiveShadow name="entrance-walnut-pivot-door">
            <boxGeometry args={[1.44, 2.82, 0.08]} />
            <meshStandardMaterial
              color="#7A604B"
              map={textures.smokedWalnut.map}
              normalMap={textures.smokedWalnut.normalMap}
              roughnessMap={textures.smokedWalnut.roughnessMap}
              roughness={0.72}
              envMapIntensity={0.40}
            />
          </mesh>
          <mesh position={[1.28, 1.32, -0.055]}>
            <boxGeometry args={[0.032, 1.15, 0.045]} />
            <meshStandardMaterial color={bronzeColor} roughness={0.38} metalness={0.78} />
          </mesh>
        </group>
      </group>

      {/* === 5. NORTH CURTAIN WALL SILLS, MULLIONS & GLAZING (Merged zero z-fighting) === */}
      <group name="north-curtain-wall">
        <mesh geometry={mergedNorthSillsGeo} receiveShadow>
          <meshStandardMaterial color={darkMetalColor} roughness={0.52} metalness={0.55} />
        </mesh>
        <instancedMesh
          ref={mullionsRef}
          args={[undefined, undefined, curtainMullionsX.length]}
          castShadow
          name="north-mullions-instanced"
        >
          <boxGeometry args={[0.065, 2.84, 0.14]} />
          <meshStandardMaterial color={darkMetalColor} roughness={0.48} metalness={0.68} />
        </instancedMesh>
        <mesh geometry={mergedNorthGlassGeo} name="north-architectural-glass">
          <meshPhysicalMaterial
            color="#F5F3EE"
            transparent
            opacity={0.11}
            roughness={0.08}
            metalness={0.04}
          />
        </mesh>
      </group>

      {/* === 6. ZONE 02 WOVEN LIVING RUG === */}
      <InteractiveStudioElement
        id="rug"
        composerActive={composerActive}
        selected={selectedId === "rug"}
        override={rugOverride}
        onSelectElement={(id) => onSelectElement?.(id)}
        onStartDragElement={onStartDragElement}
      >
        <mesh position={[0, 0, 0]} receiveShadow name="living-woven-rug">
          <boxGeometry args={[4.15, 0.016, 3.20]} />
          <meshStandardMaterial
            color={rugColor}
            map={textures.rugLinen.map}
            normalMap={textures.rugLinen.normalMap}
            roughnessMap={textures.rugLinen.roughnessMap}
            roughness={0.96}
          />
        </mesh>
      </InteractiveStudioElement>

      {/* === 7. STEPPED ARCHITECTURAL COVE CEILING === */}
      {!hideCeiling && (
        <mesh geometry={mergedCeilingGeo} name="ceiling-cove-assembly">
          <meshStandardMaterial color={plasterColor} roughness={0.95} />
        </mesh>
      )}
    </group>
  );
}

/**
 * Chamfered natural-oak pedestal dining table exported so dining ensemble moves cohesively.
 */
export function OakDiningTable({
  textures,
  tableColor = "#D2B694",
}: {
  textures: StudioPbrSet;
  tableColor?: string;
}) {
  const { mergedOakGeo, mergedCollarGeo } = useMemo(() => {
    const slab = new RoundedBoxGeometry(2.22, 0.055, 1.00, 3, 0.022);
    const slabNonIdx = slab.index ? slab.toNonIndexed() : slab;
    if (slab !== slabNonIdx) slab.dispose();
    slabNonIdx.translate(0, 0.745, 0);

    const colLeft = new THREE.CylinderGeometry(0.175, 0.21, 0.70, 20).toNonIndexed();
    colLeft.translate(-0.68, 0.37, 0);
    const colRight = new THREE.CylinderGeometry(0.175, 0.21, 0.70, 20).toNonIndexed();
    colRight.translate(0.68, 0.37, 0);

    const oakMerged = mergeGeometries([slabNonIdx, colLeft, colRight], false);
    slabNonIdx.dispose();
    colLeft.dispose();
    colRight.dispose();

    const collarLeft = new THREE.CylinderGeometry(0.218, 0.222, 0.03, 20).toNonIndexed();
    collarLeft.translate(-0.68, 0.015, 0);
    const collarRight = new THREE.CylinderGeometry(0.218, 0.222, 0.03, 20).toNonIndexed();
    collarRight.translate(0.68, 0.015, 0);
    const collarMerged = mergeGeometries([collarLeft, collarRight], false);
    collarLeft.dispose();
    collarRight.dispose();

    return { mergedOakGeo: oakMerged, mergedCollarGeo: collarMerged };
  }, []);

  useEffect(() => {
    return () => {
      mergedOakGeo.dispose();
      mergedCollarGeo.dispose();
    };
  }, [mergedOakGeo, mergedCollarGeo]);

  const bronzeColor = "#4C443B";

  return (
    <group name="zone-03-oak-dining-table">
      <mesh geometry={mergedOakGeo} castShadow receiveShadow>
        <meshStandardMaterial
          color={tableColor}
          map={textures.naturalOak.map}
          normalMap={textures.naturalOak.normalMap}
          roughnessMap={textures.naturalOak.roughnessMap}
          roughness={0.73}
        />
      </mesh>
      <mesh geometry={mergedCollarGeo} receiveShadow>
        <meshStandardMaterial color={bronzeColor} roughness={0.40} metalness={0.72} />
      </mesh>
    </group>
  );
}
