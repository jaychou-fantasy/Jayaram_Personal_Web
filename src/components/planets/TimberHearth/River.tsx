"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { PLANET_RADIUS } from "@/utils/constants";

/**
 * A winding river ribbon on Timber Hearth's surface.
 * Follows an S-curve path defined by control points on the sphere surface.
 * Wider, more natural feel than a single quadratic bezier.
 */
export default function River() {
  const riverGeo = useMemo(() => {
    const R = PLANET_RADIUS + 0.18;
    const segments = 100;

    // Multiple control points for a winding S-curve across the surface
    const controlPoints = [
      new THREE.Vector3(R * 0.55, R * 0.70, R * 0.45),
      new THREE.Vector3(R * 0.25, R * 0.85, R * 0.50),
      new THREE.Vector3(0, R, 0),
      new THREE.Vector3(-R * 0.20, R * 0.82, -R * 0.55),
      new THREE.Vector3(-R * 0.45, R * 0.60, -R * 0.65),
    ];

    // Project each control point to the sphere surface
    controlPoints.forEach((p) => p.normalize().multiplyScalar(R));

    const curve = new THREE.CatmullRomCurve3(controlPoints);
    const tube = new THREE.TubeGeometry(curve, segments, 0.55, 8, false);

    return tube;
  }, []);

  return (
    <mesh geometry={riverGeo} position={[0, 0, 0]} receiveShadow>
      <meshStandardMaterial
        color="#4499bb"
        roughness={0.15}
        metalness={0.25}
        transparent
        opacity={0.75}
      />
    </mesh>
  );
}
