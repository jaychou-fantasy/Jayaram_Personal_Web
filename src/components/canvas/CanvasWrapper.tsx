"use client";

import dynamic from "next/dynamic";

const GameCanvas = dynamic(
  () => import("@/components/canvas/GameCanvas"),
  {
    ssr: false,
    loading: () => (
      <div
        style={{
          width: "100vw",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000",
          color: "#c4b090",
          fontFamily: "monospace",
          fontSize: "14px",
        }}
      >
        Loading...
      </div>
    ),
  }
);

export default function CanvasWrapper() {
  return <GameCanvas />;
}
