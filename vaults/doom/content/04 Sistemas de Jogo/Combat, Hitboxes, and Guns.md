---
tags: [roblox, game-systems, combat, weapons]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits
  - https://create.roblox.com/docs/physics/network-ownership
---
# Combat, Hitboxes, and Guns

Use the client for responsive input, camera aim, muzzle flash, and provisional hit feedback. Keep ammo, cooldowns, reload state, valid targets, damage, and kill credit on the server. A hit report is evidence to validate, not an instruction to damage a player. [Secure the client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Hitscan gun flow

1. Client reads aim and sends a fire request with the shot origin and claimed ray result.
2. Server checks the equipped weapon, alive/action state, ammo, fire interval, and that the origin is near the character.
3. Server verifies the reported hit is close to the server-observed target and performs a raycast against static obstructions so the player cannot shoot through walls.
4. Server computes damage and applies it only to a valid enemy. Replicate an accepted impact result for other clients.

Roblox's security guide gives this origin/hit/obstruction validation pattern and calls out weapon rate, ammo, team, alive, and reload checks. Allow a measured latency tolerance; do not accept an unlimited offset. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

`Workspace:Raycast(origin, direction, params)` returns a `RaycastResult` when it hits eligible geometry. Use `RaycastParams` to filter out the shooter's character and choose collision behavior deliberately. For melee, define a server-validated active window and query a bounded region or swept volume; avoid using a client-owned `Touched` event as proof of a hit. [Raycasting](https://create.roblox.com/docs/workspace/raycasting) · [Network ownership](https://create.roblox.com/docs/physics/network-ownership)

## Hitbox choices

- **Raycast:** precise single-line hitscan weapons.
- **Sphere/box overlap:** broad melee swings and explosions; filter teams and already-hit targets.
- **Swept hitbox:** fast melee movement where a single overlap can tunnel past a target; sample or sweep between previous and current transforms.

The last two are implementation patterns; tune shape and timing for the weapon and confirm the final damage decision on the server. See [[Tools, Abilities, and Cooldowns]] and [[Workflow - Build a Server-Validated Hitscan Weapon]].

**Back:** [[Game Systems Index]]
