"use client";

import { Environment } from "@react-three/drei";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { HorizontalBlurShader, VerticalBlurShader } from "three-stdlib";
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
import {
  getEditableElementSpec,
  type EditableStudioElementId,
  type StudioElementOverride,
  type StudioOverridesMap,
} from "../config/studioComposerConfig";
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
  composerActive: boolean;
  selectedElementId: EditableStudioElementId;
  overrides: StudioOverridesMap;
  sceneRevision: number;
  isDraggingElement: boolean;
  onSelectElement: (id: EditableStudioElementId) => void;
  onUpdateElement: (
    id: EditableStudioElementId,
    patch: Partial<StudioElementOverride>
  ) => void;
  onDraggingChange?: (dragging: boolean) => void;
  onUserInterrupt?: () => void;
  onTelemetry?: (stats: RenderTelemetry) => void;
}

interface ContactShadowBundle {
  rt: THREE.WebGLRenderTarget;
  rtBlur: THREE.WebGLRenderTarget;
  planeGeo: THREE.PlaneGeometry;
  blurMesh: THREE.Mesh;
  depthMat: THREE.MeshDepthMaterial;
  hBlurMat: THREE.ShaderMaterial;
  vBlurMat: THREE.ShaderMaterial;
}

function executeContactShadowBake(
  scene: THREE.Scene,
  gl: THREE.WebGLRenderer,
  cam: THREE.OrthographicCamera,
  group: THREE.Group,
  bundle: ContactShadowBundle,
  blur: number
) {
  const prevBg = scene.background;
  const prevMat = scene.overrideMaterial;

  group.visible = false;
  scene.background = null;
  scene.overrideMaterial = bundle.depthMat;

  gl.setRenderTarget(bundle.rt);
  gl.render(scene, cam);

  const runPass = (amount: number) => {
    bundle.blurMesh.visible = true;
    bundle.blurMesh.material = bundle.hBlurMat;
    if (bundle.hBlurMat.uniforms.tDiffuse) {
      bundle.hBlurMat.uniforms.tDiffuse.value = bundle.rt.texture;
    }
    if (bundle.hBlurMat.uniforms.h) {
      bundle.hBlurMat.uniforms.h.value = amount / 256;
    }
    gl.setRenderTarget(bundle.rtBlur);
    gl.render(bundle.blurMesh, cam);

    bundle.blurMesh.material = bundle.vBlurMat;
    if (bundle.vBlurMat.uniforms.tDiffuse) {
      bundle.vBlurMat.uniforms.tDiffuse.value = bundle.rtBlur.texture;
    }
    if (bundle.vBlurMat.uniforms.v) {
      bundle.vBlurMat.uniforms.v.value = amount / 256;
    }
    gl.setRenderTarget(bundle.rt);
    gl.render(bundle.blurMesh, cam);
    bundle.blurMesh.visible = false;
  };

  runPass(blur);
  runPass(blur * 0.4);

  gl.setRenderTarget(null);
  group.visible = true;
  scene.overrideMaterial = prevMat;
  scene.background = prevBg;
}

/**
 * Single-FBO debounced ContactShadows that preserves one WebGLRenderTarget pair across the
 * lifetime of the scene and re-bakes once after furniture placement or reset settles.
 */
