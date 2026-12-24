"use client";

import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import {
  INITIAL_STUDIO_CAMERA,
  type InspectionPreset,
  type StudioGuidedStop,
} from "../config/sceneConfig";

export type StudioExploreMode = "guided" | "free";

export interface CameraChoreographerProps {
  activeStop: StudioGuidedStop;
  resetSignal: number;
  exploreMode: StudioExploreMode;
  isMobileViewport: boolean;
  prefersReducedMotion: boolean;
  devPreset: InspectionPreset | null;
  disableOrbit?: boolean;
  onUserInterrupt?: () => void;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Interruptible 6-stop camera controller with smooth curved waypoint transitions,
 * responsive desktop/mobile framing adaptation, demand rendering invalidation,
 * and room-envelope collision clamping.
 */
export function CameraChoreographer({
  activeStop,
  resetSignal,
  exploreMode,
  isMobileViewport,
  prefersReducedMotion,
  devPreset,
  disableOrbit = false,
  onUserInterrupt,
}: CameraChoreographerProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const invalidate = useThree((s) => s.invalidate);
  const isFirstStopSyncRef = useRef(true);

  const animRef = useRef<{
    active: boolean;
    elapsed: number;
    duration: number;
    startPos: THREE.Vector3;
    midPos: THREE.Vector3;
    endPos: THREE.Vector3;
    startTarget: THREE.Vector3;
    endTarget: THREE.Vector3;
    startFov: number;
    endFov: number;
  }>({
    active: false,
    elapsed: 0,
    duration: 1.4,
    startPos: new THREE.Vector3(...INITIAL_STUDIO_CAMERA.position),
    midPos: new THREE.Vector3(...INITIAL_STUDIO_CAMERA.position),
    endPos: new THREE.Vector3(...INITIAL_STUDIO_CAMERA.position),
    startTarget: new THREE.Vector3(...INITIAL_STUDIO_CAMERA.target),
    endTarget: new THREE.Vector3(...INITIAL_STUDIO_CAMERA.target),
    startFov: INITIAL_STUDIO_CAMERA.fov,
    endFov: INITIAL_STUDIO_CAMERA.fov,
  });

  // 1. Trigger smooth transition when guided stop or Reset signal changes
  useEffect(() => {
    if (devPreset) return; // Dev preset takes precedence when active

    const controls = controlsRef.current;
    const basePos = new THREE.Vector3(...activeStop.position);
    const baseTarget = new THREE.Vector3(...activeStop.target);
    const targetFov = isMobileViewport ? activeStop.fovMobile : activeStop.fovDesktop;

    // Subtle pull-back on portrait mobile so tall edges fit cleanly inside HUD bounds
    if (isMobileViewport) {
      const pullDir = basePos.clone().sub(baseTarget).normalize();
      basePos.addScaledVector(pullDir, 0.35);
      basePos.x = THREE.MathUtils.clamp(basePos.x, -5.05, 5.05);
      basePos.z = THREE.MathUtils.clamp(basePos.z, -3.85, 3.85);
    }

    const snapImmediately = isFirstStopSyncRef.current || prefersReducedMotion;
    isFirstStopSyncRef.current = false;

    if (!controls || snapImmediately) {
      if (controls) {
        const cam = controls.object;
        cam.position.copy(basePos);
        if (cam instanceof THREE.PerspectiveCamera) {
          cam.fov = targetFov;
          cam.updateProjectionMatrix();
        }
        controls.target.copy(baseTarget);
        controls.update();
      }
      animRef.current.active = false;
      invalidate();
      return;
    }

    const cam = controls.object;
    const startPos = cam.position.clone();
    const startTarget = controls.target.clone();
    const startFov = cam instanceof THREE.PerspectiveCamera ? cam.fov : targetFov;

    // Steer transitions cleanly through doorway or central circulation corridor (zero wall/furniture intersections)
    const mid = startPos.clone().lerp(basePos, 0.5);
    const dist = startPos.distanceTo(basePos);
    const traversesThreshold = startPos.z > 4.05 || basePos.z > 4.05;
    if (traversesThreshold) {
      mid.set(-2.95, Math.max(1.52, mid.y), 3.75);
    } else if (dist > 2.2) {
      mid.lerp(new THREE.Vector3(0.25, Math.max(1.52, mid.y), -0.35), 0.38);
    }

    animRef.current = {
      active: true,
      elapsed: 0,
      duration: activeStop.transitionSeconds,
      startPos,
      midPos: mid,
      endPos: basePos,
      startTarget,
      endTarget: baseTarget,
      startFov,
      endFov: targetFov,
    };
    invalidate();
  }, [activeStop, resetSignal, isMobileViewport, prefersReducedMotion, devPreset, invalidate]);

  // 2. Immediate clean snap if dev-only preset override is invoked
  useEffect(() => {
    if (!devPreset) return;
    const controls = controlsRef.current;
    if (!controls) return;
    const cam = controls.object;
    cam.position.set(...devPreset.position);
    if (cam instanceof THREE.PerspectiveCamera) {
      cam.fov = devPreset.fov;
      cam.updateProjectionMatrix();
    }
    controls.target.set(...devPreset.target);
    controls.update();
    animRef.current.active = false;
    invalidate();
  }, [devPreset, invalidate]);

  useFrame((_, rawDelta) => {
    const controls = controlsRef.current;
    if (!controls) return;
    const cam = controls.object;
    const anim = animRef.current;

    if (anim.active) {
      anim.elapsed += Math.min(rawDelta, 0.25);
      const rawT = Math.min(1, anim.elapsed / Math.max(0.2, anim.duration));
      const t = easeInOutCubic(rawT);

      // Quadratic Bezier glide (P0 -> mid -> P2) preventing wall/furniture clipping
      const oneMinusT = 1 - t;
      cam.position.set(
        oneMinusT * oneMinusT * anim.startPos.x + 2 * oneMinusT * t * anim.midPos.x + t * t * anim.endPos.x,
        oneMinusT * oneMinusT * anim.startPos.y + 2 * oneMinusT * t * anim.midPos.y + t * t * anim.endPos.y,
        oneMinusT * oneMinusT * anim.startPos.z + 2 * oneMinusT * t * anim.midPos.z + t * t * anim.endPos.z
      );

      controls.target.lerpVectors(anim.startTarget, anim.endTarget, t);

      if (cam instanceof THREE.PerspectiveCamera) {
        cam.fov = THREE.MathUtils.lerp(anim.startFov, anim.endFov, t);
        cam.updateProjectionMatrix();
      }

      controls.update();
      invalidate();

      if (rawT >= 1) {
        anim.active = false;
      }
      return;
    }

    // Clamp interior bounds safely while permitting arrival landing outside threshold portal
    if (!devPreset?.hideCeiling) {
      controls.target.x = THREE.MathUtils.clamp(controls.target.x, -4.6, 5.15);
      controls.target.y = THREE.MathUtils.clamp(controls.target.y, 0.35, 2.2);
      controls.target.z = THREE.MathUtils.clamp(controls.target.z, -3.55, 4.35);
      cam.position.x = THREE.MathUtils.clamp(cam.position.x, -5.20, 5.20);
      cam.position.y = THREE.MathUtils.clamp(cam.position.y, 0.65, 2.75);
      cam.position.z = THREE.MathUtils.clamp(cam.position.z, -3.85, 6.45);
    }
  });

  const isTopDown = Boolean(devPreset?.hideCeiling);
  const isFree = exploreMode === "free";

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enabled={!disableOrbit}
      target={INITIAL_STUDIO_CAMERA.target}
      enableDamping
      dampingFactor={0.07}
      enablePan={false}
      enableZoom={isFree || isTopDown}
      rotateSpeed={isFree ? 0.65 : 0.42}
      zoomSpeed={0.75}
      minDistance={1.1}
      maxDistance={isTopDown ? 16 : isFree ? 8.8 : 7.8}
      minPolarAngle={isTopDown ? 0.01 : 0.55}
      maxPolarAngle={isTopDown ? 0.35 : 1.54}
      onChange={() => invalidate()}
      onStart={() => {
        // Deterministically exit guided mode on any pointer grab or wheel interaction
        animRef.current.active = false;
        if (exploreMode === "guided") {
          onUserInterrupt?.();
        }
      }}
    />
  );
}
