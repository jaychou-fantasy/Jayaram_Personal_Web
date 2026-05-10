"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { PLANET_RADIUS } from "@/utils/constants";
import SurfaceScatter from "@/components/planets/shared/SurfaceScatter";
import GrassTuft from "./GrassTuft";

/**
 * Scatters grass tufts across Timber Hearth's surface.
 * Avoids spawn, cave, ship, and river areas.
 * Grass clusters more densely in lower-elevation regions (valleys).
 */
export default function GrassPatches() {
  const avoidRegions = useMemo(
    () => [
      // Spawn clearing
      { center: new THREE.Vector3(0, PLANET_RADIUS, 0), radius: 6 },
      // Cave entrance
      { center: new THREE.Vector3(10, 10, 8), radius: 6 },
      // Ship area
      { center: new THREE.Vector3(7, 13, 7), radius: 5 },
      // River — broad avoidance zone along river path
      { center: new THREE.Vector3(0, 14, 3), radius: 5 },
      { center: new THREE.Vector3(-2, 10, 6), radius: 4 },
    ],
    []
  );

  return (
    <SurfaceScatter
      planetRadius={PLANET_RADIUS}
      count={100}
      avoidRegions={avoidRegions}
    >
      <GrassTuft />
    </SurfaceScatter>
  );
}
