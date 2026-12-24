"use client";

import {
  EDITABLE_STUDIO_ELEMENTS,
  STUDIO_COLOR_SWATCHES,
  getEditableElementSpec,
  type EditableStudioElementId,
  type StudioElementOverride,
  type StudioOverridesMap,
} from "../config/studioComposerConfig";

export interface StudioComposerPanelProps {
  open: boolean;
  selectedId: EditableStudioElementId;
  overrides: StudioOverridesMap;
  customizedCount: number;
  onSelectElement: (id: EditableStudioElementId) => void;
  onUpdateElement: (
    id: EditableStudioElementId,
    patch: Partial<StudioElementOverride>
  ) => void;
  onResetElement: (id: EditableStudioElementId) => void;
  onResetAll: () => void;
  onClose: () => void;
}

/**
 * Architectural side composer allowing live colour/finish editing and 3D spatial placement
 * of furniture, textiles, and finishes without obstructing the studio viewport.
 */
export function StudioComposerPanel({
  open,
  selectedId,
  overrides,
  customizedCount,
  onSelectElement,
  onUpdateElement,
  onResetElement,
  onResetAll,
  onClose,
}: StudioComposerPanelProps) {
  if (!open) return null;

  const spec = getEditableElementSpec(selectedId);
  const current = overrides[selectedId];

  const handlePositionAxis = (axis: 0 | 2, value: number) => {
    const nextPos: [number, number, number] = [
      current.position[0],
      current.position[1],
      current.position[2],
    ];
    nextPos[axis] = Number(value.toFixed(2));
    onUpdateElement(selectedId, { position: nextPos });
  };

  return (
    <aside
      data-studio-composer="true"
      aria-label="Live Studio Composer"
      className="pointer-events-auto fixed inset-x-3 bottom-[4.75rem] z-30 flex max-h-[45svh] flex-col overflow-hidden border border-[#45423D] bg-[#151513]/96 text-[#F5F3EE] shadow-2xl sm:inset-x-auto sm:right-6 sm:top-20 sm:bottom-24 sm:max-h-none sm:w-[348px]"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 border-b border-[#35332F] px-4 py-3.5">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#A49B8C]">
            Studio Composer {customizedCount > 0 ? `· ${customizedCount} Edited` : ""}
          </p>
          <h2 className="font-serif text-xl font-normal text-[#F5F3EE]">
            Edit Space &amp; Finishes
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close studio composer"
          className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center border border-[#45423D] text-xs text-[#DDD8CF] hover:border-[#F5F3EE] hover:text-[#F5F3EE]"
        >
          &times;
        </button>
      </div>

      {/* Scrollable Editor Body */}
      <div className="flex-1 space-y-5 overflow-y-auto px-4 py-4">
        {/* Element Picker */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#A49B8C]">
              Select Element
            </span>
            <span className="text-[10px] text-[#A49B8C]">Or click directly in 3D</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {EDITABLE_STUDIO_ELEMENTS.map((item) => {
              const active = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-composer-element={item.id}
                  aria-pressed={active}
                  onClick={() => onSelectElement(item.id)}
                  className={`min-h-[34px] border px-2.5 py-1 text-[11px] tracking-[0.06em] transition-colors ${
                    active
                      ? "border-[#F5F3EE] bg-[#F5F3EE] font-medium text-[#151513]"
                      : "border-[#35332F] bg-[#1C1B18] text-[#DDD8CF] hover:border-[#A49B8C]"
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Element Header */}
        <div className="border-t border-[#35332F] pt-3.5">
          <p className="font-serif text-lg text-[#F5F3EE]">{spec.label}</p>
          <p className="text-[11px] text-[#A49B8C]">
            {spec.movable
              ? "Drag directly on the studio floor or fine-tune coordinates below."
              : "Fixed architectural envelope — customize its tone below."}
          </p>
        </div>

        {/* Primary Color / Finish Swatches + Custom Color Input */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="composer-primary-color"
              className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#A49B8C]"
            >
              {spec.colorLabel}
            </label>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase text-[#DDD8CF]">
                {current.color}
              </span>
              <input
                id="composer-primary-color"
                data-composer-color-input="primary"
                type="color"
                value={current.color}
                onChange={(e) => onUpdateElement(selectedId, { color: e.target.value })}
                aria-label={`${spec.label} ${spec.colorLabel}`}
                className="h-6 w-8 cursor-pointer border border-[#55524B] bg-transparent p-0"
              />
            </div>
          </div>

          <div className="grid grid-cols-6 gap-1.5">
            {STUDIO_COLOR_SWATCHES.map((swatch) => {
              const selected =
                current.color.toUpperCase() === swatch.hex.toUpperCase();
              return (
                <button
                  key={swatch.id}
                  type="button"
                  data-composer-swatch={swatch.id}
                  title={`${swatch.label} (${swatch.hex})`}
                  aria-label={`${swatch.label} colour`}
                  onClick={() => onUpdateElement(selectedId, { color: swatch.hex })}
                  className={`h-8 w-full border transition-transform ${
                    selected
                      ? "scale-105 border-2 border-[#F5F3EE] ring-1 ring-[#151513]"
                      : "border-[#45423D] hover:border-[#A49B8C]"
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              );
            })}
          </div>
        </div>

        {/* Optional Secondary Accent Color (Sofa Bolsters / Dining Chairs) */}
        {spec.supportsSecondaryColor && spec.secondaryLabel && (
          <div className="space-y-2 border-t border-[#35332F] pt-3.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="composer-secondary-color"
                className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#A49B8C]"
              >
                {spec.secondaryLabel}
              </label>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase text-[#DDD8CF]">
                  {current.secondaryColor ?? "#C9C2B4"}
                </span>
                <input
                  id="composer-secondary-color"
                  data-composer-color-input="secondary"
                  type="color"
                  value={current.secondaryColor ?? "#C9C2B4"}
                  onChange={(e) =>
                    onUpdateElement(selectedId, { secondaryColor: e.target.value })
                  }
                  aria-label={`${spec.label} ${spec.secondaryLabel}`}
                  className="h-6 w-8 cursor-pointer border border-[#55524B] bg-transparent p-0"
                />
              </div>
            </div>

            <div className="grid grid-cols-6 gap-1.5">
              {STUDIO_COLOR_SWATCHES.slice(0, 6).map((swatch) => (
                <button
                  key={`sec-${swatch.id}`}
                  type="button"
                  title={`${swatch.label} (${swatch.hex})`}
                  aria-label={`${spec.secondaryLabel} ${swatch.label}`}
                  onClick={() =>
                    onUpdateElement(selectedId, { secondaryColor: swatch.hex })
                  }
                  className={`h-6 w-full border ${
                    (current.secondaryColor ?? "").toUpperCase() ===
                    swatch.hex.toUpperCase()
                      ? "border-2 border-[#F5F3EE]"
                      : "border-[#45423D]"
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Spatial Position, Rotation & Scale Controls */}
        {spec.movable && spec.bounds && (
          <div className="space-y-3 border-t border-[#35332F] pt-3.5">
            <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#A49B8C]">
              Placement &amp; Orientation
            </p>

            {/* X Position */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-[#DDD8CF]">
                <label htmlFor="composer-pos-x">Position X (Left / Right)</label>
                <span className="font-mono text-[#A49B8C]">
                  {current.position[0].toFixed(2)} m
                </span>
              </div>
              <input
                id="composer-pos-x"
                data-composer-axis="x"
                type="range"
                min={spec.bounds.minX}
                max={spec.bounds.maxX}
                step={0.05}
                value={current.position[0]}
                onChange={(e) => handlePositionAxis(0, parseFloat(e.target.value))}
                className="w-full accent-[#F5F3EE]"
              />
            </div>

            {/* Z Position */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-[#DDD8CF]">
                <label htmlFor="composer-pos-z">Position Z (Front / Back)</label>
                <span className="font-mono text-[#A49B8C]">
                  {current.position[2].toFixed(2)} m
                </span>
              </div>
              <input
                id="composer-pos-z"
                data-composer-axis="z"
                type="range"
                min={spec.bounds.minZ}
                max={spec.bounds.maxZ}
                step={0.05}
                value={current.position[2]}
                onChange={(e) => handlePositionAxis(2, parseFloat(e.target.value))}
                className="w-full accent-[#F5F3EE]"
              />
            </div>

            {/* Y Rotation */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-[#DDD8CF]">
                <label htmlFor="composer-rot-y">Rotation</label>
                <span className="font-mono text-[#A49B8C]">
                  {Math.round(current.rotationYDeg)}&deg;
                </span>
              </div>
              <input
                id="composer-rot-y"
                data-composer-axis="rot"
                type="range"
                min={-180}
                max={180}
                step={5}
                value={current.rotationYDeg}
                onChange={(e) =>
                  onUpdateElement(selectedId, {
                    rotationYDeg: parseFloat(e.target.value),
                  })
                }
                className="w-full accent-[#F5F3EE]"
              />
            </div>

            {/* Scale */}
            {spec.scalable && (
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-[#DDD8CF]">
                  <label htmlFor="composer-scale">Proportion Scale</label>
                  <span className="font-mono text-[#A49B8C]">
                    {current.scale.toFixed(2)}&times;
                  </span>
                </div>
                <input
                  id="composer-scale"
                  data-composer-axis="scale"
                  type="range"
                  min={0.8}
                  max={1.25}
                  step={0.02}
                  value={current.scale}
                  onChange={(e) =>
                    onUpdateElement(selectedId, {
                      scale: parseFloat(e.target.value),
                    })
                  }
                  className="w-full accent-[#F5F3EE]"
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="flex items-center gap-2 border-t border-[#35332F] bg-[#1A1916] px-4 py-3">
        <button
          type="button"
          data-composer-reset-element="true"
          onClick={() => onResetElement(selectedId)}
          className="min-h-[40px] flex-1 border border-[#45423D] px-3 text-[11px] uppercase tracking-[0.1em] text-[#DDD8CF] hover:border-[#F5F3EE] hover:text-[#F5F3EE]"
        >
          Reset Element
        </button>
        <button
          type="button"
          data-composer-reset-all="true"
          onClick={onResetAll}
          disabled={customizedCount === 0}
          className="min-h-[40px] flex-1 border border-[#45423D] px-3 text-[11px] uppercase tracking-[0.1em] text-[#A49B8C] hover:border-[#F5F3EE] hover:text-[#F5F3EE] disabled:opacity-40"
        >
          Reset Studio
        </button>
      </div>
    </aside>
  );
}
