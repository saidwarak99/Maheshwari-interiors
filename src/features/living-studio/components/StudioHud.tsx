"use client";

import Link from "next/link";
import { useState } from "react";
import type { StudioExploreMode } from "../camera/CameraChoreographer";
import {
  DEV_INSPECTION_PRESETS,
  type DevInspectionPresetId,
  type StudioGuidedStop,
} from "../config/sceneConfig";
import type { RenderTelemetry } from "../scene/LivingStudioSceneGraph";

export interface StudioHudProps {
  stops: StudioGuidedStop[];
  activeStopIndex: number;
  exploreMode: StudioExploreMode;
  fullscreenSupported: boolean;
  isFullscreen: boolean;
  allowDevInspector: boolean;
  activeDevPresetId: DevInspectionPresetId | null;
  telemetry: RenderTelemetry | null;
  dprCap: number;
  composerOpen: boolean;
  customizedCount: number;
  onToggleComposer: () => void;
  onSelectStop: (index: number) => void;
  onPrevStop: () => void;
  onNextStop: () => void;
  onToggleExploreMode: (mode: StudioExploreMode) => void;
  onResetViewpoint: () => void;
  onToggleFullscreen: () => void;
  onExit: () => void;
  onSwitchToPhotographic: () => void;
  onSelectDevPreset: (id: DevInspectionPresetId | null) => void;
}

/**
 * Editorial HUD subordinate to the Living Studio architecture.
 * Independently art-directed desktop bottom dock and compact mobile sheet drawer.
 */
