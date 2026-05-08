import * as THREE from "three";
import type { InteractableData } from "@/types/interaction";

interface RegistryEntry {
  object: THREE.Object3D;
  data: InteractableData;
}

const registry = new Map<string, RegistryEntry>();

export function registerInteractable(
  id: string,
  object: THREE.Object3D,
  data: InteractableData
): void {
  registry.set(id, { object, data });
}

export function unregisterInteractable(id: string): void {
  registry.delete(id);
}

export function getInteractable(
  id: string
): RegistryEntry | undefined {
  return registry.get(id);
}

export function getAllInteractableObjects(): THREE.Object3D[] {
  return Array.from(registry.values()).map((entry) => entry.object);
}

export function findInteractableByObject(
  obj: THREE.Object3D
): RegistryEntry | undefined {
  // Walk up the hierarchy to find the root registered interactable
  let current: THREE.Object3D | null = obj;
  while (current) {
    if (current.userData.interactableId) {
      return registry.get(current.userData.interactableId);
    }
    current = current.parent;
  }
  return undefined;
}
