---
name: dimensions-stencil-holes
description: "ViewportStencil uses beyond the Warden crawl (2026-10-14): shared FPS/StencilHoles helper, Rise-mob graves in MobSpawnFX, Deep Dark sculk windows (DeepDarkService + DeepDarkCracks); tuned looks, budgets, how to preview"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-14T22:30:32.263Z
---

User (2026-10-14): "go ahead and try to incorporate any cool usage of the viewport stencil and tell me what you did with it". The only mask mesh is the crack (BossModels.Crack / BossIntroConfig.CrackMeshId), so every use is crack-shaped. I skipped burying the Warden on death because a boss already falls and then SHATTERS (MobFX.onDied, DEATH_HOLD); burial would replace that kill payoff.

**StarterPlayerScripts/FPS/StencilHoles** (shared helper; BossEmergence keeps its own older copy):
- API: Open(frame, size, look), SetOpen(k), Add(part), Mirror(parts, darken), Place(frames), Solve(root, motors, out), Close, Count, FloorAround.

**Graves (FPS/MobSpawnFX Rise style: Zombie, Husk, Skeleton, Creeper)**
- What it does: the rising mob's buried body shows down in a dug-earth hole.
- Limits: at most 3 at once (`GRAVE_MAX`), within 200 studs (`GRAVE_RANGE`; was 80, and none ever showed because mob spawns sit about 100 studs from player spawns), off on Low graphics, flat floor only. Studio prints "[MobSpawnFX] no grave: <reason>" once per reason.
- Size: Radius × 4, clamped to 6–12.
- Timing: it opens by t=0.12 and shuts from 0.95 to 1.2 (style clock, × SLOW 1.4).
- SpawnState gained Motors.
- Tuned look: Wall (122,88,60), Ambient (205,185,165), Light (230,210,180). Anything darker reads as a black blot.

**Deep Dark windows**
- Server, ServerScriptService/Combat/DeepDarkService (in the Bootstrap guarded list):
  - Opens when a wave goes Active and contains a boss whose SlimeConfig.Goop Style is Sculk: 3 per arena, 8 max, 18 studs, near the spawn points, nudged 14 studs inward, flat-floor checked.
  - Publishes `ReplicatedStorage.Combat.DeepDark`: CFrameValues with a Size attribute, plus a Closing server-time attribute on the folder.
  - Closes when that boss registers or the wave leaves Active.
  - Studio switch: `ServerScriptService:SetAttribute("DevDeepDark", true)`; the next boss to spawn shuts them.
- Client, FPS/DeepDarkCracks (started in FPS/Init.client):
  - Inside: sculk floor blocks, cyan Neon veins, 3 sensors with swaying tendrils, and 7 rising souls.
  - Heartbeat: the Warden's heartbeat sound (8907104314) loops, and its PlaybackLoudness drives the pulse, the PointLight and the motes.
  - Opens with the Grind sound; slams shut with SlamBoth.
  - Tuned look: Wall (44,92,140), Ambient (185,205,235), Light (110,235,255).

**Edit preview recipe**
- RigPool parents its SurfaceGui to `Players.LocalPlayer:WaitForChild("PlayerGui")`, so fake LocalPlayer.WaitForChild to return StarterGui.
- Tune lighting live through the SurfaceGui's ViewportFrame (Ambient, LightColor) and the model's PrimaryPart colour.
- Clean up afterwards: the ViewportStencils folder and the pooled SurfaceGuis in StarterGui.

The Deep Dark windows haven't been play-tested. The user saw the graves working (below).

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_boss_cutscene|dimensions-boss-cutscene]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_slimes|dimensions-slimes]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_mob_spawn_in|dimensions-mob-spawn-in]].

2026-10-14: the user saw the graves working and said "looks cool, make the zombies come out the grave slower". The Rise style now crawls out.
- Arms (the Shoulder motors via RISE_REACH: Zombie/Husk 75°, Skeleton 150°, Creeper none) are up out of the dirt first, clawing.
- RISE_HEAVES: 0.32 → 0.62 → a slip back to 0.55 → 1, with a thud and a dust puff per heave and a groan on the last.
- Out by RISE_OUT 2.2 (own clock, ×SLOW 1.4 ≈ 3.1 s real); the grave closes by RISE_END 2.6.
- The server holds the mob still meanwhile: MobSpawner stamps RisingUntil = SpawnedAt + RISE_HOLD (3.1 s) and MobAI skips thinking until then. Without it the body slid off underground. Keep RISE_OUT × SLOW and RISE_HOLD together.
- The arm angles are guessed and not yet seen in Play.
- Later the same day: "make the zombies look like they are crawling out too". The rise is now a hand-over-hand crawl.
  - RISE_HEAVES: R, L, a slip, R, L (knee over), each hauled by Side; armAt reaches up ARM_LIFT before its heave, slams down, then drags back.
  - Body: lies forward RISE_LEAN 50° over the rim, starts RISE_BACK 1.6 studs back (+Z) and crawls forward, rolls toward the hauling hand, and stands from RISE_STAND_AT 2.1.
  - RISE_ARMS rest: Zombie/Husk 0, Skeleton 80.
  - Timing: RISE_OUT 2.5, RISE_END 2.9, GRAVE_SHUT 2.55, MobSpawner RISE_HOLD 3.5.
  - The timeline was sampled numerically in Edit; not seen in Play.
