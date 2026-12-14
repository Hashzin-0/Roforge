---
tags: [reference, breakdown, brainrot, mutations, materialvariant, surfaceappearance, rig, bones, templates, gfx-rigs, map-pack, props, security, leaked-study-only]
updated: 2026-11-01
sources:
  - project folder: the pack dump folder (packdump.luau dumps)
  - *.rbxm, *.rbxl (re-read whole with Lune, no 40-per-class cap)
  - "ALL BRAINROTS MODELS WITH ALL MUTATIONS, Eviledon And Tralaledon, Los mewols"
  - "random asset ETFB By kronos (1), Baddies models admin By Kronos, Baddies models SBFT By Kronos"
  - "Low Poly Textures Pack Cartoon Terrain Assets, Default (190), Jobs (91), Fantasy (93), Military (132)"
  - Lune probes in a temp folder/b4_models (br1-br8, grp, floor, bad, gfx, lp)
---
# Reference Breakdown - Brainrot Models, Mutations and Templates

Ten downloaded files were read with Lune. The big one is a 266k-instance brainrot pack that holds every brainrot in every mutation. Counts below are over whole files, not samples.

The main result is **how a "mutation" is built**: a per-part palette slot attribute plus a per-mutation colour table, a MaterialVariant name swap, a Neon swap on one slot and a SurfaceAppearance map swap. The exact values are below.

**Study material only.** Copy the method and the values. Don't ship these meshes, textures, avatars or scripts.

## Rights and security first

| File | Scripts | Verdict |
|---|---|---|
| ALL BRAINROTS MODELS WITH ALL MUTATIONS | 0 | **Clean.** No code. Root folder `fayplestudios`. Brainrot characters are third-party IP; leaked pack |
| Eviledon And Tralaledon | 0 | **Clean.** Brainrot IP |
| Los mewols | 0 | **Clean.** Root folder says "By Watching GIVE CREDIT WHEN YOU ARE USING". Ships an empty "Spoof These Animations" folder (see below) |
| random asset ETFB By kronos (1) | 0 | **Clean.** Ripped "steal/escape for brainrots" game assets |
| Baddies models admin / SBFT By Kronos | 0 | **Clean.** 28 avatar NPCs built from Roblox catalog items |
| Default (190), Jobs (91), Fantasy (93), Military (132) | 0 | **Clean.** GFX rig packs (saved player avatars). Jobs and Military have inert legacy `Sound` objects with `RemoteEvent` children (old character-sound leftovers, no code) |
| 🎨 Low Poly Textures Pack Cartoon Terrain Assets | 3 | **BACKDOOR. Do not open in a live game.** Details below |

### The Low Poly Textures backdoor
- Hidden at `Low Poly Textures.Splitting.Part.Texture.LightConfig`: a **Script parented to a Texture**, so it doesn't show where you'd look. It is enabled. It pretends to be Quenty's old "LightConfig" street-light script.
- `scripts/001_...LightConfig.luau` line 37–44: a fake `FindFirstChild` calls `TypeLibrary.getSignal(game)`, which returns `MarketplaceService, MarketplaceService.GetProductInfo` (`002_...Type.luau` line 137–139).
- It calls `GetProductInfo(Pose.Value).Description`. `Pose` is a **NumberPose** in `EasyConfiguration`, value **90983637061475**.
- `getArchetype` (`002` line 130–134) turns each character of that description into its byte number. The digits become a new asset id, written back into `Pose.Value`.
- `checkChild` (`002` line 142–145) returns `game.JobId ~= ''`. In Studio JobId is empty, so line 72 `if not FindFirstChild('Workspace') then return end` **stops the script in Studio**. It hides from you while you test.
- On a live server it reaches line 86: `require(script:WaitForChild("EasyConfiguration",5).Pose.Value)`. That loads remote code chosen by whoever controls that product description, at any time.
- **Use only the Texture/Part data.** Delete the `Splitting` model's script tree before inserting anything from this file.

