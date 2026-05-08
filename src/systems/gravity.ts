import * as THREE from "three";

/**
 * Pure-function gravity system.
 * All functions are stateless and work with any planet center + radius.
 */

/** Surface normal at a given position (points AWAY from planet center) */
export function getSurfaceNormal(
  playerPos: THREE.Vector3,
  planetCenter: THREE.Vector3
): THREE.Vector3 {
  return playerPos.clone().sub(planetCenter).normalize();
}

/** Gravity direction (points TOWARD planet center) */
export function getGravityDirection(
  playerPos: THREE.Vector3,
  planetCenter: THREE.Vector3
): THREE.Vector3 {
  return planetCenter.clone().sub(playerPos).normalize();
}

/** Clamp a position to the planet surface (plus eye height offset) */
export function clampToSurface(
  playerPos: THREE.Vector3,
  planetCenter: THREE.Vector3,
  planetRadius: number,
  eyeHeight: number
): THREE.Vector3 {
  const normal = getSurfaceNormal(playerPos, planetCenter);
  return planetCenter
    .clone()
    .addScaledVector(normal, planetRadius + eyeHeight);
}

/** Check if the player is above the surface (not falling through) */
export function isAboveSurface(
  playerPos: THREE.Vector3,
  planetCenter: THREE.Vector3,
  planetRadius: number,
  eyeHeight: number
): boolean {
  const dist = playerPos.distanceTo(planetCenter);
  return dist > planetRadius + eyeHeight + 0.01;
}

/** Apply gravity acceleration to velocity */
export function applyGravity(
  velocity: THREE.Vector3,
  gravityDir: THREE.Vector3,
  strength: number,
  delta: number
): void {
  velocity.addScaledVector(gravityDir, strength * delta);
}

/**
 * Compute rotation quaternion that aligns (0,1,0) with the surface normal.
 * Used to rotate the player rig so its local "up" matches the planet surface.
 */
export function getSurfaceAlignment(
  surfaceNormal: THREE.Vector3
): THREE.Quaternion {
  const up = new THREE.Vector3(0, 1, 0);
  return new THREE.Quaternion().setFromUnitVectors(up, surfaceNormal);
}
