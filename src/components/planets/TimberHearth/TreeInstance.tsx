"use client";

import { useMemo } from "react";
import * as THREE from "three";

/**
 * A single low-poly tree: brown trunk + green spherical foliage.
 * Warm, handcrafted aesthetic — not photorealistic.
 */
export default function TreeInstance() {
  const trunkGeo = useMemo(() => new THREE.CylinderGeometry(0.15, 0.25, 2.5, 6), []);
  const foliageGeo = useMemo(() => new THREE.SphereGeometry(1.2, 7, 5), []);

  return (
    <group>
      {/* Trunk */}
      <mesh position={[0, 1.25, 0]} castShadow>
        <primitive object={trunkGeo} attach="geometry" />
        <meshStandardMaterial color="#6b4c3b" roughness={0.9} />
      </mesh>

      {/* Foliage layers */}
      <mesh position={[0, 2.5, 0]} castShadow>
        <primitive object={foliageGeo} attach="geometry" />
        <meshStandardMaterial color="#5a7a30" roughness={0.8} />
      </mesh>
      <mesh position={[0, 3.0, 0]} castShadow>
        <sphereGeometry args={[0.9, 6, 4]} />
        <meshStandardMaterial color="#6b8c3a" roughness={0.8} />
      </mesh>
    </group>
  );
}
