---
tags: [reference, breakdown, studs, materialvariant, map-pack, props, studded, leaked-study-only]
updated: 2026-11-01
sources:
  - project folder: the pack dump folder (packdump.luau dumps)
  - *.rbxm, *.rbxl (re-read with Lune for full counts, not just the first 40 per class)
  - Studded Solar Pannels Asset Pack! (2), Studded High Quality Asset Pack - Lukkys3k, Stud Asset Pack! TU+ KL (1)
  - Volcano Map Pack! (1), Sakura Map Pack -, Forest Area Map Pack - Paid, PAID Brainrot Pack! -(1)
  - roblox fish models, props, props (1), props (1) (1), props (2-4), Wheel, fornite_pack_1, Animslel
  - Farm Assets.rbxl, VIP - Pet moons.rbxl, CAVITE RP GUN SKINS.rbxm
  - "Batch 3: Stud Animals Pack 100+ - TU VIP, Stud Cars Pack - TU VIP, Small Lucky BLock Pack! - TU, Pickaxes (Lune probes in a temporary probe folder)"
---
# Reference Breakdown - Studded Packs, Map Packs and Props

Twenty downloaded packs were read with Lune. Every number below is a count over the whole file, not a sample. The focus is how the **studded** packs get their look, for the Fuse Machine rebuild.

**Study material only.** Most of these packs are leaked or ripped (see "Not usable"). Copy the method and the values. Don't ship their meshes, textures or scripts.

## The big finding: variants by name only
- **No pack ships a `MaterialVariant` instance.** 0 across all 20 files, and `MaterialService` is empty in both place files.
- Parts point at a variant **by name only** (`Part.MaterialVariant = "Studs"`). In a place without a variant of that name, the part renders as plain Plastic.
- The names used are **Studs, Weld, Inlet, Universal**. These are the same names as the Resurface set in [[Roblox Textures - Studs, Diamond Plate and Material Packs]].
- **None of the known stud ids appear in any pack** (10509831729/753, 10509827175/228, 10509840768/812, 10509843977/4001, 10509635556/645465). This isn't a contradiction. The ids live in the variants, and the variants weren't exported. The packs expect the buyer's place to already have them (Resurface puts them in `MaterialService`).
- So the pack look = **our known Resurface variants + these part settings.** Nothing new to upload.

Other variant names seen (non-stud): `Grass` (Farm, 2 MeshParts), `Stone Walkway` (Pet Moons, 62 Parts, SmoothPlastic), `NoShine` (Pet Moons, 2 Parts).

## How each studded pack gets its look

| Pack | BaseParts | MeshPart / Part / Union | Stud method | SurfaceAppearance |
|---|---|---|---|---|
| Studded Solar Panels | 277 | 219 / 54 / 4 (79% mesh) | Variants: Studs 79, Weld 80, Inlet 3 | 0 |
| Studded High Quality (Lukkys) | 35 | 34 / 1 / 0 | Mesh art baked into SurfaceAppearance; ground Part uses Studs variant | 34 (Color + Normal only) |
| Stud Asset Pack (TU+KL) | 231 | 16 / 215 / 0 (93% Part) | Classic `Studs` surfaces on 213 parts (all 6 faces) + Studs variant on 26 | 16 (trees, rocks) |
| Volcano Map Pack | 24 | 12 / 8 / 4 | Studs variant on 12 (MeshPart 7, Union 4, Part 1) | 0 |
| Sakura Map Pack | 66 | 54 / 11 / 1 | Studs 60, Universal 4, Weld 1 | 0 |
| Forest Area Map Pack | 89 | 77 / 11 / 1 | Studs 83, Universal 4, Weld 1 | 0 |

Totals over the six: **Studs variant 261, Weld 82, Universal 8, Inlet 3, Glue 0** (Glue only appears as a classic surface on 2 solar parts).

### Rules the packs follow
- **One base material: Plastic.** 212 of 277 solar parts are Plastic. The rest are Neon (59) and Glass (6).
- **Variant on Neon does nothing.** A variant only applies when the part's `Material` equals the variant's `BaseMaterial`. Solar has 5 Neon parts set to Studs/Weld, and Sakura/Forest have 4 SmoothPlastic parts set to Universal. Those are author mistakes and render without studs.
- **Whole-stud sizes are NOT followed.** Of the visible Studs/Weld parts: solar 1 of 159 within 0.06 of whole studs (7 of 159 on half studs), Sakura 0 of 61, Volcano 0 of 12, Stud Asset Pack 0 of 26. Sizes like 4.75 × 2.63 × 4.75 are normal. Rounded mesh edges hide the cut-off stud rows. Our whole-stud rule is stricter than the packs, which is fine for flat Part faces.
- **Bevels are meshes.** Solar panels are 79% MeshPart, Sakura 82%, Forest 87%. Rounded edges and chamfers are baked into the mesh, then the variant tiles over it. Only the all-Part pack (Stud Asset Pack) uses Part wedges (12 `Shape=Wedge`, 1.08 × 1.08 × 2.15).
- **Handles are invisible 1-stud cubes.** 33 of 54 solar Parts are a `Handle` (1–1.4 studs, Transparency 1, Plastic). They're pivots, not looks.

