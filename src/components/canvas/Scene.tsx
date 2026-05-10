"use client";

import { useFrame } from "@react-three/fiber";
import CharacterController from "@/components/player/CharacterController";
import PointerLockHandler from "@/components/player/PointerLockHandler";
import TimberHearthScene from "@/components/planets/TimberHearth/TimberHearthScene";
import InteractionSystem from "@/components/interaction/InteractionSystem";
import DiegeticPrompt from "@/components/interaction/DiegeticPrompt";
import SkyDome from "@/components/environment/SkyDome";
import StarField from "@/components/environment/StarField";
import { consumeKey } from "@/systems/input";
import { useInteractionStore } from "@/stores/useInteractionStore";
import { getInteractable } from "@/systems/interactionRegistry";

function InteractionHandler() {
  const hoveredTarget = useInteractionStore((s) => s.hoveredTarget);
  const setIsInteracting = useInteractionStore((s) => s.setIsInteracting);
  const isInteracting = useInteractionStore((s) => s.isInteracting);

  useFrame(() => {
    // Handle F key for interaction
    if (consumeKey("KeyF")) {
      if (isInteracting) {
        // If already interacting, pressing F again closes
        setIsInteracting(false);
      } else if (hoveredTarget) {
        // Trigger the interactable's callback
        const entry = getInteractable(hoveredTarget.id);
        if (entry) {
          entry.data.onInteract();
          setIsInteracting(true);
        }
      }
    }

    // Escape to cancel interaction
    if (consumeKey("Escape")) {
      setIsInteracting(false);
    }
  });

  return null;
}

export default function Scene() {
  return (
    <>
      {/* --- Environment --- */}
      <SkyDome />
      <StarField />
      <directionalLight
        position={[30, 27, 25]}
        intensity={3.5}
        color="#ffcc80"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={150}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
        shadow-bias={-0.0005}
      />
      <hemisphereLight args={["#ffe0c0", "#6a5040", 0.45]} />
      <ambientLight color="#ffd8b0" intensity={0.08} />
      <fog attach="fog" args={["#b89570", 28, 100]} />

      {/* --- Timber Hearth --- */}
      <TimberHearthScene />

      {/* --- Player --- */}
      <CharacterController />
      <PointerLockHandler />

      {/* --- Interaction --- */}
      <InteractionSystem />
      <DiegeticPrompt />
      <InteractionHandler />
    </>
  );
}
