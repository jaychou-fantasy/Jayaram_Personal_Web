import type { Metadata } from "next";
import CanvasWrapper from "@/components/canvas/CanvasWrapper";
import UIOverlay from "@/components/ui/UIOverlay";

export const metadata: Metadata = {
  title: "Jayaram — archived planet prototype",
  robots: { index: false, follow: false },
};

// The original exploration prototype is retained, unchanged, on its own route.
// Recruiter Mode does not import its renderer or gameplay UI.
export default function PlayPrototype() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-black">
      <CanvasWrapper />
      <UIOverlay />
    </main>
  );
}
