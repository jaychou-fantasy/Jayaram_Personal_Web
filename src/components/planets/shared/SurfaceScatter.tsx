"use client";

import { useMemo, type ReactNode, cloneElement, type ReactElement } from "react";
import * as THREE from "three";
import { sampleSphereSurface } from "@/utils/sphereCoords";

interface SurfaceScatterProps {
  planetRadius: number;
  count: number;
  avoidRegions?: { center: THREE.Vector3; radius: number }[];
  children: ReactElement; // Template element to scatter
}

/**
 * Scatters instances of a template element on a sphere surface.
 * Each instance is correctly oriented (local up = surface normal).
 */
export default function SurfaceScatter({
  planetRadius,
  count,
  avoidRegions,
  children,
}: SurfaceScatterProps) {
  const instances = useMemo(() => {
    const samples = sampleSphereSurface(planetRadius, count, avoidRegions);
    return samples.map((sample, i) => (
      <group
        key={i}
        position={sample.position}
        quaternion={sample.quaternion}
      >
        {cloneElement(children)}
      </group>
    ));
  }, [planetRadius, count, avoidRegions, children]);

  return <>{instances}</>;
}
