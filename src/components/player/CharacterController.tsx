"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { consumeMouseDelta, isKeyDown } from "@/systems/input";
import {
  MOUSE_SENSITIVITY,
  PITCH_LIMIT,
  WALK_SPEED,
  SPRINT_MULTIPLIER,
  MOVEMENT_ACCELERATION,
  MOVEMENT_DECELERATION,
  EYE_HEIGHT,
  GRAVITY_STRENGTH,
  JUMP_VELOCITY,
  UP_SLERP_SPEED,
  HEAD_BOB_SPEED,
  HEAD_BOB_AMOUNT,
} from "@/utils/constants";
import { useGameStore } from "@/stores/useGameStore";
import {
  clampToSurface,
  isAboveSurface,
  getSurfaceAlignment,
} from "@/systems/gravity";
import { getNearestGravityWell } from "@/systems/gravityRegistry";

/** State exported for future audio hook (Step 12) */
export const playerState = {
  isGrounded: true,
  isWalking: false,
  isSprinting: false,
  justLanded: false,
};

export default function CharacterController() {
  const rigRef = useRef<THREE.Group>(null);
  const yawRef = useRef<THREE.Group>(null);
  const pitchRef = useRef<THREE.Group>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);

  // Register our camera as the default R3F camera
  const set = useThree((s) => s.set);
  useEffect(() => {
    if (cameraRef.current) {
      set({ camera: cameraRef.current });
    }
  }, [set]);

  // Physics state (refs to avoid re-renders)
  const verticalVelocity = useRef(new THREE.Vector3()); // gravity jump velocity
  const moveVelocity = useRef(new THREE.Vector3()); // smoothed surface movement
  const isGroundedRef = useRef(true);
  const wasGroundedRef = useRef(true);
  const bobPhaseRef = useRef(0);

  // Reusable temp objects — avoid per-frame allocations
  const worldQuat = useRef(new THREE.Quaternion());
  const forwardDir = useRef(new THREE.Vector3());
  const rightDir = useRef(new THREE.Vector3());
  const rawInput = useRef(new THREE.Vector3());
  const targetVelocity = useRef(new THREE.Vector3());
  const zeroVelocity = useRef(new THREE.Vector3());
  const surfaceNormalVec = useRef(new THREE.Vector3());
  const gravityDirVec = useRef(new THREE.Vector3());

  const setPlayerWorldPosition = useGameStore((s) => s.setPlayerWorldPosition);
  const throttleRef = useRef(0);

  useFrame((_, delta) => {
    if (
      !rigRef.current ||
      !yawRef.current ||
      !pitchRef.current ||
      !cameraRef.current
    )
      return;

    const dt = Math.min(delta, 0.1);
    const rig = rigRef.current;
    const camera = cameraRef.current;

    // Find nearest gravity well
    const gravityWell = getNearestGravityWell(rig.position);
    if (!gravityWell) return;

    const planetCenter = gravityWell.center;
    const planetRadius = gravityWell.radius;

    // Compute surface normal and gravity direction into reusable vectors
    surfaceNormalVec.current.copy(rig.position).sub(planetCenter).normalize();
    gravityDirVec.current.copy(planetCenter).sub(rig.position).normalize();

    // --- Mouse Look ---
    const { dx, dy } = consumeMouseDelta();
    yawRef.current.rotation.y -= dx * MOUSE_SENSITIVITY;
    pitchRef.current.rotation.x -= dy * MOUSE_SENSITIVITY;
    pitchRef.current.rotation.x = Math.max(
      -PITCH_LIMIT,
      Math.min(PITCH_LIMIT, pitchRef.current.rotation.x)
    );

    // --- Movement Input ---
    // Compute camera WORLD quaternion: rig * yawPivot * pitchPivot * camera(identity)
    // camera.quaternion is LOCAL (identity) — must use world quaternion for correct FPS directions
    worldQuat.current.multiplyQuaternions(
      rig.quaternion,
      yawRef.current.quaternion
    );
    worldQuat.current.multiply(pitchRef.current.quaternion);

    forwardDir.current.set(0, 0, -1).applyQuaternion(worldQuat.current);
    rightDir.current.set(1, 0, 0).applyQuaternion(worldQuat.current);

    // Project onto surface tangent plane so movement stays parallel to ground
    forwardDir.current.projectOnPlane(surfaceNormalVec.current).normalize();
    rightDir.current.projectOnPlane(surfaceNormalVec.current).normalize();

    rawInput.current.set(0, 0, 0);
    if (isKeyDown("KeyW")) rawInput.current.add(forwardDir.current);
    if (isKeyDown("KeyS")) rawInput.current.sub(forwardDir.current);
    if (isKeyDown("KeyD")) rawInput.current.add(rightDir.current);
    if (isKeyDown("KeyA")) rawInput.current.sub(rightDir.current);

    const hasInput = rawInput.current.length() > 0;
    if (hasInput) rawInput.current.normalize();

    const sprinting = isKeyDown("ShiftLeft") || isKeyDown("ShiftRight");
    const maxSpeed = sprinting ? WALK_SPEED * SPRINT_MULTIPLIER : WALK_SPEED;

    // --- Acceleration / Deceleration ---
    const mv = moveVelocity.current;
    targetVelocity.current.copy(rawInput.current).multiplyScalar(maxSpeed);

    if (hasInput) {
      // Frame-rate-independent lerp toward target velocity
      mv.lerp(targetVelocity.current, 1 - Math.exp(-MOVEMENT_ACCELERATION * dt));
    } else {
      // Slow, weighty deceleration — preserves subtle momentum
      mv.lerp(zeroVelocity.current, 1 - Math.exp(-MOVEMENT_DECELERATION * dt));
    }

    // --- Velocity dead zone — prevents floating-point creep when stationary ---
    if (!hasInput && mv.length() < 0.001) {
      mv.set(0, 0, 0);
    }

    rig.position.addScaledVector(mv, dt);

    // --- Gravity & Ground Handling ---
    const vv = verticalVelocity.current;
    wasGroundedRef.current = isGroundedRef.current;

    if (isGroundedRef.current) {
      // Grounded: clamp to surface every frame — no gravity oscillation
      // Walking follows sphere curvature via tangent movement + radial clamp
      rig.position.copy(
        clampToSurface(rig.position, planetCenter, planetRadius, EYE_HEIGHT)
      );
      vv.set(0, 0, 0);

      // Jump: launch upward along surface normal
      if (isKeyDown("Space")) {
        // Recompute normal at clamped position for correct launch direction
        surfaceNormalVec.current.copy(rig.position).sub(planetCenter).normalize();
        vv.addScaledVector(surfaceNormalVec.current, JUMP_VELOCITY);
        isGroundedRef.current = false;
      }
    } else {
      // Airborne: apply gravity, move, check for landing
      vv.addScaledVector(gravityDirVec.current, GRAVITY_STRENGTH * dt);
      rig.position.addScaledVector(vv, dt);

      if (!isAboveSurface(rig.position, planetCenter, planetRadius, EYE_HEIGHT)) {
        rig.position.copy(
          clampToSurface(rig.position, planetCenter, planetRadius, EYE_HEIGHT)
        );
        vv.set(0, 0, 0);
        isGroundedRef.current = true;
      }
    }

    // --- Rig Rotation (align to surface normal) ---
    // Skip slerp when already aligned — prevents quaternion micro-wobble
    const targetAlignment = getSurfaceAlignment(surfaceNormalVec.current);
    const qDot = Math.abs(rig.quaternion.dot(targetAlignment));
    if (qDot < 0.9999) {
      rig.quaternion.slerp(targetAlignment, UP_SLERP_SPEED * dt);
    }

    // --- Head Bob ---
    const moveSpeed = mv.length();
    if (moveSpeed > 0.5 && isGroundedRef.current) {
      const bobFreq = (moveSpeed / maxSpeed) * HEAD_BOB_SPEED;
      bobPhaseRef.current += bobFreq * dt;
      const bobOffset = Math.sin(bobPhaseRef.current) * HEAD_BOB_AMOUNT;
      camera.position.y = bobOffset;
    } else {
      // Smooth return to center
      camera.position.y += (0 - camera.position.y) * 8 * dt;
      bobPhaseRef.current = 0;
    }

    // --- State export (for audio hooks) ---
    playerState.isGrounded = isGroundedRef.current;
    playerState.isWalking = moveSpeed > 0.5 && isGroundedRef.current;
    playerState.isSprinting = sprinting && moveSpeed > 0.5;
    playerState.justLanded = isGroundedRef.current && !wasGroundedRef.current;

    // --- Throttled position update to Zustand ---
    throttleRef.current += dt;
    if (throttleRef.current > 0.1) {
      throttleRef.current = 0;
      setPlayerWorldPosition([rig.position.x, rig.position.y, rig.position.z]);
    }
  });

  return (
    <group ref={rigRef} position={[0, 16.72, 0]}>
      <group ref={yawRef}>
        <group ref={pitchRef}>
          <perspectiveCamera
            ref={cameraRef}
            fov={75}
            near={0.1}
            far={1000}
          />
        </group>
      </group>
    </group>
  );
}
