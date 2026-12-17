---
name: dimensions-mob-spawn-in
description: Dimensions mob spawn-in animations (2026-10-11): SpawnedAt server stamp + FPS/MobSpawnFX style registry, themed per mob (Rise/Teleport/Flame/Web/Bounce/Charge/Glitch/Drop), layered in MobAnimator
metadata:
  type: project
---

The user asked for a spawn-in animation for mobs, built with the animation skill (roblox-animation-vfx: warning, contact, peak, fade).

- **Server:** `MobSpawner` stamps `SpawnedAt` (Workspace:GetServerTimeNow()) on each new mob. `SpawnOptions.NoSpawnFX` opts out; SlimeService uses it for split children, which hop out of the body instead.
- **Client:** `StarterPlayerScripts/FPS/MobSpawnFX`, about 0.72 s in total.
  - Skipped if SpawnedAt is older than 1.5 s, for bosses, and beyond 200 studs.
  - **Begin** hides the parts (LocalTransparencyModifier 1) and starts the ground FX.
  - **Pose** layers onto MobAnimator's `out` transforms: the Root falls from height x1.6 (accelerating) with a quarter turn, then a landing squash. Limbs fly in from outward (C0 direction, converted into the joint frame) with back-out easing, staggered 35 ms.
  - **Ground FX:** a ring of studded blocks in the mob's palette (MobFX.Colors, newly exported) erupts with a sweep; a neon column and a PointLight swell to the landing.
  - **Landing:** a stud/pixel particle burst and a pitched-up KillFX Impact thud, 3D and throttled to one per 0.12 s.
- **MobAnimator:** requires MobSpawnFX under pcall. `rig.Spawn` forces full-rate posing, and Finish resets the transparency on end or death.
- **Zombie "Rise" style** (the user asked for it 2026-10-11: "the zombie should come out the ground"). RISE_MODELS = Zombie and Husk models.
  - Starts 1.05 body-heights under the floor; climbs out with a soft overshoot, a wobble roll, and a 22° forward lean (Transform -X tips toward the face, verified).
  - Studded dirt blocks pop up, tremble, then get kicked out and tumble; brown dust streams up.
  - Sounds: a crack (Impact pitched 0.7) and the zombie's own Voice/Aggro groan (574998623).
- **Verification (2026-10-11):** tested LIVE in the user's Play session. The server cloned real Zombies into workspace.__SpawnTests (untagged, so no AI), and the client ran an inline copy of the module in a loop.
  - Measured: drop heights, fade, landing squash, ring and dirt heights, burst count, lean direction.
  - Found and fixed: ring blocks barely protruding, limb reach too big, dirt mound too low.
  - screen_capture in Play showed NO 3D that day, so it was verified with numbers. Later Play captures did show 3D whenever Studio's window wasn't covered.
  - The real module file compiled clean in Edit on 2026-10-11, and the user approved all the entrances ("everything looks good").

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_cube_mob_pipeline|dimensions-cube-mob-pipeline]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_slimes|dimensions-slimes]].

**Themed per mob (2026-10-11, the user picked "themed per mob").** MobSpawnFX is a STYLES registry keyed by MobDefinitions Model (BY_MODEL); `MobSpawnFX.StyleFor(mobType)`.
- Rise: Zombie and Husk (Dirt), Skeleton (Bone), Creeper/Boomer (Grass, no groan).
- Teleport: Enderman. Flame: Blaze. Web: Spider.
- Bounce: Slime (slime splash), Friendly Verity (confetti).
- Charge: Chicken Jockey (from +Z = behind).
- Glitch: Verity and Scary Verity.
- Drop is the default for anything else.

All styles were live-tested in Play via the hot-swap (localhost server, then server HttpGet into a StringValue, then a client-created ModuleScript): no errors, and the motion was measured per mob. The test MobType must be the definition id (Boomer, not Creeper).
- **Longer and more noticeable (2026-10-11, at the user's request):** every timeline plays SLOW=1.4x slower (every() and Pose divide real time by SLOW). A shared layer (playShared) is added to every style: a ground glow decal (the claim-halo glow image), a neon beacon column, rising sparkles, and a studded neon shockwave ring at the style's Impact time, all coloured by style.Theme. Previewed in Edit with a fake os.clock shim (in Edit, Transforms don't pose the rigs, but the ground FX all show).
- **Voice lines (2026-10-11):** the user adds their own recordings as Sound instances dropped in ServerScriptService (clients can't see that service, so code uses the SoundId directly; leave the instances where they are). MobSpawnFX's SPAWN_LINES maps a mob type to a line spoken from its body in place of its Voice/Aggro sound: Verity says "Hello, I'm Verity" (105657053308781) at the Glitch snap, with a 4 s gap so a batch of Veritys doesn't overlap. UISfx "ZombiesComing" (103242308033906) is played by WaveHUDController when a run's opening countdown (StateReason "run starting", used by both START WAVE 1 and CONTINUE) turns into its first wave. Sounds don't play in Edit, so loudness can't be measured there.