### Rights notes
- **Brainrot characters, Baddies characters and the ETFB "Steal/Escape for Brainrots" assets are other people's games and IP.** The mutation pack is a leak of a paid pack.
- **Los Meowls** ships `Spoof These Animations/Idle` and `Walk` with **empty AnimationId**. "Spoof" means re-uploading someone else's animation as your own. Don't do that; animate our own.
- **GFX packs** are copies of real players' avatars (all models named `gfxrhino`) wearing catalog items. Fine as pose and outfit references, not as our characters.

## The brainrot mutation pack: layout

- Root `Folder fayplestudios` → **12 folders × 447 models = 5,364 models** (5,364 AnimationControllers).
- Folders: **Default, Rainbow, Gold, Diamond, Candy, Bloodrot, Lava, Galaxy, Cursed, Divine, Radioactive, YinYang.**
- **Every mutation is a full baked copy.** The same 447 brainrots, same meshes, same bones, same particles, recoloured. A Default folder is 41,961 instances; Cursed is 53,368 (it adds a trait, below).
- **0 scripts, 0 MaterialVariant instances.** Variants are named only, like every other pack (see [[Reference Breakdown - Studded Packs, Map Packs and Props]]).
- Each mutated model has a Model attribute **`__mutation` = folder name** (`"Gold"`, …). Default models don't have it.

## The mutation recipe

### Part attributes: palette slots
Every visible MeshPart has a number attribute **`Color` = palette slot**. A mutation is just a table from slot to colour.

| Slot | Role (from the data) | Default colours look like |
|---|---|---|
| 0 | Invisible root / helper parts | `#a3a2a5` |
| 1 | Main body | the brainrot's main hue |
| 2 | Secondary body | second hue, often white |
| 3 | Third colour | browns, reds |
| 4 | Darkest detail (eyes, outlines, pupils) | mostly `#000000` |
| 5 | One special part (strawberry pattern) | uses its own variant |
| 6 | Highlight / light accent | white, pale |

Counts in Default: `Color` on 6,746 MeshParts and 189 Parts.

**Override and control attributes** (counts in Default):

| Attribute | On | Count | Meaning (from how the baked copies differ) |
|---|---|---|---|
| `CursedColor`, `DivineColor`, `RadioactiveColor`, `YinYangColor` | MeshPart | 304, 232, 198, 788 | Slot to use for that mutation instead of `Color` (values 0–7) |
| `GoldColor`, `DiamondColor`, `GalaxyColor`, `LavaColor`, `CandyColor`, `BloodrotColor` | MeshPart | 9, 8, 17, 9, 3, 1 | Same, rare |
| `IgnoreRainbowColor` | MeshPart | 131 | Rainbow skips this part |
| `IgnoreColor`, `<Mut>Ignore`, `<Mut>IgnoreColor` | MeshPart | 52; Cursed 56, Divine 37, Radioactive 37 | Keep the part's own colour |
| `CursedStud`, `DivineStud`, `RadioactiveStud` | MeshPart | 40, 11, 10 | true/false: give this part the mutation's stud variant or not |
| `CursedIgnoreSurfaceColor` | MeshPart | 5 | Don't tint its SurfaceAppearance |
| `CursedPalette`, `DivinePalette`, `RadioactivePalette` | Model | 69 each (values 1, 4, 5) | Pick an alternate colour table for this model |
| `YinYangPalette` | Model | 111 (1–4) | Pick which way black/white goes |
| `CursedMaterialMode`, `DivineMaterialMode`, `RadioactiveMaterialMode` | Model | 5–6 each (1 or 2) | Material rule variant. Effect not readable without the tool's code |
| `EmissiveStrength` | Model | 22 (0 or 3) | Unknown; likely Neon glow strength for the tool |
| `SurfaceAppearance.Color` | SA | 27 | SA tint slot |

### Colour tables (hex, read from the baked copies)
Single-tint mutations. Every part with that slot gets this colour, whatever it was before:

