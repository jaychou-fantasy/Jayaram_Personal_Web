"use client";

import { Canvas } from "@react-three/fiber";
import Scene from "./Scene";

export default function GameCanvas() {
  return (
    <div className="w-screen h-screen absolute inset-0">
      <Canvas
        shadows="soft"
        gl={{
          antialias: true,
          toneMapping: 4, // ACESFilmicToneMapping
          toneMappingExposure: 1.25,
          outputColorSpace: "srgb",
        }}
        camera={{
          fov: 75,
          near: 0.1,
          far: 1000,
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
