---
tags: [pro-block, map/lava]
map: lava
source: vfx test ReplicatedStorage.lava.vulcan
---
# vulcan (Lava)

Pro block from `ReplicatedStorage.lava.vulcan` in the vfx test place. (extents 9.4,9.4,9.4; 52 emitters, 0 beams, 0 trails)

Map catalog: [[Lava Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Screenshot (Play mode, fully loaded)
![[lava_vulcan.jpg]]

## What it looks like
- same lava-face technique + tilted dark-red translucent panels (squares) behind + ember sprinkle + dark ash. 

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part CrackedLava #000000 t0 x1, Part Pavement #000000 t0 x1, MeshPart Fabric #531010 t0 x1; invisible anchors: 11
- MeshParts: `13490279224` x1
- Other: PointLight #ff2d0d B1 R17 x1; PointLight #ff790b B1 R16 x1; Highlight fill #1c0a56 t1.25 out #ffffff t0.99 AlwaysOnTop x1
- Emitters (top recipes):
  - x6 · `105226333032359` flipbook 8x8 on black: bright smoke/explosion… · LE 1 · B 0.85 · VPerp · flip Grid8x8/OneShot/1/rand · size[0:0.846 1:1.015] · tr[0:1 0.504:0 1:1] · life 1-2 · rate 25 · spd 0.003 · z 1 · locked · col da1a1a>ff7c35
  - x6 · `11597664950` flipbook 4x4 sparkle/ember clusters fading · LE 1 · B 12 · VPerp · flip Grid4x4/Loop/1/rand · size[0:1.269 1:1.269~0.397] · tr[0:1 0.504:0 1:1] · life 1-2 · rate 22 · spd 0.004 · rot -360-360 · locked · col da1a1a>a13a0f
  - x6 · `11597664950` flipbook 4x4 sparkle/ember clusters fading · LE 0.3 · B 0.015 · VPerp · flip Grid4x4/Loop/1/rand · size[0:1.269 1:1.269~0.397] · tr[0:1 0.206:0 … 1:1] · life 1-2 · rate 9 · spd 0.004 · rot -360-360 · z 1.1 · locked · col da1a1a>ff6f21
  - x6 · `108671638834303` faint specks · LE 1 · B 25 · VPerp · size[0:1.86 1:1.86] · tr[0:1 0.504:0 1:1] · life 1-2 · rate 22 · spd 0.004 · rotSpd -11-11 · rot -360-360 · z 2 · locked · col da2b2b>ff6f21
  - x6 · `16771440490` flipbook 4x4 dark smoke/rock puffs · LE -1.2 · B 15 · VPerp · flip Grid4x4/Loop/1/rand · size[0:0.76~0.507 1:0.76~0.538] · tr[0:1 0.5:0.256~0.256 1:1] · life 1-2 · rate 30 · spd 0.004 · rot -360-360 · z 0.99 · locked · col da2b2b>ff752b
  - x6 · `12830011666` flipbook 8x8 small wisps/puffs · LE 0.33 · B 0 · VPerp · flip Grid8x8/OneShot/1/rand · size[0:0.881~0.386 1:1.404~0.386] · tr[0:1 0.504:0 1:1] · life 2 · rate 11 · spd 0.004 · rot -360-360 · z 1.11 · locked · col da1a1a>ff6f21
  - x1 · `9281305957` smoky swirl ring glowing · LE 1 · B 0.3 · VPar · size[0:3.76 1:0] · tr[0:1 0.505:0.538~0.35 1:1] · life 3 · rate 5 · spd 0.001 · z 6 · spread 360,360 · col ff6214
  - x1 · `71358984643933` dusty speckle ring cloud · LE 1 · B 6 · FC · size[0:1.763~0.352 0.1:1.763~0.352 … 1:1.763~0.352] · tr[0:1 0.504:0 1:1] · life 2-5 · rate 9 · spd 0 · rotSpd -10-10 · rot -360-360 · z 3 · locked · col ff571a>ff1c1c · Sphere/Volume/Outward
  - x1 · `111264901914115` speckle nebula cluster · LE 0 · B 0.3 · FC · size[0:4.7 1:4.7] · tr[0:1 0.497:0.775 1:1] · life 2-5 · rate 12 · spd 0 · rotSpd -10-10 · rot -360-360 · z -10 · locked · col ff5c11>ff3535 · Sphere/Volume/Outward
  - x1 · `71358984643933` dusty speckle ring cloud · LE 0 · B 0 · FC · size[0:3.133 1:3.133] · tr[0:1 0.504:0 1:1] · life 2-5 · rate 12 · spd 0 · rotSpd -10-10 · rot -360-360 · locked · col ff2525 · Sphere/Volume/Outward
  - x1 · `129568142890714` faint smoky ring · LE -1.5 · B 0.1 · FC · size[0:4.7 1:4.7] · tr[0:1 0.496:0.712 1:1] · life 2-5 · rate 6 · spd 0 · rotSpd -10-10 · rot -360-360 · z 2 · locked · col ff1414>ff7113 · Sphere/Volume/Outward
  - x1 · `105475234358933` nebula dust with stars · LE -1 · B 0 · FC · size[0:1.469 1:1.469] · tr[0:1 0.504:0 1:1] · life 2-5 · rate 12 · spd 0 · rotSpd -10-10 · rot -360-360 · z -8 · locked · col ff6619>ff2e2e · Sphere/Volume/Outward
  - x1 · `76294528710224` grainy cloud ball · LE -0.5 · B 0.1 · FC · size[0:2.938 1:2.938] · tr[0:1 0.498:0.344~0.1 1:1] · life 2-5 · rate 12 · spd 0 · rot -360-360 · z -3 · locked · col ff530f>ff4646 · Sphere/Volume/Outward
  - x1 · `80244224184875` faint speckle cloud · LE -3 · B 0.5 · FC · size[0:1.763~0.352 0.1:1.763~0.352 … 1:1.763~0.352] · tr[0:1 0.504:0 1:1] · life 2-5 · rate 3 · spd 0 · rotSpd -10-10 · rot -360-360 · z 2.2 · locked · col ff5d0c · Sphere/Volume/Outward
  - …8 more distinct recipes
