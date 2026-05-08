/**
 * Module-level input state manager.
 * Keyboard and mouse state stored in plain objects,
 * updated by event listeners, read by useFrame loops.
 * No React state involved — avoids 60fps re-renders.
 */

// Keyboard state
const keysDown: Record<string, boolean> = {};

// Mouse delta accumulator (cleared each frame after consumption)
let mouseDX = 0;
let mouseDY = 0;

// One-shot action flags
const actionFlags: Record<string, boolean> = {};

export function initInput() {
  window.addEventListener("keydown", (e) => {
    keysDown[e.code] = true;
  });

  window.addEventListener("keyup", (e) => {
    keysDown[e.code] = false;
  });
}

export function isKeyDown(code: string): boolean {
  return keysDown[code] === true;
}

/** Read once and reset (for one-shot actions like F/interact) */
export function consumeKey(code: string): boolean {
  if (keysDown[code]) {
    keysDown[code] = false;
    return true;
  }
  return false;
}

/** Called by PointerLockHandler on mousemove */
export function addMouseDelta(dx: number, dy: number) {
  mouseDX += dx;
  mouseDY += dy;
}

/** Called by PlayerCamera in useFrame — consumes and resets deltas */
export function consumeMouseDelta(): { dx: number; dy: number } {
  const result = { dx: mouseDX, dy: mouseDY };
  mouseDX = 0;
  mouseDY = 0;
  return result;
}

/** One-shot action flags (e.g., set from pointer lock handler) */
export function setActionFlag(flag: string) {
  actionFlags[flag] = true;
}

export function consumeActionFlag(flag: string): boolean {
  if (actionFlags[flag]) {
    actionFlags[flag] = false;
    return true;
  }
  return false;
}
