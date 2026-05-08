"use client";

import { PLANET_RADIUS } from "@/utils/constants";

/**
 * A rock formation cave entrance on the planet surface.
 * Simple stone arch + dark interior plane.
 */
export default function CaveEntrance() {
  // Position on the planet surface
  const pos = { x: 10, y: 10, z: 8 };
  const height = PLANET_RADIUS;

  return (
    <group
      position={[pos.x, pos.y, pos.z]}
      rotation={[0.3, 0.5, -0.1]} // facing outward from surface
    >
      {/* Dark interior */}
      <mesh position={[0, 0.5, -1.5]}>
        <planeGeometry args={[4, 4]} />
        <meshStandardMaterial color="#1a0f05" side={2} /> {/* DoubleSide */}
      </mesh>

      {/* Rock arch — left pillar */}
      <mesh position={[-2, 1.5, 0]} castShadow>
        <boxGeometry args={[1.2, 4, 1.5]} />
        <meshStandardMaterial color="#5a4a3a" roughness={0.9} />
      </mesh>

      {/* Rock arch — right pillar */}
      <mesh position={[2, 1.5, 0]} castShadow>
        <boxGeometry args={[1.2, 4, 1.5]} />
        <meshStandardMaterial color="#5a4a3a" roughness={0.9} />
      </mesh>

      {/* Rock arch — top beam */}
      <mesh position={[0, 3.5, 0]} castShadow>
        <boxGeometry args={[5, 0.8, 1.2]} />
        <meshStandardMaterial color="#5a4a3a" roughness={0.9} />
      </mesh>

      {/* Rock arch — top stones */}
      <mesh position={[-1.5, 4.0, 0.3]} castShadow>
        <boxGeometry args={[1.5, 0.6, 0.8]} />
        <meshStandardMaterial color="#4a3a2a" roughness={0.95} />
      </mesh>
      <mesh position={[1.5, 4.0, 0.3]} castShadow>
        <boxGeometry args={[1.5, 0.6, 0.8]} />
        <meshStandardMaterial color="#4a3a2a" roughness={0.95} />
      </mesh>
    </group>
  );
}
