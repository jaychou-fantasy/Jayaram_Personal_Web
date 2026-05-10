"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { PLANET_RADIUS } from "@/utils/constants";
import SurfaceScatter from "@/components/planets/shared/SurfaceScatter";
import RockInstance from "./RockInstance";

/**
 * Scatters rocks across Timber Hearth's surface.
 * Rocks cluster near cave and hillsides, avoid spawn and river areas.
 */
export default function Rocks() {
  const avoidRegions = useMemo(
    () => [
      // Spawn clearing
      { center: new THREE.Vector3(0, PLANET_RADIUS, 0), radius: 5 },
      // Ship area
      { center: new THREE.Vector3(7, 13, 7), radius: 4 },
    ],
    []
  );

  return (
    <SurfaceScatter
      planetRadius={PLANET_RADIUS}
      count={45}
      avoidRegions={avoidRegions}
    >
      <RockInstance />
    </SurfaceScatter>
  );
}