## Solar panel recipe (closest match to a studded machine)
33 panel models, 3 to 16 visible parts each. **Every panel uses Studs + Weld.** 26 of 33 add a Neon part.

| Role | Material | Variant | Typical colour |
|---|---|---|---|
| Main body / housing | Plastic | **Studs** | the panel's hue, mid-tone |
| Frame, base, rim, trim | Plastic | **Weld** | darker: `#1b2a35`, `#111111`, `#35363d`, or a dark tint of the hue |
| Glow core / crystal / energy | Neon | none | lighter or saturated hue |
| Solar cell surface | Plastic | none | `#3179ff` (plain blue, no studs) |
| Small sockets / details | Plastic | Inlet (3 parts) | `#111111`, `#1b2a35` |
| Domes / covers | Glass | none | `#a3a2a5`, Transparency 0.5 |

Body (Studs) / trim (Weld) pairs, straight from the file:

| Panel | Studs body | Weld trim | Neon |
|---|---|---|---|
| Basic / Compact / Wide / Double | `#5b5d69` | `#35363d` | (cell `#3179ff`, no neon) |
| Plasma | `#426381` | `#2d4458` | `#63c7e2` |
| Pulse | `#546e8f` | `#2e4455` | `#5c91a8` |
| Icy | `#75c6f9` | `#1b2a35` | `#4c71a8` |
| Cyber | `#1b2a35` | `#111111` | `#4977c1` |
| Divine | `#664181` | `#382554` | `#d86ee2` |
| Crystal | `#8759b0` | `#392a43`, `#553970` | `#9369dd` |
| Ruby | `#8d4040` | `#562727` | `#bc6c6c` |
| Celestial | `#ff66cc` | `#8b386f` | `#e875ff` |
| Emperor | `#f98347` | `#2c2d43` | `#f7c588` |

- **The trim is about 40–60% darker than the body,** or a neutral near-black navy (`#1b2a35` is in 12 panels).
- **Studs go on the big readable faces, Weld on the edges.** Weld is a fine grid pattern, so the dark frame reads as "plastic" without competing with the studs.
- **Neon is never studded.** The glow stays a clean shape.
- **Lights are rare:** 2 PointLights in 33 panels (`#985cff` / `#884cff`, Brightness 30, Range 5–8, no shadows). The glow comes from Neon plus particles and beams, not lights.

Small panels are near whole studs (Compact: 3.99 × 2.58 × 4.00 body, 4.00 × 3.61 × 4.00 Weld shell, 3.00 × 2.14 × 2.00 head). The big ones aren't (Cosmic body 10 × 5.9 × 10, ring 13.7 × 4.72 × 13.7).

## Lukkys "Studded High Quality" pack
- **Everything is a MeshPart with a SurfaceAppearance** (34 of 34). Each SA has a ColorMap and NormalMap, no Roughness or Metalness, `AlphaMode=Overlay`. Part colour stays `#a3a2a5`.
- So **the stud look on hills, bushes, crates and the lamp is painted into the texture**, not a variant. One SA per mesh type, reused (the 3 crates share 72135292628301).
- Hills are 3 stacked meshes (Bottom ~22 × 12 × 25, Middle ~20 × 22 × 20, Top ~23 × 7 × 23). They're built like a layered cake, not one mesh.
- **Ground:** one Part 88.4 × 2 × 102, Plastic + **Studs variant**, `#418012`. On top, **6 Textures (one per face)** `rbxassetid://6905003203`, StudsPerTile 8 × 8, Transparency 0.9. That's a faint overlay to break up the flat green. (Texture content not viewed.)
- Lamp light: PointLight `#ffff99`, Brightness 1, Range 12, no shadows.

## Stud Asset Pack (TU+KL), the all-Part route
- 215 Parts. **213 have `SurfaceType.Studs` on all six faces**, one has Inlet on the bottom. That's the 2008-style surface, not a variant.
- On top of that, 26 big rock Parts also carry the Studs variant.
- **Mountain:** stacked tall boxes, 72.05 studs high (footprints 13.9–24 × 18.6–120), `#614331` brown. Each box has a **0.8-thick green cap** `#417003` slightly smaller than the box. Different heights make it look stepped.
- **Pillar:** a 1.76 × 11.76 × 1.76 shaft with stacked plates as base and capital: 2.35 × 0.59 × 2.35 and 2.06 × 0.29 × 2.06. Greys `#848073`, `#787469`, `#69665c`, `#4f4d45`, `#58564c`, lightest at the bottom.
- **Sizes look scaled by about 1.076** (2.15 = 2 × 1.076, 1.08 = 1 × 1.076, 0.54 = 0.5 × 1.076). The pack was probably built on whole studs, then the model was scaled. **Scaling a model breaks whole-stud sizes.**
- Baseplate: 282 × 8 × 429, `#4d8603`, one Texture `5627063675`, StudsPerTile 8, Transparency 0.55.
- Leaderboards: a 8.66 × 11.78 × 0.54 Studs-variant board in `#caa8dd` with a SurfaceGui, framed by thin `#69665c` posts.

## Map packs

