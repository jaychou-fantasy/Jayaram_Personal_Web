import * as THREE from "three";

/** Project a vector onto a plane defined by its normal */
export function projectOnPlane(
  v: THREE.Vector3,
  normal: THREE.Vector3
): THREE.Vector3 {
  return v.clone().projectOnPlane(normal);
}

/** Smooth interpolation between two quaternions */
export function slerpQuaternion(
  current: THREE.Quaternion,
  target: THREE.Quaternion,
  t: number
): THREE.Quaternion {
  return current.clone().slerp(target, Math.min(t, 1.0));
}

/** Clamp a vector's magnitude */
export function clampMagnitude(
  v: THREE.Vector3,
  max: number
): THREE.Vector3 {
  if (v.length() > max) {
    return v.normalize().multiplyScalar(max);
  }
  return v;
}
