---
tags: [pro-block, map/arctic]
map: arctic (workspace)
source: vfx test workspace.borealis
---
# borealis (workspace)

One of the five pro reference blocks in the vfx test place **workspace** (not in a ReplicatedStorage map folder). 38×35×37 studs, 158 emitters, 253 beams. Aurora curtains in purple/blue/green around a 3.5-stud dark crystal core (Block1 Neon #182F43) with contrast fog that keeps it readable in daylight.

Links: [[Pro Reference Blocks]] · [[Arctic Texture Catalog]] · [[Block Anatomy]] (scientific-game copy) · [[Beam Craft]]

## Aurora curtains (the signature)
- `FaceCamera false`, `Segments 100`, width 0→4.4–8.8 (taper), `CurveSize 0 / 2.36`.
- Rainbow ColorSequence (blue→violet→green, 9 stops), Brightness 0.39–1.17.
- **Very slow scroll** TextureSpeed 0.03–0.1, TextureLength 0.125–0.75.
- 3 stacked textures per curtain: 88864937187428, 106644698471013, 72550815923180 (46 curtains × 3).
- Short curtains: 12278581364, 14364460918, 13673635164, 97072380963737, 79744831831100, 76993250470091, 130168789772049.
- Big soft backdrop sheets: width 20–55, CurveSize 4–6, Br 0.02–0.26, TextureSpeed −0.05, textures 74952297548752, 73166456075502, 78483540207499.

## Emitters
- **Core layers** (Disc Inward, LockedToPart): 1851669703, 115839941063445, 87790026409442 (Grid8x8), 103607439203825 (Grid4x4 squash −5), 139973134096587, 122387193182935, 113983969948592 (Grid2x2 loop), 117949787191139, 97144857952800, 114278596683627, 114305132798975, 13762623803 (Grid4x4), 122502270067259 (Grid8x8), 71351942052227 (Grid4x4), 6673021984, 119056994068600, 123987409637572.
- **Vertical flare**, Grid8x8 Br 1000: 99592635413787; 135417099182467 (Grid8x8 loop), 84597609395128.
- **Contrast fog** (LE 0, sinking, ZOffset −16 to −18): 11355872735, 13026594575, 11447021694, 17510992903 (all Grid8x8). Scientific-game recipe: `Contrast` 11355872735, LE 0, Br 1.82, 3-colour navy/purple/green, size 14, T 0.79, life 1–2, rate 80, Speed 7, Disc, Accel −12 Y, Z −16.
- **Star clusters:** 105427977618886 (Grid4x4), 83890933225244 (Grid8x8), 101560992861645, 105068602933805, 114191544484506, 81544089101176, 139851738398320.
- **Detail motes:** 84817802147948, 103626715828661 (Grid8x8), 115742930526861, 78719212883680 (Grid4x4 loop), 128042515206891, 95941917493751 (Grid8x8), 134299351406955, 73743341517682, 131197606107666, 140324718477845, 13190013375 (Grid8x8), 16879573368 (Grid4x4), 139845944844503, 13712007292 (Grid4x4), 95262776027372, 73401626133942 (Grid8x8), 132886084825048.
- **Sparkle filaments:** 74970414136395, 128459532356137, 100711747748543, 16288356764.
- 100300862060592 **fails to load** outside the original game.

## Structure (scientific-game copy)
- `Block1`: Neon #182F43, 4.2 studs, the visible core. Beams1/Beams2 `Flow1-4` (Start/End). `Effect1`: 32 attachments with Flow sub-folders. `Effect2-7`: 3 beams + 1 Texture beam each. Lens-flare and star emitters.
- `Block2`: an invisible Cobblestone twin.
- `Atmosphere`: `Aurora's` (6 folders of 4 attachments, the curtains), `ContrastFog1/2` (dark fog), `VFX4-6` light emitters.
- `BlockVFX`: `VFX1` beams, `VFX3` 5 emitters per face, `VFX2` shards and debris.
- Palette: deep navy (#0B1124 family) body with aurora green/purple/blue gradients.

## Used in my blocks
- [[Case Studies - Pro Reference Era (Sept 28-29)#Glimmerveil]] (aurora curtains × 3 borealis textures, contrast fog).
- Cryolith aura (borealis fan beams; constant-width `Effect2` ribbons side by side make the real curtain, hem needs a fade-in). See [[Auras (Related)]].
