"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import type { StudioHotspotItem } from "../config/sceneConfig";

export interface ProjectedHotspotPositions {
  [hotspotId: string]: {
    xPct: number;
    yPct: number;
    visible: boolean;
  };
}

export interface HotspotProjectorProps {
  hotspots: StudioHotspotItem[];
  activeStopHotspotIds: string[];
  pinsContainerRef: MutableRefObject<HTMLDivElement | null>;
}

/**
 * Projects 3D world-space architectural anchors cleanly onto 2D HTML pin transforms
 * inside useFrame without triggering React state re-renders per frame.
 */
export function HotspotProjector({
  hotspots,
  activeStopHotspotIds,
  pinsContainerRef,
}: HotspotProjectorProps) {
  const mathRef = useRef<{
    vec: THREE.Vector3;
    dir: THREE.Vector3;
    anchorVec: THREE.Vector3;
    raycaster: THREE.Raycaster;
  } | null>(null);
  const activeSet = useMemo(() => new Set(activeStopHotspotIds), [activeStopHotspotIds]);
  const lastCache = useRef<Record<string, string>>({});

  useFrame(({ camera, size, scene }) => {
    const container = pinsContainerRef.current;
    if (!container) return;
    if (!mathRef.current) {
      mathRef.current = {
        vec: new THREE.Vector3(),
        dir: new THREE.Vector3(),
        anchorVec: new THREE.Vector3(),
        raycaster: new THREE.Raycaster(),
      };
    }
    const { vec, dir, anchorVec, raycaster } = mathRef.current;

    for (const spot of hotspots) {
      const el = container.querySelector<HTMLElement>(`[data-hotspot-pin="${spot.id}"]`);
      if (!el) continue;

      anchorVec.set(spot.anchor[0], spot.anchor[1], spot.anchor[2]);
      vec.copy(anchorVec).project(camera);

      // Show only hotspots in front of camera cleanly inside central safe viewport
      const isInFront = vec.z >= -1 && vec.z <= 1;
      const x = (vec.x * 0.5 + 0.5) * size.width;
      const y = (-vec.y * 0.5 + 0.5) * size.height;
      let inSafeViewport =
        isInFront &&
        x >= 36 &&
        x <= size.width - 36 &&
        y >= 84 &&
        y <= size.height - 108;

      // Respect wall & solid furniture occlusion cleanly using targeted raycasting
      if (inSafeViewport) {
        dir.copy(anchorVec).sub(camera.position);
        const targetDist = dir.length();
        if (targetDist > 0.25) {
          dir.normalize();
          raycaster.set(camera.position, dir);
          raycaster.far = targetDist - 0.12;
          const hits = raycaster.intersectObjects(scene.children, true);
          const occluded = hits.some((h) => {
            const name = h.object.name || "";
            if (name === "north-architectural-glass" || name === "composer-floor-drag-plane" || name.startsWith("selection-ring")) {
              return false;
            }
            return h.distance < targetDist - 0.28;
          });
          if (occluded) {
            inSafeViewport = false;
          }
        }
      }

      const isFeaturedInStop = activeSet.has(spot.id);
      const nextDisplay = inSafeViewport ? "inline-flex" : "none";
      const nextTransform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      const sig = `${nextDisplay}|${x.toFixed(0)}|${y.toFixed(0)}|${isFeaturedInStop ? 1 : 0}`;

      if (lastCache.current[spot.id] !== sig) {
        lastCache.current[spot.id] = sig;
        el.style.display = nextDisplay;
        el.style.transform = nextTransform;
        el.dataset.featured = isFeaturedInStop ? "true" : "false";
      }
    }
  });

  return null;
}

export interface HotspotOverlayPinsProps {
  hotspots: StudioHotspotItem[];
  activeHotspotId: string | null;
  pinsContainerRef: MutableRefObject<HTMLDivElement | null>;
  onSelectHotspot: (spot: StudioHotspotItem) => void;
}

/**
 * Accessible HTML overlay pins projected over active Three.js scene anchors.
 * Maintains >= 44x44px invisible touch targets while displaying calm minimal architectural markers.
 */
export function HotspotOverlayPins({
  hotspots,
  activeHotspotId,
  pinsContainerRef,
  onSelectHotspot,
}: HotspotOverlayPinsProps) {
  return (
    <div
      ref={pinsContainerRef}
      aria-label="Architectural detail markers"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      {hotspots.map((spot) => {
        const isActive = activeHotspotId === spot.id;
        return (
          <button
            key={spot.id}
            type="button"
            data-hotspot-pin={spot.id}
            aria-label={`Inspect ${spot.title} (${spot.category})`}
            aria-expanded={isActive}
            onClick={() => onSelectHotspot(spot)}
            style={{ display: "none", left: 0, top: 0 }}
            className="group pointer-events-auto absolute min-h-[44px] min-w-[44px] items-center justify-center focus:outline-none data-[featured=false]:opacity-75 hover:data-[featured=false]:opacity-100"
          >
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full border shadow-[0_2px_8px_rgba(0,0,0,0.45)] transition-transform duration-200 group-focus-visible:ring-2 group-focus-visible:ring-[#F5F3EE] ${
                isActive
                  ? "scale-110 border-[#F5F3EE] bg-[#F5F3EE] text-[#151513]"
                  : "border-[#F5F3EE]/95 bg-[#151513]/85 text-[#F5F3EE] group-hover:scale-110 group-hover:border-[#F5F3EE]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isActive ? "bg-[#151513]" : "bg-[#F5F3EE]"
                }`}
              />
            </span>
            <span
              className={`pointer-events-none absolute left-full ml-2 whitespace-nowrap border border-[#45423D] bg-[#151513]/92 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#F5F3EE] transition-opacity duration-150 ${
                activeHotspotId
                  ? "opacity-0"
                  : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
              }`}
            >
              {spot.title}
            </span>
          </button>
        );
      })}
    </div>
  );
}
