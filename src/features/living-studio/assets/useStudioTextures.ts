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
  travertineFloor: PbrMaterialMaps;
  travertineWall: PbrMaterialMaps;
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
 * Loads all optimized CC0 PBR texture channels once, distinguishes honed ashlar travertine
 * floor pavers from monolithic vein-cut travertine wall slabs, and disposes clones cleanly.
 */
export function useStudioTextures(anisotropy = 4): StudioPbrSet {
  const urls = STUDIO_RUNTIME_ASSETS.textures;

  const rawTravertineFloor = useTexture({
    map: urls.travertine.color,
    normalMap: urls.travertine.normal,
    roughnessMap: urls.travertine.roughness,
  });
  const rawTravertineWall = useTexture({
    map: urls.travertineWall.color,
    normalMap: urls.travertineWall.normal,
    roughnessMap: urls.travertineWall.roughness,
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
      // Honed ashlar stone slabs sized realistically (~1.25m per slab) across 11.5m x 8.5m
      travertineFloor: configureSet(rawTravertineFloor, 4.6, 3.4, anisotropy),
      travertineWall: configureSet(rawTravertineWall, 1.5, 1.5, anisotropy),
      plaster: configureSet(rawPlaster, 1.8, 1.8, anisotropy),
      naturalOak: configureSet(rawOak, 2.0, 1.4, anisotropy),
      smokedWalnut: configureSet(rawWalnut, 1.8, 2.4, anisotropy),
      oatmealLinen: configureSet(rawLinen, 3.2, 3.2, anisotropy),
      rugLinen: configureSet(rawLinen, 7.0, 5.5, anisotropy),
    };
  }, [
    rawTravertineFloor,
    rawTravertineWall,
    rawPlaster,
    rawOak,
    rawWalnut,
    rawLinen,
    anisotropy,
  ]);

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
