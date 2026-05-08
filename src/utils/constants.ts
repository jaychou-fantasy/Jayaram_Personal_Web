// Planet
export const PLANET_RADIUS = 15;

// Movement
export const WALK_SPEED = 3.5;
export const SPRINT_MULTIPLIER = 1.6; // sprint speed = WALK_SPEED * SPRINT_MULTIPLIER ~ 5.6
export const MOVEMENT_ACCELERATION = 12.0; // how fast you reach full speed
export const MOVEMENT_DECELERATION = 10.0; // how fast you stop
export const GRAVITY_STRENGTH = 12.0;
export const JUMP_VELOCITY = 6.0;
export const EYE_HEIGHT = 1.7;

// Head bob
export const HEAD_BOB_SPEED = 8.0; // bob cycles per second at full speed
export const HEAD_BOB_AMOUNT = 0.04; // vertical amplitude

// Interaction
export const INTERACT_DISTANCE = 3.0;

// Camera / Mouse
export const MOUSE_SENSITIVITY = 0.002;
export const PITCH_LIMIT = Math.PI / 2 - 0.01; // nearly ±90 degrees

// Rig
export const UP_SLERP_SPEED = 8.0; // how fast the rig rotates to match surface normal