| Mutation | Slot 1 | Slot 2 | Slot 3 | Slot 4 | Slot 6 | Slot 5 | Stud variant | Neon change |
|---|---|---|---|---|---|---|---|---|
| **Gold** | `#edb200` | `#edc256` | `#d76f01` | `#8b4a00` | `#fff4be` | `#ffa4a4` | `Custom Stud` (unchanged) | none |
| **Diamond** | `#25c4fe` | `#74d4fe` | `#1c89fe` | `#1540fe` | `#b0fffc` | `#a0a2fe` | `Custom Stud` | none |
| **Candy** | `#ffb6ff` | `#ff69b4` | `#ff00fb` | `#c800b4` | `#ffa0e1` | `#ff92f6` | `Custom Stud` | none |
| **Bloodrot** | `#91001b` | `#9a5e64` | `#4b0007` | `#480002` | `#ff989a` | `#797070` | `Custom Stud` | none |
| **Lava** | `#ff5e00` | `#e83d12` | `#e6210f` | `#ffa000` | `#ffa190` | `#ff7070` | `Custom Stud` | **slot 1 → Neon** |
| **Galaxy** | `#aa41d2` | `#7100f3` | `#5700ba` | `#321450` | `#d99dff` | `#505050` | **`Galaxy Stud` on every part** | **slot 1 → Neon** |

- The palettes run **light → dark from slot 1 to 4**, with slot 6 the palest. Slot 4 is 35–60% of slot 1's brightness.
- Gold, Diamond, Candy and Bloodrot change **colour only**. Material counts stay within 2 of Default (SmoothPlastic+Custom Stud 3,768, Plastic 3,504, SmoothPlastic 1,168, Neon 120).
- Lava turns 2,006 parts Neon. Galaxy names `Galaxy Stud` on 8,528 parts (SmoothPlastic 3,593, Plastic 2,928, Neon 2,006, Glacier 1). So the place needs a `Galaxy Stud` variant **for each base material** used, or those parts show plain.
- The tool also paints invisible helper parts (RootPart, VfxInstance) the slot-1 colour. Harmless, T=1.

Special mutations. These use their own slot attribute and alternate palettes:

| Mutation | Palette | Slot 1 | Slot 2 | Slot 3 | Slot 4 | Slot 6 | Variant |
|---|---|---|---|---|---|---|---|
| **Cursed** | default | studded parts `#ff1717`; plain parts `#000000` | `#b10000` **Neon** | studded `#ff1717`; plain `#090909` | studded `#ff1717`; plain `#0b0b0b` | `#ff4949` | `Cursed Stud` |
| Cursed | 4 | same | same | plain `#080808` | plain `#500000` | | |
| **Divine** | default | `#ffe14c` | `#9a9a9a` **Neon** | `#d1d1d1` | `#ffef92` | `#fffa61` | `Divine Stud` |
| Divine | 4 | `#ffcb46` | `#dcdcdc` Neon | `#ffb330` | `#f5faff` | | |
| Divine | 5 | | `#ffe28c` Neon | `#f5faff` | | | |
| **Radioactive** | default | `#33eb00` | `#6ab100` **Neon** | `#2c9c00` | `#205000` | `#b4ff5e` | `Radioactive Stud2` |
| Radioactive | 4 | `#28c600` | `#6ab100` Neon | `#2c9c00` | `#205000` | | |
| Radioactive | 5 | | `#88f800` Neon | `#35c600` | | | |
| **YinYang** | default, 1, 2 | `#ffffff` | `#000000` | `#acacac` **Neon** | `#000000` **Neon** | `#ffffff` | `Custom Stud` |
| YinYang | 3 | `#000000` | `#ffffff` | `#000000` Neon | `#acacac` Neon | `#ffffff` | |
| YinYang | 4 | `#000000` | `#ffffff` | `#ffffff` Neon | `#acacac` Neon | | |

- **Cursed rule:** a part that had the `Custom Stud` variant becomes `#ff1717` + `Cursed Stud`. A plain part becomes near-black. Slot 2 glows dark red. That gives red studs on black with glowing accents.
- **Divine, Radioactive:** slot 1 gets the mutation stud variant, slot 2 goes Neon. Divine's Neon is grey `#9a9a9a`, which glows white-gold next to the yellows.
- Neon counts: Cursed 5,949, YinYang 2,701, Radioactive 2,243, Divine 2,233, Lava 2,006 (Default 115).
- **Rainbow is not baked.** The Rainbow folder's colours equal Default; only `__mutation = "Rainbow"` differs. A runtime script must cycle the hue and skip `IgnoreRainbowColor` parts. That script isn't in the file. The smash eggs game shows one way (below).

