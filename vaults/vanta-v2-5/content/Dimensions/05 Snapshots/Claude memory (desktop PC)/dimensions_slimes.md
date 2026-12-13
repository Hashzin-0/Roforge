---
name: dimensions-slimes
description: "Dimensions slime split + slowing goop (2026-10-10) — SlimeConfig/SlimeService/SlimeGoopFX, the Small Slime row, row-level Scale in MobSpecials.Dress, GoopWalkSpeedMultiplier"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-14T22:09:53.376Z
---

The user asked (2026-10-10) that a killed big Slime splits into smaller slimes, and that slimes leave green goop that slows you a little and then disappears.

- **Numbers:** `ReplicatedStorage/Combat/SlimeConfig`. Slime splits into 2-3 "Small Slime". Goop is a trail puddle every 13 studs plus a death splat. Slow is x0.7. Life is 5 s (trail) / 8 s (death), with a 1.2 s dry-up.
- **Small Slime:** a MobDefinitions row with `Model="Slime"`, `Scale=0.5`, SpawnWeight 0 (no wave plans it) and HP 18. It is hidden in BestiaryConfig and has a MobFX palette entry.
- **Row-level `Scale`:** `MobSpecials.Dress` applies `Scale` without needing a Special table, and also scales the `PackScale` attribute so MobAnimator's hop matches. I avoided Special because StatsService counts Special kills and MobHealthBars tags them.
- **Server:** `ServerScriptService/Combat/SlimeService` is started by the Combat Bootstrap's guarded list.
  - It splits synchronously inside OnMobDied, before WaveManager's deferred completion check.
  - It bumps the `ReplicatedStorage.WaveHUD` TotalMobs attribute, so the HUD bar (1 − remaining/total) doesn't jump backwards.
  - It drops puddles via the `Combat.SlimeRemotes.Goop` remote and tracks who stands in wet goop, setting the Player attribute `GoopWalkSpeedMultiplier`.
- **Slow:** `Controls/Modules/Server/Action_Handler` Walk_Speed_For multiplies in `GoopWalkSpeedMultiplier`. It re-asserts WalkSpeed every Heartbeat, and the server owns WalkSpeed.
- **Client:** `StarterPlayerScripts/FPS/SlimeGoopFX` (guarded start in FPS/Init.client) draws flat studded slime bricks (0.56-stud cells with the MobFX stud tile texture, rows merged into one part per run). They splat in with back-out easing, then shrink and fade.
- **Verification:** compile checks and a config harness passed in Edit (2026-10-10), and the goop look was previewed with a screenshot. The user hasn't reacted to it yet, and it hasn't been play-tested in a real run.

- **Warden sculk goop (2026-10-14).** The user asked for "navy blue goop like in the actual minecraft when he walks, and when he screams make some of that sludge come out". The goop system now has styles.
  - **SlimeConfig:** `Styles` holds Slime and Sculk. Sculk is navy bricks, 0.66-stud cells, with cyan Neon flecks (GlowChance 0.12) and a splat sound (Penguins Flop 9117283124).
  - **The Warden's entry** in SlimeConfig.Goop: footprints every 5 studs, alternating 2 studs to each side, radius 1.9, life 9. No trail for 6 s after spawn (`TrailAfterSpawn`). Death pool radius 5.5, life 14. Scream bursts at 0.3 s (10 globs) and 1.8 s (7), reach 5–17, radius 2–3.2, flight 0.45–0.8 s.
  - **SlimeService:** watches MobAggroSeq on Scream sources (OnMobRegistered) and runs `fling()`. Puddles have WetFrom, so a glob only slows once it lands. The remote gained (style, flight, head part, from position).
  - **SlimeGoopFX:** a style-aware splatAt, glow flecks, and `throw()` globs arcing from the client's posed head mouth, which splat with a sound on landing. `SlimeGoopFX.Splat(pos, radius, life, style)` makes local-only splats; BossEmergence uses it for the Warden's handprints on each climb slam and footprints on its stand steps.
  - **MaxPuddles** raised from 48 to 64.
  - **Slowing:** the sculk slows players exactly like slime goop (x0.7).
  - **Testing:** Edit-previewed with a fake clock (a frozen fake clock leaves splats at their 0.25 start scale; advance it). Not play-tested.

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_cube_mob_pipeline|dimensions-cube-mob-pipeline]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_dopamine_layer|dimensions-dopamine-layer]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_bright_vibrant|feedback-bright-vibrant]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_boss_cutscene|dimensions-boss-cutscene]].

**Boss remains (2026-10-16).**
- The user said: "whenever the warden dies ... he should leave behind the goop that he spawns in ... where you can see stud blocks". That means the navy Sculk goop, not the emergence crack.
- The old 5.5-stud death splat sat under the Mutant's 20+ stud corpse and was invisible.
- New: `SlimeConfig.Goop[...].Remains`, with SlimeService `remains()`:
  - 10 kept splats (8-stud middle) spread 15 studs round a centre 10 studs ahead of the root (the Mutant topples about 12 studs forward). They start 0.8 s after death and spread over 1.4 s.
  - Life 75 s, sticky only for the first 12 s.
- `drop()` gained `wetFor` and `keep`, and the remote gained a 9th arg, `keep`. In SlimeGoopFX, kept splats live up to 120 s (others are capped at 30), are never evicted by MaxPuddles, and the big middle one plays the wet Splat sound.
- Checked in Edit with a fake-clock SlimeGoopFX on a posed Mutant corpse. Seen in Play 2026-10-16: a big navy studded pool with cyan flecks appears where the Mutant falls.
- A Studio restart reverted SlimeService and SlimeGoopFX (Studio's copies won). The patch scripts are kept in the session scratchpad. After any restart or resync, grep for the newest markers.

