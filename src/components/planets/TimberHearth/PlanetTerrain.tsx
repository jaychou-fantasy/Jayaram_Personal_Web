"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { PLANET_RADIUS } from "@/utils/constants";

/**
 * Timber Hearth terrain — sphere with multi-octave vertex displacement
 * for gentle rolling hills, valleys, and natural variation.
 *
 * Stylized low-poly aesthetic with handcrafted-feeling terrain.
 */
export default function PlanetTerrain() {
  const { geometry, colors } = useMemo(() => {
    const segments = 80;
    const geo = new THREE.SphereGeometry(PLANET_RADIUS, segments, segments);
    const positions = geo.getAttribute("position");
    const vertexCount = positions.count;

    // --- Vertex displacement ---
    for (let i = 0; i < vertexCount; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);

      // Surface normal direction (pointing outward from origin)
      const len = Math.sqrt(x * x + y * y + z * z);
      const nx = x / len;
      const ny = y / len;
      const nz = z / len;

      // Multi-octave sine noise for organic rolling hills
      const n1 =
        Math.sin(x * 0.7 + 0.5) *
        Math.cos(z * 0.65) *
        Math.sin(y * 0.55);
      const n2 =
        Math.sin(x * 1.4 + 2.1) *
        Math.cos(z * 1.35) *
        Math.sin(y * 1.25 + 1.7) *
        0.5;
      const n3 =
        Math.sin(x * 2.9 + 4.3) *
        Math.sin(z * 2.7 + 1.1) *
        Math.cos(y * 2.3) *
        0.25;
      const n4 =
        Math.sin(x * 4.5 + 1.8) *
        Math.cos(z * 4.1 + 3.2) *
        0.125;

      const noise = (n1 + n2 + n3 + n4) * 0.85;
      const displacement = noise * 1.6; // max ±1.6 units variation

      positions.setXYZ(
        i,
        x + nx * displacement,
        y + ny * displacement,
        z + nz * displacement
      );
    }

    geo.computeVertexNormals();

    // --- Vertex colors based on displaced height ---
    const colorArray = new Float32Array(vertexCount * 3);

    const baseGreen = new THREE.Color("#7a9c4a");
    const darkGreen = new THREE.Color("#5a7830");
    const richGreen = new THREE.Color("#6d9040");
    const brown = new THREE.Color("#8b7355");
    const lightBrown = new THREE.Color("#a08860");

    for (let i = 0; i < vertexCount; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);

      const dist = Math.sqrt(x * x + y * y + z * z);
      const height = dist - PLANET_RADIUS; // local elevation relative to base sphere

      // Normalize height to roughly [-1.5, 1.5] → [0, 1]
      const t = (height + 1.5) / 3.0;
      const clamped = Math.max(0, Math.min(1, t));

      const color = new THREE.Color();

      if (clamped < 0.35) {
        // Low valleys — richer, darker green
        color.copy(darkGreen).lerp(richGreen, clamped / 0.35);
      } else if (clamped < 0.7) {
        // Mid slopes — standard green
        color.copy(richGreen).lerp(baseGreen, (clamped - 0.35) / 0.35);
      } else {
        // High ridges — transition to brown
        color.copy(baseGreen).lerp(brown, (clamped - 0.7) / 0.3);
      }

      // Micro-variation from the remaining noise
      const micro =
        Math.sin(x * 3.7 + z * 4.1) * Math.cos(z * 3.7 + x * 2.9) * 0.03;
      color.r += micro;
      color.g += micro;

      colorArray[i * 3] = color.r;
      colorArray[i * 3 + 1] = color.g;
      colorArray[i * 3 + 2] = color.b;
    }

    return { geometry: geo, colors: colorArray };
  }, []);

  return (
    <mesh geometry={geometry} position={[0, 0, 0]} castShadow receiveShadow>
      <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      <meshStandardMaterial vertexColors roughness={0.85} metalness={0.05} />
    </mesh>
  );
}
