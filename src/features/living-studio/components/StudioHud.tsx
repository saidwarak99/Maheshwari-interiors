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
 * Refined Minimal Exhibition HUD.
 * Reduces visual rectangles, avoids truncated descriptions, groups secondary actions cleanly,
 * keeps a continuous chapter progress indicator, and never exposes dev tools in production.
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
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [devPanelOpen, setDevPanelOpen] = useState(false);
  const activeStop = stops[activeStopIndex] ?? stops[0];

  if (!activeStop) return null;

  const progressPct = ((activeStopIndex + 1) / Math.max(1, stops.length)) * 100;
  const consultationHref = `/consultation?scene=atelier-residence-concept&stop=${encodeURIComponent(
    activeStop.id
  )}${customizedCount > 0 ? `&custom=${customizedCount}` : ""}`;

  return (
    <>
      <div className="sr-only" aria-live="polite">
        Viewpoint {activeStop.stepNumber} of {String(stops.length).padStart(2, "0")}:{" "}
        {activeStop.label}.{" "}
        {exploreMode === "free" ? "Free exploration mode active." : "Guided architectural tour."}
      </div>

      {/* === TOP MINIMAL ARCHITECTURAL BAR (Clean 3-zone hierarchy, zero redundant pills) === */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-2 px-4 py-3.5 sm:px-8 sm:py-5">
        <div className="pointer-events-auto">
          <button
            type="button"
            data-studio-exit="true"
            onClick={onExit}
            className="min-h-[44px] whitespace-nowrap border border-[#45423D]/80 bg-[#151513]/88 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE] sm:px-4"
          >
            <span className="sm:hidden">&larr; Exit</span>
            <span className="hidden sm:inline">&larr; Exit Studio</span>
          </button>
        </div>

        <div className="pointer-events-auto relative flex items-center gap-2">
          <button
            type="button"
            data-studio-composer-toggle="true"
            aria-pressed={composerOpen}
            onClick={() => {
              setOptionsOpen(false);
              onToggleComposer();
            }}
            className={`inline-flex min-h-[44px] items-center whitespace-nowrap border px-3 py-2 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors sm:px-3.5 ${
              composerOpen
                ? "border-[#F5F3EE] bg-[#F5F3EE] text-[#151513]"
                : "border-[#45423D]/80 bg-[#151513]/88 text-[#F5F3EE] hover:border-[#F5F3EE]"
            }`}
          >
            <span className="sm:hidden">Edit{customizedCount > 0 ? ` (${customizedCount})` : ""}</span>
            <span className="hidden sm:inline">
              Edit Studio{customizedCount > 0 ? ` (${customizedCount})` : ""}
            </span>
          </button>

          {/* Grouped Secondary Studio Options Popover (reduces chrome boxes) */}
          <div className="relative hidden sm:block">
            <button
              type="button"
              data-studio-options-toggle="true"
              aria-expanded={optionsOpen}
              onClick={() => setOptionsOpen((p) => !p)}
              className={`min-h-[44px] whitespace-nowrap border px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] transition-colors ${
                optionsOpen
                  ? "border-[#F5F3EE] bg-[#22201D] text-[#F5F3EE]"
                  : "border-[#45423D]/80 bg-[#151513]/88 text-[#DDD8CF] hover:border-[#F5F3EE]"
              }`}
            >
              Options
            </button>

            {optionsOpen && (
              <div
                role="menu"
                aria-label="Studio display options"
                className="absolute right-0 mt-2 w-52 space-y-1 border border-[#45423D] bg-[#151513]/96 p-1.5 text-[#F5F3EE] shadow-xl"
              >
                <button
                  type="button"
                  role="menuitem"
                  data-studio-photographic-btn="true"
                  onClick={() => {
                    setOptionsOpen(false);
                    onSwitchToPhotographic();
                  }}
                  className="flex min-h-[40px] w-full items-center justify-between px-3 text-left text-[11px] uppercase tracking-[0.11em] text-[#DDD8CF] hover:bg-[#23211E] hover:text-[#F5F3EE]"
                >
                  Render Walkthrough
                </button>
                {fullscreenSupported && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setOptionsOpen(false);
                      onToggleFullscreen();
                    }}
                    className="flex min-h-[40px] w-full items-center justify-between px-3 text-left text-[11px] uppercase tracking-[0.11em] text-[#DDD8CF] hover:bg-[#23211E] hover:text-[#F5F3EE]"
                  >
                    {isFullscreen ? "Exit Fullscreen" : "Fullscreen View"}
                  </button>
                )}
                {allowDevInspector && (
                  <button
                    type="button"
                    role="menuitem"
                    data-dev-inspector-toggle="true"
                    onClick={() => {
                      setOptionsOpen(false);
                      setDevPanelOpen((p) => !p);
                    }}
                    className="flex min-h-[40px] w-full items-center justify-between border-t border-[#2E2C28] px-3 pt-1 text-left text-[10px] uppercase tracking-[0.12em] text-[#A49B8C] hover:text-[#F5F3EE]"
                  >
                    {devPanelOpen ? "Hide Dev Audit" : "Dev Inspector"}
                  </button>
                )}
              </div>
            )}
          </div>

          <Link
            href={consultationHref}
            data-studio-consult="true"
            className="inline-flex min-h-[44px] items-center whitespace-nowrap bg-[#F5F3EE] px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#151513] transition-colors hover:bg-[#DDD8CF] sm:px-4"
          >
            <span className="sm:hidden">Consult</span>
            <span className="hidden sm:inline">Book Consultation</span>
          </Link>
        </div>
      </header>

      {/* === DESKTOP BOTTOM ARCHITECTURAL DOCK (>= 1024px) === */}
      <nav
        aria-label="Architectural viewpoints"
        data-desktop-hud="true"
        className="pointer-events-none fixed inset-x-0 bottom-5 z-30 hidden justify-center px-6 lg:flex"
      >
        <div className="pointer-events-auto relative w-full max-w-[1060px] overflow-hidden border border-[#45423D]/90 bg-[#151513]/92 text-[#F5F3EE]">
          <div className="flex items-center justify-between gap-6 px-6 py-3.5">
            {/* Concise, never-truncated viewpoint story */}
            <div className="min-w-0 flex-1 space-y-0.5">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#A49B8C]">
                {activeStop.stepNumber} / 0{stops.length} · {activeStop.zoneLabel}
              </p>
              <h2 className="font-serif text-xl font-normal text-[#F5F3EE]">
                {activeStop.label}
              </h2>
              <p className="text-xs leading-relaxed text-[#DDD8CF]">{activeStop.description}</p>
            </div>

            {/* Unified chapter progress + Prev / Next + Free Explore */}
            <div className="flex shrink-0 items-center gap-3">
              <div className="flex items-center gap-0.5 border-b border-[#35332F] pb-0.5">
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
                      className={`min-h-[38px] min-w-[34px] px-2 text-[11px] font-medium tracking-[0.08em] transition-colors ${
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

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  data-studio-prev="true"
                  aria-label="Previous viewpoint"
                  onClick={onPrevStop}
                  className="min-h-[40px] min-w-[40px] border border-[#45423D] px-2.5 text-xs uppercase tracking-[0.1em] text-[#F5F3EE] hover:border-[#F5F3EE]"
                >
                  &larr;
                </button>
                <button
                  type="button"
                  data-studio-next="true"
                  aria-label="Next viewpoint"
                  onClick={onNextStop}
                  className="min-h-[40px] min-w-[40px] border border-[#45423D] px-2.5 text-xs uppercase tracking-[0.1em] text-[#F5F3EE] hover:border-[#F5F3EE]"
                >
                  &rarr;
                </button>
              </div>

              <div className="flex items-center gap-1.5 border-l border-[#35332F] pl-3">
                <button
                  type="button"
                  data-explore-toggle="true"
                  aria-pressed={exploreMode === "free"}
                  onClick={() =>
                    onToggleExploreMode(exploreMode === "guided" ? "free" : "guided")
                  }
                  className={`min-h-[40px] whitespace-nowrap border px-3 text-[11px] uppercase tracking-[0.1em] transition-colors ${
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
                  aria-label="Reset camera viewpoint"
                  onClick={onResetViewpoint}
                  className="min-h-[40px] border border-[#45423D] px-2.5 text-[11px] uppercase tracking-[0.1em] text-[#A49B8C] hover:border-[#F5F3EE] hover:text-[#F5F3EE]"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Continuous Refined Progress Indicator Line */}
          <div className="h-[2px] w-full bg-[#2A2825]" aria-hidden="true">
            <div
              className="h-full bg-[#DDD8CF] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </nav>

      {/* === MOBILE COMPACT NAVIGATION PILL & DISMISSIBLE SHEET (< 1024px) === */}
      <div
        data-mobile-hud="true"
        className="pointer-events-none fixed inset-x-0 bottom-3 z-30 px-3 lg:hidden"
      >
        <div className="pointer-events-auto relative overflow-hidden border border-[#45423D] bg-[#151513]/94 text-[#F5F3EE]">
          <div className="flex items-center justify-between gap-2 p-1.5">
            <button
              type="button"
              aria-label="Previous viewpoint"
              onClick={onPrevStop}
              className="min-h-[44px] min-w-[44px] border border-[#35332F] px-3 text-xs text-[#F5F3EE]"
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
                {exploreMode === "free" ? "Free Explore" : "Chapters"}
              </span>
              <span className="font-serif text-base text-[#F5F3EE]">{activeStop.label}</span>
            </button>

            <button
              type="button"
              aria-label="Next viewpoint"
              onClick={onNextStop}
              className="min-h-[44px] min-w-[44px] border border-[#35332F] px-3 text-xs text-[#F5F3EE]"
            >
              &rarr;
            </button>
          </div>
          <div className="h-[2px] w-full bg-[#2A2825]" aria-hidden="true">
            <div
              className="h-full bg-[#DDD8CF] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {mobileSheetOpen && (
          <div
            role="dialog"
            aria-label="Select architectural viewpoint"
            className="pointer-events-auto mt-2 max-h-[44vh] space-y-3 overflow-y-auto border border-[#45423D] bg-[#151513]/96 p-3.5 text-[#F5F3EE] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#35332F] pb-2">
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#A49B8C]">
                Chapters ({activeStop.stepNumber} / 0{stops.length})
              </p>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="Close chapters"
                className="min-h-[36px] px-2 text-xs uppercase tracking-[0.1em] text-[#DDD8CF]"
              >
                Done
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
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
                    className={`min-h-[44px] border px-2.5 py-1.5 text-left text-xs ${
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

            <div className="flex items-center gap-1.5 border-t border-[#35332F] pt-2.5">
              <button
                type="button"
                onClick={() => {
                  onToggleExploreMode(exploreMode === "guided" ? "free" : "guided");
                  setMobileSheetOpen(false);
                }}
                className="min-h-[42px] flex-1 border border-[#45423D] px-2.5 text-[10px] uppercase tracking-[0.1em]"
              >
                {exploreMode === "free" ? "Guided View" : "Free Explore"}
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetViewpoint();
                  setMobileSheetOpen(false);
                }}
                className="min-h-[42px] border border-[#45423D] px-3 text-[10px] uppercase tracking-[0.1em]"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileSheetOpen(false);
                  onSwitchToPhotographic();
                }}
                className="min-h-[42px] flex-1 border border-[#35332F] px-2.5 text-[10px] uppercase tracking-[0.1em] text-[#DDD8CF]"
              >
                Visual Tour
              </button>
            </div>
          </div>
        )}
      </div>

      {/* === DEVELOPMENT-ONLY INSPECTOR (Strictly disabled when NODE_ENV === 'production') === */}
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
