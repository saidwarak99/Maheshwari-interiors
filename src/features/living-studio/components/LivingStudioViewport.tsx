"use client";

import { useProgress } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useMotionContext } from "@features/motion";
import type { StudioExploreMode } from "../camera/CameraChoreographer";
import {
  ARCHITECTURAL_HOTSPOTS,
  DEV_INSPECTION_PRESETS,
  GUIDED_CAMERA_STOPS,
  INITIAL_STUDIO_CAMERA,
  type DevInspectionPresetId,
  type InspectionPreset,
  type StudioHotspotItem,
} from "../config/sceneConfig";
import {
  countCustomizedElements,
  createInitialStudioOverrides,
  getEditableElementSpec,
  type EditableStudioElementId,
  type StudioElementOverride,
  type StudioOverridesMap,
} from "../config/studioComposerConfig";
import {
  LivingStudioSceneGraph,
  type RenderTelemetry,
} from "../scene/LivingStudioSceneGraph";
import type { StudioCapabilityReport } from "../utils/capability";
import { disposeStudioRenderer } from "../utils/disposal";
import { HotspotDetailPanel } from "./HotspotDetailPanel";
import { HotspotOverlayPins } from "./HotspotPins";
import { StudioComposerPanel } from "./StudioComposerPanel";
import { StudioHud } from "./StudioHud";

export interface LivingStudioViewportProps {
  capability: StudioCapabilityReport;
  allowDevInspector: boolean;
  isCleanCapture?: boolean;
  onExit: () => void;
  onSwitchToPhotographic: (reason?: string) => void;
}

