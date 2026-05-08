"use client";

import { useInteractionStore } from "@/stores/useInteractionStore";

/**
 * When the player is ~close enough to interact but no interaction is active,
 * shows "[F] Interact" at the center of screen.
 *
 * NOTE: DiegeticPrompt handles the floating label in 3D space.
 * This overlay is a fallback indicator that the F key is the interact key.
 * We only show it when hovering over an interactable to reinforce the key hint.
 */
export default function InteractionPrompt() {
  const hoveredTarget = useInteractionStore((s) => s.hoveredTarget);
  const isInteracting = useInteractionStore((s) => s.isInteracting);

  if (!hoveredTarget || isInteracting) return null;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 pointer-events-none z-10">
      <div
        style={{
          background: "rgba(20, 15, 10, 0.75)",
          border: "1px solid rgba(180, 140, 80, 0.4)",
          borderRadius: "4px",
          padding: "4px 12px",
          color: "#c4b090",
          fontSize: "13px",
          fontFamily: "monospace",
          letterSpacing: "0.05em",
        }}
      >
        [F] Interact
      </div>
    </div>
  );
}
