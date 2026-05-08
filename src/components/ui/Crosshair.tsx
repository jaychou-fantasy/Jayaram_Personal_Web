"use client";

import { useGameStore } from "@/stores/useGameStore";

/**
 * Minimal center-screen crosshair.
 * Shows "Click to explore" when pointer is not locked.
 */
export default function Crosshair() {
  const isPointerLocked = useGameStore((s) => s.isPointerLocked);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 flex items-center justify-center">
      {isPointerLocked ? (
        <div
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "rgba(220, 190, 140, 0.6)",
            boxShadow: "0 0 4px rgba(220, 180, 120, 0.3)",
          }}
        />
      ) : (
        <div
          style={{
            background: "rgba(20, 15, 10, 0.75)",
            border: "1px solid rgba(180, 140, 80, 0.4)",
            borderRadius: "6px",
            padding: "12px 24px",
            color: "#d4c0a0",
            fontSize: "16px",
            fontFamily: "monospace",
            letterSpacing: "0.08em",
            animation: "pulse 3s ease-in-out infinite",
          }}
        >
          Click to explore
        </div>
      )}
    </div>
  );
}