function LoadingOverlay({
  onCancel,
  onPhotographic,
}: {
  onCancel: () => void;
  onPhotographic: () => void;
}) {
  const { active, progress, loaded, total } = useProgress();
  if (!active && progress >= 100) return null;

  const pct = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <div
      role="status"
      aria-live="polite"
      data-studio-loading="true"
      className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-[#151513]/96 px-6 text-center text-[#F5F3EE]"
    >
      <div className="w-full max-w-md space-y-5 border border-[#35332F] bg-[#201F1C] p-6 sm:p-8">
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#A49B8C]">
          Preparing Conceptual Residence
        </p>
        <h2 className="font-serif text-3xl font-normal text-[#F5F3EE]">
          Streaming <span className="italic">Living Studio</span>
        </h2>
        <div className="space-y-2">
          <div className="h-[2px] w-full overflow-hidden bg-[#35332F]">
            <div
              className="h-full bg-[#F5F3EE] transition-all duration-200"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] tracking-[0.1em] text-[#DDD8CF]">
            <span>{pct}% loaded</span>
            <span>
              {loaded} / {total || 12} assets (~2.6 MB)
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] border border-[#55524B] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[#DDD8CF] hover:border-[#F5F3EE] hover:text-[#F5F3EE]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onPhotographic}
            className="min-h-[44px] border border-[#F5F3EE] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[#F5F3EE] hover:bg-[#F5F3EE] hover:text-[#151513]"
          >
            Render Walkthrough Instead
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Dynamically imported WebGL / R3F viewport isolating all Three.js code from unrelated routes.
 * Implements 6-stop guided choreography, interruptible exploration, demand-based rendering,
 * architectural hotspots, full keyboard & mobile UI, DPR throttling, and WebGL recovery.
 */
export default function LivingStudioViewport({
  capability,
  allowDevInspector,
  isCleanCapture = false,
  onExit,
  onSwitchToPhotographic,
}: LivingStudioViewportProps) {
  const { setScrollLocked } = useMotionContext();
  const rootContainerRef = useRef<HTMLDivElement>(null);
  const pinsContainerRef = useRef<HTMLDivElement | null>(null);

  const [contextLost, setContextLost] = useState(false);
  const [rendererInstance, setRendererInstance] = useState<THREE.WebGLRenderer | null>(null);
  const [activeStopIndex, setActiveStopIndex] = useState(0);
  const [exploreMode, setExploreMode] = useState<StudioExploreMode>("guided");
  const [resetSignal, setResetSignal] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<StudioHotspotItem | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenSupported, setFullscreenSupported] = useState(false);

  const [activeDevPresetId, setActiveDevPresetId] = useState<DevInspectionPresetId | null>(null);
  const [telemetry, setTelemetry] = useState<RenderTelemetry | null>(null);

  // Live Studio Composer (finish / colour & placement overrides)
  const [composerOpen, setComposerOpen] = useState(false);
  const [selectedElementId, setSelectedElementId] = useState<EditableStudioElementId>("sofa");
  const [studioOverrides, setStudioOverrides] = useState<StudioOverridesMap>(() =>
    createInitialStudioOverrides()
  );
  const [isDraggingElement, setIsDraggingElement] = useState(false);
  const [sceneRevision, setSceneRevision] = useState(0);

  const customizedCount = countCustomizedElements(studioOverrides);

  const activeStop = GUIDED_CAMERA_STOPS[activeStopIndex] ?? GUIDED_CAMERA_STOPS[0]!;
  const activeDevPreset: InspectionPreset | null =
    allowDevInspector && activeDevPresetId
      ? DEV_INSPECTION_PRESETS.find((p) => p.id === activeDevPresetId) ?? null
      : null;

  useEffect(() => {
    setScrollLocked(true, "living-studio");
    const raf = requestAnimationFrame(() => {
      setFullscreenSupported(Boolean(typeof document !== "undefined" && document.fullscreenEnabled));
    });
    return () => {
      cancelAnimationFrame(raf);
      setScrollLocked(false, "living-studio");
    };
  }, [setScrollLocked]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && rootContainerRef.current?.requestFullscreen) {
        await rootContainerRef.current.requestFullscreen();
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial without impacting exploration
    }
  }, []);

  const selectStop = useCallback((idx: number) => {
    setActiveDevPresetId(null);
    setActiveStopIndex(idx);
    setExploreMode("guided");
    setResetSignal((n) => n + 1);
  }, []);

  const handlePrevStop = useCallback(() => {
    setActiveDevPresetId(null);
    setActiveStopIndex((prev) => (prev === 0 ? GUIDED_CAMERA_STOPS.length - 1 : prev - 1));
    setExploreMode("guided");
  }, []);

  const handleNextStop = useCallback(() => {
    setActiveDevPresetId(null);
    setActiveStopIndex((prev) => (prev + 1) % GUIDED_CAMERA_STOPS.length);
    setExploreMode("guided");
  }, []);

  const handleResetViewpoint = useCallback(() => {
    setActiveDevPresetId(null);
    setExploreMode("guided");
    setResetSignal((n) => n + 1);
  }, []);

  const handleSelectHotspot = useCallback((spot: StudioHotspotItem) => {
    setActiveDevPresetId(null);
    setComposerOpen(false);
    const matchingIdx = GUIDED_CAMERA_STOPS.findIndex((s) => s.id === spot.stopId);
    if (matchingIdx >= 0) {
      setActiveStopIndex(matchingIdx);
      setExploreMode("guided");
    }
    setActiveHotspot(spot);
  }, []);

  const handleToggleComposer = useCallback(() => {
    setActiveHotspot(null);
    setComposerOpen((prev) => {
      const next = !prev;
      if (next) {
        setExploreMode("free");
      }
      return next;
    });
  }, []);

  const handleUpdateElement = useCallback(
    (id: EditableStudioElementId, patch: Partial<StudioElementOverride>) => {
      setStudioOverrides((prev) => {
        const current = prev[id];
        const nextOverride: StudioElementOverride = {
          ...current,
          ...patch,
          position: patch.position
            ? ([...patch.position] as [number, number, number])
            : current.position,
        };
        return {
          ...prev,
          [id]: nextOverride,
        };
      });
      setSceneRevision((n) => n + 1);
    },
    []
  );

  const handleResetElement = useCallback((id: EditableStudioElementId) => {
    const def = getEditableElementSpec(id).defaultOverride;
    setStudioOverrides((prev) => ({
      ...prev,
      [id]: {
        ...def,
        position: [...def.position] as [number, number, number],
      },
    }));
    setSceneRevision((n) => n + 1);
  }, []);

  const handleResetAllElements = useCallback(() => {
    setStudioOverrides(createInitialStudioOverrides());
    setSceneRevision((n) => n + 1);
  }, []);

  // Keyboard shortcuts (ArrowLeft/Right, R, F, Escape)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isFormEl = target && /INPUT|TEXTAREA|SELECT/.test(target.tagName);
      if (isFormEl) return;

      if (event.key === "Escape") {
        if (activeHotspot) {
          setActiveHotspot(null);
          return;
        }
        if (composerOpen) {
          setComposerOpen(false);
          return;
        }
        if (document.fullscreenElement) {
          document.exitFullscreen?.().catch(() => {});
          return;
        }
        onExit();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        handleNextStop();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlePrevStop();
      } else if (event.key.toLowerCase() === "r") {
        handleResetViewpoint();
      } else if (event.key.toLowerCase() === "f" && fullscreenSupported) {
        handleToggleFullscreen();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    activeHotspot,
    composerOpen,
    fullscreenSupported,
    handleNextStop,
    handlePrevStop,
    handleResetViewpoint,
    handleToggleFullscreen,
    onExit,
  ]);

  useEffect(() => {
    if (!rendererInstance) return;
    const dom = rendererInstance.domElement;
    const onLost = (event: Event) => {
      event.preventDefault();
      setContextLost(true);
    };
    const onRestored = () => {
      setContextLost(false);
    };
    dom.addEventListener("webglcontextlost", onLost);
    dom.addEventListener("webglcontextrestored", onRestored);
    return () => {
      dom.removeEventListener("webglcontextlost", onLost);
      dom.removeEventListener("webglcontextrestored", onRestored);
      disposeStudioRenderer(rendererInstance);
    };
  }, [rendererInstance]);

  const handleCreated = useCallback(({ gl }: { gl: THREE.WebGLRenderer }) => {
    gl.outputColorSpace = THREE.SRGBColorSpace;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 0.96;
    setRendererInstance(gl);
  }, []);

  return (
    <div
      ref={rootContainerRef}
      data-living-studio-viewport="true"
      className="fixed inset-0 z-50 flex flex-col bg-[#151513] text-[#F5F3EE]"
    >
      {/* Main WebGL Canvas Stage */}
      <div className="relative h-full w-full flex-1">
        {contextLost ? (
          <div
            data-context-lost-fallback="true"
            className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center"
          >
            <h2 className="font-serif text-3xl text-[#F5F3EE]">
              Graphics context paused
            </h2>
            <p className="max-w-md text-sm text-[#DDD8CF]">
              The browser released WebGL memory. You can continue immediately via the architectural render walkthrough.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => onSwitchToPhotographic("Switched after WebGL context loss.")}
                className="min-h-[44px] bg-[#F5F3EE] px-5 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#151513]"
              >
                Open Render Walkthrough
              </button>
              <button
                type="button"
                onClick={onExit}
                className="min-h-[44px] border border-[#55524B] px-5 py-2 text-xs uppercase tracking-[0.12em] text-[#F5F3EE]"
              >
                Exit
              </button>
            </div>
          </div>
        ) : (
          <Canvas
            frameloop="demand"
            shadows="soft"
            dpr={[1, capability.recommendedDpr]}
            camera={{
              position: INITIAL_STUDIO_CAMERA.position,
              fov: capability.isMobileViewport
                ? activeStop.fovMobile
                : INITIAL_STUDIO_CAMERA.fov,
              near: 0.1,
              far: 45,
            }}
            gl={{
              antialias: true,
              powerPreference: "high-performance",
              alpha: false,
            }}
            onCreated={handleCreated}
            style={{ touchAction: "none" }}
          >
            <color attach="background" args={["#E5E0D5"]} />
            <LivingStudioSceneGraph
              activeStop={activeStop}
              resetSignal={resetSignal}
              exploreMode={exploreMode}
              isMobileViewport={capability.isMobileViewport}
              prefersReducedMotion={capability.prefersReducedMotion}
              devPreset={activeDevPreset}
              hotspots={ARCHITECTURAL_HOTSPOTS}
              pinsContainerRef={pinsContainerRef}
              composerActive={composerOpen}
              selectedElementId={selectedElementId}
              overrides={studioOverrides}
              sceneRevision={sceneRevision}
              isDraggingElement={isDraggingElement}
              onSelectElement={setSelectedElementId}
              onUpdateElement={handleUpdateElement}
              onDraggingChange={setIsDraggingElement}
              onUserInterrupt={() => setExploreMode("free")}
              onTelemetry={allowDevInspector ? setTelemetry : undefined}
            />
          </Canvas>
        )}

        {!contextLost && !isCleanCapture && !composerOpen && (
          <HotspotOverlayPins
            hotspots={ARCHITECTURAL_HOTSPOTS}
            activeHotspotId={activeHotspot?.id ?? null}
            pinsContainerRef={pinsContainerRef}
            onSelectHotspot={handleSelectHotspot}
          />
        )}

        <LoadingOverlay
          onCancel={onExit}
          onPhotographic={() => onSwitchToPhotographic()}
        />
      </div>

      <div className={isCleanCapture ? "opacity-0 pointer-events-none" : undefined}>
        <StudioHud
          stops={GUIDED_CAMERA_STOPS}
          activeStopIndex={activeStopIndex}
          exploreMode={exploreMode}
          fullscreenSupported={fullscreenSupported}
          isFullscreen={isFullscreen}
          allowDevInspector={allowDevInspector}
          activeDevPresetId={activeDevPresetId}
          telemetry={telemetry}
          dprCap={capability.recommendedDpr}
          composerOpen={composerOpen}
          customizedCount={customizedCount}
          onToggleComposer={handleToggleComposer}
          onSelectStop={selectStop}
          onPrevStop={handlePrevStop}
          onNextStop={handleNextStop}
          onToggleExploreMode={(nextMode) => setExploreMode(nextMode)}
          onResetViewpoint={handleResetViewpoint}
          onToggleFullscreen={handleToggleFullscreen}
          onExit={onExit}
          onSwitchToPhotographic={() => onSwitchToPhotographic()}
          onSelectDevPreset={(id) => setActiveDevPresetId(id)}
        />
      </div>

      {!isCleanCapture && (
        <StudioComposerPanel
          open={composerOpen}
          selectedId={selectedElementId}
          overrides={studioOverrides}
          customizedCount={customizedCount}
          onSelectElement={setSelectedElementId}
          onUpdateElement={handleUpdateElement}
          onResetElement={handleResetElement}
          onResetAll={handleResetAllElements}
          onClose={() => setComposerOpen(false)}
        />
      )}

      <HotspotDetailPanel
        hotspot={activeHotspot}
        activeStop={activeStop}
        onClose={() => setActiveHotspot(null)}
      />
    </div>
  );
}
