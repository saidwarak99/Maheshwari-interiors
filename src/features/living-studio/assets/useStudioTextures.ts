"use client";

import { useTexture } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { STUDIO_RUNTIME_ASSETS } from "../config/sceneConfig";

export interface PbrMaterialMaps {
  map: THREE.Texture;
  normalMap: THREE.Texture;
  roughnessMap: THREE.Texture;
}

export interface StudioPbrSet {
  travertine: PbrMaterialMaps;
  plaster: PbrMaterialMaps;
  naturalOak: PbrMaterialMaps;
  smokedWalnut: PbrMaterialMaps;
  oatmealLinen: PbrMaterialMaps;
  rugLinen: PbrMaterialMaps;
}

function configureSet(
  src: { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture },
  repeatX: number,
  repeatY: number,
  maxAnisotropy: number
): PbrMaterialMaps {
  const map = src.map.clone();
  const normalMap = src.normalMap.clone();
  const roughnessMap = src.roughnessMap.clone();

  map.colorSpace = THREE.SRGBColorSpace;
  normalMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.colorSpace = THREE.NoColorSpace;

  for (const t of [map, normalMap, roughnessMap]) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeatX, repeatY);
    t.anisotropy = maxAnisotropy;
    t.needsUpdate = true;
  }

  return { map, normalMap, roughnessMap };
}

/**
 * Loads all optimized CC0 PBR texture channels once, sets strict sRGB vs linear color spaces,
 * configures real-world UV tiling repeat scales, and cleans cloned texture references on unmount.
 */
export function useStudioTextures(anisotropy = 4): StudioPbrSet {
  const urls = STUDIO_RUNTIME_ASSETS.textures;

  const rawTravertine = useTexture({
    map: urls.travertine.color,
    normalMap: urls.travertine.normal,
    roughnessMap: urls.travertine.roughness,
  });
  const rawPlaster = useTexture({
    map: urls.plaster.color,
    normalMap: urls.plaster.normal,
    roughnessMap: urls.plaster.roughness,
  });
  const rawOak = useTexture({
    map: urls.naturalOak.color,
    normalMap: urls.naturalOak.normal,
    roughnessMap: urls.naturalOak.roughness,
  });
  const rawWalnut = useTexture({
    map: urls.smokedWalnut.color,
    normalMap: urls.smokedWalnut.normal,
    roughnessMap: urls.smokedWalnut.roughness,
  });
  const rawLinen = useTexture({
    map: urls.oatmealLinen.color,
    normalMap: urls.oatmealLinen.normal,
    roughnessMap: urls.oatmealLinen.roughness,
  });

  const configured = useMemo<StudioPbrSet>(() => {
    return {
      travertine: configureSet(rawTravertine, 5.5, 4.0, anisotropy),
      plaster: configureSet(rawPlaster, 3.0, 2.0, anisotropy),
      naturalOak: configureSet(rawOak, 2.0, 1.4, anisotropy),
      smokedWalnut: configureSet(rawWalnut, 1.8, 2.4, anisotropy),
      oatmealLinen: configureSet(rawLinen, 3.5, 3.5, anisotropy),
      rugLinen: configureSet(rawLinen, 6.0, 5.0, anisotropy),
    };
  }, [rawTravertine, rawPlaster, rawOak, rawWalnut, rawLinen, anisotropy]);

  useEffect(() => {
    return () => {
      for (const group of Object.values(configured)) {
        group.map.dispose();
        group.normalMap.dispose();
        group.roughnessMap.dispose();
      }
    };
  }, [configured]);

  return configured;
}