### Volcano Map Pack
| Piece | How | Size | Colour |
|---|---|---|---|
| Floor | Part, Studs variant | 145.4 × 1.3 × 145.5 | `#582a1b` |
| Crater walls | 4 Unions, Studs variant | 171.3 × 41.1 × 40 (one 138.5 long) | `#794b30`, one `#4c1e12` |
| Lava pools | flat MeshPart, Neon | 15.5 × 0.74 × 15.5 | `#d5733d` |
| Lava cone top | MeshPart, Neon | 20.6 × 20.6 × 16 | `#d5733d` |
| Rocks / volcano | MeshPart, Studs variant | 15–62 wide | `#3f1e13` |
| Pipes | MeshPart, Studs variant | 2.05 × 2.05 × 23–43 | `#37383e` |
| Invisible walls + roof | 5 Parts, Transparency 1 | 156–189 × 78.4 × 44.2, roof 35.8 thick | n/a |
| Spawns | Part | 4 × 1 × 2 | default |

- **Four walls around a square floor** make the arena. Invisible walls sit just inside them, 78 studs tall, plus an invisible roof.
- No lights. The lava is Neon only.

### Sakura and Forest (same template)
- Both use **the same skeleton**: floor 119.13 × 10.56 × 75.43 (Universal) and 119.13 × 10.56 × 17.6 (Weld), back wall 119.13 × 38.45 × 1.13 (Universal), and an invisible Union shell 160 × 100 × 96. Only the trees and colours change.
- **Trees are four stacked meshes** (`StudAssetPack1_Cylinder.057/.058/.059/.063`): dark roots `#472e21`, base `#5d3c2b`, trunk `#7c503a`, canopy. All four use the Studs variant.
- Canopy colour is the theme: **Sakura `#b480ff`**, **Forest `#1b3b12`** with bushes `#215b29`.
- **Five tree sizes** (canopy 24–40 studs wide), **mirrored** left/right about the centre line (x = −313.2 vs −397.1 around −355). Each size is used twice.
- Rocks: one "Grid" mesh at 5.48 and 10.41 wide, `#484958`.
- Gameplay pads: a 5.76 × 1.58 × 5.76 pad on a 6.64 × 0.86 × 6.64 rim, plus a third part with Decal `8097185954` on 4 faces. Wins pad `#aab900`, Robux pad `#6225d1`.
- No lights in either pack.

### Map rules these packs share
1. **Square arena, walls on four sides, invisible collision just inside.** Every map pack has a T=1 shell.
2. **3–5 colours per map,** all one hue family plus one accent (lava orange, sakura purple).
3. **Terrain shapes are stacked pieces:** boxes (Stud Asset Pack), Unions (Volcano), or 3–4 stacked meshes (Lukkys hills, Sakura trees). Nobody uses Roblox Terrain in the rbxm packs.
4. **Repeat a few meshes at a few scales** instead of making many unique ones.
5. **No Lighting objects in the rbxm map packs.** Lighting only comes with the two place files.

## Props and models

| Pack | What | Build | Look |
|---|---|---|---|
| props, props (1)–(4), props (1)(1) | 67 single-mesh props: barrels, bollards, carts, tools, bullets, desk | 1 MeshPart each, `SM_` names | Full PBR SA on all 67: Color + Normal + Roughness + Metalness. Part colour `#a3a2a5` |
| Wheel | Work Emotion T5R rim + tyre, 3.2 diameter | 7 MeshParts split by material (logo, lugs, lip, spokes, centre, tyre) | SmoothPlastic and Metal; 3 SAs with Roughness only; accent `#0989cf` |
| fornite_pack_1 | OGTac 4.68, OGRevolver 2.05, OGPump 5.41 long | 1 MeshPart each + a StringValue "CFrame" (grip offset) | Untextured |
| roblox fish models | 20 fish, 185 MeshParts, 10–72 studs long | **Split by colour region** (body, belly, fin, eye, pupil, shine) | 130 parts share **one TextureID** (104646814499984, a palette). Eyes/pupils/shine have none, so set their Color by hand |
| Pet Moons pets | ~20 pets, 4.3–7 studs | **5–8 MeshParts per pet, flat colours, no textures**, plus an invisible Part (T=1) with a face Decal | Plastic/SmoothPlastic; dark parts `#1b2a35` |
| PAID Brainrot Pack | 64 characters, 4–10 studs | 1 skinned MeshPart + 3–25 Bones + AnimationController | 64 SAs (Color, Normal, Roughness); Idle 2.12 s (52 keyframes) and Walk 0.96 s (24) on all |
| Farm Assets | ~50 Polish farm machines (Agromet, Autosan, Sipma) | 30–290 parts per machine, 3,660 MeshParts total | SmoothPlastic 1,403, Fabric 290, Grass 233; 1,026 SAs; 980 MeshParts with TextureID |
| CAVITE gun skins | 260 Tools | 7,485 MeshParts | Neon 5,047 and ForceField 2,733 dominate; 2,442 ParticleEmitters. Glow skins are Neon + ForceField, not textures |

