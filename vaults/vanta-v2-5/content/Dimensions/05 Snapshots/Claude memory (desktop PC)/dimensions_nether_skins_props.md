---
name: dimensions-nether-skins-props
description: "2026-11-08 Nether mob skins (MobSkins + MobPack <Model>@Nether, picks made), breakable props, chain-exploding gas cans, slide-under beams in every MapKit world; pipelines, measured numbers and traps"
metadata:
  node_type: memory
  type: project
  originSessionId: f0813ac6-9976-4110-9255-2ce221f5ceb6
  modified: 2026-11-09T04:20:55.528Z
---

**Ask (2026-11-08):** polish the decorations, add breakables, Nether skins ("zombies turn into piglins, verities turn red"), then "pieces you can slide under" and "gasoline cans you can shoot ... to explode" in the user's own style (Sketchfab allowed, but it must match).

**Skins (MobSkins):**
- **Code.** `ReplicatedStorage/Combat/MobSkins` (ForWorld, Names, Palettes, `WorldAt(pos)` = nearest BasePlate within 220 with `WorldUp`).
- **Spawn flow.** `MobSpawner` picks the skin; `MobTemplate.Get(type, skin)` looks for `ServerStorage.MobPack["<Model>@<skin>"]` and falls back silently; `MobFactory` stamps the Skin / World / DisplayName attributes. Child spawns (orbs, slime pieces, 049 cures) inherit through `MobSkins.FromParent`.
- **Studio switch.** ServerScriptService `DevMobSkin` = "Nether", or "none" to force none.
- **Picks installed** (place only: the user must SAVE): Zombie A "Rotten Hog" (our own pig design grafted onto the real Zombie template: snout, tusks and ears are Motor6Ds off Head, named Head*, so headshots count), Verity C, Friendly B, Orb C, Monster B, Scary B.
- **Names.** Zombie / Sprinter / Armored Zombie become Rotten Hog / Hog Sprinter / Armored Hog.
- **Round 2 installed (same day):** Skeleton Charred, Creeper (row Boomer) Magma, Spider Soul, Slime Soul (Small Slime shares the model), Enderman Charred, Husk Magma, Blaze Soul. The Chicken Jockey is Soul ("Soul Jockey"): the user corrected their "Keep" with "supposed to be blue". `MobSkins.Keep.Nether["Inferno Blaze"]`: its MobSpecials red Tint multiplies the textures, so it turned soul-cyan into mud and the row keeps its own look. Atlas ids: `mcpack/out/assets.json` `Nether_<Mob>_<look>`. Page: https://claude.ai/artifact/TpXE37Lruz4EBzALKXrh16. 14 `@Nether` templates in MobPack, place-only.
- **Install = texture swap.** Clone the template, then swap the base atlas id for the look's. Four of the eight manifests differ from the old builds only in part Color, so also set each part's Color from the look's manifest (rib gaps show it).

**Skin pipelines:**
- **Pixel skins.** `mcpack/lib/paint_nether.js` (pig zombies) and `paint_nether_mobs.js` (luma ramp, veins, glowing eyes) go to `src/nether/*.png`; `mobs_nether.js` registers them; `node lib/build.js <ids>` builds; upload through `tools/serve.js`.
- **Enderman eyes.** Its eye texels are half-transparent and vanished when recoloured, so glowing features are forced to alpha 255.
- **Non-cube verities** (Orb, Monster). Their meshes' TextureIDs can't be read by EditableImage ("no permission"). Instead, the thumbnails API serves them at 1024 (`/1024/1024/Image/Png/noFilter` URL) → `verity/red/recolor.py` (yellow hue 28-66° → red, black and white kept) → upload. Ids are in `Dimensions_handoff/verity/red/ids.json`.

**Breakables:**
- **Code.** `Maps/BreakableConfig` (kinds, Caps, Drops all Chance 0), `Combat/BreakableService`, `FPS/PropBreakFX`. Contract: the `Breakable` / `BreakKind` / `BreakHP` attributes (CONTRACTS.md).
- **Chips.** A MapKit `Ctx:Tex` part carries `BreakTex`, so its chips wear `MC_<block>`.
- **Remotes.** `Combat.BreakableRemotes`.
- **Studio test props.** `DevSpawnProp` = "Crate:3"; `DevBreakableLog` = true.

**Gas cans:**
- **Config.** BreakableConfig `GasCan.Explode` {Radius 16, Damage 150, Delay 0.12}.
- **Blast.** `breakProp` calls `Action_Handler.Explode_At`, the weapons' own blast with its kill credit. It hurts props too, so cans chain.
- **Safety.** It's safe on the Actions table because Input_Receiver only dispatches Controls_Handler's fixed bindings.
- **Verified in play:** one shot started the whole chain.

**Slide-under:**
- **Build.** MapKit `Ctx:SlideUnder` (tag `SlideUnder`); `FPS/SlideUnder` sets the beams near you `CanCollide = false` locally while your `Sliding` attribute is on, then restores them once you're clear.
- **SLIDE_GAP = 3.0, measured.** The avatar's highest colliding part (root and UpperTorso) tops out 3.6 above the floor; the Head is CanCollide false. The slide camera drops 1.75 to ~2.35. A zombie's root reaches 4.8.
- **What broke at 3.8.** At 3.8 a standing player walked straight under.
- **Verified:** walking stops 1.6 short; a slide passes.

**MapKit:**
- **`Ctx:PropsPass(theme)`** runs inside `Kit.BuildEnvironment` after the builder, on its own `Random` seeded from `self.Seed`, so older placements don't move. `Ctx:PropRoom` overlap-checks against the world (ignores `Ground` tiles).
- **About 20-35 props a world**, plus 2 beams.

**Traps:**
- **`imageOf` and ColorMap.** Reading `MaterialVariant.ColorMap` from a game script errors ("lacking capability Plugin"); it's now pcall'd. Runtime builders must call `Kit.InstallBlocks()` first (BuildEnvironment does).
- **Edit preview harness.** Loadstring MapKit and BlockTextures with a require shim, build plates and worlds at x 6000-8400, z -6000, then DELETE them, and restore `ShowDevelopmentGui`, the Lighting look and the FOV.

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_map_kit|dimensions-map-kit]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_cube_mob_pipeline|dimensions-cube-mob-pipeline]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_new_verities|dimensions-new-verities]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_slide_jump|dimensions-slide-jump]].

**Resize + bigger Nether (same day, after "some decorations are not sized correctly"):**
- **Cause.** The props were sub-block cubes wearing whole textures, so their studs were tiny (toy look).
- **Prop sizes.** Every prop is a full 4-stud block or a heap on the grid (`cell(i, j, k)`).
- **Texture density.** `Ctx:Tex` tiles at BLOCK, so the stud size is constant. Pots are the one sub-block prop.
- **Gas can.** Concrete textures replace the DimStuds big studs.
- **Bigger Nether.** `Kit.Grow = { Nether = 24 }`: Ri = R - 8 + grow, Ro = Ri + max(16, band - grow + GROW_OVERLAP 12), so Ri 132 and Ro 148 (zone 296).
- **Spacing.** `self.Spacing = 24` with `Ctx:SpacedOut` / `self.Taken`. `PlateSpot(margin, tries, loose)`: floor patches pass loose. PropsPass keeps clusters `Spacing or 16` apart.
- **Basalt.** Groups are 3-4 separated pillars.
- **Pre-resize copy:** scratchpad `nether/MapKit.before_resize.luau` (session-only).
