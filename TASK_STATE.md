# TASK_STATE.md

## Phase 1 — Complete

- [x] Next.js 15.5 + React 19 + R3F 9 + Drei 10 + Zustand 5 + Tailwind 4
- [x] R3F Canvas (ACES filmic, soft shadows)
- [x] First-person: WASD, mouse look, pointer lock, jump, sprint
- [x] Spherical gravity (GravityWell registry, tangent-plane walking)
- [x] Head bob, acceleration/deceleration
- [x] Interaction: raycast + F key, module-level registry
- [x] Diegetic UI: 3D labels, crosshair, prompts, controls hint
- [x] Timber Hearth: terrain, 40 trees, river, cave, signpost, spaceship
- [x] Environment: dusk lighting, skydome, starfield, fog
- [x] Zustand stores (future-proofed: suit, fuel, planetId)

### Bug fixes (2026-05-08)

- [x] **ReactCurrentOwner runtime error** — root cause: Next.js 15.5 bundles React 19 internally but R3F v8 depended on `react-reconciler@0.27` (React 18-only). Fixed by upgrading to R3F v9 (drops react-reconciler for use-sync-external-store).
- [x] R3F v9 API migrations: `bufferAttribute` args, `makeDefault` → useThree, Interactable type assertions

### Phase 1 polish (2026-05-11)

**Movement fix — critical bug**
- [x] **WASD locked to world axes** — root cause: `camera.quaternion` returns local quaternion (identity in hierarchy), not world quaternion. Fixed by manually computing `rig.quaternion × yawPivot.quaternion × pitchPivot.quaternion` for world-space forward/right vectors.
- [x] Frame-rate-independent lerp (`1 - exp(-rate × dt)`) for acceleration/deceleration
- [x] Velocity dead zone: `mv.length() < 0.001` → set to zero (prevents floating-point creep)
- [x] Quaternion dead zone: skip slerp when `|qDot| > 0.9999` (prevents micro-wobble)
- [x] **Ground drift** — root cause: gravity-clamp oscillation cycle (gravity pulls down → clamp snaps up → repeat). Fixed by removing gravity accumulation while grounded; clamp-to-surface each frame instead.
- [x] Movement parameters tuned: WALK_SPEED 2.3, ACCELERATION 5.0, DECELERATION 3.2, HEAD_BOB_AMOUNT 0.022, UP_SLERP_SPEED 5.5

**Lighting overhaul**
- [x] SkyDome rewritten with ShaderMaterial: warm amber horizon → deep blue-brown zenith gradient
- [x] SkyDome horizon glow IS the visual sun (orange glow at horizon line). SkyDome is a visual background, not a light source.
- [x] No visible sun mesh — all attempts at separate sun sphere/glow deleted
- [x] Lighting is purely functional: DirectionalLight (key) + HemisphereLight (sky/ground scatter) + AmbientLight (fill)
- [x] Fog: `#3a2210` → `#b89570`, near 28, far 100
- [x] Exposure: 1.0 → 1.25
- [x] HemisphereLight: sky `#ffe0c0` 0.45, ground `#6a5040`
- [x] AmbientLight: `#ffd8b0` 0.08
- [x] SkyDome horizon glow boost: `vec3(0.25, 0.10, 0.0)`, falloff `exp(-abs(h) * 5.0)`

**World polish**
- [x] PlanetTerrain: 4-octave vertex displacement (±1.6 units), height-based vertex colors (valley green → ridge brown)
- [x] GrassPatches: 100 tufts scattered on surface (cone-based stylized grass)
- [x] Rocks: 45 stylized rocks scattered (icosahedron with vertex noise)
- [x] Trees: 40 → 70, random scale/color variation, extra foliage layer
- [x] River: single bezier → 5-point CatmullRom S-curve, width 0.4 → 0.55
- [x] CaveEntrance: box geometries → organic icosahedron rock shapes

## Phase 2 — Next

**Spaceship interior + star map + auto-navigation**

- [ ] Ship interior (cross layout: cockpit, star map, suit, exit hatch)
- [ ] Purple gravity tractor beam (entry/exit)
- [ ] Star map hologram (planet select, hover info)
- [ ] Auto-nav: cinematic flight to selected planet
- [ ] Spacesuit pickup + fuel bar UI
- [ ] Ship fuel pickup (debris pile)

## Phase 3

**Solar system + content**

- [ ] Sun (d=10, dynamic light source)
- [ ] Sandstone Planet (rust, black monoliths)
- [ ] Monolith content (projects, bio, experience)
- [ ] Content data layer

## Phase 4

**Audio + visual polish**

- [ ] Ambient sounds (wind, river, birds)
- [ ] Spacesuit breathing, ship hum
- [ ] Footstep audio hooks
- [ ] Material/lighting/post-processing pass
