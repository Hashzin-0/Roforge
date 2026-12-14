---
tags: [roblox, game-systems, tower-defense, combat, status-effects]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Humanoid
  - https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/physics/network-ownership
  - https://create.roblox.com/docs/reference/engine/classes/WorldRoot
  - https://create.roblox.com/docs/reference/engine/datatypes/OverlapParams
---
# Tower Defense Attack Effects and Status Rules

The server owns every tower attack, enemy health change, slow, aura modifier, reward, and leak result. Clients can play impact particles and draw range previews, but they cannot select damage, name the enemy to damage, or advance the wave. This follows Roblox's client-server security guidance: validate client requests and compute shared outcomes on the server. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Choose how an attack resolves

Roblox's hit-detection tutorial distinguishes physically simulated projectiles from instantaneous checks and says to choose based on the gameplay requirements. The distinction is useful for tower attacks too: a visible traveling model can be cosmetic while the server resolves an instant hit, or the server can own a true projectile and impact. [Detect hits](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits)

### Instant attack

At the tower's server attack deadline, select a valid target, recheck its alive/leaked state and range, then apply damage once. The client may draw a beam, bolt, or other fast visual, but the visual is not the hit result.

### Traveling projectile

Give each projectile a server attack ID, source tower, configured damage/effect data, and impact policy. The server owns its travel or sweep and its impact; the client displays a cosmetic copy or effect. Define what happens if the original target dies, leaks, or leaves range before impact. Use a server raycast/sweep for collision where needed; do not use a client-reported `Touched` event as proof. Roblox notes that `Touched` behavior can be influenced by network ownership. [Network ownership](https://create.roblox.com/docs/physics/network-ownership) · [Raycasting](https://create.roblox.com/docs/workspace/raycasting)

Choose among an instant server result with travel cosmetics, server swept queries, and a server-owned physical assembly based on what travel means to play. For collision sampling, launch/impact messages, reconciliation, and cleanup, use [[Server-Owned Projectile Simulation and Client Presentation]] and [[Workflow - Build and Verify a Server-Owned Projectile]].

For a constant-gravity arc, flight-time solution, waypoint target lead, and curved-path cast tolerance, see [[Tower Defense Projectile Arc and Aiming Recipes]] and [[Workflow - Tune a Tower Defense Projectile Arc]].

Resolve the attack once at the chosen snapshot time: launch-time lock, current target at impact, or current eligible enemies around an impact point. These are different game rules. Keep the selected rule in server data and don't apply the same attack again because multiple callbacks or visual parts overlap.

## Define splash before tuning its damage

For a splash attack, specify:

- **Center:** server impact point, locked primary target position, or another named point.
- **Eligible targets:** live enemies only, lane/team filter, and whether the primary target is included.
- **Radius and shape:** exact distance from center to each target's chosen aim point; don't treat broad-phase part bounds as exact range.
- **Target limit:** unlimited or a server-defined maximum, with deterministic priority if capped.
- **Damage policy:** flat damage or an explicit falloff curve; whether the primary hit also receives splash; one hit per enemy per attack ID.
- **Timing:** resolve at projectile impact or instant attack time; no client selects the snapshot.

For a small wave, scan the active enemy registry and exact-check each eligible aim point. At larger counts, a filtered `Workspace:GetPartBoundsInRadius()` query can provide candidates, but it returns parts with bounding boxes overlapping the sphere. Deduplicate parts to their enemy model and exact-check the selected position before damage. `OverlapParams` can include/exclude instances, use collision groups, and cap results; a cap must not silently remove the intended highest-priority target. See [[Tower Target Acquisition Cadence and Spatial Query Budgets]]. [WorldRoot](https://create.roblox.com/docs/reference/engine/classes/WorldRoot) · [OverlapParams](https://create.roblox.com/docs/reference/engine/datatypes/OverlapParams)

Keep the attack ID's processed-target set only for the resolution window. Before applying damage, recheck enemy state. If health reaches zero, mark the enemy defeated and remove it from targeting before granting its reward, so another splash callback cannot pay twice. Keep all server combat updates in a bounded, non-yielding resolution or protect the commit with a lock.

## Make slow duration and stacking explicit

Keep enemy base speed separate from active slow effects. Choose one clear rule, such as:

- **Replace/refresh:** keep one slow slot; reapplication follows a written replace/stronger rule and resets that slot's expiry.
- **Strongest active:** track each source and expiry; apply only the strongest active magnitude.
- **Stack to cap:** combine configured effects by a named formula and cap the total.

These are game-design options, not Roblox defaults. Recompute movement from the base value and active effect set when an effect is added, refreshed, or expires; do not repeatedly multiply the already-slowed speed. For a percent slow:

```text
AppliedSlow = clamp(PolicyResult, 0, MaxSlow)
EffectiveSpeed = max(MinimumMoveSpeed, BaseSpeed * (1 - AppliedSlow))
```

Choose an intentional positive minimum if enemies must keep moving. If a full stop is a designed stun, give it a separate state and expiry. Apply the result to the server-controlled enemy movement source. `Humanoid.WalkSpeed` describes maximum walking speed, but Roblox notes that it is client-replicated and can be changed locally; it is not a security boundary for player movement. [Humanoid](https://create.roblox.com/docs/reference/engine/classes/Humanoid)

When a slow expires, restore the speed derived from base speed and remaining effects. Remove status state on enemy death or leak. Measure route progress from actual movement so First/Last tower targeting and estimated wave duration reflect slows. [[Wave Scheduling and Spawning]] · [[Enemy AI and Pathfinding]]

## Calculate support auras from base stats

Define the aura's server-owned eligible tower types, range, buff field, owner/team rule, refresh rule, stacking policy, and cap. Recompute effective tower stats from base stats plus the currently active aura set whenever a source or recipient is placed, removed, upgraded, sold, changes team, or crosses the aura boundary. Do not repeatedly multiply an already-modified attack interval; that compounds values after repeated refreshes.

For a cadence aura, choose whether it increases attack rate or reduces attack interval and store that choice explicitly. If multiple auras overlap, decide whether the strongest wins, values add, rates multiply, or a cap applies. Revalidate tower state at each scheduled attack. Clients may draw the aura ring and preview, but only the server's derived stats control actual fire time and damage.

Roblox's `Humanoid:TakeDamage()` lowers a Humanoid's Health unless a ForceField protects it. If using Humanoids for enemies, call the method only from the server with a nonnegative server-configured amount and keep the separate enemy-defeated/reward transition authoritative. A custom server health record is also valid if it consistently owns targeting and damage. [Humanoid:TakeDamage](https://create.roblox.com/docs/reference/engine/classes/Humanoid) · [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

The toy room's Block Lobber splash, Bubble Blower slow, and Toy Train aura values are still untested target seeds. Set their radius, damage, slow, cadence bonus, stack policy, and visual effects from the target decision register and measure them in [[Toy Room TD Test Matrix]]. Use [[Workflow - Verify Tower Defense Attack Effects]] before tuning them. No values in this note are balance recommendations.

For target-specific Button Popper, Block Lobber, Bubble Blower, and Toy Train sound cues, event timing, and a proposed rate cap, see [[Toy Room TD Tower Attack Audio Signatures and Layering]]. No tower cue has been authored or tested.

**Back:** [[Game Systems Index]]
