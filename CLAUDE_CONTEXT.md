# CLAUDE_CONTEXT.md

## Project

Outer Wilds-themed 3D immersive portfolio. Single-page first-person exploration game where the player walks on a small planet (Timber Hearth), interacts with objects, and will eventually fly a spaceship between planets.

**Workflow rule**: Before coding, analyze whether current architecture supports future expansion. If implementation blocks future systems, refactor architecture first — do not stack features on a broken foundation.

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 15.5 (App Router) |
| UI | React 18.3 |
| 3D | Three.js 0.170, @react-three/fiber 8.18, @react-three/drei 9.122 |
| State | Zustand 5 (for UI-observed state only) |
| Styling | Tailwind CSS 4 (via @tailwindcss/postcss) |
| Language | TypeScript 5.7, strict mode |

**Config**: `next.config.ts` marks `three`, `@react-three/fiber`, `@react-three/drei` as `serverExternalPackages` (browser APIs). R3F Canvas loaded via `next/dynamic` with `ssr: false` in `CanvasWrapper.tsx`.

## Architecture

### Component Tree

```
RootLayout (server)
  Page (server)
    CanvasWrapper (client, dynamic ssr:false)
      GameCanvas → <Canvas> R3F
        Scene
          ├── SkyDome / StarField / SunLight / fog
          ├── TimberHearthScene
          │     ├── PlanetTerrain
          │     ├── Trees (SurfaceScatter → 40 TreeInstances)
          │     ├── River / CaveEntrance
          │     ├── Signpost (Interactable)
          │     ├── WoodenSpaceship (Interactable)
          │     └── GravityWell
          ├── CharacterController (rig → yaw → pitch → camera)
          ├── PointerLockHandler
          ├── InteractionSystem
          ├── DiegeticPrompt
          └── InteractionHandler (inline)
  UIOverlay (client, outside Canvas)
    ├── Crosshair
    ├── InteractionPrompt
    └── ControlsHint
```

### Data Flow

**Movement**: `input.ts` (module-level keys+deltas) → `CharacterController.useFrame` reads + applies physics → throttled sync to `useGameStore`

**Interaction**: `Interactable` registers Object3D in `interactionRegistry` → `InteractionSystem.useFrame` raycaster → `useInteractionStore.hoveredTarget` → `InteractionHandler` consumes F key → calls `onInteract()` callback

**Gravity**: `GravityWell` registers in `gravityRegistry` → `CharacterController` queries nearest well → `gravity.ts` pure functions compute normal/gravity/clamp → applied to rig position+rotation

### Key Architectural Decisions

1. **60fps state in module-level refs, not React state**: `input.ts`, `gravityRegistry.ts`, `interactionRegistry.ts` all use module-level Maps/objects. Zustand only for UI-observed state (hover, lock, position at 10Hz).

2. **Player Rig hierarchy**: `rig` (position + gravity quaternion) → `yawPivot` (mouse X) → `pitchPivot` (mouse Y, clamped) → camera. This isolates gravity alignment from mouse look.

3. **Interactable HOC pattern**: `Interactable` wraps a `<group>` and registers it via `cloneElement(children, { ref })`. The interaction system walks parent chain via `userData.interactableId`.

4. **Declarative gravity wells**: `GravityWell` component registers/unregisters in `gravityRegistry` on mount/unmount. `CharacterController` queries nearest each frame — multi-planet ready.

5. **Pure-function gravity**: `gravity.ts` is fully stateless — takes parameters, returns results. Reusable for spaceship flight, thrown objects, etc.

### Systems API

- **gravity.ts** — `getSurfaceNormal()`, `getGravityDirection()`, `clampToSurface()`, `isAboveSurface()`, `applyGravity()`, `getSurfaceAlignment()`
- **gravityRegistry.ts** — `registerGravityWell()`, `unregisterGravityWell()`, `getNearestGravityWell()`
- **input.ts** — `initInput()`, `isKeyDown()`, `consumeKey()`, `addMouseDelta()`, `consumeMouseDelta()`
- **interactionRegistry.ts** — `registerInteractable()`, `unregisterInteractable()`, `getInteractable()`, `getAllInteractableObjects()`, `findInteractableByObject()`

### Zustand Stores

- **useGameStore** — `phase`, `isPointerLocked`, `playerWorldPosition` (10Hz), `playerPlanetId`, `isWearingSuit`, `fuel`
- **useInteractionStore** — `hoveredTarget` (`{id, position, label}` | null), `isInteracting`

## Key Constants

| Constant | Value | Notes |
|----------|-------|-------|
| `PLANET_RADIUS` | 15 | Circumference ~94.2, ~27s to walk around |
| `WALK_SPEED` / sprint | 3.5 / 5.6 | units/sec |
| `GRAVITY_STRENGTH` | 12.0 | units/sec² |
| `JUMP_VELOCITY` | 6.0 | units/sec along surface normal |
| `EYE_HEIGHT` | 1.7 | Above surface |
| `INTERACT_DISTANCE` | 3.0 | Raycaster max hit distance |
| `MOUSE_SENSITIVITY` | 0.002 | Radians per pixel |

## Conventions

- All 3D components are `"use client"`
- Module-level state for per-frame data (no React overhead)
- `useRef` for physics state, not `useState`
- `useMemo` for geometries (avoids recreation)
- Warm earth-tone color palette (`#7a9c4a`, `#8b7355`, `#d4c0a0`)
- Fog/sky/directional light all use warm browns/ambers for dusk feel
- Player spawns at `[0, 16.72, 0]` (north pole of planet, eye height above surface)
