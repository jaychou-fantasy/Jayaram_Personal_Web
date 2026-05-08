"use client";

import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { useGameStore } from "@/stores/useGameStore";
import { addMouseDelta, initInput } from "@/systems/input";

/**
 * Manages pointer lock lifecycle, cursor style, and routes
 * mouse deltas to the input system.
 */
export default function PointerLockHandler() {
  const { gl } = useThree();
  const setIsPointerLocked = useGameStore((s) => s.setIsPointerLocked);
  const isLockedRef = useRef(false);
  const initializedRef = useRef(false);

  // Init keyboard input once
  if (!initializedRef.current) {
    initializedRef.current = true;
    initInput();
  }

  // Handle click on canvas to request pointer lock
  useEffect(() => {
    const canvas = gl.domElement;

    const onClick = () => {
      if (!isLockedRef.current) {
        canvas.requestPointerLock();
      }
    };

    canvas.addEventListener("click", onClick);
    return () => canvas.removeEventListener("click", onClick);
  }, [gl]);

  // Track pointer lock state changes + cursor style
  useEffect(() => {
    const onLockChange = () => {
      const locked = document.pointerLockElement === gl.domElement;
      isLockedRef.current = locked;
      setIsPointerLocked(locked);

      // Update cursor style
      gl.domElement.style.cursor = locked ? "none" : "pointer";
    };

    document.addEventListener("pointerlockchange", onLockChange);
    return () =>
      document.removeEventListener("pointerlockchange", onLockChange);
  }, [gl, setIsPointerLocked]);

  // Prevent context menu on canvas during gameplay
  useEffect(() => {
    const canvas = gl.domElement;
    const onContextMenu = (e: Event) => e.preventDefault();
    canvas.addEventListener("contextmenu", onContextMenu);
    return () => canvas.removeEventListener("contextmenu", onContextMenu);
  }, [gl]);

  // Route mouse movement deltas to input system when locked
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!isLockedRef.current) return;
      addMouseDelta(e.movementX, e.movementY);
    };

    document.addEventListener("mousemove", onMouseMove);
    return () => document.removeEventListener("mousemove", onMouseMove);
  }, []);

  // Set initial cursor style
  useEffect(() => {
    gl.domElement.style.cursor = "pointer";
  }, [gl]);

  return null;
}
