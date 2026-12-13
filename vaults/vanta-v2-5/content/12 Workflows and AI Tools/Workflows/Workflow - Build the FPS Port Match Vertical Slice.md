---
tags: [workflow, roblox, fps, shooter, port-map, vertical-slice]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/client-server
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/studio/output
---
# Workflow - Build the FPS Port Match Vertical Slice

## Goal

Build and verify one FPS match slice from menu through deploy, combat, death, results, and return, using a fictional port greybox and explicit server-owned state.

## Tools

- Studio project or recoverable test copy
- Match state machine, weapon and operator catalogs, server-validated selection, weapon, and HUD
- Greybox modules and collision/sightline checklist
- Client/server and multi-client Studio tests
- [[Workflow - Self-Check a Roblox Build]] evidence log

## Steps

1. **Choose the match mode.** Treat “one-shot” as one-pass build scope, not a combat rule. Read [[FPS One-Shot Match Rules and Death Flow]] for a provisional example and [[FPS Port Target Decision Register]] for separate game-design options; Vanta selects rules and Claude implements them. **Done when:** player count, weapon behavior, lives/respawns, round limit, ties, disconnects, and each death/result path are recorded as chosen rules or clearly labeled options before scripts or UI are wired.
2. **Write the integration table.** Define states, server-owned values, valid client requests, and visible screens from menu through return. Use [[FPS Operator Selection and Identity Contract]] to compare cosmetic-only and ability-bearing options with their costs and benefits; neither is selected by this research workflow. **Done when:** every screen has an entry condition, accepted action, rejection case, and exit rule, and operator differences are fully scoped if Vanta selects gameplay abilities.
3. **Build one loadout and one weapon.** Use stable catalog IDs and server-side ownership checks for weapons and operators; validate shots and damage on the server. If the literal one-hit rule is selected, only an accepted server shot may eliminate a life and a duplicate/stale shot cannot create a second result. **Done when:** a valid shot works and forged ammo, target, cadence, weapon ID, or operator ID requests fail without changing authoritative state.
4. **Greybox the port.** Start from the 10 by 10, 16-stud-module hypothesis in [[FPS Port Match Vertical Slice]]. Make three routes, spawn pockets, cover, a center combat area, and port landmarks. **Done when:** both sides can traverse the route and no spawn has an unbroken shot to the opposing spawn.
5. **Measure and adjust the fight.** Record spawn-to-contact timing, route choices, sightline control, and collision failures with the intended player count. **Done when:** every lane has a deliberate risk/reward role and no collision defect blocks the required path.
6. **Wire menu, loadout, and deploy.** Connect weapon and operator catalog selection to server state, expose available/selected/locked/loading/rejected/deploy-ready states, and move the player into the active round once. Apply ability validation only if the target explicitly selects ability-bearing operators. **Done when:** unsupported or stale IDs, ownership failures, phase locks, duplicate deploy requests, and unavailable states are handled visibly and safely.
7. **Wire combat HUD and death.** Replicate health, ammo, objective, minimap rules, and confirmed hit state; clear life-specific state on death/respawn. **Done when:** HUD values agree with the server and no stale camera, tool, animation, or connection survives respawn.
8. **Add presentation and accessibility.** Apply port art, lighting, weapon animation, impact VFX, positional cues, and restrained camera feedback after the greybox passes. **Done when:** all combat states remain legible at target graphics quality with reduced motion enabled.
9. **Run the test matrix.** Test menu/deploy/fight/death/results in solo, client/server, and multi-client modes; check the target device profiles and relevant network delay. **Done when:** each acceptance case has a pass/fail/not-run result, screenshot, and Output interval.
10. **Report scope.** Separate working local Studio results from live or untested behavior. **Done when:** another builder can repeat the exact match path and see unresolved mode, scale, balance, or device assumptions.

## Quality checks

- The server owns round state, shot acceptance, damage, death rules, rewards, and loadout validation.
- The first-person reticle and accepted hit state are visually distinct.
- Operator identity is a stable catalog choice; appearance or abilities follow the explicit target policy and never trust a client-provided role effect.
- Map scale and collision are tested with the real avatar and movement settings.
- Invisible collidable map boundaries have a separately verified raycast policy. `CanQuery = false` alone does not exclude a part from spatial queries when `CanCollide = true`. [BasePart API](https://create.roblox.com/docs/reference/engine/classes/BasePart)
- The main match loop works before the final port art pass.
- UI/audio/camera feedback remains usable with reduced motion and alternate input.

## Pitfalls

- Deciding spawn or score rules after menu and HUD state have been built.
- Reporting client prediction as a confirmed server hit.
- Adding decorative port props before cover, routes, and collision are settled.
- Testing one spawn or one client and assuming both sides and multiplayer are fair.
- Calling a local Studio test a live-server or production-device test.

## Lessons from tests

- **2026-11-01, Test 004 - FPS Port Map Greybox and Theme (v1 2/10 → v3 6/10):** the grid and three routes alone give grey boxes with no port identity. What made it read as a port: ribbed containers in a 4-color palette (there is no `CorrugatedSteel` material), water past a yellow quay edge with bollards, a yellow crane, and painted lines on asphalt. Always capture the **first-person spawn view**: the open apron made a spawn-to-spawn sightline, fixed with a 2-high crossways container stack, but that stack then hid the crane, so check that blockers don't hide the landmark. Use the tested late-afternoon grade from the test note until a port lighting preset exists.
- **Later v6–v9 notes, same Test 004:** part ribs and generated color textures were rejected; real Blender wave geometry and built-in materials were used. The saved v6 corrugation uses a `1.15`-stud pitch and `0.24`-stud depth, but exact profile vertices are absent; see [[FPS Port Kit Geometry Recipes]] for the separately labeled reconstruction proposal. v9 adds boundary, spawn, pathfinding, and overlap checks, but has no score or character playtest. Keep the earlier v3 `6/10` score (Vanta: `4/10`) attached to v3 only.
- **Boundary ray query caveat:** Test 004 v9 records `CanCollide = true` with `CanQuery = false` and assumes shots/camera ignore the invisible walls. Current Roblox docs say `CanQuery` filtering only takes effect when `CanCollide = false`; see the [BasePart API](https://create.roblox.com/docs/reference/engine/classes/BasePart). Choose and verify the ray policy separately from player blocking before accepting that result.

**Back:** [[Workflow Index]]
