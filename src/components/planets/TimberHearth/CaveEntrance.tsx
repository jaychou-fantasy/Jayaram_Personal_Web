"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { PLANET_RADIUS } from "@/utils/constants";

/**
 * Cave entrance on Timber Hearth's surface.
 * Organic rock formations framing a dark opening.
 */
export default function CaveEntrance() {
  const rockGeo = useMemo(() => {
    const base = new THREE.IcosahedronGeometry(1, 2);
    const positions = base.getAttribute("position");

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);
      const len = Math.sqrt(x * x + y * y + z * z);
      const nx = x / len;
      const ny = y / len;
      const nz = z / len;

      const noise =
        Math.sin(x * 6.1 + y * 4.3) * Math.cos(z * 5.7) * 0.3 +
        Math.sin(x * 9.5) * Math.cos(z * 8.2) * 0.15 +
        (Math.random() - 0.5) * 0.25;

      positions.setXYZ(
        i,
        x + nx * noise,
        y + ny * noise,
        z + nz * noise
      );
    }

    base.computeVertexNormals();
    return base;
  }, []);

  // Position on surface, facing outward
  const pos = { x: 10, y: 10, z: 8 };

  return (
    <group
      position={[pos.x, pos.y, pos.z]}
      rotation={[0.3, 0.5, -0.1]}
    >
      {/* Dark interior entry */}
      <mesh position={[0, 0.6, -1.8]}>
        <planeGeometry args={[3.5, 4.5]} />
        <meshStandardMaterial color="#0f0805" side={THREE.DoubleSide} />
      </mesh>

      {/* Left rock pillar */}
      <mesh position={[-1.8, 1.8, 0]} scale={[1.6, 2.5, 1.4]} castShadow>
        <primitive object={rockGeo} attach="geometry" />
        <meshStandardMaterial color="#5a4a3a" roughness={0.92} />
      </mesh>

      {/* Right rock pillar */}
      <mesh position={[1.7, 1.6, 0.2]} scale={[1.4, 2.2, 1.3]} castShadow>
        <primitive object={rockGeo} attach="geometry" />
        <meshStandardMaterial color="#4d3d2e" roughness={0.92} />
      </mesh>

      {/* Top arch rock */}
      <mesh position={[0, 3.6, 0.1]} scale={[2.0, 0.8, 1.1]} castShadow>
        <primitive object={rockGeo} attach="geometry" />
        <meshStandardMaterial color="#5a4a3a" roughness={0.9} />
      </mesh>

      {/* Scattered small rocks around entrance */}
      <mesh position={[-2.8, 0.4, 0.6]} scale={[0.4, 0.35, 0.5]} castShadow>
        <primitive object={rockGeo} attach="geometry" />
        <meshStandardMaterial color="#4a3a2a" roughness={0.95} />
      </mesh>
      <mesh position={[2.6, 0.3, 0.8]} scale={[0.5, 0.3, 0.45]} castShadow>
        <primitive object={rockGeo} attach="geometry" />
        <meshStandardMaterial color="#5a4a3a" roughness={0.95} />
      </mesh>
    </group>
  );
}
