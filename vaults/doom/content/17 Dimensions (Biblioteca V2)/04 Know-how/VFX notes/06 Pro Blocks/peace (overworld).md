---
tags: [pro-block, map/overworld]
map: overworld
source: vfx test ReplicatedStorage.overworld.peace
---
# peace (Overworld)

Pro block from `ReplicatedStorage.overworld.peace` in the vfx test place. (extents 4.059,4.6,4.059; 36 emitters, 0 beams, 0 trails)

Map catalog: [[Overworld Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #224408 t0 x1, MeshPart Neon #4eff1d t0 x1; invisible anchors: 1
- MeshParts: `16563767062` x1
- Other: PointLight #40ff2b B2 R8 x1
- Emitters (top recipes):
  - x1 · `13744848433` on black: scattered petal/leaf sprites (seed … · LE 1 · B 2 · FC · flip Grid4x4/OneShot/1 · size[0:0.465 1:0] · tr[0:1 0.501:0 1:1] · life 1-2 · rate 20 · spd 0.003 · rotSpd -2-2 · rot -180-180 · z 2 · locked · spread 180,180 · col 7cff92
  - x1 · `13958135782` soft smoky swirl cloud · LE 1 · B 0.5 · VPerp · size[0:4.104 0.041:4.11 … 1:6.765] · tr[0:1 0.497:0.788~0.213 1:1] · life 1-2 · rate 20 · spd 0.001 · rotSpd -2-2 · rot -180-180 · z -0.5 · locked · ts 0.5 · spread 180,180 · col 16ff0a
  - x1 · `11414312820` wispy smoke curl (single) · LE 1 · B 0.5 · VPerp · size[0:4.309 0.041:4.315 … 1:7.103] · tr[0:1 0.494:0.856~0.144 1:1] · life 1-2 · rate 20 · spd 0.001 · rotSpd -2-2 · rot -180-180 · z -0.5 · locked · ts 0.5 · spread 180,180 · col 67d865
  - x1 · `13958110279` soft wisp curls (flame swirl) · LE 1 · B 1 · FC · size[0:4.104 0.041:4.11 … 1:6.765] · tr[0:1 0.499:0.944~0.056 1:1] · life 1-2 · rate 20 · spd 2.706-4.059 · rotSpd -2-2 · rot -180-180 · z -0.5 · locked · ts 0.5 · drag 1 · spread 180,180 · col 73ff6c
  - x1 · `16878181512` small bright dot glow · LE 1 · B 5 · FC · size[0:0 0.1:0.55 … 1:0] · tr[0:1 0.494:0 1:1] · life 1-2 · rate 20 · spd 2.706-4.059 · rotSpd -2-2 · rot -180-180 · z -0.5 · locked · spread 180,180 · col 73ff6c
  - x1 · `119329066636427` flipbook 4x4 glossy heart sprites · LE 1 · B 5 · FC · flip Grid4x4/PingPong/50-80/rand · size[0:0.203~0.203 1:0.068~0.068] · tr[0:1 0.494:0 1:1] · life 4-6 · rate 15 · spd 0.676-1.353 · rotSpd 250 · rot -180-180 · z -0.5 · locked · spread 180,180 · col 73ff6c
  - x1 · `13927584223` flipbook 4x4 dark swirl (like 56) · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:1.353 1:1.353] · tr[0:1 0.501:0 1:1] · life 1-2 · rate 20 · spd 0.001 · rotSpd -5-5 · rot -180-180 · locked · col 7cff92
  - x1 · `17671394210` soft vertical ellipse wisp (spirit) · LE 1 · B 1 · VPerp · size[0:0.338 1:0] · tr[0:1 0.501:0 1:1] · life 1-2 · rate 20 · spd 0.001 · rotSpd -5-5 · rot -180-180 · locked · col a2ff94
  - x1 · `13958121160` twisted smoke tendrils (wispy knot) · LE 0 · B 1 · VPerp · size[0:1.353 1:1.353] · tr[0:1 0.501:0 1:1] · life 1-2 · rate 20 · spd 0.001 · rotSpd -5-5 · rot -180-180 · z -0.001 · locked · col 1d700f
  - x1 · `13958121160` twisted smoke tendrils (wispy knot) · LE 0 · B 1 · VPerp · size[0:1.353 1:1.353] · tr[0:1 0.501:0 1:1] · life 1-2 · rate 20 · spd 0.001 · rotSpd -5-5 · rot -180-180 · z -0.001 · locked · col 1d700f
  - x1 · `13802408466` flipbook 4x4 petal/leaf flakes · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:0.338 1:0.338] · tr[0:1 0.501:0 1:1] · life 1-2 · rate 20 · spd 0.001 · rotSpd -5-5 · rot -180-180 · locked · col 7cff92
  - x1 · `13927584223` flipbook 4x4 dark swirl (like 56) · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:1.353 1:1.353] · tr[0:1 0.501:0 1:1] · life 1-2 · rate 20 · spd 0.001 · rotSpd -5-5 · rot -180-180 · locked · col 7cff92
  - x1 · `13958121160` twisted smoke tendrils (wispy knot) · LE 0 · B 1 · VPerp · size[0:1.353 1:1.353] · tr[0:1 0.501:0 1:1] · life 1-2 · rate 20 · spd 0.001 · rotSpd -5-5 · rot -180-180 · z -0.001 · locked · col 1d700f
  - x1 · `17671394210` soft vertical ellipse wisp (spirit) · LE 1 · B 1 · VPerp · size[0:0.338 1:0] · tr[0:1 0.501:0 1:1] · life 1-2 · rate 20 · spd 0.001 · rotSpd -5-5 · rot -180-180 · locked · col a2ff94
  - …22 more distinct recipes
