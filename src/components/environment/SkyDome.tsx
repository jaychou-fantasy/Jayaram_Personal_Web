"use client";

/**
 * A warm atmospheric sky dome — large hemisphere with gradient color.
 * Creates the dusk/twilight feel of Timber Hearth.
 */
export default function SkyDome() {
  return (
    <mesh>
      <sphereGeometry args={[100, 32, 32]} />
      <meshBasicMaterial
        color="#3a2a18"
        side={1} // THREE.BackSide — render inner surface
      />
      {/* Subtle warm tint at horizon via hemisphere light in SunLight */}
    </mesh>
  );
}
