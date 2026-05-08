"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { getAllInteractableObjects, findInteractableByObject } from "@/systems/interactionRegistry";
import { useInteractionStore } from "@/stores/useInteractionStore";
import { INTERACT_DISTANCE } from "@/utils/constants";

/**
 * Runs a raycaster from the center of the camera each frame.
 * Detects hovered interactable objects within range and updates the interaction store.
 */
export default function InteractionSystem() {
  const raycasterRef = useRef(new THREE.Raycaster());
  const { camera } = useThree();
  const setHoveredTarget = useInteractionStore((s) => s.setHoveredTarget);
  const clearHovered = useInteractionStore((s) => s.clearHovered);
  const isInteracting = useInteractionStore((s) => s.isInteracting);

  useFrame(() => {
    if (isInteracting) {
      // Don't scan for new targets while already interacting
      return;
    }

    const raycaster = raycasterRef.current;
    raycaster.set(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1));

    // Transform to camera space
    const worldDir = new THREE.Vector3(0, 0, -1);
    worldDir.applyQuaternion(camera.quaternion);
    raycaster.set(camera.position, worldDir);

    const objects = getAllInteractableObjects();
    if (objects.length === 0) {
      clearHovered();
      return;
    }

    const intersects = raycaster.intersectObjects(objects, true);
    if (intersects.length > 0 && intersects[0].distance < INTERACT_DISTANCE) {
      const hit = intersects[0].object;
      const entry = findInteractableByObject(hit);
      if (entry) {
        const worldPos = new THREE.Vector3();
        entry.object.getWorldPosition(worldPos);
        setHoveredTarget({
          id: entry.data.id,
          position: [worldPos.x, worldPos.y, worldPos.z],
          label: entry.data.label,
        });
        return;
      }
    }

    clearHovered();
  });

  return null;
}
