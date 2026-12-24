"use client";

import type { ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { PAVILION_DIMENSIONS } from "../config/sceneConfig";
import type { EditableStudioElementId, StudioOverridesMap } from "../config/studioComposerConfig";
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

  const flutedWallSlats = useMemo(() => {
    const slats: number[] = [];
    for (let z = -2.45; z <= 1.55; z += 0.14) {
      const rounded = Number(z.toFixed(2));
      if (rounded <= -1.88 || rounded >= 0.98) {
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
  } = useMemo(() => {
    const plasterBoxes = [
      // West wall + subtle architectural relief panel
      makeTransformedBox([wallThickness, height, depth + wallThickness], [-5.75, height / 2, 0]),
      makeTransformedBox([0.04, 1.35, 1.85], [-5.61, 1.55, -2.45]),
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

    // Travertine vertical jambs & Zone 04 feature stone backing merged into 1 draw call
    const jambBoxes = [
      makeTransformedBox([0.14, 2.86, 0.30], [-4.18, 1.43, 4.22]),
      makeTransformedBox([0.14, 2.86, 0.30], [-2.12, 1.43, 4.22]),
      makeTransformedBox([0.08, 2.95, 2.95], [5.59, 1.55, -0.45]),
    ];
    const travertineJambs = mergeGeometries(jambBoxes, false);
    for (const g of jambBoxes) g.dispose();

    return {
      mergedPlasterNoCeilingGeo: plasterNoCeil,
      mergedCeilingGeo: ceiling,
      mergedTravertineJambsGeo: travertineJambs,
    };
  }, [width, depth, height, wallThickness]);

  useEffect(() => {
    return () => {
      mergedPlasterNoCeilingGeo.dispose();
      mergedCeilingGeo.dispose();
      mergedTravertineJambsGeo.dispose();
    };
  }, [mergedPlasterNoCeilingGeo, mergedCeilingGeo, mergedTravertineJambsGeo]);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    if (slatsRef.current) {
      flutedWallSlats.forEach((z, idx) => {
        dummy.position.set(5.58, 1.50, z);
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

  const plasterColor = overrides?.["plaster-walls"]?.color ?? "#F5F2EB";
  const travertineTint = overrides?.["travertine-stone"]?.color ?? "#ECE5D8";
  const rugColor = overrides?.rug?.color ?? "#E5DED2";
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
      {/* === 1. HONED TRAVERTINE FLOOR SLAB === */}
      <mesh
        position={[0, -0.06, 0]}
        receiveShadow
        name="floor-travertine-slab"
        onPointerDown={handleSelectSurface("travertine-stone")}
      >
        <boxGeometry args={[width + 0.24, 0.12, depth + 0.24]} />
        <meshStandardMaterial
          color={travertineTint}
          map={textures.travertine.map}
          normalMap={textures.travertine.normalMap}
          roughnessMap={textures.travertine.roughnessMap}
          roughness={0.95}
          metalness={0.0}
        />
      </mesh>

      {/* Sunlit Exterior Garden Terrace + Cyclorama Backdrop */}
      <mesh position={[0, -0.09, -5.75]} receiveShadow name="exterior-terrace-deck">
        <boxGeometry args={[13.0, 0.12, 3.0]} />
        <meshStandardMaterial color="#DCD6CA" roughness={0.94} metalness={0.0} />
      </mesh>
      <mesh position={[0, 2.2, -7.8]} name="exterior-daylight-backdrop">
        <planeGeometry args={[18, 7]} />
        <meshBasicMaterial color="#ECE7DC" />
      </mesh>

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
          roughnessMap={textures.plaster.roughnessMap}
          roughness={0.95}
        />
      </mesh>

      {/* === 3. MERGED TRAVERTINE JAMBS & FEATURE STONE WALL SLAB (1 draw call) === */}
      <mesh
        geometry={mergedTravertineJambsGeo}
        receiveShadow
        name="merged-travertine-features"
        onPointerDown={handleSelectSurface("travertine-stone")}
      >
        <meshStandardMaterial
          color={travertineTint}
          map={textures.travertine.map}
          normalMap={textures.travertine.normalMap}
          roughnessMap={textures.travertine.roughnessMap}
          roughness={0.94}
          metalness={0.0}
        />
      </mesh>

      {/* Zone 04: Instanced Fluted Walnut Joinery + Linear Cove Channels + Bronze Shelf */}
      <group name="details-fluted-walnut-joinery">
        <instancedMesh
          ref={slatsRef}
          args={[undefined, undefined, flutedWallSlats.length]}
          receiveShadow
          name="details-walnut-slats-instanced"
        >
          <boxGeometry args={[0.06, 2.98, 0.065]} />
          <meshStandardMaterial
            color="#856D57"
            map={textures.smokedWalnut.map}
            normalMap={textures.smokedWalnut.normalMap}
            roughnessMap={textures.smokedWalnut.roughnessMap}
            roughness={0.78}
          />
        </instancedMesh>

        {[-1.92, 1.02].map((coveZ) => (
          <mesh key={coveZ} position={[5.60, 1.52, coveZ]} name="details-linear-led-channel">
            <boxGeometry args={[0.03, 2.86, 0.025]} />
            <meshStandardMaterial
              color="#FFF0D4"
              emissive="#FFCE8A"
              emissiveIntensity={1.65}
              roughness={0.45}
            />
          </mesh>
        ))}

        <mesh position={[5.44, 1.38, -0.45]} castShadow receiveShadow name="details-bronze-ledge">
          <boxGeometry args={[0.32, 0.045, 2.25]} />
          <meshStandardMaterial color={bronzeColor} roughness={0.44} metalness={0.68} />
        </mesh>
      </group>

      {/* === 4. ZONE 01 ENTRANCE THRESHOLD PORTAL + PIVOT WALNUT DOOR === */}
      <group name="zone-01-entrance-portal">
        <mesh position={[-3.15, 1.50, 5.05]} receiveShadow>
          <boxGeometry args={[3.2, 3.2, 0.16]} />
          <meshStandardMaterial color="#EBE5D8" roughness={0.94} />
        </mesh>

        <group position={[-4.02, 0, 4.22]} rotation={[0, 0.42, 0]}>
          <mesh position={[0.72, 1.41, 0]} castShadow receiveShadow name="entrance-walnut-pivot-door">
            <boxGeometry args={[1.44, 2.82, 0.08]} />
            <meshStandardMaterial
              color="#7C634E"
              map={textures.smokedWalnut.map}
              normalMap={textures.smokedWalnut.normalMap}
              roughnessMap={textures.smokedWalnut.roughnessMap}
              roughness={0.70}
            />
          </mesh>
          <mesh position={[1.28, 1.32, -0.06]}>
            <boxGeometry args={[0.032, 1.15, 0.05]} />
            <meshStandardMaterial color={bronzeColor} roughness={0.38} metalness={0.78} />
          </mesh>
        </group>
      </group>

      {/* === 5. NORTH CURTAIN WALL SILL, MULLIONS & GLAZING === */}
      <group name="north-curtain-wall">
        <mesh position={[0, 0.04, -4.25]} receiveShadow>
          <boxGeometry args={[9.25, 0.08, wallThickness]} />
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
        <mesh position={[0, 1.48, -4.25]} name="north-architectural-glass">
          <planeGeometry args={[9.2, 2.82]} />
          <meshPhysicalMaterial
            color="#F5F3EE"
            transparent
            opacity={0.14}
            roughness={0.10}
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
  const diningSlabTopGeo = useMemo(
    () => new RoundedBoxGeometry(2.22, 0.055, 1.00, 3, 0.022),
    []
  );
  useEffect(() => () => diningSlabTopGeo.dispose(), [diningSlabTopGeo]);
  const bronzeColor = "#4C443B";

  return (
    <group name="zone-03-oak-dining-table">
      <mesh geometry={diningSlabTopGeo} position={[0, 0.745, 0]} castShadow receiveShadow>
        <meshStandardMaterial
          color={tableColor}
          map={textures.naturalOak.map}
          normalMap={textures.naturalOak.normalMap}
          roughnessMap={textures.naturalOak.roughnessMap}
          roughness={0.72}
        />
      </mesh>
      {[-0.68, 0.68].map((lx) => (
        <group key={lx} position={[lx, 0, 0]}>
          <mesh position={[0, 0.37, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.175, 0.21, 0.70, 24]} />
            <meshStandardMaterial
              color={tableColor}
              map={textures.naturalOak.map}
              normalMap={textures.naturalOak.normalMap}
              roughnessMap={textures.naturalOak.roughnessMap}
              roughness={0.74}
            />
          </mesh>
          <mesh position={[0, 0.015, 0]} receiveShadow>
            <cylinderGeometry args={[0.218, 0.222, 0.03, 24]} />
            <meshStandardMaterial color={bronzeColor} roughness={0.40} metalness={0.72} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
