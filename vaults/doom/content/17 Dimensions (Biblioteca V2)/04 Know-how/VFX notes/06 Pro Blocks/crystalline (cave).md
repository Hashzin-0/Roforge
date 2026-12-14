---
tags: [pro-block, map/cave]
map: cave
source: vfx test ReplicatedStorage.cave.crystalline
---
# crystalline (Cave)

Pro block from `ReplicatedStorage.cave.crystalline` in the vfx test place. (extents 40,44.5,40; 39 emitters, 76 beams, 0 trails)

Map catalog: [[Cave Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

> [!tip] Tier reference
> This is the user's matching pro block for **Tier 3 (1/800K-1/9M)**. See [[Tier Style Guide#Tier 3]] and [[Rarity Tiers and Size]].

## Screenshot (Play mode, fully loaded)
![[cave_crystalline.jpg]]

## What it looks like
- glass star cube, white ribbon loop, 3 beam-outline crystal spires with halos, falling streaks, starry grey-blue nebula.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part ForceField #d9e2ff t-0.01 x1; invisible anchors: 29
- Emitters (top recipes):
  - x9 · `115470063682950` sharp 8-point star sparkle · LE 1 · B 0.25 · VPerp · size[0:0.5 1:0] · tr[0:1 0.5:0 1:1] · life 0.5-1 · rate 50 · spd 0.001 · z 1 · locked · squash[0:0 0.5:0~0.188 1:0] · col a9aaff
  - x4 · `18454329983` thin outlined 4-point star · LE 1 · B 1 · VPerp · size[0:2 1:5] · tr[0:1 0.5:0.85 1:1] · life 2 · rate 20 · spd 0.25 · locked · col d9d9ff
  - x3 · `17332831347` flipbook 8x8 tiny faint puffs · LE -3 · B 0.25 · FC · flip Grid8x8/OneShot/1 · size[0:5.826~1.742 1:6.426~2.162] · tr[0:1 0.5:0.565 1:1] · life 4-6 · rate 17 · spd 0.01 · rotSpd -5-5 · rot -180-180 · z -10.1 · locked · col d5d7ff
  - x3 · `126300425138523` iridescent crystal cluster blob (holo colors) · LE 1 · B 0.05 · FC · size[0:7.838~1.742 1:8.018~1.982] · tr[0:1 0.5:0.803 1:1] · life 4-6 · rate 20 · spd 0.01 · rotSpd -2-2 · rot -180-180 · z -10 · locked · col d5d7ff
  - x3 · `18543716576` faint speckle field · LE 1 · B 0.25 · VPerp · size[0:4 1:4] · tr[0:1 0.5:0.25 1:1] · life 3-5 · rate 50 · spd 0.001 · rotSpd -5-5 · rot -360-360 · locked · spread 180,180 · col e0e3ff
  - x3 · `16512006463` small soft dot glow · LE 1 · B 10 · FC · size[0:0 0.198:0.688~0.313 0.6:0.375~0.08 1:0] · tr[0:1 0.5:0 1:1] · life 1-3 · rate 20 · spd 0.25-0.5 · locked · drag 0.5 · spread 180,180 · col ffffff
  - x2 · `16879800718` white square with soft glow · LE 1 · B 10 · VPar · size[0:0.375~0.375 1:0] · tr[0:1 0.1:0.75 0.902:0.75 1:1] · life 5-10 · rate 15 · spd 4-5 · rot 90 · locked · squash[0:6 1:6] · drag 0.75 · col e2e5ff
  - x1 · `123745944369120` soft cloud ball · LE 1 · B 0.025 · VPerp · size[0:8 1:5] · tr[0:1 0.5:0.85 1:1] · life 5-7 · rate 20 · spd 0.001 · rot -360-360 · spread 180,180 · col e0e3ff · Sphere/Volume/Outward
  - x1 · `17332831347` flipbook 8x8 tiny faint puffs · LE -3 · B 0.5 · FC · flip Grid8x8/OneShot/1 · size[0:5.826~1.742 1:6.426~2.162] · tr[0:1 0.5:0.565 1:1] · life 4-6 · rate 17 · spd 0.01 · rotSpd -5-5 · rot -180-180 · z -10.1 · locked · col d5d7ff · Sphere/Volume/Outward
  - x1 · `126300425138523` iridescent crystal cluster blob (holo colors) · LE 1 · B 0.025 · FC · size[0:10 1:10] · tr[0:1 0.5:0.803 1:1] · life 4-6 · rate 20 · spd 0.01 · rotSpd -2-2 · rot -180-180 · z -10 · locked · col d5d7ff · Sphere/Volume/Outward
  - x1 · `123745944369120` soft cloud ball · LE 1 · B 0.001 · VPerp · size[0:25 1:25] · tr[0:1 0.5:0.85 1:1] · life 5-7 · rate 20 · spd 0.001 · rot -360-360 · spread 180,180 · col e0e3ff · Sphere/Volume/Outward
  - x1 · `123745944369120` soft cloud ball · LE 0 · B 0.1 · VPerp · size[0:8 1:5] · tr[0:1 0.499:0.75 1:1] · life 5-7 · rate 20 · spd 0.001 · rot -360-360 · z -1 · spread 180,180 · col e0e3ff · Sphere/Volume/Outward
  - x1 · `17332831347` flipbook 8x8 tiny faint puffs · LE -3 · B 1 · FC · flip Grid8x8/OneShot/1 · size[0:5.826~1.742 1:6.426~2.162] · tr[0:1 0.5:0.565 1:1] · life 4-6 · rate 17 · spd 0.01 · rotSpd -5-5 · rot -180-180 · z -10.1 · locked · col d5d7ff · Sphere/Volume/Outward
  - x1 · `126300425138523` iridescent crystal cluster blob (holo colors) · LE 1 · B 0.1 · FC · size[0:7.838~1.742 1:8.018~1.982] · tr[0:1 0.5:0.803 1:1] · life 4-6 · rate 20 · spd 0.01 · rotSpd -2-2 · rot -180-180 · z -10 · locked · col d5d7ff · Sphere/Volume/Outward
  - …5 more distinct recipes
- Beams:
  - x24 · `119237127898216` frosty feathered vertical streak (ice fern be… · LE 1 · B 0.5 · face · Stretch · len 1 · w 1/1 · curve 0/0 · seg 10 · tspd 0.5 · tr[0:1 0.5:0 1:1] · col e1e1ff
  - x15 · `14545014898` wispy energy beam strip (soft flame streak ve… · LE 1 · B 1 · face · Stretch · len 0.25 · w 0/1 · curve 0/0 · seg 50 · tspd 0.25 · tr[0:1 0.5:0 1:1] · col cbd2ff
  - x15 · `14545014898` wispy energy beam strip (soft flame streak ve… · LE 1 · B 1 · face · Stretch · len 0.25 · w 1/0 · curve 0/0 · seg 50 · tspd 0.25 · tr[0:1 0.5:0 1:1] · col cbd2ff
  - x15 · `14545014898` wispy energy beam strip (soft flame streak ve… · LE 1 · B 1 · face · Stretch · len 0.25 · w 0.5/0.5 · curve 0/0 · seg 50 · tspd 0.25 · tr[0:1 0.5:0 1:1] · col cbd2ff
  - x1 · `14545014898` wispy energy beam strip (soft flame streak ve… · LE 1 · B 1 · 3D · Stretch · len 0.25 · w 0.5/0.5 · curve 0.87/0.87 · seg 50 · tspd 0.25 · tr[0:0 1:0] · col cbd2ff
  - x1 · `14545014898` wispy energy beam strip (soft flame streak ve… · LE 1 · B 1 · 3D · Stretch · len 0.25 · w 0.5/0.5 · curve -0.87/-0.86 · seg 50 · tspd 0.25 · tr[0:0 1:0] · col cbd2ff
  - x1 · `14545014898` wispy energy beam strip (soft flame streak ve… · LE 1 · B 1 · 3D · Stretch · len 1 · w 0/1 · curve -10/0 · seg 50 · tspd 0.25 · tr[0:1 1:0] · col cbd2ff
  - x1 · `14545014898` wispy energy beam strip (soft flame streak ve… · LE 1 · B 1 · 3D · Stretch · len 1 · w 1/1 · curve -10/0 · seg 50 · tspd 0.25 · tr[0:0 1:0] · col cbd2ff
  - …3 more distinct recipes
