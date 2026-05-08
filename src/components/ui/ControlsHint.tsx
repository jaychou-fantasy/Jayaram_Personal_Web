"use client";

import { useEffect, useState } from "react";
import { useGameStore } from "@/stores/useGameStore";

/**
 * Shows WASD movement instructions that fade after 5s or first movement.
 * Warm, minimal styling — diegetic feel.
 */
export default function ControlsHint() {
  const [visible, setVisible] = useState(true);
  const [opacity, setOpacity] = useState(1.0);
  const isPointerLocked = useGameStore((s) => s.isPointerLocked);

  useEffect(() => {
    if (isPointerLocked) {
      // Fade out over 5 seconds
      const fadeStart = Date.now();
      const fadeDuration = 5000;

      const interval = setInterval(() => {
        const elapsed = Date.now() - fadeStart;
        const progress = Math.min(elapsed / fadeDuration, 1);
        setOpacity(1 - progress);

        if (progress >= 1) {
          setVisible(false);
          clearInterval(interval);
        }
      }, 100);

      return () => clearInterval(interval);
    }
  }, [isPointerLocked]);

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-12 left-1/2 -translate-x-1/2 pointer-events-none z-10 transition-opacity duration-1000"
      style={{ opacity }}
    >
      <div
        style={{
          background: "rgba(20, 15, 10, 0.7)",
          border: "1px solid rgba(180, 140, 80, 0.3)",
          borderRadius: "8px",
          padding: "10px 20px",
          color: "#c4b090",
          fontSize: "13px",
          fontFamily: "monospace",
          letterSpacing: "0.05em",
          textAlign: "center",
        }}
      >
        <div>W A S D — Move</div>
        <div>Mouse — Look</div>
        <div>Space — Jump &middot; Shift — Sprint</div>
        <div>F — Interact &middot; Esc — Release cursor</div>
      </div>
    </div>
  );
}
