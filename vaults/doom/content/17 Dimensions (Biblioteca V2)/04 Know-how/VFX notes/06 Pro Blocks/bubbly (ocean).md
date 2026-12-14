---
tags: [pro-block, map/ocean]
map: ocean
source: vfx test ReplicatedStorage.ocean.bubbly
---
# bubbly (Ocean)

Pro block from `ReplicatedStorage.ocean.bubbly` in the vfx test place. (extents 9,6.001,9; 16 emitters, 0 beams, 0 trails)

Map catalog: [[Ocean Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Pebble #3578cf t0 x1, MeshPart Neon #00ffff t0.7 x1, MeshPart Neon #08d6ff t0.7 x1, MeshPart Neon #11a4ff t0.7 x1, MeshPart Neon #1c77ff t0.7 x1, MeshPart Neon #2962ff t0.7 x1; invisible anchors: 1
- MeshParts: `12812752267` x5
- Other: PointLight #78b5ff B0.7 R9 x1
- Emitters (top recipes):
  - x1 · `13712002536` flipbook 4x4 small bubble clusters · LE 1 · B 0.2 · VPerp · flip Grid4x4/OneShot/1 · size[0:5.118 1:8.935~0.888] · tr[0:1 0.5:0 1:1] · life 3-5 · rate 30 · spd 0.1-0.2 · rotSpd -4-4 · rot -180-180 · spread 180,180 · col 102c91
  - x1 · `80514058454844` nearly invisible/very faint texture · LE 1 · B 150 · VPerp · size[0:1.479~0.237 1:1.568~0.148] · tr[0:1 0.5:0 1:1] · life 4-5 · rate 5 · spd 0.01 · rotSpd -1-1 · rot -180-180 · col 53a0ff · Disc/Surface/Outward
  - x1 · `80514058454844` nearly invisible/very faint texture · LE 1 · B 150 · VPerp · size[0:1.479~0.237 1:1.568~0.148] · tr[0:1 0.5:0 1:1] · life 4-5 · rate 5 · spd 0.01 · rotSpd -1-1 · rot -180-180 · col 53a0ff · Disc/Surface/Outward
  - x1 · `80514058454844` nearly invisible/very faint texture · LE 1 · B 150 · VPerp · size[0:1.479~0.237 1:1.568~0.148] · tr[0:1 0.5:0 1:1] · life 4-5 · rate 5 · spd 0.01 · rotSpd -1-1 · rot -180-180 · col 53a0ff · Disc/Surface/Outward
  - x1 · `80514058454844` nearly invisible/very faint texture · LE 1 · B 150 · VPerp · size[0:1.479~0.237 1:1.568~0.148] · tr[0:1 0.5:0 1:1] · life 4-5 · rate 5 · spd 0.01 · rotSpd -1-1 · rot -180-180 · col 53a0ff · Disc/Surface/Outward
  - x1 · `80514058454844` nearly invisible/very faint texture · LE 1 · B 150 · VPerp · size[0:1.479~0.237 1:1.568~0.148] · tr[0:1 0.5:0 1:1] · life 4-5 · rate 5 · spd 0.01 · rotSpd -1-1 · rot -180-180 · col 53a0ff · Disc/Surface/Outward
  - x1 · `80514058454844` nearly invisible/very faint texture · LE 1 · B 150 · VPerp · size[0:1.479~0.237 1:1.568~0.148] · tr[0:1 0.5:0 1:1] · life 4-5 · rate 5 · spd 0.01 · rotSpd -1-1 · rot -180-180 · col 53a0ff · Disc/Surface/Outward
  - x1 · `7216852031` cloudy noise puff (medium detail) · LE 0.1 · B 0.01 · FC · size[0:2.751~1.006 1:3.077~0.888] · tr[0:1 0.5:0.576 1:1] · life 4-5 · rate 7 · spd 0.3-0.6 · rotSpd -4-4 · rot -180-180 · z -1 · spread 10,10 · col 314cff · Sphere/Volume/Outward
  - x1 · `11381560992` flipbook 8x8 small curly wisps · LE 1 · B 0.1 · FC · flip Grid8x8/OneShot/1 · size[0:3.136~0.769 1:3.314~0.888] · tr[0:1 0.5:0 1:1] · life 7-8 · rate 4 · spd 0.1-0.2 · rotSpd -4-4 · rot -180-180 · spread 10,10 · col 2c92ff · Sphere/Volume/Outward
  - x1 · `18870857123` sparse specks · LE 1 · B 10 · FC · size[0:1.065~0.237 1:0.947~0.148] · tr[0:1 0.5:0 1:1] · life 4-5 · rate 9 · spd 0.1-0.5 · rotSpd -20-20 · rot -180-180 · spread 10,10 · col 3a93ff · Sphere/Volume/Outward
  - x1 · `8890668553` small swoosh curl · LE -0.1 · B 0.2 · FC · size[0:2.751~1.006 1:3.077~0.888] · tr[0:1 0.5:0.576 1:1] · life 4-5 · rate 7 · spd 0.3-0.6 · rotSpd -4-4 · rot -180-180 · z -1.2 · spread 10,10 · col 314cff · Sphere/Volume/Outward
  - x1 · `16877832428` flipbook 4x4 smoke rings · LE 1 · B 0.035 · FC · flip Grid4x4/OneShot/1 · size[0:1.361~0.769 1:1.746~0.888] · tr[0:1 0.5:0 1:1] · life 4-5 · rate 25 · spd 0.01 · rotSpd -4-4 · rot -180-180 · spread 10,10 · col 277dff · Sphere/Volume/Outward
  - x1 · `18460775450` sparse speckle dust field · LE 1 · B 1 · FC · size[0:3.669~1.154 1:3.994~0.888] · tr[0:1 0.5:0 1:1] · life 4-5 · rate 9 · spd 0.01-0.1 · rotSpd -1-1 · rot -180-180 · spread 10,10 · col 3a93ff · Sphere/Volume/Outward
  - x1 · `90005892805641` faint dust cloud · LE 1 · B 0.1 · FC · size[0:3.107~0.769 1:3.343~0.888] · tr[0:1 0.5:0 1:1] · life 4-5 · rate 25 · spd 0.01 · rotSpd -4-4 · rot -180-180 · spread 10,10 · col 4970ff · Sphere/Volume/Outward
  - …2 more distinct recipes
