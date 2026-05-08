"use client";

import { useEffect, useRef, cloneElement, type ReactElement } from "react";
import * as THREE from "three";
import { registerInteractable, unregisterInteractable } from "@/systems/interactionRegistry";
import type { InteractableData } from "@/types/interaction";

interface InteractableProps {
  id: string;
  label: string;
  onInteract: () => void;
  children: ReactElement;
}

/**
 * Wrapper that registers a child 3D object as interactable.
 * The child must be a single Three.js Object3D (mesh, group, etc.).
 */
export default function Interactable({
  id,
  label,
  onInteract,
  children,
}: InteractableProps) {
  const ref = useRef<THREE.Object3D>(null);

  const interactableData: InteractableData = { id, label, onInteract };

  useEffect(() => {
    if (ref.current) {
      ref.current.userData.interactableId = id;
      registerInteractable(id, ref.current, interactableData);
    }
    return () => {
      unregisterInteractable(id);
    };
  }, [id, interactableData]);

  // React 19: ref is a regular prop, not special-cased by cloneElement
  return cloneElement(children, { ref } as Record<string, unknown>);
}
