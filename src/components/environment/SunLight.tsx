"use client";

/**
 * Warm dusk lighting setup for Timber Hearth.
 * Directional light acts as the sun, hemisphere light fills in sky/ground ambient.
 */
export default function SunLight() {
  return (
    <>
      {/* Hemisphere: sky warm, ground darker — fills ambient */}
      <hemisphereLight
        args={["#ffc080", "#4a3020", 0.4]}
      />

      {/* Main sun directional light */}
      <directionalLight
        position={[40, 25, 15]}
        intensity={2.8}
        color="#ffb060"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={150}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
        shadow-bias={-0.0005}
      />
    </>
  );
}
