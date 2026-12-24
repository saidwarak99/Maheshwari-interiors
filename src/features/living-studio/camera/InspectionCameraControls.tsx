"use client";

import { OrbitControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { INITIAL_STUDIO_CAMERA, type InspectionPreset } from "../config/sceneConfig";

export interface InspectionCameraControlsProps {
  activePreset: InspectionPreset | null;
  prefersReducedMotion: boolean;
}

/**
 * Constrained architectural inspection OrbitControls + dev preset selector tweening.
 * Prevents camera wall clipping, floor penetration, and disorienting flips.
 */
export function InspectionCameraControls({
  activePreset,
  prefersReducedMotion,
}: InspectionCameraControlsProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);

  const desiredPos = useRef(new THREE.Vector3(...INITIAL_STUDIO_CAMERA.position));
  const desiredTarget = useRef(new THREE.Vector3(...INITIAL_STUDIO_CAMERA.target));
  const desiredFov = useRef(INITIAL_STUDIO_CAMERA.fov);
  const isAnimating = useRef(false);

  useEffect(() => {
    if (!activePreset) return;
    desiredPos.current.set(...activePreset.position);
    desiredTarget.current.set(...activePreset.target);
    desiredFov.current = activePreset.fov;

    const controls = controlsRef.current;
    if (controls) {
      // Snap cleanly on explicit dev preset selection so distant switches never clip ceiling/walls
      const cam = controls.object;
      cam.position.copy(desiredPos.current);
      if (cam instanceof THREE.PerspectiveCamera) {
        cam.fov = desiredFov.current;
        cam.updateProjectionMatrix();
      }
      controls.target.copy(desiredTarget.current);
      controls.update();
      isAnimating.current = false;
    } else if (!prefersReducedMotion) {
      isAnimating.current = true;
    }
  }, [activePreset, prefersReducedMotion]);

  useFrame((_, rawDelta) => {
    const controls = controlsRef.current;
    if (!controls) return;
    const cam = controls.object;

    if (isAnimating.current) {
      const step = 1 - Math.exp(-5.5 * Math.min(rawDelta, 0.05));
      cam.position.lerp(desiredPos.current, step);
      controls.target.lerp(desiredTarget.current, step);
      if (cam instanceof THREE.PerspectiveCamera && Math.abs(cam.fov - desiredFov.current) > 0.05) {
        cam.fov = THREE.MathUtils.lerp(cam.fov, desiredFov.current, step);
        cam.updateProjectionMatrix();
      }
      if (
        cam.position.distanceTo(desiredPos.current) < 0.015 &&
        controls.target.distanceTo(desiredTarget.current) < 0.015
      ) {
        cam.position.copy(desiredPos.current);
        controls.target.copy(desiredTarget.current);
        isAnimating.current = false;
      }
      controls.update();
      return;
    }

    // Clamp camera target & position cleanly inside room envelope during normal orbit
    if (!activePreset?.hideCeiling) {
      controls.target.x = THREE.MathUtils.clamp(controls.target.x, -4.6, 5.1);
      controls.target.y = THREE.MathUtils.clamp(controls.target.y, 0.35, 2.2);
      controls.target.z = THREE.MathUtils.clamp(controls.target.z, -3.5, 3.6);
      cam.position.x = THREE.MathUtils.clamp(cam.position.x, -5.25, 5.25);
      cam.position.y = THREE.MathUtils.clamp(cam.position.y, 0.55, 2.80);
      cam.position.z = THREE.MathUtils.clamp(cam.position.z, -3.95, 3.95);
    }
  });

  const isTopDown = Boolean(activePreset?.hideCeiling);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      enablePan={false}
      minDistance={1.15}
      maxDistance={isTopDown ? 15 : 8.5}
      minPolarAngle={isTopDown ? 0.01 : 0.45}
      maxPolarAngle={isTopDown ? 0.35 : 1.54}
      onStart={() => {
        // Cancel automated preset glide immediately on user drag/wheel
        isAnimating.current = false;
      }}
    />
  );
}