### Variant names used
`Custom Stud` (Default, 3,770 parts), `Custom Stud Small`, `2022 Stud`, `2022 Small Stud` (on Glacier), `Galaxy Stud`, `Cursed Stud`, `Divine Stud`, `Radioactive Stud2`, and one pattern variant per mutation: `Strawberry Stud Light/Dark` → `<Mutation> Strawberry Stud Light` (Gold, Diamond, Candy, Bloodrot, Lava, Galaxy, Cursed, Divine, Radioactive, YinYang). The naming rule is **`<Mutation> <Pattern> Stud`**.

Base material is **SmoothPlastic** for studded parts, not Plastic like the Resurface packs. So a `Custom Stud` variant must have `BaseMaterial = SmoothPlastic`. 115 Neon parts in Default also name `Custom Stud`; they only get studs if a Neon variant of that name exists.

### SurfaceAppearance swap
- Default has 440 SAs (`AlphaMode Overlay`, ColorMap only: **0 NormalMaps**, 1 Roughness, 1 Metalness in the whole file). SA `Color` is `#ffffff` on 435.
- **Every recoloured mutation swaps 312 SAs to a second ColorMap set.** The same 312 alternate ids are used by all ten recoloured mutations. Default has 365 unique maps; the file has 677.
- The new SA is then **tinted with `SA.Color` = the part's slot colour.** Gold: `#edb200` ×266, `#edc256` ×63, `#d76f01` ×18. Cursed: `#ff1717` ×350. YinYang: `#ffffff`, `#000000`, `#acacac`.
- So textured parts use "a tint-ready map × SA.Color". The alternate maps were not viewed; they are probably desaturated or greyscale, since one map serves ten hues. Unverified.
- Mutated folders have 419 SAs, not 440. The 21 dropped are mostly stray SAs parented straight to a Model, with no maps.

### What a mutation does NOT change
- **Particles are identical in all 12 folders** (3,138 emitters, same colours). A mutation in this pack has no VFX of its own. Glow comes from Neon only.
- Meshes, bones, attachments and sizes are identical.
- **One exception:** Cursed adds a Model `_Trait.Zombie` to 430 brainrots: small Neon `#ff1717` parts (eyes, 0.10 × 0.31 × 0.37) held by a `RigidConstraint` from their `HeadAttachment` to the head bone's `HeadAttachment`. That adds 3,627 Parts and 3,666 RigidConstraints.

### Applying a mutation at runtime
The pack has no code. It looks like the output of an offline tool that read the attributes and baked 12 copies. Two runtime methods, as options for Vanta:

- **(a) Attribute palette at runtime.** Keep only Default (41,961 instances, 1/12 of the file). On spawn: for each BasePart read `<Mut>Color` or `Color`, set `Color` from the mutation's table, set `MaterialVariant` (and `Material = Neon` for the Neon slot), and for an SA set `ColorMap` to the alternate id and `SA.Color` to the slot colour. Respect the Ignore and Stud flags. Cost: one pass over ~15 parts per model. Tradeoff: needs the alternate maps and a palette table in code.
- **(b) Baked copies, like this pack.** Clone the right folder's model. Zero runtime work, 12× the file size and memory if the catalogue sits in ServerStorage.
- **Shown in the smash eggs game** (`EggConfig.ApplyMutation`, `109_ReplicatedStorage.EggSystem.EggConfig.luau` line 463–487, see [[Reference Breakdown - Smash Eggs for Animals Game]]): a **one-tint formula with no palette slots**. `light = 0.62 + 0.55 × luma(part.Color)`, then `part.Color = mutColor × light` (each channel capped at 1). Neon parts become Plastic. SA parts get `SA.Color = mutColor:Lerp(white, 0.1)`. Rainbow sets hue by height, `fromHSV(heightFraction × 0.85, 0.6, light)`, and SA parts cycle `fromHSV((t × 0.2) % 1, 0.45, 1)` on the client. That's simpler but loses this pack's hand-picked slot colours.

## The brainrot rig
Per model (Default folder, 447 models):

| What | Min / median / max | Total |
|---|---|---|
| MeshParts | 1 / 14 / 102 | 6,969 |
| Bones | 0 / 21 / 141 | 11,291 |
| ParticleEmitters | 0 / 5 / 54 | 3,138 |
| SurfaceAppearances | 0 / 1 / 10 | 440 |
| Height (visible meshes) | 2.9 / **7.7** / 13.6 (p90 10.6) | |

