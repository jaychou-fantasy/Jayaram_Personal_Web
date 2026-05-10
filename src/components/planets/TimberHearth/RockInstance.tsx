"use client";

import { useMemo } from "react";
import * as THREE from "three";

/**
 * A single stylized low-poly rock.
 * Icosahedron with subtle random vertex displacement for organic shape.
 */
export default function RockInstance() {
  const geo = useMemo(() => {
    const base = new THREE.IcosahedronGeometry(1, 1);
    const positions = base.getAttribute("position");

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);

      const len = Math.sqrt(x * x + y * y + z * z);
      const nx = x / len;
      const ny = y / len;
      const nz = z / len;

      // Random displacement for organic rock shape
      const noise =
        Math.sin(x * 5.3 + y * 3.1) * Math.cos(z * 4.7 + x * 2.1) * 0.25 +
        Math.sin(x * 8.1 + 2.3) * Math.cos(z * 7.2) * 0.15 +
        (Math.random() - 0.5) * 0.2;

      const displacement = noise * 0.35;

      positions.setXYZ(
        i,
        x + nx * displacement,
        y + ny * displacement,
        z + nz * displacement
      );
    }

    base.computeVertexNormals();
    return base;
  }, []);

  const scale = useMemo(() => {
    const s = 0.25 + Math.random() * 0.6;
    return [s, s * (0.6 + Math.random() * 0.4), s] as [number, number, number];
  }, []);

  const color = useMemo(() => {
    return Math.random() > 0.5 ? "#7a6a55" : "#8b7b65";
  }, []);

  return (
    <mesh geometry={geo} scale={scale} castShadow receiveShadow>
      <meshStandardMaterial color={color} roughness={0.9} metalness={0.02} />
    </mesh>
  );
}
