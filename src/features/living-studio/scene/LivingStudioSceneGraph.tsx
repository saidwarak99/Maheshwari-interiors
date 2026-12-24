"use client";

import { Environment } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { HeroFurnitureEnsemble } from "../assets/HeroAssets";
import { useStudioTextures } from "../assets/useStudioTextures";
import {
  CameraChoreographer,
  type StudioExploreMode,
} from "../camera/CameraChoreographer";
import { HotspotProjector } from "../components/HotspotPins";
import {
  STUDIO_RUNTIME_ASSETS,
  type InspectionPreset,
  type StudioGuidedStop,
  type StudioHotspotItem,
} from "../config/sceneConfig";
import { disposeObject3D } from "../utils/disposal";
import { ArchitecturalShell } from "./ArchitecturalShell";

export interface RenderTelemetry {
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
}

export interface LivingStudioSceneGraphProps {
  activeStop: StudioGuidedStop;
  resetSignal: number;
  exploreMode: StudioExploreMode;
  isMobileViewport: boolean;
  prefersReducedMotion: boolean;
  devPreset: InspectionPreset | null;
  hotspots: StudioHotspotItem[];
  pinsContainerRef: MutableRefObject<HTMLDivElement | null>;
  onUserInterrupt?: () => void;
  onTelemetry?: (stats: RenderTelemetry) => void;
}

function ShadowMapStabilizer() {
  const invalidate = useThree((s) => s.invalidate);
  const settledFrames = useRef(0);

  useEffect(() => {
    settledFrames.current = 0;
    invalidate();
  }, [invalidate]);

  useFrame((state) => {
    if (settledFrames.current < 4) {
      settledFrames.current += 1;
      state.gl.shadowMap.autoUpdate = true;
      state.gl.shadowMap.needsUpdate = true;
      state.invalidate();
      if (settledFrames.current === 4) {
        state.gl.shadowMap.autoUpdate = false;
      }
    }
  });

  return null;
}

function TelemetryProbe({ onTelemetry }: { onTelemetry?: (stats: RenderTelemetry) => void }) {
  const lastReportRef = useRef(0);

  useFrame((state) => {
    if (!onTelemetry) return;
    const now = state.clock.getElapsedTime();
    if (now - lastReportRef.current < 0.35 && lastReportRef.current > 0) return;
    lastReportRef.current = now;
    onTelemetry({
      drawCalls: state.gl.info.render.calls,
      triangles: state.gl.info.render.triangles,
      geometries: state.gl.info.memory.geometries,
      textures: state.gl.info.memory.textures,
    });
  });

  return null;
}

function SceneContent({
  activeStop,
  resetSignal,
  exploreMode,
  isMobileViewport,
  prefersReducedMotion,
  devPreset,
  hotspots,
  pinsContainerRef,
  onUserInterrupt,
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

      {/* Gentle indirect warm glow over Dining Table */}
      <pointLight position={[-2.85, 1.98, -2.45]} intensity={1.0} distance={4.8} decay={2} color="#FFE4BE" />

      <ArchitecturalShell textures={textures} hideCeiling={Boolean(devPreset?.hideCeiling)} />
      <HeroFurnitureEnsemble textures={textures} />

      <ShadowMapStabilizer />
      <CameraChoreographer
        activeStop={activeStop}
        resetSignal={resetSignal}
        exploreMode={exploreMode}
        isMobileViewport={isMobileViewport}
        prefersReducedMotion={prefersReducedMotion}
        devPreset={devPreset}
        onUserInterrupt={onUserInterrupt}
      />
      <HotspotProjector
        hotspots={hotspots}
        activeStopHotspotIds={activeStop.hotspotIds}
        pinsContainerRef={pinsContainerRef}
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
