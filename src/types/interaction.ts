export interface InteractableData {
  id: string;
  label: string; // shown in the diegetic prompt, e.g. "Read sign"
  onInteract: () => void; // called when player presses F
}

export interface InteractionEvent {
  targetId: string;
  position: [number, number, number];
}
