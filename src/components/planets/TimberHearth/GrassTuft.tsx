"use client";

import { useMemo } from "react";
import * as THREE from "three";

/**
 * A single stylized low-poly grass tuft.
 * 2-3 tiny triangular cones clustered together.
 */
export default function GrassTuft() {
  const blades = useMemo(() => {
    const result: { offset: [number, number, number]; rotation: number; height: number; color: string }[] = [];
    const count = 2 + Math.floor(Math.random() * 3); // 2-4 blades

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const spread = 0.08 + Math.random() * 0.12;
      const h = 0.25 + Math.random() * 0.35;
      const shade = Math.random() > 0.5 ? "#6b9035" : "#7a9c40";

      result.push({
        offset: [Math.cos(angle) * spread, 0, Math.sin(angle) * spread],
        rotation: (Math.random() - 0.5) * 0.35,
        height: h,
        color: shade,
      });
    }
    return result;
  }, []);

  return (
    <group>
      {blades.map((blade, i) => (
        <mesh
          key={i}
          position={blade.offset}
          rotation={[blade.rotation, 0, blade.rotation * 0.5]}
        >
          <coneGeometry args={[0.04, blade.height, 3, 1]} />
          <meshStandardMaterial color={blade.color} roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
}
