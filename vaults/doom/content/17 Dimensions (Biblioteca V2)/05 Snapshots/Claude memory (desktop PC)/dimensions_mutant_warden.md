---
name: dimensions-mutant-warden
description: "Warden boss phase 2 (2026-10-15): bursts out as the Mutant Warden (gorilla Warden, 4 horns, bone ribs) - mcpack lib/mobs_mutant.js, ServerStorage.MobPack template, Combat/BossTransform body swap on the same root, MobPoses Mutant + bruteMorph, FPS/BossTransformFX; Edit-verified, not play-tested"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-16T19:52:05.013Z
---

User (2026-10-15) sent 3 screenshots of a "warden on steroids" (Minecraft mutant-Warden style) and asked: "create this model ... i want him to turn to this on phase 2".

**Model** (cube pipeline, [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_cube_mob_pipeline|dimensions-cube-mob-pipeline]]):
- `mcpack/lib/mobs_mutant.js` (registered in mobs.js).
  - 24 boxes at scale 0.38. HRP 18x24x12 px (narrower than the body, so it paths like the Warden).
  - Painted procedurally in the Warden's palette sampled from its skin. The tendrils are the Warden's own tendril texture, scaled 1.5x.
- 2026-10-15 reshape (the user: "a little chunky ... ribs pop out more, legs a bit more skinny, torso is like a v taper"):
  - The torso is stepped: Body (the chest, 27 px wide), Ribcage (19), Waist (13). Ribcage and Waist are rigid-jointed to Body.
  - Legs are 6 px wide at x ±4.5.
  - The ribs are long forward-jutting blocks (tips at z -12 to -14.5, turned 16-22° inward like fingers) with joint pivots at their roots.
  - The heart is painted on the Ribcage's front. Confirmed against the user's front and 3/4 references.
