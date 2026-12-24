"use client";

import { useProgress } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useCallback, useEffect, useState } from "react";
import * as THREE from "three";
import { useMotionContext } from "@features/motion";
import {
  DEV_INSPECTION_PRESETS,
  INITIAL_STUDIO_CAMERA,
  type DevInspectionPresetId,
  type InspectionPreset,
} from "../config/sceneConfig";
import {
  LivingStudioSceneGraph,
  type RenderTelemetry,
} from "../scene/LivingStudioSceneGraph";
import type { StudioCapabilityReport } from "../utils/capability";
import { disposeStudioRenderer } from "../utils/disposal";

export interface LivingStudioViewportProps {
  capability: StudioCapabilityReport;
  allowDevInspector: boolean;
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
      className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#151513]/95 px-6 text-center text-[#F5F3EE]"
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
            Photographic Tour Instead
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Dynamically imported WebGL / R3F viewport isolating all Three.js code from unrelated routes.
 * Includes DPR throttling, GPU resource cleanup, WebGL context-loss recovery, and dev-only inspection.
 */
export default function LivingStudioViewport({
  capability,
  allowDevInspector,
  onExit,
  onSwitchToPhotographic,
}: LivingStudioViewportProps) {
  const { setScrollLocked } = useMotionContext();
  const [contextLost, setContextLost] = useState(false);
  const [rendererInstance, setRendererInstance] = useState<THREE.WebGLRenderer | null>(null);
  const [activePresetId, setActivePresetId] = useState<DevInspectionPresetId | null>("living");
  const [telemetry, setTelemetry] = useState<RenderTelemetry | null>(null);

  const activePreset: InspectionPreset | null = allowDevInspector
    ? DEV_INSPECTION_PRESETS.find((p) => p.id === activePresetId) ?? null
    : null;

  useEffect(() => {
    setScrollLocked(true);
    return () => {
      setScrollLocked(false);
    };
  }, [setScrollLocked]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onExit();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onExit]);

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
      data-living-studio-viewport="true"
      className="fixed inset-0 z-50 flex flex-col bg-[#151513] text-[#F5F3EE]"
    >
      {/* Top Minimal Architectural Bar */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <div className="pointer-events-auto flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="min-h-[44px] border border-[#45423D] bg-[#151513]/90 px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE]"
          >
            &larr; Exit Studio
          </button>
          <span className="hidden border border-[#45423D] bg-[#151513]/90 px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-[#DDD8CF] sm:inline">
            Conceptual Spatial Study · Living Studio
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-3">
          <button
            type="button"
            onClick={() => onSwitchToPhotographic()}
            className="min-h-[44px] border border-[#45423D] bg-[#151513]/90 px-4 py-2 text-xs uppercase tracking-[0.12em] text-[#DDD8CF] transition-colors hover:border-[#F5F3EE] hover:text-[#F5F3EE]"
          >
            Photographic Tour
          </button>
        </div>
      </header>

      {/* Main WebGL Canvas Stage */}
      <div className="relative h-full w-full flex-1">
        {contextLost ? (
          <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
            <h2 className="font-serif text-3xl text-[#F5F3EE]">
              Graphics context paused
            </h2>
            <p className="max-w-md text-sm text-[#DDD8CF]">
              The browser released WebGL memory. You can continue immediately via the photographic architectural tour.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => onSwitchToPhotographic("Switched after WebGL context loss.")}
                className="min-h-[44px] bg-[#F5F3EE] px-5 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#151513]"
              >
                Open Photographic Tour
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
            shadows="percentage"
            dpr={[1, capability.recommendedDpr]}
            camera={{
              position: INITIAL_STUDIO_CAMERA.position,
              fov: INITIAL_STUDIO_CAMERA.fov,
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
              activePreset={activePreset}
              prefersReducedMotion={capability.prefersReducedMotion}
              onTelemetry={allowDevInspector ? setTelemetry : undefined}
            />
          </Canvas>
        )}

        <LoadingOverlay
          onCancel={onExit}
          onPhotographic={() => onSwitchToPhotographic()}
        />
      </div>

      {/* Development-Only Inspection Strip (hidden in normal customer UI unless ?inspect=1) */}
      {allowDevInspector && (
        <aside
          data-dev-inspector="true"
          aria-label="Development Scene Inspector"
          className="border-t border-[#35332F] bg-[#151513]/95 px-4 py-2.5 text-xs text-[#DDD8CF]"
        >
          <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-2 text-[10px] uppercase tracking-[0.14em] text-[#A49B8C]">
                Dev Audit Presets:
              </span>
              {DEV_INSPECTION_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  data-preset-id={preset.id}
                  onClick={() => setActivePresetId(preset.id)}
                  className={`min-h-[34px] border px-2.5 py-1 text-[11px] tracking-[0.06em] ${
                    activePresetId === preset.id
                      ? "border-[#F5F3EE] bg-[#F5F3EE] text-[#151513]"
                      : "border-[#45423D] text-[#DDD8CF] hover:border-[#A49B8C]"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {telemetry && (
              <div
                data-telemetry-readout="true"
                className="flex flex-wrap items-center gap-3 text-[11px] tabular-nums text-[#A49B8C]"
              >
                <span>Calls: {telemetry.drawCalls}</span>
                <span>Tris: {telemetry.triangles.toLocaleString()}</span>
                <span>Geos: {telemetry.geometries}</span>
                <span>Tex: {telemetry.textures}</span>
                <span>DPRCap: {capability.recommendedDpr}</span>
              </div>
            )}
          </div>
        </aside>
      )}
    </div>
  );
}
