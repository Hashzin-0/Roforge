---
name: project-roadmap
description: "The phase-based roadmap the user tracks WaveSurvival's development against (Phase 1 movement foundation + Phase 2 core mechanics done, Phases 4-6 vending/collection done, current work is an unnumbered vending machine 3D overhaul)"
metadata: 
  node_type: memory
  type: project
  originSessionId: f4cec519-754e-4a13-b401-fc0c5fab7456
  modified: 2026-08-13T07:33:17.392Z
---

The user tracks development against a phased roadmap they shared directly (not derivable from code). As of 2026-08-12:

**Phase 1 — movement foundation — fully complete** (shared 2026-08-12; predates all other tracked phases, was missing from this memory until now):
- 1.1 Jump System ✅ (`JumpService`/`JumpController` — server-side jump requests, grounded-state validation, cooldown, anti-spam, JumpPower integration)
- 1.2 JumpPower ✅ (base/max config, Humanoid application, clamping, built with future progression/per-player support in mind — the seam Phase 2.5 later plugged into)
- 1.3 Air Control ✅ (`AirControlController` — air movement/max air speed, fixed momentum loss via a PlatformStand solution + reassertion, verified air velocity)
- 1.4 Ground Detection ✅ (`GroundDetector`/`LandingController` — grounded + landing detection, stress-tested ~9,300 samples, no false landings)
- 1.5 Fall Detection ✅ (`FallDetectorService` — FallArea/backstop, automatic respawn)
- 1.6 Spawn/Respawn ✅ (`SpawnService` — starting spawn, fall respawn, character reset handling, repeat-tested with no stuck states/leaks/errors)
- 1.7 Jump Spam Protection ✅ (server cooldown+grounded+validation; tested 15 requests/0.45s, only 1 accepted)
- 1.8 JumpPower Test ✅ (BaseJumpPower 250 vs Maximum 200, verified clamps correctly at spawn and after jumping)
- 1.9 Character Reset ✅ (tested 3x, no stuck state/leaks/errors)

**Phase 2 — core mechanics — fully complete:**
- 2.1 Biome Framework ✅
- 2.2 Grasslands Graybox ✅
- 2.3 Obstacle Framework ✅
- 2.4 Checkpoints ✅
- 2.5 JumpPower Progression ✅
- 2.6 Summit ✅
- 2.7 Biome Transition ✅ (finished right before Phase 3 started — this is the `BiomeTransitionService` work covered in [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_game_concept|project-game-concept]])

