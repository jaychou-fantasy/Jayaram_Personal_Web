import { create } from "zustand";

interface GameState {
  phase: "loading" | "playing";
  isPointerLocked: boolean;
  playerWorldPosition: [number, number, number];
  playerPlanetId: string | null;

  // Future: player state (spacesuit, fuel, etc.)
  isWearingSuit: boolean;
  fuel: number;

  setPhase: (phase: GameState["phase"]) => void;
  setIsPointerLocked: (locked: boolean) => void;
  setPlayerWorldPosition: (pos: [number, number, number]) => void;
  setPlayerPlanetId: (id: string | null) => void;
}

export const useGameStore = create<GameState>((set) => ({
  phase: "playing",
  isPointerLocked: false,
  playerWorldPosition: [0, 16.7, 0],
  playerPlanetId: "timber-hearth",

  // Future state
  isWearingSuit: false,
  fuel: 100,

  setPhase: (phase) => set({ phase }),
  setIsPointerLocked: (locked) => set({ isPointerLocked: locked }),
  setPlayerWorldPosition: (pos) => set({ playerWorldPosition: pos }),
  setPlayerPlanetId: (id) => set({ playerPlanetId: id }),
}));
