"use client";

import Interactable from "@/components/interaction/Interactable";

/**
 * Wooden signpost with interaction: shows game instructions.
 * Content is wrapped in a <group> so Interactable can attach a ref.
 */
export default function Signpost() {
  return (
    <Interactable
      id="signpost"
      label="Read sign"
      onInteract={() => {
        console.log("Signpost read: Welcome to Timber Hearth!");
      }}
    >
      <group
        position={[0, 15, -3]}
        rotation={[0, 0, 0]} // near north pole, surface is roughly flat
      >
        {/* Wooden post */}
        <mesh position={[0, 1.0, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.15, 2.5, 8]} />
          <meshStandardMaterial color="#7a5c3e" roughness={0.9} />
        </mesh>

        {/* Sign board */}
        <mesh position={[0, 2.0, 0]} castShadow>
          <boxGeometry args={[1.8, 0.8, 0.1]} />
          <meshStandardMaterial color="#9b7a5c" roughness={0.7} />
        </mesh>

        {/* Text indicator */}
        <mesh position={[0, 2.0, 0.06]}>
          <planeGeometry args={[1.4, 0.4]} />
          <meshBasicMaterial color="#3a2a18" />
        </mesh>
      </group>
    </Interactable>
  );
}
