import * as THREE from "three";

export interface GravitySource {
  id: string;
  center: THREE.Vector3;
  radius: number;
}

const registry = new Map<string, GravitySource>();

export function registerGravityWell(source: GravitySource): void {
  registry.set(source.id, source);
}

export function unregisterGravityWell(id: string): void {
  registry.delete(id);
}

/** Get the nearest gravity source to a position, or null if none registered */
export function getNearestGravityWell(
  position: THREE.Vector3
): GravitySource | null {
  let nearest: GravitySource | null = null;
  let nearestDist = Infinity;

  for (const source of registry.values()) {
    const dist = position.distanceTo(source.center);
    // Consider gravity wells within their radius + some margin
    if (dist < nearestDist) {
      nearestDist = dist;
      nearest = source;
    }
  }

  return nearest;
}

/** Get all registered gravity wells */
export function getAllGravityWells(): GravitySource[] {
  return Array.from(registry.values());
}
