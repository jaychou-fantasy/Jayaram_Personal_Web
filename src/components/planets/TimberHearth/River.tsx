"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { PLANET_RADIUS } from "@/utils/constants";

/**
 * A curved river ribbon on the planet surface.
 * Follows a great-circle arc and sits slightly above the terrain.
 */
export default function River() {
  const tubeGeo = useMemo(() => {
    const R = PLANET_RADIUS + 0.15; // slightly above surface
    const segments = 80;

    // Define a path on the sphere from one point to another
    // Arc from one side of the northern hemisphere to another
    const start = new THREE.Vector3(R, 3, 0).normalize().multiplyScalar(R);
    const end = new THREE.Vector3(-3, R * 0.5, R * 0.5).normalize().multiplyScalar(R);
    const mid = new THREE.Vector3(0, R, 0); // goes near the top

    // Create a curved path
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const tube = new THREE.TubeGeometry(curve, segments, 0.4, 8, false);

    return tube;
  }, []);

  return (
    <mesh geometry={tubeGeo} position={[0, 0, 0]}>
      <meshStandardMaterial
        color="#4488aa"
        roughness={0.2}
        metalness={0.3}
        transparent
        opacity={0.7}
      />
    </mesh>
  );
}
