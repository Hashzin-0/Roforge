---
tags: [pro-block, map/everywhere]
map: Everywhere
source: vfx test ReplicatedStorage.Everywhere.controller
---
# controller (Everywhere)

Pro block from `ReplicatedStorage.Everywhere.controller` in the vfx test place. (extents 425,425,425; 56 emitters, 36 beams, 0 trails)

Map catalog: [[Everywhere Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

> [!tip] Tier reference
> This is the user's matching pro block for **Tier 8 (1/1B+)**. See [[Tier Style Guide#Tier 8]] and [[Rarity Tiers and Size]].

## Screenshot (Play mode, fully loaded)
![[Everywhere_controller.jpg]]

## What it looks like
- green geodesic sphere of shard-web particles in nested shells, torn shards at the rim.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart ForceField #56edc0 t0.5 x1, MeshPart ForceField #56ecba t0 x1, MeshPart ForceField #56edc0 t0 x1, Part Plastic #111111 t0 x1, MeshPart ForceField #56ecba t-2 x1; invisible anchors: 28
- MeshParts: `89165101624851` x2, `6220384067` x2
- Emitters (top recipes):
  - x2 · `129732204988744` on black: dark smoky ring glowing edge · LE 1 · B 1 · VPerp · size[0:65.91~65.91 1:65.91~65.91] · tr[0:1 0.5:0 1:1] · life 0.188-0.25 · rate 120 · spd 1.615 · rotSpd -1600-1600 · rot -360-360 · z 4 · locked · spread 360,360 · col 5affb2
  - x2 · `129732204988744` on black: dark smoky ring glowing edge · LE 1 · B 1 · VPerp · size[0:41.193~41.193 1:41.193~41.193] · tr[0:1 0.5:0 1:1] · life 0.188-0.25 · rate 120 · spd 1.009 · rotSpd -1600-1600 · rot -360-360 · z 4 · locked · spread 360,360 · col 5affb2
  - x1 · `6673021984` soft radial glow medium · LE 1 · B 0.5 · FC · size[0:64.222 1:64.222] · tr[0:0 1:0] · life 0.1 · rate 20 · spd 0 · z 6 · col 75ffaf
  - x1 · `14919880888` flipbook 4x4 dark smoke puffs · LE -1 · B 1 · FC · flip Grid4x4/OneShot/1 · size[0:36.267 1:36.267] · tr[0:1 0.507:0 1:1] · life 1-5 · rate 80 · spd 0 · rot -360-360 · z -4 · locked · col 65ffd9 · Sphere/Volume/Outward
  - x1 · `130383728635819` faint · LE 1 · B 25 · FC · flip Grid8x8/OneShot/8/rand · size[0:9.067 1:9.067] · tr[0:1 0.125:0 0.741:0 1:1] · life 0.125-0.625 · rate 120 · spd 0.004 · rot -360-360 · z 0.1 · locked · spread 360,360 · col 65ffd9 · Sphere/Volume/Outward
  - x1 · `114617146949361` faint thin wisp · LE 1 · B 5 · FC · flip Grid4x4/Loop/0/rand · size[0:15.997~15.997 1:0] · tr[0:1 0.125:0 0.741:0 1:1] · life 0.125-0.625 · rate 255 · spd 47.992 · rot -360-360 · z 0.1 · locked · spread 360,360 · col 65ffd9 · Sphere/Volume/Outward
  - x1 · `130665832047450` very faint dust · LE 1 · B 5 · FC · flip Grid4x4/Loop/0/rand · size[0:15.997~15.997 1:0] · tr[0:1 0.125:0 0.741:0 1:1] · life 0.125-0.625 · rate 255 · spd 47.992 · rot -360-360 · z 0.1 · locked · spread 360,360 · col 65ffd9 · Sphere/Volume/Outward
  - x1 · `76049055618028` faint wispy · LE 1 · B 25 · FC · flip Grid4x4/Loop/0/rand · size[0:21.156 1:21.156] · tr[0:1 0.507:0.469 1:1] · life 0.125-0.625 · rate 255 · spd 47.992 · rot -360-360 · z 0.1 · locked · col 65ffd9 · Sphere/Volume/Outward
  - x1 · `15922928385` flipbook 4x4 curly wisp strokes · LE 1 · B 10 · FC · flip Grid8x8/OneShot/30 · size[0:3.721~3.721 1:2.558~2.558] · tr[0:1 0.035:0 … 1:1] · life 0.4 · rate 25 · spd 0.001 · rot -360-360 · z 3 · locked · col 1dff8e>5efff2 · Sphere/Surface/Outward
  - x1 · `15923930072` flipbook 4x4 wind swirl strokes · LE 1 · B 10 · FC · flip Grid8x8/OneShot/30 · size[0:3.721~3.721 1:2.558~2.558] · tr[0:1 0.035:0 … 1:1] · life 0.8 · rate 25 · spd 0.001 · rot -360-360 · z 3 · locked · col 1dff8e>5efff2 · Sphere/Surface/Outward
  - x1 · `15923888277` flipbook 4x4 wind curls (horizontal) · LE 1 · B 10 · FC · flip Grid8x8/OneShot/30 · size[0:3.721~3.721 1:2.558~2.558] · tr[0:1 0.035:0 … 1:1] · life 0.8 · rate 25 · spd 0.001 · rot -360-360 · z 3 · locked · col 1dff8e>5efff2 · Sphere/Surface/Outward
  - x1 · `15924029758` flipbook 4x4 small curl wisps · LE 1 · B 10 · FC · flip Grid8x8/OneShot/30 · size[0:3.721~3.721 1:2.558~2.558] · tr[0:1 0.035:0 … 1:1] · life 0.8 · rate 25 · spd 0.001 · rot -360-360 · z 3 · locked · col 1dff8e>5efff2 · Sphere/Surface/Outward
  - x1 · `15923960174` flipbook 4x4 curl hooks · LE 1 · B 10 · FC · flip Grid8x8/OneShot/30 · size[0:3.721~3.721 1:2.558~2.558] · tr[0:1 0.035:0 … 1:1] · life 0.8 · rate 25 · spd 0.001 · rot -360-360 · z 3 · locked · col 1dff8e>5efff2 · Sphere/Surface/Outward
  - x1 · `15923272267` flipbook 4x4 wind loops · LE 1 · B 10 · FC · flip Grid8x8/OneShot/30 · size[0:3.721~3.721 1:2.558~2.558] · tr[0:1 0.035:0 … 1:1] · life 0.4 · rate 25 · spd 0.001 · rot -360-360 · z 3 · locked · col 1dff8e>5efff2 · Sphere/Surface/Outward
  - …40 more distinct recipes
- Beams:
  - x12 · `121317112500387` on black: glitter strip vertical (beam) · LE 1 · B 40 · face · Stretch · len 0.1 · w 1.889/1.889 · curve 0/0 · seg 2 · tspd 4 · tr[0:0.528 0.011:0 0.989:0 1:0.503] · col 32ffe0 · z 0.1
  - x12 · `121317112500387` on black: glitter strip vertical (beam) · LE 1 · B 40 · face · Stretch · len 1 · w 0/7.556 · curve 0/0 · seg 2 · tspd 8 · tr[0:0.331 0.011:0 0.989:0 1:1] · col 55ff8e · z 0.1
  - x12 · `121317112500387` on black: glitter strip vertical (beam) · LE 0.4 · B 0 · face · Stretch · len 1.5 · w 1.039/1.039 · curve 0/0 · seg 2 · tspd 4 · tr[0:0.528 0.011:0 0.989:0 1:0.503] · col 32ffe0 · z 0.09
