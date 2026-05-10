"use client";

import { useMemo } from "react";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  varying vec3 vWorldPosition;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vWorldPosition;
  uniform vec3 uHorizonColor;
  uniform vec3 uZenithColor;
  uniform float uHorizonStart;
  uniform float uZenithStart;

  void main() {
    vec3 dir = normalize(vWorldPosition);
    float h = dir.y;
    float t = smoothstep(uHorizonStart, uZenithStart, h);
    vec3 color = mix(uHorizonColor, uZenithColor, t);

    // The sun — a warm glowing presence at the horizon
    float horizonGlow = exp(-abs(h) * 5.0);
    color += vec3(0.25, 0.10, 0.0) * horizonGlow;

    gl_FragColor = vec4(color, 1.0);
  }
`;

/**
 * The Sun & Sky — a single unified luminous body.
 *
 * The warm orange glow at the horizon IS the sun.
 * It's not a distant point — it's the atmosphere itself,
 * heated and glowing, wrapping the world in warm light.
 *
 * Gradients from bright amber horizon (the sun) to deep blue-brown zenith.
 */
export default function SkyDome() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uHorizonColor: { value: new THREE.Color("#e8a050") },
          uZenithColor: { value: new THREE.Color("#2a2430") },
          uHorizonStart: { value: -0.05 },
          uZenithStart: { value: 0.45 },
        },
        side: THREE.BackSide,
        depthWrite: false,
      }),
    []
  );

  return (
    <mesh>
      <sphereGeometry args={[100, 32, 32]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}
