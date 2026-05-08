"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { PLANET_RADIUS } from "@/utils/constants";
import SurfaceScatter from "@/components/planets/shared/SurfaceScatter";
import TreeInstance from "./TreeInstance";

/**
 * Scatters trees on Timber Hearth, avoiding spawn area and cave region.
 */
export default function Trees() {
  const avoidRegions = useMemo(
    () => [
      // Spawn area (top of planet): clear a ~8 unit radius
      { center: new THREE.Vector3(0, PLANET_RADIUS, 0), radius: 8 },
      // Cave region (to be placed, reserve space)
      { center: new THREE.Vector3(10, 8, 8), radius: 5 },
      // Ship area
      { center: new THREE.Vector3(7, 13, 7), radius: 5 },
    ],
    []
  );

  return (
    <SurfaceScatter
      planetRadius={PLANET_RADIUS}
      count={40}
      avoidRegions={avoidRegions}
    >
      <TreeInstance />
    </SurfaceScatter>
  );
}
