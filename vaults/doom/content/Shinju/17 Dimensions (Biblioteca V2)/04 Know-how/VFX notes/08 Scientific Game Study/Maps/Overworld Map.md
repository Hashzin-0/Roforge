---
tags: [roblox, maps, overworld]
place: scientific game (85434782814349)
studied: 2026-11-07
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Maps/Overworld Map.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# Overworld map

Back to [[Map Building]] · [[Void Map]]

**Location:** `workspace.overworld`. The playable area sits around **(0, 740, 1500)**; four SpawnLocations are at about (-20, 745, 1375).
**Footprint:** about 5600 × 3800 × 3500 studs, counting the backdrop mountains (up to y ≈ 3000).
**Terrain:** none. The whole map is Parts and MeshParts, about 11,900 instances.

## Folder layout (`workspace.overworld`)
| Child | What it is |
|---|---|
| `Overworld map` | All world geometry: 3589 direct children, flat (no sub-folders) |
| `Spawns` | 4 SpawnLocations |
| `SpawnArea` | Model with one 156 × 163 plate at (-186, 737, 1593), the **block spawn zone** |
| `Leaderboards` | Playtime / Blocks / Rarity boards |
| `Workers`, `Gears` | Shop / NPC stands, the same models the Void lobby uses |
| `icons`, `Folder`, `ThreeDTextObject` | Floating map icons and 3D text labels |
| `Lighting` | **Per-map lighting preset** (see below), presumably copied into `game.Lighting` when you enter the map |

## How it's built: low-poly, part-built nature
- **Palette:** muted forest greens (#27462d, #506d54, #5d6848), wood browns (#66564f, #564236), slate greys (#5f5f5f, #635f62).
- **Materials (part count):** Wood 4560, Grass 1656, Slate 919, Metal 838, Sand 631, WoodPlanks 540, ForceField 136 (invisible particle hosts), Plastic 285.
- **Mountains:** big Models built from **paired Grass + Slate blocks**. A Slate rock body gets a Grass cap of the same block, and each mountain is 4–34 of these pairs. They run 100–2800 studs tall and ring the play area as a backdrop. A few giant `Rocks3` meshes (9176307500, 270 × 622 × 255, Slate) fill the gaps.
- **Trees:** several families, all part-built.
  - `Model` with 30 descendants (×69): about 20 Wood blocks for trunk and branches (#66564f), Grass cube canopies in 3 greens, plus one invisible **ForceField `Particles` part** carrying a falling-leaf emitter.
  - `Tree` with 125 descendants (×13): 12 sub-models of Sand + Wood blocks with Color3Values (recolourable).
  - `Tree` with 18 descendants (×45): Wood trunk blocks plus Sand canopy MeshParts 17640793216 / 17640797312.
  - `Pine Tree` (×18): canopy mesh 7053922707. `LeaflessTree` (×9), `Fallen Tree`, `Bush` (3 Grass blocks).
- **Ground cover (MeshParts):** PolygonNature twigs (6436440743), mushrooms (6436440059 / 6436440048), flowers (6436439983), PurpleFlower (6436440792), logs (6436440598), `StonePlant2` (2660857109, Sand), `SM_Env_Rocks_01` (2660878228), small rocks 655238814 and 17639091444.
- **Village props near spawn:** lamp posts (`MuralSignHolder1` Metal + Neon bulb + PointLight + `LanternLight` ember emitter, ×7), crates and barrels (meshes 15571648498, 15571651613, 17640931216), a tent `Prop` (mesh 514528087), carpets, a campfire (3 emitters + PointLight), wooden stair or bridge pieces (`Model` with 3 descendants = 3 WoodPlanks, ×76, laid in lines).
- **Interactables:** 39 ProximityPrompts on `Dentifilo` plants (mesh 11122387292, action "Harvest"): harvestable crafting ingredients.

## Atmosphere and VFX
- **Falling leaves:** 136 emitters, tex **13151745054**, LE 0, rate 0.5, life 3–5.7, size 1.3, RotSpeed ±50, Accel (1.3, -3.9, 2.6) for a diagonal drift. Colour is the tree's own green. Hosts are invisible ForceField boxes about 26 × 13 × 27 sitting on each canopy.
- **Lantern embers:** tex 132088035 (×15), LE 1, tiny 0.02 size, warm white → orange.
- **Campfire:** tex 1577172874 + 1746891745.
- Only 16 PointLights in the whole map.

## Lighting preset (`overworld.Lighting`)
- **Sky:** `SunsetSereneSky` (Bk 653719502, Up 653719321), StarCount 1336.
- **Atmosphere:** Density 0.30, Offset 0.25, Color #c7c7c7, Decay #6a707d, Glare 0, Haze 0.
- **Bloom:** Intensity 1, Size 40, Threshold 2.
- **ColorCorrection:** Saturation **+0.4**, Tint #fffef7.
- Blur Size 10, DepthOfField present (both presumably toggled by UI).

## Takeaways
- It's a big **backdrop + small playable pocket**: the play area is about 600 × 400 studs, but mountains thousands of studs tall surround it so it reads as a valley.
- Cheap, consistent low-poly language: every rock is a Slate block with a Grass cap, and every tree is blocks plus cube canopies. One palette is used everywhere.
- Ambient life comes from **one cheap emitter per tree** (rate 0.5) instead of a global leaf system.
- Saturation +0.4 colour correction is what keeps the muted greens from looking dull.
