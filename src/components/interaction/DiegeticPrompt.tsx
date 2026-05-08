"use client";

import { Html } from "@react-three/drei";
import { useInteractionStore } from "@/stores/useInteractionStore";

/**
 * Floating diegetic prompt rendered at the hovered object's position.
 * Shows the interaction label (e.g. "[F] Read sign") in 3D space.
 */
export default function DiegeticPrompt() {
  const hoveredTarget = useInteractionStore((s) => s.hoveredTarget);
  const isInteracting = useInteractionStore((s) => s.isInteracting);

  if (!hoveredTarget || isInteracting) return null;

  return (
    <Html
      position={hoveredTarget.position}
      center
      distanceFactor={8}
      style={{
        pointerEvents: "none",
        userSelect: "none",
      }}
    >
      <div
        style={{
          background: "rgba(20, 15, 10, 0.85)",
          border: "1px solid rgba(180, 140, 80, 0.5)",
          borderRadius: "6px",
          padding: "6px 14px",
          color: "#d4c0a0",
          fontSize: "14px",
          fontFamily: "monospace",
          letterSpacing: "0.05em",
          whiteSpace: "nowrap",
          backdropFilter: "blur(4px)",
        }}
      >
        [F] {hoveredTarget.label}
      </div>
    </Html>
  );
}
