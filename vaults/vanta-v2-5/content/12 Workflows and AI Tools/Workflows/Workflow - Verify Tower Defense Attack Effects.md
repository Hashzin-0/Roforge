---
tags: [roblox, workflow, tower-defense, combat, status-effects, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Humanoid
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/physics/network-ownership
  - https://create.roblox.com/docs/reference/engine/classes/WorldRoot
  - https://create.roblox.com/docs/reference/engine/datatypes/OverlapParams
---
# Workflow - Verify Tower Defense Attack Effects

## Goal

Make tower damage, splash, slows, and support auras deterministic on the server, then verify their visual feedback and balance inputs. This is a future-use workflow for a later authorized Studio build; it does not make the target's current Version A values measured.

## Tools

- [[Tower Defense Attack Effects and Status Rules]]
- [[Server-Owned Projectile Simulation and Client Presentation]] and [[Workflow - Build and Verify a Server-Owned Projectile]]
- [[Tower Defense Placement and Targeting]] and [[Tower Target Acquisition Cadence and Spatial Query Budgets]]
- [[Toy Room Tower Defense Target]] and [[Toy Room TD Test Matrix]]
- Studio multi-client mode, Server & Clients view, Developer Console, and MicroProfiler
- [[Roblox Playtest and Tuning Run Log Template]] and [[Roblox Target Decision Register Template]]

## Steps

1. **Choose the attack model.** Decide whether each tower resolves instantly, uses travel cosmetics over an instant result, or has a server-owned traveling projectile; define the target snapshot time. **Done when:** each attack has one server-owned resolution point and the target/leak/death-before-impact rule is written.
2. **Specify attack data.** Define tower ID, attack ID, cadence, target mode, damage, projectile/effect type, and any splash/status fields in server configuration. **Done when:** a client cannot choose damage, target count, radius, or status duration. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)
3. **Set splash geometry and eligibility.** Name the center, radius, eligible enemy states, exact aim-point test, target cap/priority, and falloff. **Done when:** boundary, primary-target, overlapping-target, and repeated-callback outcomes are explicit.
4. **Protect one damage application.** Recheck the enemy alive/leaked state, deduplicate by attack/enemy identity, apply damage, and transition defeated state before awarding once. **Done when:** overlapping parts or callbacks cannot damage/reward the same target twice for one configured hit.
5. **Define slow policy.** Choose strongest, refresh, or capped stacking; specify base speed, expiry, minimum speed or stun behavior, and cleanup. **Done when:** applying and removing effects recomputes speed from base state without cumulative drift.
6. **Define aura policy.** Specify eligible tower types, range, owner/team, modified stat, overlap stacking/cap, and events that require recalculation. **Done when:** placing, upgrading, selling, or moving towers into/out of the aura produces the expected server-derived stats.
7. **Add client visuals.** Draw projectiles, splash rings, slow cues, and aura indicators as presentation of server state; do not use client contact events as damage authority. **Done when:** disabling client visuals leaves the server outcome unchanged. [Network ownership](https://create.roblox.com/docs/physics/network-ownership)
8. **Instrument resolution.** Log attack IDs, target IDs, snapshot/impact time, candidate count, damage, status source/expiry, aura sources, and final stats. **Done when:** the run log can explain each effect on one enemy and one tower.
9. **Run edge and stack cases.** Use the TD matrix for splash edges/overlap, target death/leak, effect expiry, aura entry/exit, and simultaneous buffs. **Done when:** each result has a build revision, server state, client visual capture, and measured timing/performance.
10. **Record values and tune.** Compare damage, leak outcome, kill time, wave duration, and valid player choices. **Done when:** changed values are entered in the balance worksheet and decision register, with remaining unrun cases named. [[Workflow - Preflight a Roblox Tower Defense Balance Pass]]

## Quality checks

- Server controls attack schedule, eligible targets, damage, effect duration, aura stats, defeat, rewards, and leaks.
- Splash uses one named center and exact target position check after any broad-phase query.
- Each enemy receives at most the configured number of hits per attack ID.
- Slows derive from base speed and bounded active effects; expiry and removal restore correct state.
- Auras derive from base tower stats and a written stack/cap policy; recalculation does not compound values.
- VFX can be turned off without changing the server outcome.

## Pitfalls

- Treating the projectile's client `Touched` event as proof of a server hit.
- Letting splash hit the same enemy once per body part or once per overlapping callback.
- Applying a slow by multiplying current speed each tick, then losing the base speed on expiry.
- Stacking aura multipliers repeatedly on already-modified stats.
- Allowing a tower's second overlap callback to pay a defeat reward twice.
- Using `WalkSpeed` as a security mechanism for a player character.
- Applying target-specific seed values as if they were tested balance.

## Lessons from tests

**Back:** [[Workflow Index]]