function DynamicContactShadows({
  sceneRevision,
  scale = [12, 9],
  opacity = 0.38,
  blur = 2.2,
  far = 1.25,
  resolution = 512,
  color = "#231F19",
  position = [0, 0.002, 0],
}: {
  sceneRevision: number;
  scale?: [number, number];
  opacity?: number;
  blur?: number;
  far?: number;
  resolution?: number;
  color?: string;
  position?: [number, number, number];
}) {
  const groupRef = useRef<THREE.Group>(null);
  const shadowCamera = useRef<THREE.OrthographicCamera>(null);
  const invalidate = useThree((s) => s.invalidate);

  const bakePendingRef = useRef(true);
  const lastSeqRef = useRef(sceneRevision);

  const width = scale[0];
  const height = scale[1];

  const resources = useMemo<ContactShadowBundle>(() => {
    const rt = new THREE.WebGLRenderTarget(resolution, resolution);
    const rtBlur = new THREE.WebGLRenderTarget(resolution, resolution);
    rt.texture.generateMipmaps = false;
    rtBlur.texture.generateMipmaps = false;

    const planeGeo = new THREE.PlaneGeometry(width, height).rotateX(Math.PI / 2);
    const blurMesh = new THREE.Mesh(planeGeo);

    const depthMat = new THREE.MeshDepthMaterial();
    depthMat.depthTest = false;
    depthMat.depthWrite = false;
    depthMat.onBeforeCompile = (shader) => {
      shader.uniforms = {
        ...shader.uniforms,
        ucolor: { value: new THREE.Color(color) },
      };
      shader.fragmentShader = shader.fragmentShader
        .replace("void main() {", "uniform vec3 ucolor;\nvoid main() {")
        .replace(
          "vec4( vec3( 1.0 - fragCoordZ ), opacity );",
          "vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );"
        );
    };

    const hBlurMat = new THREE.ShaderMaterial(HorizontalBlurShader);
    const vBlurMat = new THREE.ShaderMaterial(VerticalBlurShader);
    hBlurMat.depthTest = false;
    vBlurMat.depthTest = false;

    return { rt, rtBlur, planeGeo, blurMesh, depthMat, hBlurMat, vBlurMat };
  }, [resolution, width, height, color]);

  const bundleRef = useRef(resources);
  useEffect(() => {
    bundleRef.current = resources;
  }, [resources]);

  useEffect(() => {
    return () => {
      resources.rt.dispose();
      resources.rtBlur.dispose();
      resources.planeGeo.dispose();
      resources.depthMat.dispose();
      resources.hBlurMat.dispose();
      resources.vBlurMat.dispose();
    };
  }, [resources]);

  useEffect(() => {
    if (lastSeqRef.current === sceneRevision) return;
    lastSeqRef.current = sceneRevision;
    const timer = window.setTimeout(() => {
      bakePendingRef.current = true;
      invalidate();
    }, 180);
    return () => window.clearTimeout(timer);
  }, [sceneRevision, invalidate]);

  useFrame((state) => {
    const cam = shadowCamera.current;
    const group = groupRef.current;
    if (!cam || !group || !bakePendingRef.current) return;

    bakePendingRef.current = false;
    executeContactShadowBake(state.scene, state.gl, cam, group, bundleRef.current, blur);
    state.invalidate();
  });

  return (
    <group ref={groupRef} rotation-x={Math.PI / 2} position={position}>
      <mesh geometry={resources.planeGeo} scale={[1, -1, 1]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshBasicMaterial
          transparent
          map={resources.rt.texture}
          opacity={opacity}
          depthWrite={false}
        />
      </mesh>
      <orthographicCamera
        ref={shadowCamera}
        args={[-width / 2, width / 2, height / 2, -height / 2, 0, far]}
      />
    </group>
  );
}

function ShadowMapStabilizer({ sceneRevision }: { sceneRevision: number }) {
  const invalidate = useThree((s) => s.invalidate);
  const settledFrames = useRef(0);

  useEffect(() => {
    settledFrames.current = 0;
    invalidate();
  }, [invalidate, sceneRevision]);

  useFrame((state) => {
    if (settledFrames.current < 4) {
      settledFrames.current += 1;
      state.gl.shadowMap.autoUpdate = true;
      state.gl.shadowMap.needsUpdate = true;
      state.invalidate();
      if (settledFrames.current === 4) {
        state.gl.shadowMap.autoUpdate = false;
      }
    } else if (settledFrames.current === 4) {
      settledFrames.current = 5;
      state.gl.shadowMap.autoUpdate = false;
      state.invalidate();
    }
  });

  return null;
}

function TelemetryProbe({ onTelemetry }: { onTelemetry?: (stats: RenderTelemetry) => void }) {
  const lastReportAtRef = useRef(0);
  const prevShadowActiveRef = useRef(true);
  const latestRef = useRef<RenderTelemetry | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  useFrame((state) => {
    const shadowActive = Boolean(state.gl.shadowMap.autoUpdate);
    // R3F useFrame runs before WebGLRenderer.render(); skip whenever the previous tick baked shadows
    const skipForShadowTick = shadowActive || prevShadowActiveRef.current;
    prevShadowActiveRef.current = shadowActive;
    if (!onTelemetry || skipForShadowTick || state.gl.info.render.calls < 10) return;

    const sample: RenderTelemetry = {
      drawCalls: state.gl.info.render.calls,
      triangles: state.gl.info.render.triangles,
      geometries: state.gl.info.memory.geometries,
      textures: state.gl.info.memory.textures,
    };
    latestRef.current = sample;

    const nowMs = performance.now();
    if (nowMs - lastReportAtRef.current >= 220) {
      lastReportAtRef.current = nowMs;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      onTelemetry(sample);
      return;
    }

    if (timerRef.current === null) {
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        if (latestRef.current) {
          lastReportAtRef.current = performance.now();
          onTelemetry(latestRef.current);
        }
      }, 240);
    }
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
  composerActive,
  selectedElementId,
  overrides,
  sceneRevision,
  isDraggingElement,
  onSelectElement,
  onUpdateElement,
  onDraggingChange,
  onUserInterrupt,
  onTelemetry,
}: LivingStudioSceneGraphProps) {
  const textures = useStudioTextures(4);
  const rootGroupRef = useRef<THREE.Group>(null);
  const invalidate = useThree((s) => s.invalidate);

  const dragStateRef = useRef<{
    id: EditableStudioElementId | null;
    offsetX: number;
    offsetZ: number;
    y: number;
  }>({ id: null, offsetX: 0, offsetZ: 0, y: 0 });
  const isDraggingRef = useRef(false);

  // Trigger a frame render immediately whenever composer overrides or visibility change under frameloop="demand"
  useEffect(() => {
    invalidate();
  }, [invalidate, composerActive, selectedElementId, overrides, sceneRevision]);

  useEffect(() => {
    const group = rootGroupRef.current;
    return () => {
      disposeObject3D(group);
    };
  }, []);

  const handleStartDragElement = (id: EditableStudioElementId, hitPoint: THREE.Vector3) => {
    if (!composerActive) return;
    const cur = overrides[id].position;
    dragStateRef.current = {
      id,
      offsetX: cur[0] - hitPoint.x,
      offsetZ: cur[2] - hitPoint.z,
      y: cur[1],
    };
    isDraggingRef.current = true;
    onDraggingChange?.(true);
    if (typeof document !== "undefined") {
      document.body.style.cursor = "grabbing";
    }
  };

  const handleFloorPointerMove = (event: ThreeEvent<PointerEvent>) => {
    const drag = dragStateRef.current;
    if (!isDraggingRef.current || !drag.id) return;
    event.stopPropagation();

    const spec = getEditableElementSpec(drag.id);
    const bounds = spec.bounds ?? { minX: -4.5, maxX: 4.5, minZ: -3.2, maxZ: 3.2 };
    const nextX = THREE.MathUtils.clamp(event.point.x + drag.offsetX, bounds.minX, bounds.maxX);
    const nextZ = THREE.MathUtils.clamp(event.point.z + drag.offsetZ, bounds.minZ, bounds.maxZ);

    onUpdateElement(drag.id, {
      position: [Number(nextX.toFixed(2)), drag.y, Number(nextZ.toFixed(2))],
    });
  };

  const handleEndDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    dragStateRef.current.id = null;
    onDraggingChange?.(false);
    if (typeof document !== "undefined") {
      document.body.style.cursor = "";
    }
  };

  useEffect(() => {
    const onGlobalPointerUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      dragStateRef.current.id = null;
      onDraggingChange?.(false);
      if (typeof document !== "undefined") {
        document.body.style.cursor = "";
      }
    };
    window.addEventListener("pointerup", onGlobalPointerUp);
    return () => window.removeEventListener("pointerup", onGlobalPointerUp);
  }, [onDraggingChange]);

  const diningPos = overrides["dining-set"].position;

  return (
    <group ref={rootGroupRef}>
      {/* Calibrated CC0 Poly Haven Daylight Interior HDRI IBL */}
      <Environment files={STUDIO_RUNTIME_ASSETS.environmentHdr} environmentIntensity={0.44} />

      {/* Warm grazing architectural daylight casting soft pergola & mullion relief */}
      <directionalLight
        position={[-2.6, 4.4, -7.2]}
        intensity={2.75}
        color="#FFF2DC"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-radius={3.5}
        shadow-bias={-0.0003}
        shadow-normalBias={0.02}
        shadow-camera-left={-6.8}
        shadow-camera-right={6.8}
        shadow-camera-top={5.8}
        shadow-camera-bottom={-5.8}
        shadow-camera-near={1.0}
        shadow-camera-far={20.0}
      />

      {/* Balanced warm ivory bounce preserving light-to-shadow spatial depth */}
      <hemisphereLight args={["#FBF8F2", "#A99E8D", 0.44]} />

      {/* Zero-leak single-FBO debounced ContactShadows grounding all movable & fixed furniture */}
      <DynamicContactShadows
        sceneRevision={sceneRevision}
        scale={[12, 9]}
        position={[0, 0.002, 0]}
        opacity={0.38}
        blur={2.2}
        far={1.25}
        resolution={512}
        color="#231F19"
      />

      {/* Warm opal pendant downlight & indirect Zone 04 recessed glow */}
      <pointLight
        position={[diningPos[0], 1.98, diningPos[2]]}
        intensity={1.35}
        distance={5.4}
        decay={2}
        color="#FFE0B2"
      />
      <pointLight
        position={[5.15, 1.55, -0.45]}
        intensity={0.55}
        distance={3.6}
        decay={2}
        color="#FFD699"
      />

      <ArchitecturalShell
        textures={textures}
        hideCeiling={Boolean(devPreset?.hideCeiling)}
        overrides={overrides}
        composerActive={composerActive}
        selectedId={selectedElementId}
        onSelectElement={onSelectElement}
        onStartDragElement={handleStartDragElement}
      />

      <HeroFurnitureEnsemble
        textures={textures}
        overrides={overrides}
        composerActive={composerActive}
        selectedId={selectedElementId}
        onSelectElement={onSelectElement}
        onStartDragElement={handleStartDragElement}
      />

      {/* Transparent floor capture plane active ONLY while dragging an element */}
      {composerActive && isDraggingElement && (
        <mesh
          position={[0, 0.02, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          onPointerMove={handleFloorPointerMove}
          onPointerUp={handleEndDrag}
          name="composer-floor-drag-plane"
        >
          <planeGeometry args={[14, 11]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}

      <ShadowMapStabilizer sceneRevision={sceneRevision} />
      <CameraChoreographer
        activeStop={activeStop}
        resetSignal={resetSignal}
        exploreMode={exploreMode}
        isMobileViewport={isMobileViewport}
        prefersReducedMotion={prefersReducedMotion}
        devPreset={devPreset}
        disableOrbit={isDraggingElement}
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