### Prop rules
- **Two ways to colour a mesh.** (a) One PBR SurfaceAppearance per mesh (props, Lukkys, Brainrot). (b) Split the mesh by colour and set `Color` per piece, no textures (pets, fish, solar panels). Studded/simulator packs use (b). Realistic packs use (a).
- **Leave `Color` at `#a3a2a5` when an SA or TextureID is on the part.** All 67 props, all 34 Lukkys meshes and all 185 fish do this.
- **Faces are a Decal on a thin invisible part** (pets: 2.39 × 2.47 × 0.17, T=1), so the face can be swapped without touching the mesh.
- **Real-world scale.** Traffic barrel 6.3 tall, bollard 3.5–3.7, barrel 4.8, cart 7.4, car tyre 4 wide, speed bump 6.4 × 7.3. A 5-stud character reads these as real size.

## Lighting objects used
| Source | Values |
|---|---|
| Pet Moons (Lighting) | ShadowMap, Brightness 2, Ambient `#a91eff`, OutdoorAmbient `#9b99b1`, Exposure 0.1, EnvDiffuse 0.8, EnvSpecular 0.25. Atmosphere Density 0.3, Offset 0.3, Haze 1, Color `#2ffcff`, Decay `#e4f6ff`. Bloom 1 / 6 / 4. ColorCorrection Bright 0.12, Contrast 0.1, Sat 0.7, Tint `#fff3eb`. SunRays 0.04 / 1 |
| Pet Moons (per world) | `ServerStorage.PetMoonsXMap.<World>.LIGHTING` folders (Spawn, Cave, Demon, Secret) are swapped in per area. Contrast 0.2, Sat 1 for most worlds |
| Pet Moons (local lights) | 41 SurfaceLights (mostly Brightness 1, Range 5, shadows on, `#fffa65` or white), 22 SpotLights (egg spots: Range 7, Angle 90, face Right) |
| Farm Assets | ShadowMap, Brightness 3, Ambient and OutdoorAmbient `#464646`. Atmosphere 0.3 / 0.25, Color `#c7c7c7`, Decay `#6a707d`. Bloom 1 / 24 / 2. SunRays 0.01 / 0.1. DepthOfField. No local lights |
| Solar panels, Lukkys | Only PointLights inside props (see above) |

## Animslel
- One R6 rig, `R6 Dash Anim`, with **18 KeyframeSequences in `AnimSaves`** and editor save data (3,127 IntValues, 240 StringValues). No scripts.

| Clip | Length | Keyframes | Loop |
|---|---|---|---|
| Dash (Movement) | 0.58 s | 36 | no |
| Dash side 1 / 2 | 0.68 s | 37 | no |
| Run v2 | 0.55 s | 9 | yes |
| walk | 1.00 s | 9 | no |
| hit 1–5 | 0.30–0.43 s | 19–26 | no |
| Hit Left / Hit right | 0.32 s | 20 | no |
| Gut Stun | 0.37 s | 23 | no |
| Kicked | 0.23 s | 15 | no |
| block / Block loop | 0.47 s / 5.00 s | 29 / 301 | no / yes |
| Sage | 2.58 s | 57 | no |

Useful as **timing references** for combat: hits 0.3–0.43 s, a dash about 0.6 s, a knockback 0.23 s.

## Not usable (study only)
- **Leaked paid packs.** Lukkys credit script: "available only in Tofi Uncopylocked VIP and kyzes leaks vip". "TU+ KL" in the Stud Asset Pack name means the same two leak groups. Sakura, Forest and Brainrot are named "Paid".
- **Ripped games.** All **1,605 CAVITE scripts** start "Saved by UniversalSynSaveInstance" (an exploit save tool). **130 Pet Moons scripts** start "Decompiled with Synapse X". Pet Moons also has HttpService/GetAsync (25/12 scripts), `:Kick(` (6), Discord links (4) and a ripped pet-sim `Framework/Library`.
- **Farm Assets: F3X Building Tools in StarterPack.** `AutomaticUpdating` calls `require(580330877)`, which loads remote code at runtime. Its `SyncModule` also uses HttpService Get/Post. **Delete the whole `Building Tools` tool before using any Farm model.**
- **Farm Assets: lag bomb in Lighting.** A disabled script, "Nie radze kurwa wlaczać" ("really don't turn this on"), spawns unanchored 2-stud parts in a loop with a target of 1e14. Delete it.
- **Third-party IP.** Fortnite guns, the Work Emotion rim, the Brainrot characters and the Polish machine brands are other people's designs. The `SM_` props look like a converted store pack with unknown licence.

