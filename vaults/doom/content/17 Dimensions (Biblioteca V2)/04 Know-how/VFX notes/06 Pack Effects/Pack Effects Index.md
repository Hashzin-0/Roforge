---
tags: [pack-effects, index]
---
# 100+ Combat VFX Pack: all effects as data

Every template in the pack is stored here as **rebuildable data**, so **you don't need the original pack**. Each file in `data/` is `return { {i,p,c,n,pr,a}, ... }`: an instance list with typed properties (format in [[Studio Workflow#Data format]]).

**To rebuild one in Studio**, see [[Studio Workflow#Rebuild an effect from data]]:
1. Install `Tools/VfxBuilder.lua` as `ReplicatedStorage.CombatVfx.VfxBuilder` (with `multi_edit`).
2. Run `execute_luau` with the file's contents wrapped as `local data = (function() <file> end)()`.
3. Call `require(...VfxBuilder).build(data, workspace, CFrame.new(x, y, z))`.
4. Play it with `VfxPlayer.emit(root)`.

A few textures in the pack fail with "not approved for the requester" on some accounts (seen: `106926966774026`, `14687560696`, `16694595394`, `14850580310`). If a layer comes out blank, swap in a same-role texture from [[Texture Library]].

**Columns:** `#` = StudyIndex (the original pack's grid order: rows by Z, then X) · layers = ParticleEmitters · b/t = beams/trails · streams = layers using EmitDuration · life = longest lifetime ÷ TimeScale · family = dominant colour · tex = unique textures.

| # | layers | b/t | streams | life s | family | tex | data | what it is (seen rendered) |
|---|---|---|---|---|---|---|---|---|
| 1 | Platform | – | – | 0 trails | – | – | [pack_001](data/pack_001.lua) | the platform the pack sits on (ignore) |
| 2 | Trails | – | – | 11 trails | – | – | [pack_002](data/pack_002.lua) | 11 trail templates: white/coloured paired trails (width-tapered, LE0 + LE1 Br5-100) |
| 3 | 48 | 0b 0t | 0 | 4.4 | white | 36 | [pack_003](data/pack_003.lua) | showcase: big white flash core, rocks, long tail (4.4 s) |
| 4 | 116 | 0b 0t | 0 | 3.34 | white | 76 | [pack_004](data/pack_004.lua) | showcase: 116-layer combo |
| 5 | 30 | 0b 0t | 0 | 3.14 | coloured | 26 | [pack_005](data/pack_005.lua) | cel-ink IMPACT: grey inked crescent shards, black ink splash strokes, white glow orbs, swirl ring, cel puffs |
| 6 | 6 | 0b 0t | 0 | 3.14 | coloured | 6 | [pack_006](data/pack_006.lua) | mini hit: speed lines + 2 cel puffs |
| 7 | 21 | 0b 0t | 0 | 3.14 | coloured | 20 | [pack_007](data/pack_007.lua) | red ink splatter burst |
| 8 | 7 | 0b 0t | 0 | 3.14 | coloured | 7 | [pack_008](data/pack_008.lua) | dash trail: cel smoke puffs + speed lines |
| 9 | 6 | 0b 0t | 0 | 1.5 | coloured | 6 | [pack_009](data/pack_009.lua) | ground hit: crescent claws, rocks, dirt + green bits |
| 10 | 15 | 0b 0t | 0 | 3.14 | coloured | 15 | [pack_010](data/pack_010.lua) | glowing white crescent swirl ring + puffs |
| 11 | 5 | 0b 0t | 5 | 0.59 | fire/warm | 5 | [pack_011](data/pack_011.lua) | red spark/streak burst (stream) |
| 12 | 5 | 0b 0t | 0 | 0.59 | fire/warm | 5 | [pack_012](data/pack_012.lua) | tiny red hit |
| 13 | 28 | 0b 0t | 0 | 3.14 | fire/warm | 23 | [pack_013](data/pack_013.lua) | yellow electric burst (warm) |
| 14 | 28 | 0b 0t | 0 | 3.14 | coloured | 23 | [pack_014](data/pack_014.lua) | small impact, chromatic core |
| 15 | 28 | 0b 0t | 0 | 3.14 | fire/warm | 23 | [pack_015](data/pack_015.lua) | warm variant of 13 |
| 16 | 54 | 0b 0t | 0 | 1.8 | coloured | 21 | [pack_016](data/pack_016.lua) | white streak burst + liquid droplets + horizontal lens streak (54 layers) |
| 17 | 27 | 0b 0t | 0 | 1.8 | coloured | 21 | [pack_017](data/pack_017.lua) | horizontal streak burst |
| 18 | 10 | 0b 0t | 0 | 3.14 | coloured | 10 | [pack_018](data/pack_018.lua) |  |
| 19 | 17 | 0b 0t | 0 | 1.5 | white | 16 | [pack_019](data/pack_019.lua) |  |
| 20 | 23 | 0b 0t | 23 | 0.85 | coloured | 19 | [pack_020](data/pack_020.lua) |  |
| 21 | 52 | 0b 0t | 21 | 1.31 | coloured | 19 | [pack_021](data/pack_021.lua) |  |
| 22 | 52 | 0b 0t | 21 | 1.31 | coloured | 19 | [pack_022](data/pack_022.lua) |  |
| 23 | 17 | 0b 0t | 0 | 1.5 | white | 16 | [pack_023](data/pack_023.lua) |  |
| 24 | 8 | 0b 0t | 8 | 0.6 | white | 7 | [pack_024](data/pack_024.lua) |  |
| 25 | 8 | 0b 0t | 0 | 0.75 | white | 7 | [pack_025](data/pack_025.lua) |  |
| 26 | 5 | 0b 0t | 0 | 0.5 | white | 5 | [pack_026](data/pack_026.lua) |  |
| 27 | 5 | 0b 0t | 0 | 0.5 | fire/warm | 5 | [pack_027](data/pack_027.lua) |  |
| 28 | 4 | 0b 0t | 0 | 0.3 | fire/warm | 4 | [pack_028](data/pack_028.lua) |  |
| 29 | 3 | 0b 0t | 0 | 0.67 | coloured | 3 | [pack_029](data/pack_029.lua) |  |
| 30 | 13 | 0b 0t | 0 | 0.5 | fire/warm | 12 | [pack_030](data/pack_030.lua) | warm/fire small hit |
| 31 | 13 | 0b 0t | 0 | 0.5 | fire/warm | 12 | [pack_031](data/pack_031.lua) | warm/fire small hit |
| 32 | 13 | 0b 0t | 0 | 0.5 | fire/warm | 12 | [pack_032](data/pack_032.lua) | warm/fire small hit |
| 33 | 3 | 0b 0t | 0 | 0.3 | fire/warm | 1 | [pack_033](data/pack_033.lua) |  |
| 34 | 3 | 0b 0t | 0 | 0.3 | coloured | 3 | [pack_034](data/pack_034.lua) |  |
| 35 | 17 | 0b 0t | 0 | 0.82 | white | 13 | [pack_035](data/pack_035.lua) |  |
| 36 | 3 | 0b 0t | 0 | 0.05 | white | 3 | [pack_036](data/pack_036.lua) |  |
| 37 | 20 | 0b 0t | 0 | 1.2 | fire/warm | 18 | [pack_037](data/pack_037.lua) | fire hit (red-orange, Br 25) |
| 38 | 20 | 0b 0t | 0 | 1.2 | fire/warm | 18 | [pack_038](data/pack_038.lua) | fire hit variant |
| 39 | 20 | 0b 0t | 0 | 1.2 | coloured | 18 | [pack_039](data/pack_039.lua) |  |
| 40 | 25 | 0b 0t | 12 | 4.0 | coloured | 15 | [pack_040](data/pack_040.lua) |  |
| 41 | 14 | 0b 0t | 0 | 0.8 | coloured | 12 | [pack_041](data/pack_041.lua) |  |
| 42 | 16 | 0b 0t | 0 | 1.2 | coloured | 15 | [pack_042](data/pack_042.lua) |  |
| 43 | 14 | 0b 0t | 0 | 1.2 | coloured | 13 | [pack_043](data/pack_043.lua) |  |
| 44 | 9 | 0b 0t | 0 | 0.69 | coloured | 8 | [pack_044](data/pack_044.lua) |  |
| 45 | 15 | 0b 0t | 0 | 1.2 | coloured | 14 | [pack_045](data/pack_045.lua) |  |
| 46 | 34 | 11b 0t | 0 | 0.76 | coloured | 22 | [pack_046](data/pack_046.lua) | small swirl + 11 slash beams (beams last 0.15-0.2 s) |
| 47 | 38 | 0b 0t | 0 | 1.12 | white | 17 | [pack_047](data/pack_047.lua) |  |
| 48 | 33 | 0b 0t | 0 | 1.35 | white | 20 | [pack_048](data/pack_048.lua) |  |
| 49 | 12 | 0b 0t | 12 | 1.0 | white | 9 | [pack_049](data/pack_049.lua) |  |
| 50 | 10 | 0b 0t | 10 | 1.27 | coloured | 4 | [pack_050](data/pack_050.lua) |  |
| 51 | 7 | 0b 0t | 0 | 1.0 | white | 6 | [pack_051](data/pack_051.lua) |  |
| 52 | 13 | 0b 0t | 13 | 1.7 | white | 6 | [pack_052](data/pack_052.lua) |  |
| 53 | 51 | 0b 0t | 8 | 3.54 | white | 25 | [pack_053](data/pack_053.lua) | wind/burst (51 layers) |
| 54 | 2 | 0b 0t | 0 | 0.24 | white | 2 | [pack_054](data/pack_054.lua) |  |
| 55 | 2 | 0b 0t | 0 | 0.24 | fire/warm | 2 | [pack_055](data/pack_055.lua) |  |
| 56 | 7 | 0b 0t | 7 | 1.0 | coloured | 7 | [pack_056](data/pack_056.lua) |  |
| 57 | 6 | 0b 0t | 0 | 0.47 | fire/warm | 6 | [pack_057](data/pack_057.lua) |  |
| 58 | 46 | 0b 0t | 17 | 1.43 | coloured | 38 | [pack_058](data/pack_058.lua) |  |
| 59 | 6 | 0b 0t | 0 | 1.2 | white | 6 | [pack_059](data/pack_059.lua) |  |
| 60 | 12 | 0b 0t | 0 | 1.2 | white | 6 | [pack_060](data/pack_060.lua) |  |
| 61 | 6 | 0b 0t | 0 | 1.2 | white | 6 | [pack_061](data/pack_061.lua) |  |
| 62 | 48 | 0b 0t | 0 | 4.4 | white | 36 | [pack_062](data/pack_062.lua) |  |
| 63 | 6 | 0b 0t | 0 | 1.2 | white | 6 | [pack_063](data/pack_063.lua) |  |
| 64 | 6 | 0b 0t | 0 | 1.2 | white | 6 | [pack_064](data/pack_064.lua) |  |
| 65 | 22 | 0b 0t | 0 | 3.48 | coloured | 19 | [pack_065](data/pack_065.lua) |  |
| 66 | 16 | 0b 0t | 0 | 1.2 | coloured | 8 | [pack_066](data/pack_066.lua) |  |
| 67 | 8 | 0b 0t | 0 | 1.2 | coloured | 8 | [pack_067](data/pack_067.lua) |  |
| 68 | 8 | 0b 0t | 0 | 1.2 | coloured | 8 | [pack_068](data/pack_068.lua) |  |
| 69 | 8 | 0b 0t | 0 | 1.2 | white | 8 | [pack_069](data/pack_069.lua) |  |
| 70 | 19 | 0b 0t | 0 | 2.0 | coloured | 17 | [pack_070](data/pack_070.lua) |  |
| 71 | 5 | 0b 0t | 0 | 0.6 | white | 2 | [pack_071](data/pack_071.lua) |  |
| 72 | 20 | 0b 0t | 0 | 3.0 | white | 17 | [pack_072](data/pack_072.lua) |  |
| 73 | 27 | 0b 0t | 4 | 2.14 | white | 24 | [pack_073](data/pack_073.lua) |  |
| 74 | 75 | 0b 0t | 0 | 2.58 | white | 38 | [pack_074](data/pack_074.lua) | semi-real sparkle burst + glow orbs (75 layers) |
| 75 | 58 | 0b 0t | 0 | 4.4 | white | 44 | [pack_075](data/pack_075.lua) |  |
| 76 | 13 | 16b 0t | 1 | 1.71 | white | 10 | [pack_076](data/pack_076.lua) | smoke-ring vortex + 16 beams |
| 77 | 5 | 0b 0t | 0 | 0.16 | white | 3 | [pack_077](data/pack_077.lua) |  |
| 78 | 7 | 0b 0t | 1 | 1.71 | white | 7 | [pack_078](data/pack_078.lua) |  |
| 79 | 6 | 0b 0t | 0 | 0.5 | coloured | 6 | [pack_079](data/pack_079.lua) |  |
| 80 | 9 | 0b 0t | 0 | 0.5 | coloured | 8 | [pack_080](data/pack_080.lua) |  |
| 81 | 44 | 0b 0t | 0 | 3.0 | fire/warm | 34 | [pack_081](data/pack_081.lua) | FIRE punch hit: b42400 @ Br 25-100, rings 9a2400->white, embers Br100 + gravity (44 layers) |
| 82 | 18 | 0b 0t | 0 | 3.0 | fire/warm | 16 | [pack_082](data/pack_082.lua) | fire variant |
| 83 | 44 | 0b 0t | 0 | 3.0 | fire/warm | 34 | [pack_083](data/pack_083.lua) | fire variant of 81 |
| 84 | 14 | 0b 0t | 0 | 0.6 | white | 10 | [pack_084](data/pack_084.lua) |  |
| 85 | 19 | 0b 0t | 0 | 3.33 | white | 18 | [pack_085](data/pack_085.lua) |  |
| 86 | 16 | 0b 0t | 0 | 1.0 | coloured | 13 | [pack_086](data/pack_086.lua) |  |
| 87 | 43 | 0b 0t | 31 | 0.42 | white | 35 | [pack_087](data/pack_087.lua) |  |
| 88 | 25 | 0b 0t | 0 | 2.03 | white | 20 | [pack_088](data/pack_088.lua) |  |
| 89 | 60 | 0b 0t | 0 | 3.67 | white | 49 | [pack_089](data/pack_089.lua) | SEMI-REAL smoke tunnel shock: layered radial smoke cones, size-49 blast in 0.11 s, ultra streaks |
| 90 | 121 | 0b 0t | 8 | 2.86 | white | 65 | [pack_090](data/pack_090.lua) | SEMI-REAL big smoke explosion (121 layers): mega flash x100, slow-mo smoke rings, dark rings LE-3, rocks Acc -733 |
| 91 | 23 | 0b 0t | 0 | 3.5 | white | 20 | [pack_091](data/pack_091.lua) |  |
| 92 | 5 | 0b 0t | 0 | 0.5 | white | 4 | [pack_092](data/pack_092.lua) |  |
| 93 | 13 | 0b 0t | 0 | 1.7 | white | 10 | [pack_093](data/pack_093.lua) |  |
| 94 | 10 | 0b 0t | 0 | 1.2 | white | 10 | [pack_094](data/pack_094.lua) |  |
| 95 | 20 | 0b 0t | 0 | 3.0 | white | 17 | [pack_095](data/pack_095.lua) |  |
| 96 | 23 | 0b 0t | 16 | 2.3 | white | 15 | [pack_096](data/pack_096.lua) |  |
| 97 | 20 | 0b 0t | 0 | 1.2 | white | 15 | [pack_097](data/pack_097.lua) |  |
| 98 | 58 | 0b 0t | 0 | 4.4 | white | 44 | [pack_098](data/pack_098.lua) |  |

## How to use this index
- **Want an X?** Find the closest description, rebuild it, look at it (see [[Verification]]), then harvest its layers. Keep each texture with its own settings.
- **Fire:** #81/#83 (44 layers), #37/#38, #30–32, #13/#15.
- **Cel-ink anime hits:** #5, #6, #8, #9, #10.
- **Semi-real smoke and shock:** #89, #90, #74, #76.
- **Colour variants:** the same build retinted (red #7/#11, yellow #13).
