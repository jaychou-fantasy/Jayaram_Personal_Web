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