## What this teaches
1. **Studded look = Plastic + a variant named exactly `Studs`.** 261 parts across 6 packs. Get the variant into `MaterialService` once, and every part just names it.
2. **Pair it with `Weld` on the trim.** All 33 solar panels use Studs on the body and Weld on frames/bases (80 Weld parts). The trim is 40–60% darker, or `#1b2a35` / `#111111`.
3. **Packs never ship the variants.** 0 MaterialVariants in 20 files. Imported studded parts look flat until the place has Studs/Weld/Inlet/Universal. Ours (ids in [[Roblox Textures - Studs, Diamond Plate and Material Packs]]) use the same names.
4. **Variant only works on its BaseMaterial.** 5 Neon and 4 SmoothPlastic parts in these packs name a variant and show nothing.
5. **Bevels come from meshes.** 79–87% MeshPart in the studded mesh packs. For a Part-only build, use wedges and stacked plates (Stud Asset Pack: 12 wedges, 2-layer plate trims).
6. **Glow = Neon with no variant**, in 26 of 33 panels. Lights are rare (2 of 33).
7. **The packs don't keep whole-stud sizes** (1 of 159 solar parts). Rounded meshes hide the cut rows. On flat Part faces, keep our whole-stud rule.
8. **Don't scale a studded model.** The Stud Asset Pack's ×1.076 sizes show what that does.
9. **3–5 colours per map, one accent,** with terrain built from 3–5 reused meshes at a few scales, mirrored.
10. **Faint texture overlays break up big flat studded floors:** a Texture per face at StudsPerTile 8 and Transparency 0.55–0.9 (Lukkys 6905003203, Stud Asset Pack 5627063675).
11. **Simulator props: split by colour, flat colours, no textures** (pets: 5–8 pieces; fish: 8–13). Realistic props: one mesh + full PBR SA.
12. **No pack uses DiamondPlate** except 2 parts in Farm Assets. They don't help with the Fuse Machine groove look. See the diamond plate section of the textures note.

## For the Fuse Machine (options, not decisions)
- Body faces: Plastic + `Studs`. Frame and base: Plastic + `Weld`, darker. Glow: Neon, no variant. These are the solar pack's choices.
- Blue body/trim pairs from the pack: Plasma `#426381` / `#2d4458`, Pulse `#546e8f` / `#2e4455`, Icy `#75c6f9` / `#1b2a35`. Vanta picks the colours.
- Rounded edges: mesh (pack method) or wedges and plates (Part method). It's a tradeoff: meshes give the pack look, while Parts keep whole-stud faces and are easy to edit.

## Batch 3: Stud animals, stud cars, lucky blocks, pickaxes

Four more packs, read whole with Lune (no 40-per-class cap). None of the four has a script.

**Rights.** Study only. The animals and cars are "TU VIP" leaks of paid packs, the lucky blocks are a "TU" leak, and the pickaxes have no known source or licence. The car meshes are named after real cars (`AudiR8`, `ToyotaSupra`, `JeepWrangler`, `FerrariSF90Stradale`, `BugattiChiron`, `BMW-M4`, `ChevroletCamaro`), so they also copy real brands. The animals include an "Admin Brainrot". Don't ship any of their meshes, textures or ids.

**What's new versus earlier packs:** two more stud variant names (`Small Studs`, `ExStuds`); whole vehicles with the stud look baked into textures, with no variants at all; a 2/3 junk instance count from Animation Editor leftovers; skinned "flapping wing" lucky blocks; and a 22-tier tool set that changes only in mesh and size.

### Stud Animals Pack (165 animals)
The dump's class counts add up to **24,148 instances**, but only **1,625 are parts** (1,557 MeshParts, 68 Parts).

| Build type | Animals | Parts per animal (min / median / max) | Look |
|---|---|---|---|
| 1 skinned MeshPart + SurfaceAppearance | 88 | 1 / 1 / 1 | Stud look in the SA maps (not viewed). 58 SAs are Color+Normal+Roughness, 21 add Metalness, 10 are Color+Normal. All `AlphaMode=Overlay`, part colour `#a3a2a5` |
| 1 MeshPart + TextureID | 8 | 1 | Baked texture |
| 1 MeshPart, no texture | 1 | 1 | Flat |
| Multi-MeshPart Motor6D rig + Bones | 61 | 3 / 15 / 85 | Plastic + stud **variant by name**, flat colours |
| Multi-MeshPart Motor6D rig | 7 | 29 / 54 / 70 | Same |
| **All 165** | | **1 / 1 / 85** | |

- **Rig layout:** every multi-part rig has an invisible `RootPart` (Part, T=1) as PrimaryPart, Motor6Ds out to every mesh, and an AnimationController + Animator. Some also have Bones (Gloomfang 73, Bone Basilisk 58, Dark Dragon 54).
- **No animations ship.** All 140 `AnimSaves` ObjectValues are empty. You would have to animate them yourself.
- **Variant use (1,331 parts):** Studs on Plastic 687, Small Studs on Plastic 234, ExStuds on Plastic 148, Inlet on Plastic 18. **Studs on Neon 189 and ExStuds on Neon 54.** No MaterialVariant instance ships, as in every earlier pack. The Neon parts only get studs if the place has a variant with that name *and* `BaseMaterial = Neon`. Otherwise they're plain glow. The Neon colours match Studs colours one for one (`#d71432` ×42, `#9d6cff` ×24, `#6e0eff` ×21), so they are eyes and crystals.
- Also 71 classic `SurfaceType.Studs` faces. **Only 41 of 1,625 parts are whole-stud sized**, matching the earlier packs.
- **Colours per rig:** 2 to 17 (median 6). Commonest variant + colour pairs: Studs `#e8d4ac` bone ×116, Studs `#a3a2a5` ×80, Small Studs `#000000` ×79, Small Studs `#1b2a35` ×58, Studs `#1c1a20` ×52, Studs `#e1dcd2` ×49, Studs `#d71432` ×42, Studs `#baa78f` ×41. Small Studs is the variant for dark detail parts (black, `#1b2a35` navy). The navy `#1b2a35` is the same trim colour as in the solar panels.
- **Scale against a 5-stud character:** the single-mesh animals are 0.63–18 studs tall (median **4.2**), so a pet is about character height. The rigs are bigger (height median **7.4**, max 15.1; length median **14.8**, max 27.4), which is mount or boss size. Dinosaurs reach 26 studs long.
- **Particles:** 61 emitters on 16 animals (cobra, T-Rex, Pegasus and others). Mostly Rate 8–30 glows and sparks, some with LightEmission −0.1 or 10.

