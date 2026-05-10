"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { PLANET_RADIUS } from "@/utils/constants";
import SurfaceScatter from "@/components/planets/shared/SurfaceScatter";
import TreeInstance from "./TreeInstance";

/**
 * Scatters trees across Timber Hearth.
 * Clustered in groves with natural clearings — avoids spawn, cave, ship, and river.
 */
export default function Trees() {
  const avoidRegions = useMemo(
    () => [
      // Spawn area — large clear zone
      { center: new THREE.Vector3(0, PLANET_RADIUS, 0), radius: 9 },
      // Cave entrance
      { center: new THREE.Vector3(10, 10, 8), radius: 7 },
      // Ship clearing
      { center: new THREE.Vector3(7, 13, 7), radius: 6 },
      // River corridor — keep banks clear
      { center: new THREE.Vector3(0, 14, 3), radius: 4 },
      { center: new THREE.Vector3(-2, 10, 6), radius: 4 },
    ],
    []
  );

  return (
    <SurfaceScatter
      planetRadius={PLANET_RADIUS}
      count={70}
      avoidRegions={avoidRegions}
    >
      <TreeInstance />
    </SurfaceScatter>
  );
}