Build, the same on every model:
- **`RootPart`**: invisible Part (T=1, CanCollide false, mostly unanchored), a 0.9–1.5 cube, `PrimaryPart` on 445 of 447. Holds `Attachment BrainrotRootPartAttachment`.
- **`FakeRootPart`** (431 models): invisible Part that holds the **Bone tree**, welded to RootPart by a WeldConstraint. On a few (Tim Cheese) the bones sit in RootPart instead.
- **Every MeshPart has a Motor6D from RootPart**, named `<mesh>Motor6D`. The bones deform the skinned meshes. The Motor6Ds hold rigid pieces.
- `AnimationController` + `Animator`. No Animation or KeyframeSequence ships.
- **`VfxInstance`**: invisible Part sized to the body (Tim Cheese 2.79 × 4.98 × 2.00), welded to RootPart, holding the ParticleEmitters as Box-volume emitters. Big ones nest `vfxinstance1/2` or `floorfx`.
- **Trait attachment points on bones**: `HeadAttachment`, `HatAttachment`, `ForwardHatAttachment`, `TieAttachment`, `MeowlTail`, `MeowlEars1/2`, `CrabRaveClaw1/2`, `Shark Fin`, `ExtinctBones1/2`, `UFOAttachment`, `10BAttachment`. Size attributes on some: CrabRaveClaw 1.71 × 2.39 × 0.77 or 2.29 × 3.21 × 1.03, Shark Fin 0.378 × 2.969 × 2.816. So every model can wear every trait accessory at a fixed bone.
- Part flags: 82,130 of 83,666 MeshParts are **CastShadow on, CanCollide/CanTouch/CanQuery off**, Massless. RenderFidelity Automatic on all.
- Emitters carry attributes `EmitCount`, `EmitDelay`, `EmitDuration`, `ParticleType = "Idle"`, `Size_Start/End/Envelope/Curve`, `TimeScale_*`. That's a VFX-plugin convention: Idle emitters run all the time; EmitCount ones burst.
- Mesh names (`Cube.003`, `Cylinder.012`) and Eviledon's Motor6D names (`Cube_col_260B0CMotor6D` on a `#260b0c` part) show the method: **model in Blender, split the mesh by colour region, name each piece by its hex, import, then colour per part.** Same idea as the split-by-colour pets in the studded note.

## Budget
- **Polycount: not measurable from the file.** A MeshPart only stores the mesh id; triangles live on Roblox's servers. 6,882 unique mesh ids for 83,666 MeshParts, so **almost every part is its own mesh** in Default (6,877 ids for 6,969 parts) and the mutations reuse them.
- **Textures:** 365 SA colour maps for 447 brainrots (+312 mutation maps), no normal maps, no TextureIDs. Particles use 491 unique textures; beams/trails 8.
- **Lights:** 60 PointLights in the whole file (`#ff3737`, `#77ff75`, `#64ff61`, `#ffa2f3`, Brightness 1, Range 10).
- **Instance cost:** about 94 instances per brainrot (14 meshes, 25 bones, ~20 attachments, 5 emitters). Bones cost CPU only while animating. Attachments cost nothing visible.
- **The file is 12× bigger than it needs to be** because of baked mutations: 266k instances, of which one folder is 42k.

Options to cut it (tradeoffs, not decisions): keep only Default and apply mutations at runtime (method a); keep the catalogue in ServerStorage and clone only what's on screen; drop `CastShadow` on small detail meshes; with StreamingEnabled set `ModelStreamingMode = Atomic` per brainrot.

