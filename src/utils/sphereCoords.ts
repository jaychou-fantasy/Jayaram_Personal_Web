import * as THREE from "three";

/**
 * Uniformly sample points on a sphere surface using Fibonacci sphere algorithm.
 * Returns position + surface normal + orientation quaternion for each point.
 */
export function sampleSphereSurface(
  radius: number,
  count: number,
  avoidRegions?: { center: THREE.Vector3; radius: number }[]
): Array<{
  position: THREE.Vector3;
  normal: THREE.Vector3;
  quaternion: THREE.Quaternion;
}> {
  const results: Array<{
    position: THREE.Vector3;
    normal: THREE.Vector3;
    quaternion: THREE.Quaternion;
  }> = [];

  const phi = Math.PI * (3 - Math.sqrt(5)); // golden angle

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = phi * i;

    const pos = new THREE.Vector3(
      Math.cos(theta) * radiusAtY * radius,
      y * radius,
      Math.sin(theta) * radiusAtY * radius
    );

    // Skip if in an avoid region
    if (avoidRegions) {
      const skip = avoidRegions.some(
        (r) => pos.distanceTo(r.center) < r.radius
      );
      if (skip) continue;
    }

    const normal = pos.clone().normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      normal
    );

    results.push({ position: pos, normal, quaternion: quat });
  }

  return results;
}

/** Get a position on the sphere surface at a given lat/lon (in radians) */
export function spherePosition(
  radius: number,
  lat: number,
  lon: number
): { position: THREE.Vector3; normal: THREE.Vector3 } {
  const x = radius * Math.cos(lat) * Math.cos(lon);
  const y = radius * Math.sin(lat);
  const z = radius * Math.cos(lat) * Math.sin(lon);
  const position = new THREE.Vector3(x, y, z);
  const normal = position.clone().normalize();
  return { position, normal };
}