export function StudioHud({
  stops,
  activeStopIndex,
  exploreMode,
  fullscreenSupported,
  isFullscreen,
  allowDevInspector,
  activeDevPresetId,
  telemetry,
  dprCap,
  composerOpen,
  customizedCount,
  onToggleComposer,
  onSelectStop,
  onPrevStop,
  onNextStop,
  onToggleExploreMode,
  onResetViewpoint,
  onToggleFullscreen,
  onExit,
  onSwitchToPhotographic,
  onSelectDevPreset,
}: StudioHudProps) {
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [devPanelOpen, setDevPanelOpen] = useState(false);
  const activeStop = stops[activeStopIndex] ?? stops[0];

  if (!activeStop) return null;

  const consultationHref = `/consultation?scene=atelier-residence-concept&stop=${encodeURIComponent(
    activeStop.id
  )}${customizedCount > 0 ? `&custom=${customizedCount}` : ""}`;

  return (
    <>
      {/* Accessible Viewpoint Announcement */}
      <div className="sr-only" aria-live="polite">
        Viewpoint {activeStop.stepNumber} of {String(stops.length).padStart(2, "0")}: {activeStop.label}.{" "}
        {exploreMode === "free" ? "Free exploration mode active." : "Guided architectural tour."}
      </div>

      {/* === TOP MINIMAL ARCHITECTURAL BAR === */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-3 px-4 py-3.5 sm:px-8 sm:py-5">
        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            type="button"
            data-studio-exit="true"
            onClick={onExit}
            className="min-h-[44px] whitespace-nowrap border border-[#45423D] bg-[#151513]/92 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE] sm:px-4"
          >
            <span className="sm:hidden">&larr; Exit</span>
            <span className="hidden sm:inline">&larr; Exit Studio</span>
          </button>
          <span className="hidden border border-[#45423D] bg-[#151513]/90 px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-[#DDD8CF] md:inline-block">
            {activeStop.stepNumber} / 0{stops.length} · {activeStop.label}
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            data-studio-composer-toggle="true"
            aria-pressed={composerOpen}
            onClick={onToggleComposer}
            className={`inline-flex min-h-[44px] items-center gap-1.5 border px-3 py-2 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors sm:px-3.5 ${
              composerOpen
                ? "border-[#F5F3EE] bg-[#F5F3EE] text-[#151513]"
                : "border-[#45423D] bg-[#151513]/90 text-[#F5F3EE] hover:border-[#F5F3EE]"
            }`}
          >
            <span className="sm:hidden">Edit{customizedCount > 0 ? ` (${customizedCount})` : ""}</span>
            <span className="hidden sm:inline">
              Edit Studio{customizedCount > 0 ? ` (${customizedCount})` : ""}
            </span>
          </button>

          <button
            type="button"
            onClick={onSwitchToPhotographic}
            className="hidden min-h-[44px] border border-[#45423D] bg-[#151513]/90 px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] text-[#DDD8CF] transition-colors hover:border-[#F5F3EE] hover:text-[#F5F3EE] lg:inline-flex lg:items-center"
          >
            Photographic Mode
          </button>

          {fullscreenSupported && (
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              className="hidden min-h-[44px] min-w-[44px] items-center justify-center border border-[#45423D] bg-[#151513]/90 px-3 text-[11px] uppercase tracking-[0.12em] text-[#DDD8CF] transition-colors hover:border-[#F5F3EE] hover:text-[#F5F3EE] sm:inline-flex"
            >
              {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            </button>
          )}

          <Link
            href={consultationHref}
            data-studio-consult="true"
            className="inline-flex min-h-[44px] items-center whitespace-nowrap bg-[#F5F3EE] px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#151513] transition-colors hover:bg-[#DDD8CF] sm:px-4"
          >
            <span className="sm:hidden">Consult</span>
            <span className="hidden sm:inline">Book Consultation</span>
          </Link>

          {allowDevInspector && (
            <button
              type="button"
              data-dev-inspector-toggle="true"
              onClick={() => setDevPanelOpen((p) => !p)}
              className="hidden min-h-[44px] border border-[#55524B] bg-[#151513]/90 px-2.5 py-2 text-[10px] uppercase tracking-[0.12em] text-[#A49B8C] hover:text-[#F5F3EE] lg:inline-flex lg:items-center"
            >
              {devPanelOpen ? "Close Dev" : "Dev Audit"}
            </button>
          )}
        </div>
      </header>

      {/* === DESKTOP BOTTOM ARCHITECTURAL DOCK (>= 1024px) === */}
      <nav
        aria-label="Architectural viewpoints"
        data-desktop-hud="true"
        className="pointer-events-none fixed inset-x-0 bottom-5 z-30 hidden justify-center px-6 lg:flex"
      >
        <div className="pointer-events-auto flex w-full max-w-[1180px] items-center justify-between gap-5 border border-[#45423D] bg-[#151513]/94 px-5 py-3.5 text-[#F5F3EE]">
          <div className="min-w-0 flex-1 space-y-0.5">
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#A49B8C]">
              {activeStop.stepNumber} · {activeStop.zoneLabel}
            </p>
            <h2 className="font-serif text-xl font-normal text-[#F5F3EE]">
              {activeStop.label}
            </h2>
            <p className="truncate text-xs text-[#DDD8CF]">{activeStop.description}</p>
          </div>

          {/* 01-06 Chapter Dots + Mode & Navigation */}
          <div className="flex shrink-0 items-center gap-2">
            <div className="flex items-center gap-1 border border-[#35332F] bg-[#1B1A17] p-1">
              {stops.map((stop, idx) => {
                const selected = idx === activeStopIndex && activeDevPresetId === null;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    data-stop-btn={stop.id}
                    aria-label={`Viewpoint ${stop.stepNumber}: ${stop.label}`}
                    aria-current={selected ? "step" : undefined}
                    onClick={() => onSelectStop(idx)}
                    className={`min-h-[36px] min-w-[36px] px-2 text-[11px] font-medium tracking-[0.08em] ${
                      selected
                        ? "bg-[#F5F3EE] text-[#151513]"
                        : "text-[#A49B8C] hover:text-[#F5F3EE]"
                    }`}
                  >
                    {stop.stepNumber}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                data-studio-prev="true"
                aria-label="Previous viewpoint"
                onClick={onPrevStop}
                className="min-h-[40px] border border-[#45423D] px-3 text-xs uppercase tracking-[0.1em] text-[#F5F3EE] hover:border-[#F5F3EE]"
              >
                Prev
              </button>
              <button
                type="button"
                data-studio-next="true"
                aria-label="Next viewpoint"
                onClick={onNextStop}
                className="min-h-[40px] border border-[#45423D] px-3 text-xs uppercase tracking-[0.1em] text-[#F5F3EE] hover:border-[#F5F3EE]"
              >
                Next
              </button>
            </div>

            <div className="flex items-center gap-1.5 border-l border-[#35332F] pl-2.5">
              <button
                type="button"
                data-explore-toggle="true"
                aria-pressed={exploreMode === "free"}
                onClick={() =>
                  onToggleExploreMode(exploreMode === "guided" ? "free" : "guided")
                }
                className={`min-h-[40px] whitespace-nowrap border px-3 text-[11px] uppercase tracking-[0.1em] ${
                  exploreMode === "free"
                    ? "border-[#F5F3EE] bg-[#F5F3EE] text-[#151513]"
                    : "border-[#45423D] text-[#DDD8CF] hover:border-[#F5F3EE]"
                }`}
              >
                Free Explore
              </button>
              <button
                type="button"
                data-studio-reset="true"
                onClick={onResetViewpoint}
                className="min-h-[40px] border border-[#45423D] px-3 text-[11px] uppercase tracking-[0.1em] text-[#A49B8C] hover:border-[#F5F3EE] hover:text-[#F5F3EE]"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* === MOBILE COMPACT NAVIGATION PILL & SHEET (< 1024px) === */}
      <div
        data-mobile-hud="true"
        className="pointer-events-none fixed inset-x-0 bottom-3 z-30 px-4 lg:hidden"
      >
        <div className="pointer-events-auto flex items-center justify-between gap-2 border border-[#45423D] bg-[#151513]/95 p-1.5 text-[#F5F3EE]">
          <button
            type="button"
            aria-label="Previous viewpoint"
            onClick={onPrevStop}
            className="min-h-[44px] min-w-[44px] border border-[#35332F] px-3 text-xs uppercase tracking-[0.1em]"
          >
            &larr;
          </button>

          <button
            type="button"
            data-mobile-stops-toggle="true"
            onClick={() => setMobileSheetOpen((p) => !p)}
            aria-expanded={mobileSheetOpen}
            className="flex min-h-[44px] flex-1 flex-col items-center justify-center px-2 text-center"
          >
            <span className="text-[10px] uppercase tracking-[0.14em] text-[#A49B8C]">
              {activeStop.stepNumber} / 0{stops.length} ·{" "}
              {exploreMode === "free" ? "Free Explore" : "Guided"}
            </span>
            <span className="font-serif text-base text-[#F5F3EE]">{activeStop.label}</span>
          </button>

          <button
            type="button"
            aria-label="Next viewpoint"
            onClick={onNextStop}
            className="min-h-[44px] min-w-[44px] border border-[#35332F] px-3 text-xs uppercase tracking-[0.1em]"
          >
            &rarr;
          </button>
        </div>

        {mobileSheetOpen && (
          <div
            role="dialog"
            aria-label="All architectural viewpoints and studio controls"
            className="pointer-events-auto mt-2 max-h-[52svh] space-y-3 overflow-y-auto border border-[#45423D] bg-[#151513] p-4 text-[#F5F3EE]"
          >
            <div className="flex items-center justify-between border-b border-[#35332F] pb-2">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#A49B8C]">
                Select Architectural Stop
              </p>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                className="min-h-[36px] px-2 text-xs uppercase tracking-[0.1em] text-[#DDD8CF]"
              >
                Close &times;
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {stops.map((stop, idx) => {
                const selected = idx === activeStopIndex;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => {
                      onSelectStop(idx);
                      setMobileSheetOpen(false);
                    }}
                    className={`min-h-[44px] border px-3 py-2 text-left text-xs ${
                      selected
                        ? "border-[#F5F3EE] bg-[#F5F3EE] text-[#151513]"
                        : "border-[#35332F] text-[#DDD8CF]"
                    }`}
                  >
                    <span className="block text-[10px] opacity-75">{stop.stepNumber}</span>
                    <span className="font-serif text-sm">{stop.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2 border-t border-[#35332F] pt-3">
              <button
                type="button"
                onClick={() =>
                  onToggleExploreMode(exploreMode === "guided" ? "free" : "guided")
                }
                className="min-h-[44px] flex-1 border border-[#45423D] px-3 text-[11px] uppercase tracking-[0.1em]"
              >
                {exploreMode === "free" ? "Return to Guided" : "Free Exploration"}
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetViewpoint();
                  setMobileSheetOpen(false);
                }}
                className="min-h-[44px] border border-[#45423D] px-3 text-[11px] uppercase tracking-[0.1em]"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={onSwitchToPhotographic}
                className="min-h-[44px] w-full border border-[#35332F] px-3 text-[11px] uppercase tracking-[0.1em] text-[#A49B8C]"
              >
                Switch to Photographic Tour
              </button>
            </div>
          </div>
        )}
      </div>

      {/* === DEVELOPMENT-ONLY AUDIT PANEL (Collapsed by default; ?inspect=1 only) === */}
      {allowDevInspector && devPanelOpen && (
        <aside
          data-dev-inspector="true"
          aria-label="Development Scene Inspector"
          className="fixed inset-x-6 top-20 z-30 hidden border border-[#45423D] bg-[#151513]/95 p-3 text-xs text-[#DDD8CF] lg:block"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[10px] uppercase tracking-[0.14em] text-[#A49B8C]">
                Dev Presets:
              </span>
              <button
                type="button"
                onClick={() => onSelectDevPreset(null)}
                className={`min-h-[32px] border px-2 py-1 text-[11px] ${
                  activeDevPresetId === null
                    ? "border-[#F5F3EE] bg-[#F5F3EE] text-[#151513]"
                    : "border-[#45423D]"
                }`}
              >
                Customer Tour
              </button>
              {DEV_INSPECTION_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  data-preset-id={preset.id}
                  onClick={() => onSelectDevPreset(preset.id)}
                  className={`min-h-[32px] border px-2 py-1 text-[11px] ${
                    activeDevPresetId === preset.id
                      ? "border-[#F5F3EE] bg-[#F5F3EE] text-[#151513]"
                      : "border-[#45423D] text-[#DDD8CF]"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            {telemetry && (
              <div
                data-telemetry-readout="true"
                className="flex items-center gap-3 text-[11px] tabular-nums text-[#A49B8C]"
              >
                <span>Calls: {telemetry.drawCalls}</span>
                <span>Tris: {telemetry.triangles.toLocaleString()}</span>
                <span>Geos: {telemetry.geometries}</span>
                <span>Tex: {telemetry.textures}</span>
                <span>DPRCap: {dprCap}</span>
              </div>
            )}
          </div>
        </aside>
      )}
    </>
  );
}