## Single brainrots
| File | What | Build | Notes |
|---|---|---|---|
| **Eviledon And Tralaledon** | A **fusion**: two brainrots in one Model | 21 MeshParts, 42 Bones, 2 FakeRootParts, 2 VfxInstances, 17 emitters, 2 SAs | One VFX set red `#ff3737`, the other blue `#5da6ff`/`#6caeff`. Same emitter stack on both (aura1–3, water1–3, droplets1, arms). Slot attributes (`Color`, `Cursed/Divine/Radioactive/YinYangColor`) but no Model palette attributes |
| **Los Meowls** | "Los" = a group: **3 cats in one Model** | 42 MeshParts, 39 Bones, 3 FakeRootParts, 3 VfxInstances (each with `vfxinstance1/2`), 27 emitters, 3 SAs | Pixel-style VFX: `Pixel Explosion Smoke` 11858773923, `Seperating Pixel Smoke` 16310643442, `Splitting Pixel` 14522793999 (Rate 50 or 12, life 0.33–1.35), `Pixel Star` 13448020277 / 8733414465. Model attributes `CursedPalette 4`, `DivinePalette 4`, `RadioactivePalette 4`, `Divine/RadioactiveMaterialMode 2`. Part flags `CursedStud/DivineStud/RadioactiveStud` true/false |

- **A fusion or group brainrot is just N rigs inside one Model**, each with its own FakeRootPart, bones and VfxInstance, all on one RootPart. No merged skeleton.
- Eviledon's VFX recipe (red copy): `aura1` 85112372540639 Rate 10, life 0.48–1.3, Size ease-out 0 → 1.12, Brightness 5; `aura2` 131264945790137 Rate 35, life 0.27–0.4, T 1 → 0.8 → 1, LightEmission 1; `aura3` 14151918862 Rate 20, Speed 6.35, Drag 8, Brightness 5; `droplets1` 8271975883 Rate 35, Speed 1.7–13.7, Accel (0, −8.6, 0); `water3` 70478286493293 Rate 6, life 1–2, Brightness 25. The blue copy scales sizes ×1.57 for a bigger body.

## Kronos model packs

### random asset ETFB (Steal/Escape-for-Brainrots style assets)
32,970 instances, 0 scripts. Four folders:

**BaseSkins (12 skins × 4 floors).** Default, Money, Gamer, Glitch, Heartbreaker, Valentine, Bastion, Corruption, Lava, Solarflare, Frostspire, Crownfire. The Default skin, measured:

| Piece | Size | Colour |
|---|---|---|
| Floor pivot `Primary` | 4 × 4 × 4, T=1 | |
| Floor spacing | **y 2.0, 23.6, 45.2, 66.8 (21.6 studs per floor)** | |
| `BrainrotFloor` (display strip) | 50 × 0.1 × 5 (floors 2–4: 39 × 0.1 × 5 + `SmallFloor` 5 × 5 for the ladder gap) | `#a3a2a5` |
| `Left/RightFloor` | 50 × 0.1 × 8 | `#b480ff` |
| `Left/RightInnerFloor` | 50 × 0.1 × 5 | `#cdaaff` |
| `OuterLines` | 1-wide lines, 52 × 33 footprint | `#1b2a35` |
| `Supports` | 1 × 21.5 × 1 (4 per floor) | `#1b2a35` |
| `Ladder` rungs | 1 × 1 × 3, every 2 studs | `#5b5d69` |

- **A skin is the same skeleton recoloured or re-dressed.** Default is 116 instances; Corruption is 2,602 (2,257 Plastic parts of detail). Money uses `Studs` on 646 parts in `#ffb000`; Glitch is 968 Neon parts in `#00c738`, `#a100bd`, `#b19c00`, `#0095ac`.
- The navy `#1b2a35` and grey `#5b5d69` are the same trim colours as the solar panels in [[Reference Breakdown - Studded Packs, Map Packs and Props]].

**Brainrots by rarity** (11 folders: Common, Uncommon, Rare, Epic, Legendary, Mythical, Cosmic, Secret, Celestial, Divine, Infinity). No mutation copies. Instead parts carry **`OriginalColor` (Color3)**: the game stores the original colour so a runtime mutation can recolour and later restore. That's method (a) above with a revert. Effect attributes `CFrame/Transparency/Duration/Roation/Size/EmitDelay/TimeBeforeReset` (typo "Roation" is theirs) are another VFX-plugin convention.

