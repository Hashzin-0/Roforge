---
tags: [pro-block, map/lava]
map: lava
source: vfx test ReplicatedStorage.lava.magma
---
# magma (Lava)

Pro block from `ReplicatedStorage.lava.magma` in the vfx test place. (extents 4,4,4; 30 emitters, 0 beams, 0 trails)

Map catalog: [[Lava Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Screenshot (Play mode, fully loaded)
![[lava_magma.jpg]]

## What it looks like
- cube faces covered with LockedToPart flipbook fire on 4 face parts (orange/yellow), thin gold neon edges, dark smoke halo around, rising embers. Simple but complete.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #5d3403 t0 x1, MeshPart Neon #ff8c08 t0 x1; invisible anchors: 0
- MeshParts: `16563767062` x1
- Other: PointLight #ff710c B2 R8 x1
- Emitters (top recipes):
  - x2 · `14735002879` single tiny dot off-center (maybe spark) · LE 1 · B 25 · FC · size[0:2 1:0] · tr[0:1 0.502:0 1:1] · life 2-3 · rate 5 · spd 3.333-5.333 · rotSpd -2-2 · rot -360-360 · drag 1 · spread 360,360 · col ff3f05
  - x1 · `11163755167` flipbook 4x4 swirl fire flicks (flame curls) · LE 0 · B 0.3 · VPerp · flip Grid4x4/OneShot/10-20 · size[0:1.019 1:1.019] · tr[0:1 0.504:0 1:1] · life 3-4 · rate 10 · spd 0.001 · rotSpd -20-20 · rot -180-180 · z 0.011 · locked · col 3e1500
  - x1 · `13336761812` flipbook 4x4 fire/flame burst dissipating · LE 1 · B 6 · VPerp · flip Grid4x4/OneShot/10-20 · size[0:1.141~0.571 0.496:1.025~0.571 1:1.141~0.571] · tr[0:1 0.504:0 1:1] · life 2-3 · rate 10 · spd 0.001 · rotSpd -2-2 · rot -180-180 · z 0.001 · locked · col ff5805
  - x1 · `11163755167` flipbook 4x4 swirl fire flicks (flame curls) · LE 0 · B 0.3 · VPerp · flip Grid4x4/OneShot/10-20 · size[0:1.019 1:1.019] · tr[0:1 0.504:0 1:1] · life 3-4 · rate 10 · spd 0.001 · rotSpd -20-20 · rot -180-180 · z 0.011 · locked · col 3e1500
  - x1 · `11163755167` flipbook 4x4 swirl fire flicks (flame curls) · LE 0 · B 0.3 · VPerp · flip Grid4x4/OneShot/10-20 · size[0:1.019 1:1.019] · tr[0:1 0.504:0 1:1] · life 3-4 · rate 10 · spd 0.001 · rotSpd -20-20 · rot -180-180 · z 0.011 · locked · col 3e1500
  - x1 · `11163755167` flipbook 4x4 swirl fire flicks (flame curls) · LE 0 · B 0.3 · VPerp · flip Grid4x4/OneShot/10-20 · size[0:1.019 1:1.019] · tr[0:1 0.504:0 1:1] · life 3-4 · rate 10 · spd 0.001 · rotSpd -20-20 · rot -180-180 · z 0.011 · locked · col 3e1500
  - x1 · `11163755167` flipbook 4x4 swirl fire flicks (flame curls) · LE 0 · B 0.3 · VPerp · flip Grid4x4/OneShot/10-20 · size[0:1.019 1:1.019] · tr[0:1 0.504:0 1:1] · life 3-4 · rate 10 · spd 0.001 · rotSpd -20-20 · rot -180-180 · z 0.011 · locked · col 3e1500
  - x1 · `13336761812` flipbook 4x4 fire/flame burst dissipating · LE 1 · B 6 · VPerp · flip Grid4x4/OneShot/10-20 · size[0:1.141~0.571 0.496:1.025~0.571 1:1.141~0.571] · tr[0:1 0.504:0 1:1] · life 2-3 · rate 10 · spd 0.001 · rotSpd -2-2 · rot -180-180 · z 0.001 · locked · col ff5805
  - x1 · `13336761812` flipbook 4x4 fire/flame burst dissipating · LE 1 · B 6 · VPerp · flip Grid4x4/OneShot/10-20 · size[0:1.141~0.571 0.496:1.025~0.571 1:1.141~0.571] · tr[0:1 0.504:0 1:1] · life 2-3 · rate 10 · spd 0.001 · rotSpd -2-2 · rot -180-180 · z 0.001 · locked · col ff5805
  - x1 · `13336761812` flipbook 4x4 fire/flame burst dissipating · LE 1 · B 6 · VPerp · flip Grid4x4/OneShot/10-20 · size[0:1.141~0.571 0.496:1.025~0.571 1:1.141~0.571] · tr[0:1 0.504:0 1:1] · life 2-3 · rate 10 · spd 0.001 · rotSpd -2-2 · rot -180-180 · z 0.001 · locked · col ff5805
  - x1 · `13336761812` flipbook 4x4 fire/flame burst dissipating · LE 1 · B 6 · VPerp · flip Grid4x4/OneShot/10-20 · size[0:1.141~0.571 0.496:1.025~0.571 1:1.141~0.571] · tr[0:1 0.504:0 1:1] · life 2-3 · rate 10 · spd 0.001 · rotSpd -2-2 · rot -180-180 · z 0.001 · locked · col ff5805
  - x1 · `13336761812` flipbook 4x4 fire/flame burst dissipating · LE 1 · B 6 · VPerp · flip Grid4x4/OneShot/10-20 · size[0:1.141~0.571 0.496:1.025~0.571 1:1.141~0.571] · tr[0:1 0.504:0 1:1] · life 2-3 · rate 10 · spd 0.001 · rotSpd -2-2 · rot -180-180 · z 0.001 · locked · col ff5805
  - x1 · `14442131728` flipbook 4x4 splash/smoke bursts (white, blot… · LE 0 · B 2 · VPerp · flip Grid4x4/OneShot/10-20 · size[0:1.141~0.571 0.499:0.713~0.641 1:1.648~0.713] · tr[0:1 0.499:0.225~0.056 1:1] · life 2-3 · rate 10 · spd 0.001 · rotSpd -2-2 · rot -180-180 · z 0.002 · locked · col 391000
  - x1 · `14442131728` flipbook 4x4 splash/smoke bursts (white, blot… · LE 0 · B 2 · VPerp · flip Grid4x4/OneShot/10-20 · size[0:1.141~0.571 0.499:0.713~0.641 1:1.648~0.713] · tr[0:1 0.499:0.225~0.056 1:1] · life 2-3 · rate 10 · spd 0.001 · rotSpd -2-2 · rot -180-180 · z 0.002 · locked · col 391000
  - …15 more distinct recipes