**Phase 3 — "juice"/polish — ordered list as given:**
1. 3.1 Jump VFX ✅ (`JumpVFXController` + `JumpVFXConfig`, listens to Humanoid.StateChanged directly so it's visible for every player, not just local)
2. 3.2 Landing VFX ✅ (`LandingVFXController` + `LandingVFXConfig`, wired to the existing `LandingController.Landed` signal per the user's explicit brief — local-player-only in scope since `LandingController` itself is local-only; small/medium/large intensity from fall speed; `PlayLandingEffect(character, intensity, isPerfect)` hook left for a future Perfect Landing system; dust color changed to green per user request, `EffectDuration`/`ParticleLifetime`/ring timings are the knobs to retune)
3. 3.3 Camera Feedback ✅ (`CameraFeedbackController` + `CameraFeedbackConfig`, local-player-only — camera should never react to someone else's jump/landing)
4. 3.4 Obstacle Feedback ✅ (`ObstacleFeedbackController` + `ObstacleFeedbackConfig`, watches the same Tag/ObstacleState attribute contract `ObstacleService` sets, no direct dependency either direction)
5. 3.5 Jump/Movement Audio ✅ (`AudioController` + `AudioConfig`/`MusicConfig` + `MusicController`)
6. 3.6 Chicken Animation Integration ✅ (`ChickenAnimationController` + `AnimationConfig` + `ProceduralMotionConfig` — two-tier: real AnimationTrack when `AnimationConfig.States[state].AnimationId` is non-empty, else a procedural Motor6D fallback tuned specifically to the chicken rig's wing/foot geometry; Land/Victory/Transition have no procedural motion)
7. 3.7 Summit Celebration ✅ (`SummitCelebrationController` client-side + `SummitCelebrationRelay` server-side bridging `SummitService`'s server-only signal over a RemoteEvent)
8. 3.8 Biome Discovery Feedback — **implementation code-complete, testing not yet done** (as of 2026-08-11, paused because `start_stop_play` is currently broken via MCP — see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_mcp_flakiness|project-mcp-flakiness]]; user is switching to a different chat to continue). The user's brief reframed this away from "launching between islands" toward "natural exploration" — hooks into `BiomeService.BiomeEntered` (fires on real biome-area entry, from either ordinary walking OR a `BiomeTransitionService` launch-pad flight, Phase 2.7 untouched either way), not `BiomeTransitionService` directly. Built: `ReplicatedStorage/Shared/Biomes/BiomeDiscoveryConfig.luau` (per-biome VFX/audio/music overrides, global banner/camera timing, FirstOnly/Every mode), `ServerScriptService/Server/Biomes/BiomeDiscoveryRelay.luau` (dumb BindableEvent→RemoteEvent bridge, mirrors `SummitCelebrationRelay`), `StarterPlayerScripts/Client/Discovery/DiscoveryBannerView.luau` (generic reusable fade-in/hold/fade-out title banner, explicitly designed for reuse by future landmark/secret-area discoveries) + `BiomeDiscoveryFeedbackController.luau` (orchestrates the banner + `CameraFeedbackController:Transition()` + new `AudioController:PlayBiomeDiscovery()` + new `MusicController:SetPlaylistOverride()` for per-biome ambient music, gated by first-discovery-only vs every-entry). Extended (not rewritten): `AudioConfig`/`AudioController` (new `BiomeDiscovery` category, sourced from Creator Store asset 4612374495 "bling_diamond_pickup_3"), `MusicController` (playlist-override hook, reference-equality-gated so it never restarts music on a biome with no override), `AssetPreloader` (preloads the new sound category). Created a new `ReplicatedStorage.Shared.Remotes.BiomeEntered` RemoteEvent directly in Studio (Script Sync can't create plain Instances). Wired into both `Main.legacy.luau` and `Main.local.luau`. All files confirmed synced into Studio via `search_game_tree`/`script_read` (note: `StarterPlayerScripts` resolves in Studio only as `StarterPlayer.StarterPlayerScripts`, not as a bare top-level path). **Remaining**: actually run Play mode (user must start it manually) and verify the discovery flow, first-discovery suppression on repeat entry, biome switching, and no leaked VFX parts.
9. 3.9 Progression Feedback
10. 3.10 Global Juice Controller

**Why this matters**: this is the user's own priority order for feel/polish work — when picking what to build next or scoping a request that could fit multiple items, default to this sequence rather than guessing.

**How to apply**: this list will go stale as items complete — when the user reports a Phase 3 item done or shares an updated roadmap, update the checkmarks here (or ask the user to re-paste it if it's been a while and this looks like it might be stale).

**Vending machine / Shop GUI overhaul — explicitly not finished (2026-08-13)**: Phase 6.4 (Animal Collection Menu) itself is done and tested. Everything since — the 3D prize machine (`PrizeMachineBuilder`), drag-to-rotate camera, 3-crank roll sequence, crank sound, the roll badge, and the SHOP/PETS toggle icons + spinning sunburst backdrops — is an unnumbered polish pass on top of Phase 6.3, not a new roadmap phase. The user said directly: **"we are still gonna tweak some effects and guis with the vending machine and shop gui later"** — treat this area as open/revisitable, not closed out, even though the last several rounds were only small sizing/polish tweaks. Don't assume it's "done" just because requests tapered off; expect more vending-machine/shop-GUI-specific tweak requests in future sessions.