**LuckyBlocks**: 27 single MeshParts 1.4–3.1 studs (Common…Infinity, Admin, UFO, Alien, Jackpot, Candy, Doom, Volcanic, FireAndIce…). Simple tiers are one 2.31-stud mesh recoloured (Common `#cecece`, Uncommon `#67ab0f`, Rare `#35ddff`, Epic `#ae49bb`, Legendary `#ffd043`, Mythical `#ff00ff`, Cosmic `#ff0055`) plus a welded `mark` mesh. Fancy ones add a welded `Face`/`Neon`/`Glass`/`Foil` mesh or a Decal face.

**MapVariants** (7): each map Model has a **`Priority` attribute** (Mars 50, Radioactive 100, Arcade 200), so the game can pick which event map overrides another.

| Map | Parts | Main look |
|---|---|---|
| MarsMap | 372 | Plastic+Studs 208; `#934827`, `#ba5c31`, `#c75a39`, `#d5733d` |
| MoneyMap | 1,865 (+234 Unions, 120 meshes) | Studs 1,126; `#ffb000`, `#de9800`, navy `#1b2a35` |
| RadioactiveMap | 395 (+152 Unions) | Studs 343; greys `#5a5659`, `#635f62` + `#009300` |
| ValentinesMap | 961 (+455 meshes) | Studs 661; `#efb838`, `#ff797b`, `#ffc9e0` |
| ArcadeMap | 2,278 | **Neon 1,242**; `#d5733d`, `#1b2a35`, `#24005a`, `#481043` |
| DoomMap | 3,511 | Plastic 3,004; `#301917`, `#958988`, `#b64e40` |
| FireAndIceMap | 5,327 | `#0989cf` vs `#4a1f1f`/`#740000` (two halves) |

### Baddies models (admin and SBFT)
- **28 R6 NPC characters** each (Isaguzz, Mikuzz, Alien Baddie, Soldier Guzz… the same 28 in both files). Built from **Humanoid + HumanoidDescription + classic catalog Accessories + Shirt/Pants + CharacterMesh + BodyColors.** No custom meshes.
- **The admin file adds one `Admin` folder per character**: a dark aura on three Attachments. All emitters LightEmission 0, so the dark colours **darken** what's behind them:

| Attachment | Offset | Emitter | Values |
|---|---|---|---|
| Middle | (0, 0, 0) | Fire1 | 16676544947, Rate 15, life 0.7, Size 0 → 4.09 @0.42 → 10, colour `#000000` |
| Middle | | Lighting1 ×2 | 16664675233, Rate 5, life 0.6, Size 3, `#210000` and `#480000` |
| Top | (0, 3.3, 0) | Beam | 14191603094, Width 14 → 30, `#ff0004` |
| Under | (0, −3, 0) | ParticleEmitter | 84427792951578, Rate 10, life 1, Size 10 → 6.1, `#430000` |
| Under | | Specks1 ×2 | 75202463, Rate 100, life 0.8–1, Speed 20, `#660c02` and `#ff1f06` |

That is a full "boss aura" from 3 attachments and 7 emitters, reusable as a pattern on any character.

## Template and avatar packs

### Default (190), Jobs (91), Fantasy (93), Military (132): GFX rig packs
**Not Roblox Studio templates.** They are "gfxrhino" GFX packs: places full of saved player avatars, grouped by theme, for posing thumbnails and icons. The number in the file name is the rig count. All models are named `gfxrhino`; 0 scripts; empty ServerStorage, ReplicatedStorage and StarterGui; a Baseplate; Lighting with Sky, SunRays, Atmosphere, Bloom and DepthOfField.

| File | Folders (rigs) | Rig types |
|---|---|---|
| Default (190) | Female 42, Male 134, Noobs 14 | 188 R6, 2 R15 |
| Jobs (91) | Chefs 9, Suits 16, Doctors 10, Police 20, Farmers 16, Firefighters 11, Builders 9 | mostly R6, 7 R15 |
| Fantasy (93) | Wizards 15, Other 12, Demons/Angels 33, Royalty/Knights 20, Zombies/Orcs 13 | all R6 (+1 non-humanoid model) |
| Military (132) | Winter 4, Military 77, SWAT 35, Pilots 6, Old 10 | all R6; 18 Animation objects, 162 Sounds |

