import { create } from "zustand";

interface HoveredTarget {
  id: string;
  position: [number, number, number];
  label: string;
}

interface InteractionState {
  hoveredTarget: HoveredTarget | null;
  isInteracting: boolean;

  setHoveredTarget: (target: HoveredTarget | null) => void;
  clearHovered: () => void;
  setIsInteracting: (v: boolean) => void;
}

export const useInteractionStore = create<InteractionState>((set) => ({
  hoveredTarget: null,
  isInteracting: false,

  setHoveredTarget: (target) => set({ hoveredTarget: target }),
  clearHovered: () => set({ hoveredTarget: null }),
  setIsInteracting: (v) => set({ isInteracting: v }),
}));
