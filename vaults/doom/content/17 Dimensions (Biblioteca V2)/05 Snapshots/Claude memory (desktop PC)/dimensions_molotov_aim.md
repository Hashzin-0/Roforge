---
name: dimensions-molotov-aim
description: "Molotovs aimed like frags (hold G arc + fire-radius ring, release throws along the server plan) via the shared frag hold pipeline in Action_Handler; not play-tested"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-14T19:29:52.301Z
---

User (2026-10-14): "make molotovs show the line where its gonna be thrown at like grenades". They first typed it as "add molotovs to the interpooling system". I misread that as loot crates and asked; "interpooling" was really "the aim line". When a request uses a word that matches nothing in the code, ask which feature they mean, and include the likely mishearing in the options.

How it's built:
- **Server (`ReplicatedStorage/Controls/Modules/Server/Action_Handler`):** the frag hold pipeline now serves both throwables.
  - The hold token has a `Kind` field. `AIMED = {Frag, Molotov}`. `Aimed_Stock` reads frags from Data.Grenades and molotovs from `Explosives().Get`. `Aimed_Launch` supplies the molotov's own Speed and Lift.
  - Plans carry `Kind`, plus `Ring` = the fire radius.
  - `Throw_Frag` sets a cooldown per kind. After the windup it calls `Release_Molotov`, which is forward-declared and assigned after Burn/Ground_Below. The bottle is anchored and swept along the plan like a frag. It is tagged LiveGrenade only (not LiveExplosive) and carries the frag flight attributes. On impact it fires FragImpact, then Shatter, then Burn.
  - The old instant `Throw_Molotov` is gone. `Grenade.Begin` calls `Settle()` when the player is out of molotovs. Cycling the selection cancels a hold whose Kind differs from the new selection.
- **Trajectory:** `GrenadeTrajectory.Launch` takes optional `speed` and `lift`.
- **Client:**
  - `FPS/GrenadeAim` accepts Frag or Molotov. The landing ring is drawn at `plan.Ring` radius, orange for molotovs. Stock comes from `Explosive_Molotov`.
  - `FPS/Grenade_Animator`'s `makeProp(kind)` holds and flies the ExplosiveModels.Molotov bottle (1.5 studs) and lights its rag through the newly exported `ExplosivesFX.LightRag`.
  - `UI/TouchCombat` treats a molotov as a held throw.

Compiled and synced. NOT play-tested yet.

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_boss_cutscene|dimensions-boss-cutscene]] (same session).