- The `Configuration` + `ObjectValue ThumbnailCameraTarget` + `CFrameValue ThumbnailCameraValue` triplets (229 in Default) come with catalog Accessories. They are the catalog thumbnail camera, not pack data.
- Useful as: outfit references per theme (police, chef, knight, SWAT), and R6 rigs to pose for GFX. Use our own avatars or NPC outfits in shipped art.

### Low Poly Textures Pack (cartoon terrain)
- 388 SmoothPlastic tiles 9 × 1 × 9 (plus a few Neon), **each with 6 Textures, one per face**. 395 unique textures. StudsPerTile is mostly **9 × 9** (1,563 of 2,399), so one tile shows one texture repeat; others 7, 5, 4, 3, 2.
- Two extra models, `Gradients` (35) and `Splitting` (27). `Splitting` holds the backdoor above.
- The method (a texture per face on a 9-stud tile) is fine to copy. The textures themselves are unknown-licence.

## What this teaches
1. **A mutation = slot attribute × palette table.** Tag each part with a slot (1 main, 2 secondary, 3 third, 4 darkest, 6 highlight, 0 helper) once. Then any number of mutations is a small colour table.
2. **Palettes go light → dark from slot 1 to 4.** Gold `#edb200 → #edc256 → #d76f01 → #8b4a00`, Diamond `#25c4fe → #74d4fe → #1c89fe → #1540fe`.
3. **High tiers add a material change, not just colour:** one slot goes Neon (Lava, Galaxy, Cursed, Divine, Radioactive, YinYang), and the studs swap to a named variant (`Galaxy Stud`, `Cursed Stud`…).
4. **Per-model escape hatches matter:** `<Mut>Palette` for models where the default mapping looks bad, `Ignore` flags for eyes, `Stud` flags for parts that shouldn't get studs.
5. **Textured parts: swap to a tint-ready map, then set `SA.Color`.** One map set serves ten hues.
6. **The pack has no mutation VFX.** Glow comes from Neon. Particles stay the brainrot's own.
7. **Traits are accessories on fixed bone attachments,** sized by attribute, held by RigidConstraint. Every model shares the attachment names.
8. **Fusions and groups are several rigs in one Model,** not a merged skeleton.
9. **Store `OriginalColor` if you recolour at runtime** (ETFB) so the base colour can come back.
10. **Check "texture" and "terrain" packs for scripts.** The Low Poly pack hides a Studio-proof remote `require` inside a Texture.

## How to use this in our games
- **Mutation system** (options for Vanta; numbers above):
  - (a) Runtime palette from slot attributes. Small file, needs a palette table and an alternate SA map per textured mesh.
  - (b) Baked copies per mutation. No runtime work, 12× instances.
  - (c) The smash-eggs one-tint formula. No slot tagging, less control.
- **If we build our own brainrot-style creatures:** Blender model split by colour region, one MeshPart per region named by role, a `Color` slot attribute on each, an invisible RootPart (PrimaryPart) with Motor6Ds out, bones under a FakeRootPart, a VfxInstance box part for emitters, and named trait attachments on the head and body bones.
- **Before importing any of these:** delete the Low Poly `Splitting` scripts; don't ship Brainrot/Baddies/ETFB art; don't "spoof" animations.
- **Variants:** our place must have a variant for each name *and* each base material the parts use (SmoothPlastic here, not Plastic). See [[Roblox Textures - Studs, Diamond Plate and Material Packs]].
- **Character aura:** the Baddies admin aura (3 attachments, 7 emitters, dark colours at LightEmission 0) is a ready pattern for VIP, admin or boss auras. Use our own textures.
- **Base layout reference:** the ETFB 4-floor base (21.6 studs per floor, 52 × 33 footprint, 50-stud display strip) for a Steal-style base. See [[Steal-Style Games]].

## See also
- [[Reference Breakdown - Studded Packs, Map Packs and Props]]. Variants by name only, Studs + Weld trim, a variant ignored on another base material. **This note adds:** the palette-slot mutation recipe, per-mutation variant names on SmoothPlastic, the SA tint swap, the brainrot rig and the Low Poly backdoor.
- [[Reference Breakdown - Smash Eggs for Animals Game]]. A whole egg/animal game with a runtime mutation formula.
- [[Pets, Eggs, and Collection Indexes]], [[Steal-Style Games]].

**Back:** [[Maps and Level Design Index]]
