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
  getSurfaceNormal,
  getGravityDirection,
  clampToSurface,
  isAboveSurface,
  applyGravity,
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
    const surfaceNormal = getSurfaceNormal(rig.position, planetCenter);
    const gravityDir = getGravityDirection(rig.position, planetCenter);

    // --- Mouse Look ---
    const { dx, dy } = consumeMouseDelta();
    yawRef.current.rotation.y -= dx * MOUSE_SENSITIVITY;
    pitchRef.current.rotation.x -= dy * MOUSE_SENSITIVITY;
    pitchRef.current.rotation.x = Math.max(
      -PITCH_LIMIT,
      Math.min(PITCH_LIMIT, pitchRef.current.rotation.x)
    );

    // --- Movement Input ---
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
    forward.projectOnPlane(surfaceNormal).normalize();
    right.projectOnPlane(surfaceNormal).normalize();

    const rawInput = new THREE.Vector3(0, 0, 0);
    if (isKeyDown("KeyW")) rawInput.add(forward);
    if (isKeyDown("KeyS")) rawInput.sub(forward);
    if (isKeyDown("KeyD")) rawInput.add(right);
    if (isKeyDown("KeyA")) rawInput.sub(right);

    const hasInput = rawInput.length() > 0;
    if (hasInput) rawInput.normalize();

    const sprinting = isKeyDown("ShiftLeft") || isKeyDown("ShiftRight");
    const maxSpeed = sprinting ? WALK_SPEED * SPRINT_MULTIPLIER : WALK_SPEED;

    // --- Acceleration / Deceleration ---
    const mv = moveVelocity.current;
    const targetVelocity = rawInput.clone().multiplyScalar(maxSpeed);

    if (hasInput) {
      // Lerp toward target
      mv.lerp(targetVelocity, MOVEMENT_ACCELERATION * dt);
    } else {
      // Decelerate toward zero
      mv.lerp(new THREE.Vector3(0, 0, 0), MOVEMENT_DECELERATION * dt);
    }

    rig.position.addScaledVector(mv, dt);

    // --- Gravity ---
    const vv = verticalVelocity.current;
    applyGravity(vv, gravityDir, GRAVITY_STRENGTH, dt);
    rig.position.addScaledVector(vv, dt);

    // --- Ground Clamping ---
    wasGroundedRef.current = isGroundedRef.current;

    if (!isAboveSurface(rig.position, planetCenter, planetRadius, EYE_HEIGHT)) {
      rig.position.copy(
        clampToSurface(rig.position, planetCenter, planetRadius, EYE_HEIGHT)
      );
      const velAlongNormal = vv.dot(surfaceNormal);
      if (velAlongNormal < 0) {
        vv.addScaledVector(surfaceNormal, -velAlongNormal);
      }
      isGroundedRef.current = true;
    } else {
      isGroundedRef.current = false;
    }

    // --- Jump ---
    if (isKeyDown("Space") && isGroundedRef.current) {
      vv.addScaledVector(surfaceNormal, JUMP_VELOCITY);
      isGroundedRef.current = false;
    }

    // --- Rig Rotation (align to surface normal) ---
    const targetAlignment = getSurfaceAlignment(surfaceNormal);
    rig.quaternion.slerp(targetAlignment, UP_SLERP_SPEED * dt);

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
