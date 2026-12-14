---
tags: [workflow, places, tools]
---
# Places and Tooling

Related: [[Porting to the Game]] · [[Snippets]] · [[Loop Animator]] · [[Study Tools]]

## Studio places
| Place | placeId | Role |
|---|---|---|
| **vfx** | 122713004485072 | **Current block workshop** (Nov 2026+). Pro reference blocks in `workspace` (glacier, sacrinare_chromatic, iris, desolate, euphoria, gaia, jellyfish, hypergiant, expanse, arboric, prismatic…), my blocks in `workspace.Overworld`, `workspace.Lava`, `workspace.Void` rows; haze presets `workspace.Fog1-5`; saythrt's Mega Pack spans X −708..780 — keep blocks away from it. Starless Reach map at `workspace.VoidMap` (0,300,6000). |
| **vfx test** | 137284620813495 (old one 99769851951234) | Sept 2026 workshop. Pro blocks in `ReplicatedStorage.<map>.<block>` (ignore "altered"); the five pro blocks in workspace; `ServerStorage.LightingTestRig`; `workspace.OutlineBlock`; Equinox at −500,220,250 (the 100M+ bar); Tesseract 180,80,240 (beam bar). |
| **Vfx** | 112780256749534 | Aura workshop (Oct 31): "the cooler defiance", `AuraStage` (Astraea, Sanguine), Ultraviolite ore, 6 pro reference blocks. |
| **scientific game** | 85434782814349 | Pro reference library `ReplicatedStorage.Blocks/<map>/<block>` (ignore baseplate/admin/altered); all scripts are empty stubs. |
| **block rate 99** | 119661134291186 | PiotrHaka's Place 11072026_2 — blocks + auras game (Nov 8–10). |
| **blockrate x testing server** | 73595288869121 (WorkHere) | Port target (Nov 16+): lava/overworld/void blocks, cutscenes. |
| **Blockrate X** (live) | 122625618404701 | Live game; only port when asked. |
| **Maps** | 95301891216972 | Map workshop (Ocean, Overworld "Sunbeam Glade", Cave "Crystal Cavern", Autumn, Halloween, Lava "Cinder Caldera"). |

Creator id for uploads: 821712978 (user). Find the running studio with `list_roblox_studios` (ids change).

## Build kits (vfx place `ServerStorage`)
- **OverworldKit** (build-time ModuleScript, `require(kit:Clone())`): texture → pro emitter/beam library over every map folder. `kit.emitter(id, parent, name, props)` clones the pro emitter (props: sizeScale/rateScale/color); `kit.core(size)` (dark Neon cube + ForceField shell + 12 edges × [line 15781441958 + flame 13712010449]); `kit.faces(core, templatePart, hue, sat, brightCap)` (6 face plates outside the shell); `kit.tint`; `kit.count`. Used for Overworld, Lava and void henge blocks.
- **OverworldAnimator**: generic attribute-driven loop animator (see [[Loop Animator#OverworldAnimator]]).
- **LavaHaze**: Fumarole's vulcan Atmosphere stack — the layered haze template.
- **BlockBackups**: "(old)"/"(v1)" versions (Rimecrown, Fireflit, Petrichor, Snapjaw v4, EventHorizon v1).
- Recipe modules: KernelRecipes, ThalassynRecipes, PyroclastRecipes, OverworldRecipes, VoidRecipes, NoctifloraRecipes, ChrysalithRecipes, AphelionRecipes, UnderworldRecipes (exported exact pro recipes in a short-key format, merged with `R.add`).
- Templates: VinculumLinkPair (mesh 9772738118), ObsidianShard (11198047053), VoidMapTemplates, mesh templates in ServerStorage.
- vfx test era: `AutumnBlockKit` (`kit.outline`, `kit.fog` triple layer, `kit.faceArt`), `UltravioliteKit`, rig modules (VantaRig, PharosRig, TesseractMath).
- Aura pipeline: `AuraCore`, `AuraRuntime`, `<Name>Kit` + `<Name>Motion` (see [[Auras (Related)]]).

## Study tools
Dump/regeneration scripts for the pro library: [[Study Tools]]. Exporting recipes: `execute_luau` serializer on the source place, strip defaults, short keys, store as a ModuleScript via `multi_edit`.

## Proposed improvements (not done; only on request)
Shared `BlockKit` module (scaleBlock, prewarm, cull, cleanup, orbit helpers) · remove Lighting effects from older blocks (Permafrost, Lavendar, Empyrean, Winterhorn, Prismatic, Sanctus, Prism, Equinox) · server-synced clocks everywhere · LOD tiers by distance and quality level · rarity-scaled spawn reveal · collection finale · server-wide announcement for 1B+ · "reduce flashing" toggle · sound registry script · screenshot rig helper · mobile pass · block lore card config.

## Spawn cutscenes
Separate system from the block script (blockrate x testing server, 2026-11-22/23): `Modules.BlockCutscenes.BlockCutsceneDirector` with per-block cutscenes (Wyrmcoil, EventHorizon). User rules: **never take over the camera** (hide HUD/CoreGui, grade via ColorCorrection, shake/FOV kicks on the player's camera at Camera+1); impact frames long and obvious (multi-flicker ink/paper 0.25–0.45 s); the spawn must be an **event** with shockwaves (approved); no plain untextured beams (use 13712010449 streak core + 14545014898 wisp glow, tendrils 12251459424); cinematic APM/Creator Store audio (drone 1837835644, riser 1837834536, fireball 9114428748, boom 119977062667102, anime impact 104969292157321, braams 140437543928805 / 140528689236462, hard stop 1837834284, roar 104003579725868, rumble 9113220485). Event Horizon cutscene: black hole swallows the world, white hole releases it; no big block-name title (odds line + banner only); never hold a full white frame (0.55 s grayscale freeze instead); HUD "suck-in" spin; 3D beam rigs for streams/arcs/jets. Dark grades made the Void map pitch black → keep brightness 0 with a violet decay; VoidLighting DOF blurred past 200 studs (moved out).
