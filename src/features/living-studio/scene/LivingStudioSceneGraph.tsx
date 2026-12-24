"use client";

import { Environment } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import * as THREE from "three";
import { HeroFurnitureEnsemble } from "../assets/HeroAssets";
import { useStudioTextures } from "../assets/useStudioTextures";
import { InspectionCameraControls } from "../camera/InspectionCameraControls";
import { STUDIO_RUNTIME_ASSETS, type InspectionPreset } from "../config/sceneConfig";
import { disposeObject3D } from "../utils/disposal";
import { ArchitecturalShell } from "./ArchitecturalShell";

export interface RenderTelemetry {
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
}

export interface LivingStudioSceneGraphProps {
  activePreset: InspectionPreset | null;
  prefersReducedMotion: boolean;
  onTelemetry?: (stats: RenderTelemetry) => void;
}

function TelemetryProbe({ onTelemetry }: { onTelemetry?: (stats: RenderTelemetry) => void }) {
  const { gl } = useThree();
  const lastReportRef = useRef(0);

  useFrame(({ clock }) => {
    if (!onTelemetry) return;
    const elapsed = clock.getElapsedTime();
    if (elapsed - lastReportRef.current < 1.0) return;
    lastReportRef.current = elapsed;
    onTelemetry({
      drawCalls: gl.info.render.calls,
      triangles: gl.info.render.triangles,
      geometries: gl.info.memory.geometries,
      textures: gl.info.memory.textures,
    });
  });

  return null;
}

function SceneContent({
  activePreset,
  prefersReducedMotion,
  onTelemetry,
}: LivingStudioSceneGraphProps) {
  const textures = useStudioTextures(4);
  const rootGroupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    const group = rootGroupRef.current;
    return () => {
      disposeObject3D(group);
    };
  }, []);

  return (
    <group ref={rootGroupRef}>
      {/* Verified CC0 Poly Haven Daylight Interior HDRI IBL */}
      <Environment files={STUDIO_RUNTIME_ASSETS.environmentHdr} environmentIntensity={0.58} />

      {/* Warm natural grazing daylight through North curtain glazing */}
      <directionalLight
        position={[-2.4, 4.6, -6.5]}
        intensity={2.15}
        color="#FFF5E6"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-camera-left={-6.5}
        shadow-camera-right={6.5}
        shadow-camera-top={5.5}
        shadow-camera-bottom={-5.5}
        shadow-camera-near={1.0}
        shadow-camera-far={18.0}
      />

      {/* Soft warm bounce fill preventing crushed shadows */}
      <hemisphereLight args={["#F5F3EE", "#CEC5B4", 0.52]} />

      {/* Gentle indirect warm glow over Dining Table only (point light avoided on stone wall to eliminate specular dots) */}
      <pointLight position={[-2.85, 1.98, -2.45]} intensity={1.0} distance={4.8} decay={2} color="#FFE4BE" />

      <ArchitecturalShell textures={textures} hideCeiling={Boolean(activePreset?.hideCeiling)} />
      <HeroFurnitureEnsemble textures={textures} />

      <InspectionCameraControls
        activePreset={activePreset}
        prefersReducedMotion={prefersReducedMotion}
      />
      <TelemetryProbe onTelemetry={onTelemetry} />
    </group>
  );
}

/**
 * Root Three.js / React Three Fiber scene graph wrapped in Suspense with explicit cleanup.
 */
export function LivingStudioSceneGraph(props: LivingStudioSceneGraphProps) {
  return (
    <Suspense fallback={null}>
      <SceneContent {...props} />
    </Suspense>
  );
}