**Performance.** The "20k" is mostly data, not parts.
| What | Count | Runtime cost |
|---|---|---|
| `InitialPoses` folders + CFrameValues (`jointN_Initial/_Original/_Composited`) | 16,012 (66%) | None at runtime. Animation Editor leftovers. They still cost file size, load time and memory |
| Empty `AnimSaves` ObjectValues | 140 | None |
| Bones | 4,224 (about 26 per skinned animal) | CPU only while a skinned mesh is animating |
| MeshParts | 1,557 | Render cost. Fine one or a few at a time, and heavy if all 165 are in the world |
| Unique SAs | 89, almost all different colour maps | Texture memory for each different animal on screen (3–4 maps each) |

Options to cut it (tradeoffs, not decisions):
- Delete every `InitialPoses` folder and `AnimSaves` value before use. That removes about 16,150 instances and changes nothing visible.
- Keep the catalogue in ServerStorage and clone only the animals in use, so the world never holds all 165.
- For a static display rig, merging it in Blender to one mesh per material cuts the 15–85 parts to a few. Unions are the wrong tool here because the parts are already meshes. The cost is that it can't be animated afterwards.
- With StreamingEnabled, set each rig's `ModelStreamingMode = Atomic` so a rig never streams in half-built.
- Decorative parts can drop `CanTouch`/`CanQuery` and small parts can drop `CastShadow`. The pack's flags are mixed (723 unanchored + no collide, 480 anchored + collide, 214 unanchored + collide, 208 anchored + no collide), so set them on purpose.

### Stud Cars Pack (44 vehicles)
- **All 209 parts are MeshParts:** Plastic (208) plus 1 Neon, all colour `#a3a2a5`. **No variants, no Studs surfaces, no whole-stud sizes.** The stud look has to be in the textures: 175 unique TextureIDs over 209 parts. Not viewed.
- Road cars use **one texture per part**. Karts, the Hellfire bike and the Ghost Ship use **one texture for the whole vehicle** (Turbo Kart `93744298187177` ×13, Galaxy Kart `76006761357407` ×11, Ghost Ship `85998489761728` ×9).
- The UFO and Ghost Ship add SurfaceAppearances (UFO `107778766969329`, tinted by SA Color `#8e92ac` / `#9dbfff`). That is one map coloured two ways.
- **Parts per vehicle:** min 1, median **4**, max 20 (Off-Roader). Planes and boats are 1 mesh.
- **Mix:** 25 road cars, 2 karts, 4 motorbikes, 5 boats (including the Ghost Ship), 8 aircraft (jets, helis, drone, UFO).
- **Rig: static props only.** All 209 parts are Anchored + CanCollide, with no welds, no seats, no constraints and no PrimaryPart.
- **The wheels are separate meshes, one per axle.** A road car is body + front axle + rear axle + 1 trim piece (for example R-3: body 5.01 × 2.88 × 11.3, axles 4.86 × 1.69 × 1.68). Each axle mesh holds both wheels, so a whole axle could spin on one hinge. Wheel diameter is 1.4–2.0 studs.
- **Scale:** road cars are 9.9–13.1 long, 4.2–5.6 wide and 2.4–3.9 tall. That's about 2 character heights long, with the roof at 50–75% of character height. It's toy scale: a real 4.5 m car at 0.28 m per stud would be about 16 studs. Aircraft are 12–17 studs wide.
- **Performance:** trivial (209 parts total, 1–20 per vehicle). The cost is 175 textures if many different cars are on screen.

### Small Lucky Block Pack (3 blocks)
| Block | Mesh size | Bones | Idle clip | Particle layers | Colour |
|---|---|---|---|---|---|
| Basic | 5.37 × 2.13 × 2.02 | 3 (root + 1 per wing) | 1.5 s, 37 keyframes | 1 | `#dd7429` orange |
| Epic | 5.08 × 2.86 × 2.90 | 3 | **same 1.5 s clip, same data** | 4 | `#8839ff` purple |
| Mythic | **10.85 × 7.10 × 4.49** | 5 (root + 2 per wing) | 1.0 s, 25 keyframes | 6 | rainbow (below) |