- 2026-10-15, after the user's first play test ("in the middle its empty ... dark neon heart", "polish up his animation big time"):
  - **Heart:** `mcpack/out/MutantHeart.luau` adds a 3D Neon pixel heart: 8 pieces, a Motor6D "Heart" off Body, HeartLight and HeartSouls. **Re-run it after every McBuilder rebuild of the template.**
  - The forearms reach y = 0 again.
  - **Animation** (MobPoses Mutant, rewritten):
    - A lateral-sequence knuckle-walk built on `limbCycle` (stance 0.6).
    - **Planted-fist IK** in `plantElbow`: the elbow bends the natural way (+rx, forearm forward). It aims at the fist's lowest corner, but only 70% of the way, or the solve feeds back on itself.
    - Leg-drop: the body rides at the planted leg's cos.
    - Slam with `slamCurve` (rear, hang, strike, hold, push back), lean +6 at impact (more crunch drops the shoulders, so the forearms fold flat).
    - Roar: rear-up, then 4 ground-pounds (`MobPoses.MutantPounds`), a last rear-up, then a thud (`MutantThudAt`).
    - Idle life: breathing, sway, fist fidgets, snorts, turn-shuffle. Face-down death.
    - Heartbeat is `MobPoses.HeartBeat` on Input.spin (SpinRate's Mutant entry is the heart rate).
  - **Effects:** `FPS/MutantFX` (MobAnimator `RIG_FX`: Attach/Step/Detach) pulses the heart and plays the floor cracks (ring, chunks, dust, thud, camera shove) on the slam, pounds and thud.
  - The Transform row's `AttackWindup` is 0.72.
- 2026-10-16 SFX ("add sfx for evertything btw, impact and stuff"):
  - New Pro Sound Effects ids are in `BossIntroConfig.Sounds` (MutantSteps x4 dinosaur thumps, MutantGrunt, MutantSwish, MutantSlam, MutantThud, MutantFall, MutantHeart, BoneCracks x2, Twist (Celery Break), RockScrape). All checked to load and RMS-measured against SlamBoth/RoarBoom/Step43; effective loudness for big hits is about 0.45.
  - **MutantFX** plays:
    - a step on every quarter-stride (fists at full volume, feet at 60%, from MobPoses' lateral sequence) plus shuffle steps;
    - the heartbeat on each beat (within 55 studs);
    - grunt, then whoosh, then impact (Slam/Pound/Thud/Fall kinds, sounded once per event);
    - the death fall at `MobPoses.MutantFallAt`.
  - **BossTransformFX** adds twists (TWISTS), bone cracks (every other crack of light), rock scrapes (every third sculk block), a tear on the burst, and debris after it.
  - All timings verified with a fake-Sound recording harness.
  - **Gotcha:** when filtering luau-analyze noise, don't drop "Unknown global" wholesale; it hid a real use-before-declare of `sounds`.
- Part names keep "Head" and "Body", because BossRoarFX finds them. The jaw is "HeadJaw", so it counts for headshots.
- Texture pages are in `out/assets.json` "MutantWarden" and in the row's `Transform.Textures`, which clients preload.
- The template is `ServerStorage.MobPack["Mutant Warden"]`. It is NOT in Mobs, so it can't enter the spawn pool. **It lives only in the place file: the user must save.**

**Swap** (`ServerScriptService/Combat/BossTransform`):
- Trigger: the Warden row's `Transform` table, with `Phase = 2`, which is BossPhase 2, the 60% escalation.
- MobAI.updatePhases calls `Begin`, which skips that phase's Announce. The heartbeat calls `Step` while `record.Transforming`.
- DamageService makes the boss immune while it changes.
- At SwapAt (2.6 s), the new body goes onto the SAME root: the record, health and sounds carry over, and the root is resized and lifted to the new HipHeight.
- The hitbox, aim point, `record.Stats` (a cloned row plus `Transform.Stats`, so the boss bar shows "Mutant Warden"), the damage multiplier (x1.25) and AnimRig/PackScale all change. AnimRig is set LAST.
- The roar is a MobAggroSeq bump. The boss is released after RoarFor (4.1 s).

**Client:**
- MobAnimator re-rigs on an AnimRig change: motors, px, rootHeight, stride, faces.
- `TransformAt` drives the `morph`/`morphEnd` inputs and `BossTransformFX.Play`.
- MobPoses gained:
  - `Mutant`: knuckle-walk, double-fist overhead slam, V-arms roar on the brute scream clock, ribs and jaw.
  - `bruteMorph`: stab, hunch clutching its chest, growing spasms, rear-back.
- BossTransformFX: heartbeats with light, souls sucked in, a rumble, sculk blocks rising, cracks of light, then a flash and shell, flung body chunks, a screen flare and the camera shake.

**Verified in Edit:** the real BossTransform swap on a Warden clone (all fields checked), and poses plus FX stepped on a fake clock with screenshots at 1.0, 2.3, 2.42, 2.72 and 3.3 s.

**Play-tested by Claude 2026-10-16 (no user verdict yet):** two runs, zero server or client errors. Intro cutscene, swap ("re-rigged as Mutant (34 joints)"), the pale flash-and-shell burst, the heart glow, slam rings, sculk footprints, the face-down death, coin payout and the navy Remains pool all appeared. Captures can't judge the animation's motion; the user has to watch it.

How to test in Play (all through MCP, no user clicks except the loading-screen PLAY at (960,540)):
1. Spawn: an injected server Script sets `DevBossIntro` false, then true. MCP-thread SetAttribute doesn't fire the handler.
2. Phase 2: set `m.Humanoid.Health = MaxHealth * 0.55` straight from MCP (updatePhases reads Humanoid.Health).
3. God mode: an injected Script `__DevGod` calls `DamageService.AddPlayerDamageModifier` returning 0. The plot respawn is ON the boss, so you die instantly without it.
4. Camera: the default camera is high and top-down. A `__SpecCam` LocalScript bound at Camera+50 orbits the boss root (Dist/Height/Yaw attributes) and keeps the last focus after death.
5. Kill: an injected Script calls `DamageService.DamageMobInstance(m, 1e6, player, true, "Dev")`.
6. Screen captures take about 4 s and often time out mid-FX, so expect one frame per phase at best.
