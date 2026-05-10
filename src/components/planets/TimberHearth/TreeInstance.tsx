"use client";

import { useMemo } from "react";
import * as THREE from "three";

/**
 * A stylized low-poly tree: brown trunk + layered green foliage spheres.
 * Each instance varies slightly in size and color for natural variety.
 */
export default function TreeInstance() {
  const trunkGeo = useMemo(
    () => new THREE.CylinderGeometry(0.15, 0.25, 2.5, 6),
    []
  );
  const foliageGeo = useMemo(() => new THREE.SphereGeometry(1.2, 7, 5), []);

  const scale = useMemo(() => 0.75 + Math.random() * 0.5, []);
  const trunkColor = useMemo(
    () => (Math.random() > 0.5 ? "#6b4c3b" : "#5a3d2e"),
    []
  );
  const foliageColor1 = useMemo(
    () => (Math.random() > 0.5 ? "#5a7a30" : "#4d6b28"),
    []
  );
  const foliageColor2 = useMemo(
    () => (Math.random() > 0.5 ? "#6b8c3a" : "#5e7d32"),
    []
  );
  const extraLayer = useMemo(() => Math.random() > 0.5, []);

  return (
    <group scale={[scale, scale, scale]}>
      {/* Trunk */}
      <mesh position={[0, 1.25, 0]} castShadow>
        <primitive object={trunkGeo} attach="geometry" />
        <meshStandardMaterial color={trunkColor} roughness={0.9} />
      </mesh>

      {/* Main foliage */}
      <mesh position={[0, 2.5, 0]} castShadow>
        <primitive object={foliageGeo} attach="geometry" />
        <meshStandardMaterial color={foliageColor1} roughness={0.8} />
      </mesh>

      {/* Upper foliage */}
      <mesh position={[0, 3.0, 0]} castShadow>
        <sphereGeometry args={[0.9, 6, 4]} />
        <meshStandardMaterial color={foliageColor2} roughness={0.8} />
      </mesh>

      {/* Extra foliage layer for some trees */}
      {extraLayer && (
        <mesh position={[0, 1.9, 0]} castShadow>
          <sphereGeometry args={[0.7, 5, 4]} />
          <meshStandardMaterial color={foliageColor1} roughness={0.8} />
        </mesh>
      )}
    </group>
  );
}