- **Skinned mesh:** one MeshPart per block (named `Text.0xx`, a Blender text object), Plastic, `#a3a2a5`, with one baked TextureID each (Basic `127520840291455`, Epic `126440262273759`, Mythic `122545999583499`). The parts are Anchored + CanCollide, with an AnimationController + Animator and an `AnimSaves` KeyframeSequence. No Animation asset or script ships.
- **Bones:** `Bone` (root) sits at the bottom centre (Basic y −0.84, Epic −1.23, Mythic −2.96). The wing bones `Bone.001`/`.002` sit at (±0.94…0.98, 0.61, −0.35), rolled ±70.3°. Mythic has two-segment wings: inner (±1.76, 1.24, −1.33) at ±104.9° and outer (±2.34, 2.22, −0.91) at ±38.9°.
- **Idle (Loop, Priority Action, baked at 24 fps, all Linear):**
  - Basic/Epic: the root bone bobs **down 0.57 stud** and back 0.2 stud, tilting up to 6.9°. The wings flap **X −58° to +39°**.
  - Mythic: the root bobs only 0.31 stud. The inner wing bones swing Z about ±50°, and the outer bones ±30° with a lag (follow-through). One cycle is 1.0 s, against 1.5 s for the lower tiers.

**Particle layers.** All of them use FacingCamera, LightInfluence 0 (except Mythic L5/L6), random Rotation ±1000, Lifetime 1 (except L1) and Speed 0 (except L1). Every layer except L1 emits from one Attachment below the centre (Epic y −0.7, Mythic −1.35) with full spread and Drag 1.
| Layer | Texture | Flipbook | Rate | Size | Transparency | LE / Br | On |
|---|---|---|---|---|---|---|---|
| L1 sparkle | `70634260868876` | none | 6 (life 0.5, speed 2, Sphere shape = whole mesh volume) | 0→0.675 @0.19, hold to 0.80, →0 | 0 | 1 / 6.99 | all 3 |
| L2 glow | `12906276200` | Grid4x4 OneShot (fps field 5) | 2 | 4 (Mythic 5) | 0 → 0.89 @0.42 → 1 | 1 / 12 | Epic, Mythic |
| L3 | `14394427356` | Grid4x4 OneShot (40) | 2 | 2 (Mythic 3) | 0 → 1 | **23** / 5 | Epic, Mythic |
| L4 | `11389369395` | Grid4x4 OneShot (20) | 2 | 3 (Mythic 5), RotSpeed ±10 | 0 → 1 | 0 / 5 | Epic, Mythic |
| L5 | `13365068138` | **Grid8x8** OneShot (40) | 3 | 7, RotSpeed ±10 | 0 → 1 | 12 / 15, LI 2 | Mythic |
| L6 | `15011471927` | Grid4x4 OneShot (40) | 2 | 5 | 0 → 1 | 10 / 5, LI 1 | Mythic |

- **Rarity = colour + layer count + size + wing segments.** Basic has 1 layer, Epic 4, Mythic 6. Mythic is about 2× the mesh, with bigger sprites and a faster flap.
- **Mythic rainbow** is a ColorSequence over each particle's life: `0 #d12a2a, 0.227 #ffa435, 0.448 #71cb2c, 0.675 #2fc1ff, 0.841 #a335e8, 1 #ff2c87` (L5 uses `#ff2c2c #ffc234 #4fc62b #25a1ff #8026ff #ff218c`). Each sprite cycles through the rainbow in its 1 s life.
- Unverified points:
  - LightEmission 23, 12 and 10, and LightInfluence 2, are outside the documented 0–1 range and probably clamp.
  - In OneShot mode the flipbook plays once over the lifetime, so the stored fps (5/20/40) should have no effect.

### Pickaxes (22 tools, i1–i22)
- **Tool settings (all 22):** CanBeDropped **false**, RequiresHandle **true**, ManualActivationOnly false, no ToolTip, no icon, no scripts. The game must supply names, stats and the swing.
- **Handle (all 22):** 1 MeshPart, Plastic, `#a3a2a5`, RenderFidelity Automatic, **Massless true, CanCollide false, CanTouch true, CanQuery true**, CastShadow true, DoubleSided true (false on i11 and i17). Lune can't read CollisionFidelity here ("malformed property info").
- **Texture:** 20 of 22 share **one atlas** `111849880009474`. i14 (`121765540813600`) and i22 (`122445018433803`) have their own. Those two also have different Grip X/Z, so they may have been added later.
- **Grip:** rotation (0, 90, 0) on all 22. Position is about (0.013, Y, −0.16), with Y stepping from −2.01 to −4.02 as the tool grows. The hand sits 12–24% of the way up the shaft from the bottom end (Grip Y / height = 0.26–0.38).

