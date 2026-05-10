// Planet
export const PLANET_RADIUS = 15;

// Movement — tuned for Outer Wilds deliberate, weighty feel
export const WALK_SPEED = 2.3;
export const SPRINT_MULTIPLIER = 1.5; // sprint speed = WALK_SPEED * SPRINT_MULTIPLIER ~ 3.45
export const MOVEMENT_ACCELERATION = 5.0; // gradual ramp-up to full speed
export const MOVEMENT_DECELERATION = 3.2; // slow decay → subtle momentum after releasing keys
export const GRAVITY_STRENGTH = 12.0;
export const JUMP_VELOCITY = 5.5;
export const EYE_HEIGHT = 1.7;

// Head bob — subtle, low-frequency
export const HEAD_BOB_SPEED = 5.5;
export const HEAD_BOB_AMOUNT = 0.022;

// Interaction
export const INTERACT_DISTANCE = 3.0;

// Camera / Mouse
export const MOUSE_SENSITIVITY = 0.002;
export const PITCH_LIMIT = Math.PI / 2 - 0.01; // nearly ±90 degrees

// Rig — gentler surface-alignment rotation
export const UP_SLERP_SPEED = 5.5;
