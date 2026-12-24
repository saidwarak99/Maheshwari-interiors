"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { PAVILION_DIMENSIONS } from "../config/sceneConfig";
import type { StudioPbrSet } from "../assets/useStudioTextures";

export interface ArchitecturalShellProps {
  textures: StudioPbrSet;
  hideCeiling?: boolean;
}

/**
 * Constructs one coherent 11.5m x 8.5m x 3.2m four-zone conceptual residential pavilion
 * using real wall thickness (0.24m), architectural portals, north glazed curtain bays,
 * honed travertine flooring, instanced fluted walnut joinery, concealed 2700K LED coves,
 * and integrated dining slab furniture.
 */
export function ArchitecturalShell({ textures, hideCeiling = false }: ArchitecturalShellProps) {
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

  const plasterColor = "#F5F2EB";
  const travertineTint = "#ECE5D8";
  const darkMetalColor = "#24221F";
  const bronzeColor = "#4C443B";

  return (
    <group name="architectural-shell">
      {/* === 1. CONTINUOUS HONED TRAVERTINE FLOOR SLAB (Matte Honed Stone) === */}
      <mesh position={[0, -0.06, 0]} receiveShadow name="floor-travertine-slab">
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

      {/* Sunlit Exterior Garden Terrace Deck beyond North Glazing */}
      <mesh position={[0, -0.09, -5.75]} receiveShadow name="exterior-terrace-deck">
        <boxGeometry args={[13.0, 0.12, 3.0]} />
        <meshStandardMaterial color="#DCD6CA" roughness={0.94} metalness={0.0} />
      </mesh>

      {/* Matte Warm Architectural Daylight Cyclorama beyond North Glazing */}
      <mesh position={[0, 2.2, -7.8]} name="exterior-daylight-backdrop">
        <planeGeometry args={[18, 7]} />
        <meshBasicMaterial color="#ECE7DC" />
      </mesh>

      {/* === 2. WEST WALL (X = -5.75) === */}
      <mesh position={[-5.75, height / 2, 0]} receiveShadow name="wall-west-plaster">
        <boxGeometry args={[wallThickness, height, depth + wallThickness]} />
        <meshStandardMaterial
          color={plasterColor}
          map={textures.plaster.map}
          normalMap={textures.plaster.normalMap}
          roughnessMap={textures.plaster.roughnessMap}
          roughness={0.95}
        />
      </mesh>
      {/* West subtle wall architectural relief art panel beside Dining Zone */}
      <mesh position={[-5.61, 1.55, -2.45]} receiveShadow name="dining-wall-relief">
        <boxGeometry args={[0.04, 1.35, 1.85]} />
        <meshStandardMaterial color="#E6E0D3" roughness={0.94} />
      </mesh>

      {/* === 3. EAST WALL (X = +5.75) & ZONE 04 ARCHITECTURAL DETAILS BAY === */}
      <mesh position={[5.75, height / 2, 0]} receiveShadow name="wall-east-plaster">
        <boxGeometry args={[wallThickness, height, depth + wallThickness]} />
        <meshStandardMaterial
          color={plasterColor}
          map={textures.plaster.map}
          normalMap={textures.plaster.normalMap}
          roughnessMap={textures.plaster.roughnessMap}
          roughness={0.95}
        />
      </mesh>

      {/* Zone 04: Honed Travertine Architectural Feature Backing Panel (centered on East Wall) */}
      <mesh position={[5.59, 1.55, -0.45]} receiveShadow name="details-travertine-feature-slab">
        <boxGeometry args={[0.08, 2.95, 2.95]} />
        <meshStandardMaterial
          color={travertineTint}
          map={textures.travertine.map}
          normalMap={textures.travertine.normalMap}
          roughnessMap={textures.travertine.roughnessMap}
          roughness={0.94}
          metalness={0.0}
        />
      </mesh>

      {/* Zone 04: Instanced Fluted Smoked Walnut Architectural Fins (1 single draw call) */}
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

        {/* Concealed Warm Linear Architectural Lighting Wash Channels */}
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

        {/* Horizontal Bronze Display Ledge over Credenza */}
        <mesh position={[5.44, 1.38, -0.45]} castShadow receiveShadow name="details-bronze-ledge">
          <boxGeometry args={[0.32, 0.045, 2.25]} />
          <meshStandardMaterial color={bronzeColor} roughness={0.44} metalness={0.68} />
        </mesh>
      </group>

      {/* === 4. SOUTH WALL (Z = +4.25) & ZONE 01 ENTRANCE THRESHOLD PORTAL === */}
      {/* South Wall East Span (X: -2.05 to +5.75) */}
      <mesh position={[1.85, height / 2, 4.25]} receiveShadow name="wall-south-east">
        <boxGeometry args={[7.8, height, wallThickness]} />
        <meshStandardMaterial
          color={plasterColor}
          map={textures.plaster.map}
          normalMap={textures.plaster.normalMap}
          roughnessMap={textures.plaster.roughnessMap}
          roughness={0.95}
        />
      </mesh>
      {/* South Wall West Corner Pier (X: -5.75 to -4.25) */}
      <mesh position={[-5.0, height / 2, 4.25]} receiveShadow name="wall-south-west">
        <boxGeometry args={[1.5, height, wallThickness]} />
        <meshStandardMaterial
          color={plasterColor}
          map={textures.plaster.map}
          normalMap={textures.plaster.normalMap}
          roughnessMap={textures.plaster.roughnessMap}
          roughness={0.95}
        />
      </mesh>
      {/* Entrance Transom Header above Door (X: -4.25 to -2.05, Y: 2.86 to 3.20) */}
      <mesh position={[-3.15, 3.03, 4.25]} receiveShadow name="entrance-lintel">
        <boxGeometry args={[2.2, 0.34, wallThickness]} />
        <meshStandardMaterial
          color={plasterColor}
          map={textures.plaster.map}
          normalMap={textures.plaster.normalMap}
          roughnessMap={textures.plaster.roughnessMap}
          roughness={0.95}
        />
      </mesh>

      {/* Zone 01: Travertine Threshold Jamb Frame + Pivot Walnut Main Door */}
      <group name="zone-01-entrance-portal">
        {/* Left & Right Stone Jambs */}
        {[-4.18, -2.12].map((jx) => (
          <mesh key={jx} position={[jx, 1.43, 4.22]} receiveShadow>
            <boxGeometry args={[0.14, 2.86, 0.30]} />
            <meshStandardMaterial
              color={travertineTint}
              map={textures.travertine.map}
              normalMap={textures.travertine.normalMap}
              roughnessMap={textures.travertine.roughnessMap}
              roughness={0.92}
              metalness={0.0}
            />
          </mesh>
        ))}
        {/* Exterior vestibule stone backing (subtle arrival depth outside slightly ajar door) */}
        <mesh position={[-3.15, 1.50, 5.05]} receiveShadow>
          <boxGeometry args={[3.2, 3.2, 0.16]} />
          <meshStandardMaterial color="#EBE5D8" roughness={0.94} />
        </mesh>

        {/* Sculptural Smoked Walnut Pivot Door (pivoted cleanly ~22 deg inward) */}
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
          {/* Architectural vertical bronze pull bar */}
          <mesh position={[1.28, 1.32, -0.06]}>
            <boxGeometry args={[0.032, 1.15, 0.05]} />
            <meshStandardMaterial color={bronzeColor} roughness={0.38} metalness={0.78} />
          </mesh>
        </group>
      </group>

      {/* === 5. NORTH CURTAIN WALL GLAZING (Z = -4.25) === */}
      <group name="north-curtain-wall">
        {/* Solid End Corners + Central Architectural Pier */}
        <mesh position={[-5.18, height / 2, -4.25]} castShadow receiveShadow>
          <boxGeometry args={[1.15, height, wallThickness]} />
          <meshStandardMaterial color={plasterColor} map={textures.plaster.map} roughness={0.95} />
        </mesh>
        <mesh position={[5.18, height / 2, -4.25]} castShadow receiveShadow>
          <boxGeometry args={[1.15, height, wallThickness]} />
          <meshStandardMaterial color={plasterColor} map={textures.plaster.map} roughness={0.95} />
        </mesh>
        <mesh position={[0, height / 2, -4.25]} castShadow receiveShadow>
          <boxGeometry args={[0.70, height, wallThickness]} />
          <meshStandardMaterial color={plasterColor} map={textures.plaster.map} roughness={0.95} />
        </mesh>
        {/* Top Glazing Header & Slim Sill Plinth */}
        <mesh position={[0, 3.04, -4.25]} castShadow receiveShadow>
          <boxGeometry args={[9.25, 0.32, wallThickness]} />
          <meshStandardMaterial color={plasterColor} map={textures.plaster.map} roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.04, -4.25]} receiveShadow>
          <boxGeometry args={[9.25, 0.08, wallThickness]} />
          <meshStandardMaterial color={darkMetalColor} roughness={0.52} metalness={0.55} />
        </mesh>
        {/* Instanced Slim Vertical Metal Mullions (1 draw call) */}
        <instancedMesh
          ref={mullionsRef}
          args={[undefined, undefined, curtainMullionsX.length]}
          castShadow
          name="north-mullions-instanced"
        >
          <boxGeometry args={[0.065, 2.84, 0.14]} />
          <meshStandardMaterial color={darkMetalColor} roughness={0.48} metalness={0.68} />
        </instancedMesh>
        {/* Single Span Translucent Architectural Glass Strip */}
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

      {/* === 6. ZONE 02 WOVEN WOOL/LINEN LIVING AREA RUG === */}
      <mesh position={[0.45, 0.008, 0.95]} receiveShadow name="living-woven-rug">
        <boxGeometry args={[4.15, 0.016, 3.20]} />
        <meshStandardMaterial
          color="#E5DED2"
          map={textures.rugLinen.map}
          normalMap={textures.rugLinen.normalMap}
          roughnessMap={textures.rugLinen.roughnessMap}
          roughness={0.96}
        />
      </mesh>

      {/* === 7. ZONE 03 ARCHITECTURAL NATURAL OAK DINING TABLE === */}
      <group position={[-2.85, 0, -2.45]} name="zone-03-oak-dining-table">
        <mesh position={[0, 0.745, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.15, 0.05, 0.98]} />
          <meshStandardMaterial
            color="#D2B694"
            map={textures.naturalOak.map}
            normalMap={textures.naturalOak.normalMap}
            roughnessMap={textures.naturalOak.roughnessMap}
            roughness={0.72}
          />
        </mesh>
        {[-0.68, 0.68].map((lx) => (
          <mesh key={lx} position={[lx, 0.36, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.18, 0.21, 0.72, 20]} />
            <meshStandardMaterial
              color="#C8AC8A"
              map={textures.naturalOak.map}
              normalMap={textures.naturalOak.normalMap}
              roughnessMap={textures.naturalOak.roughnessMap}
              roughness={0.74}
            />
          </mesh>
        ))}
      </group>

      {/* === 8. STEPPED ARCHITECTURAL COVE CEILING (Hidden cleanly during Top-Down plan audit) === */}
      {!hideCeiling && (
        <group name="ceiling-cove-assembly">
          <mesh position={[0, 3.22, 0]}>
            <boxGeometry args={[width + 0.2, 0.08, depth + 0.2]} />
            <meshStandardMaterial color="#F5F2EB" roughness={0.95} />
          </mesh>
          <mesh position={[0, 3.04, 0]}>
            <boxGeometry args={[10.5, 0.08, 7.5]} />
            <meshStandardMaterial color="#F7F5EE" roughness={0.95} />
          </mesh>
        </group>
      )}
    </group>
  );
}