| Tier | Size (X × Y × Z) | Grip Y | | Tier | Size | Grip Y |
|---|---|---|---|---|---|---|
| i1 | 4.11 × 5.36 × 1.62 | −2.01 | | i12 | 5.14 × 8.66 × 3.97 | −2.97 |
| i2 | 2.95 × 5.83 × 1.99 | −2.01 | | i13 | 5.02 × 10.0 × 4.27 | −3.00 |
| i3 | 4.77 × 6.23 × 2.42 | −2.11 | | i14 | 5.58 × 9.52 × 3.58 | −3.19 |
| i4 | 3.09 × 6.26 × 2.74 | −2.11 | | i15 | 7.44 × 9.85 × 4.24 | −2.98 |
| i5 | 3.84 × 6.48 × 2.24 | −2.31 | | i16 | 7.77 × 9.85 × 4.17 | −3.40 |
| i6 | 3.87 × 6.92 × 1.91 | −2.31 | | i17 | 4.80 × 11.4 × 4.75 | −3.58 |
| i7 | 3.68 × 7.63 × 2.76 | −2.51 | | i18 | 7.16 × 11.7 × 4.76 | −3.16 |
| i8 | 3.67 × 6.86 × 2.23 | −2.37 | | i19 | 6.07 × 10.3 × 4.36 | −3.59 |
| i9 | 4.00 × 7.44 × 2.56 | −2.51 | | i20 | 5.36 × 11.9 × 3.36 | −3.61 |
| i10 | 6.51 × 9.96 × 2.83 | −2.70 | | i21 | 8.57 × 13.4 × 3.90 | −4.02 |
| i11 | 4.62 × 10.5 × 3.20 | −2.71 | | i22 | 10.2 × 14.0 × 5.25 | −3.90 |

- **Progression is size first.** Height goes 5.4 → 14.0 (2.6×) and bounding volume 36 → 747 (21×). The top tier is 2.8× a 5-stud character. The growth isn't smooth: i8 is smaller than i7, and i18 has more volume than i19–i20 (398 vs 274 and 214). Colour differences are in the shared atlas (not viewed), so tiers likely differ by atlas region and shape, not by material.
- **Tier names:** only `i1`–`i22`. Display names must live in game config.
- **Collision group `Hammers`** on every handle. The rbxm doesn't carry group definitions, so the place must register it (`PhysicsService:RegisterCollisionGroup`). Since CanCollide is already false, the group can only affect touches and queries (Touched, raycasts and overlaps with a CollisionGroup set). This is inference: likely so a mining hitbox or ray hits ores but ignores the tool. The name suggests code reused from a hammer game.

### How to use this in our games
- **Stud creature or vehicle look, two routes** (Vanta picks):
  - (a) Parts or meshes split by colour with `Studs` on the big parts, `Small Studs` on dark detail and Neon eyes without studs. This is editable and recolourable, and the variant has to exist in MaterialService.
  - (b) One mesh with the studs baked into a texture or SA. That is fewer parts, but each model is its own texture.
- **Before importing any Animation Editor rig, strip `InitialPoses` and empty `AnimSaves`.** Here that is 66% of the file.
- **Vehicle prop:** body plus one mesh per axle. Spin the axles for a driving prop, or weld everything for a showroom. Toy scale is about 10–13 studs long against a 5-stud character.
- **Lucky block tiers:** keep one mesh and bone layout, and climb by colour, layer count (1 → 4 → 6), sprite size and wing segments. The wing flap is just 2–4 bones at ±40–58°, which is cheap motion that reads as "alive".
- **Tool tiers:** one atlas texture shared by all tiers, Grip rotation fixed at (0, 90, 0), Grip Y moved down as the tool grows (about 0.3 × height), Massless + CanCollide false on the handle.

## Added 2026-11-02: a pro dev's rule, apply the stud texture in Studio, not in Blender
**Source:** Vanta relayed it ("a pro dev said you should be applying the stud texture in studio not in blender"). It is **secondhand and short**: the reason a pro dev gave was **not passed on**, so none is recorded here.
**The rule:** build the model in Blender **without stud geometry or a baked stud texture**; put the stud look on **in Roblox Studio** afterwards.
**How it fits what this note already measured (the vault's own evidence, not a pro dev's words):**
- The studded packs get their look **in Studio**: a Part or MeshPart points at a **`MaterialVariant` named `Studs` (or `Inlet`, `Weld`)** by name, and `StudsPerTile` sets the stud size (see "The big finding: variants by name only" above). So the stud look is a **material setting**, not mesh detail.
- That also lets one mesh take the stud look, or not, by changing a property; the look and the tiling stay adjustable after the model is built.
**What changes in the Blender workflow (suggestions, not yet applied anywhere):**
- Blender meshes stay clean: simple shapes and bevels, a palette or vertex colours, no modelled studs. Where the stud look is wanted, the plan is the Studio-side `MaterialVariant`, plus a `Color` per part.
- The older Blender style recipe (studs as modelled shallow raised squares) is **now in tension** with this rule; it was left unchanged and a dated note was added there: [[Blender Asset Style Recipes]].
- `/model-sheet` and its sheet's "stud reference" panel describe the **look to match**, not how to make it; the skill's step 7 (build in Blender) is unchanged, so **whether the sheet's studs are made as geometry is now answered by this rule: no**.
**Not checked / open:** whether this holds for **every** surface (flat ground vs. a curved MeshPart: UV and stud tiling on meshes were not tested here), how stud size stays consistent across scaled meshes, and a pro dev's reasons. Test on one pilot mesh before relying on it.

## See also
- [[Roblox Textures - Studs, Diamond Plate and Material Packs]]. Stud variant ids, front-face flat studs, the one-variant-per-part skin trick, diamond plate tests. **This note adds:** packs reference variants by name only, a variant is ignored on another base material, the Studs + Weld body/trim pairing, and the two overlay texture ids above.
- a pro dev UI Breakdown - How the Simulator UI Is Built. The same stud language in the UI.

**Back:** [[Maps and Level Design Index]]
