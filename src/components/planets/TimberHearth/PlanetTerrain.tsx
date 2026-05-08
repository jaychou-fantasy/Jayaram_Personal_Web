"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { PLANET_RADIUS } from "@/utils/constants";

export default function PlanetTerrain() {
  const colors = useMemo(() => {
    const geo = new THREE.SphereGeometry(PLANET_RADIUS, 64, 64);
    const positions = geo.getAttribute("position");
    const colorArray = new Float32Array(positions.count * 3);

    const baseGreen = new THREE.Color("#7a9c4a");
    const darkGreen = new THREE.Color("#5a7030");
    const brown = new THREE.Color("#8b7355");

    for (let i = 0; i < positions.count; i++) {
      const y = positions.getY(i);
      const noise =
        Math.sin(positions.getX(i) * 3.7) *
          Math.cos(positions.getZ(i) * 4.1) *
          0.5 +
        0.5;

      const t = (y / PLANET_RADIUS + 1) / 2;
      const color = baseGreen.clone();

      if (t > 0.7) {
        color.lerp(darkGreen, ((t - 0.7) / 0.3) * 0.4);
      } else if (t < 0.3) {
        color.lerp(brown, (1 - t / 0.3) * 0.15 * noise);
      }

      color.r += noise * 0.04 - 0.02;
      color.g += noise * 0.04 - 0.02;

      colorArray[i * 3] = color.r;
      colorArray[i * 3 + 1] = color.g;
      colorArray[i * 3 + 2] = color.b;
    }

    return colorArray;
  }, []);

  return (
    <mesh position={[0, 0, 0]} castShadow receiveShadow>
      <sphereGeometry args={[PLANET_RADIUS, 64, 64]}>
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </sphereGeometry>
      <meshStandardMaterial
        vertexColors
        roughness={0.85}
        metalness={0.05}
      />
    </mesh>
  );
}
