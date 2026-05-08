"use client";

import Interactable from "@/components/interaction/Interactable";

/**
 * Wooden spaceship with interaction: enter the ship.
 * Warm low-poly handmade aesthetic.
 */
export default function WoodenSpaceship() {
  return (
    <Interactable
      id="spaceship"
      label="Enter spaceship"
      onInteract={() => {
        console.log("Entering spaceship...");
      }}
    >
      <group
        position={[7, 13, 7]}
        rotation={[0.3, 0.6, -0.2]} // approximate surface-aligned orientation
      >
        {/* Main fuselage */}
        <mesh position={[0, 0.8, 0]} castShadow>
          <capsuleGeometry args={[0.7, 2.5, 8, 12]} />
          <meshStandardMaterial color="#8b6c4e" roughness={0.7} metalness={0.1} />
        </mesh>

        {/* Cockpit window */}
        <mesh position={[0, 1.1, 1.5]} castShadow>
          <sphereGeometry args={[0.35, 8, 8]} />
          <meshStandardMaterial color="#334455" roughness={0.2} metalness={0.5} />
        </mesh>

        {/* Left wing */}
        <mesh position={[-1.6, 0.6, -0.2]} rotation={[0, 0, 0.3]} castShadow>
          <boxGeometry args={[1.8, 0.15, 0.9]} />
          <meshStandardMaterial color="#7a5c3e" roughness={0.8} metalness={0.1} />
        </mesh>

        {/* Right wing */}
        <mesh position={[1.6, 0.6, -0.2]} rotation={[0, 0, -0.3]} castShadow>
          <boxGeometry args={[1.8, 0.15, 0.9]} />
          <meshStandardMaterial color="#7a5c3e" roughness={0.8} metalness={0.1} />
        </mesh>

        {/* Tail fin */}
        <mesh position={[0, 1.5, -1.3]} castShadow>
          <boxGeometry args={[0.15, 0.8, 0.6]} />
          <meshStandardMaterial color="#6a4c2e" roughness={0.85} />
        </mesh>

        {/* Landing struts */}
        <mesh position={[-0.6, 0.15, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.08, 0.4, 6]} />
          <meshStandardMaterial color="#5a3a20" roughness={0.9} />
        </mesh>
        <mesh position={[0.6, 0.15, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.08, 0.4, 6]} />
          <meshStandardMaterial color="#5a3a20" roughness={0.9} />
        </mesh>
      </group>
    </Interactable>
  );
}
