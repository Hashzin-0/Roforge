---
tags: [pro-block, map/glitch]
map: glitch
source: vfx test ReplicatedStorage.glitch.noise
---
# noise (Glitch)

Pro block from `ReplicatedStorage.glitch.noise` in the vfx test place. (extents 30.001,30.002,30.002; 54 emitters, 24 beams, 0 trails)

Map catalog: [[Glitch Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Plastic #111111 t0 x3, MeshPart Neon #313131 t0 x1, Part Neon #1e1d1d t0 x1; invisible anchors: 14
- MeshParts: `16563767062` x1
- Other: PointLight #ffffff B15 R15 x2
- Emitters (top recipes):
  - x2 · `18450717315` thin diamond outline · LE 1 · B 1000 · VPerp · flip Grid2x2/PingPong/100-200/rand · size[0:0.438~0.109 1:0] · tr[0:1 0.499:0 1:1] · life 0.3-0.5 · rate 500 · spd 0 · rotSpd -200-200 · rot -180-180 · z 0.555 · spread 180,180 · col ffffff · Cylinder/Surface/InAndOut
  - x2 · `17110165592` flipbook 8x8 triangle shards (like 52) · LE -100000 · B 1000 · VPar · flip Grid8x8/PingPong/100-200/rand · size[0:0.438~0.109 1:0] · tr[0:1 0.499:0 1:1] · life 0.3-0.5 · rate 500 · spd -5.25-5.25 · rotSpd -200-200 · rot -180-180 · spread 180,180 · col ffffff · Cylinder/Surface/InAndOut
  - x2 · `121116689038631` black square with white glow border · LE -100000 · B 10000 · VPar · flip Grid8x8/Random/100-200/rand · size[0:0.306~0.088 1:0] · tr[0:1 0.499:0 1:1] · life 0.3-0.5 · rate 500 · spd -5.25-5.25 · rotSpd -200-200 · rot -180-180 · spread 180,180 · col ffffff · Cylinder/Surface/InAndOut
  - x2 · `17280363388` chromatic 4-point star (RGB fringes) · LE -100000 · B 1000 · VPar · flip Grid8x8/Random/100-200/rand · size[0:0.7 1:0] · tr[0:1 0.499:0 1:1] · life 0.3-0.5 · rate 500 · spd 1.75 · rotSpd -200-200 · rot -180-180 · spread 180,180 · col ffffff · Cylinder/Surface/InAndOut
  - x2 · `139387133443741` RGB glitch pixel bar cluster (colored datamos… · LE -10 · B 100 · FC · flip Grid4x4/Random/500-1000/rand · size[0:1.094~0.241 1:0] · tr[0:1 0.499:0 1:1] · life 0.3-0.5 · rate 500 · spd 0 · rot -15-15 · z 1 · squash[0:0.038 1:-1.35~0.525] · spread 180,180 · col ffffff · Cylinder/Surface/InAndOut
  - x2 · `76041754626100` dark scratchy streak cluster · LE -100 · B 100 · VPar · flip Grid4x4/Random/100-200/rand · size[0:0.7 1:0] · tr[0:1 0.499:0 1:1] · life 0.3-0.5 · rate 500 · spd 1.75 · rotSpd -200-200 · rot -180-180 · spread 180,180 · col ffffff · Cylinder/Surface/InAndOut
  - x2 · `18452750306` fine noise speckle disk · LE -100000 · B 1000 · VPar · flip Grid2x2/Random/200-300/rand · size[0:0.525 1:0] · tr[0:1 0.499:0 1:1] · life 0.3-0.5 · rate 500 · spd 1.75 · rotSpd -200-200 · rot -180-180 · spread 180,180 · col ffffff · Cylinder/Surface/InAndOut
  - x2 · `11355872735` flipbook 8x8 smoke puffs (grey) · LE 0 · B 0.2 · FC · flip Grid8x8/Loop/10-30/rand · size[0:1.925~0.219 1:0] · tr[0:1 0.499:0 1:1] · life 0.3-0.5 · rate 500 · spd 0 · rot -180-180 · z -1 · spread 180,180 · col ffffff · Cylinder/Surface/InAndOut
  - x2 · `13273852131` dark square with glow outline (pixel inverse) · LE -15 · B 15 · VPar · size[0:0.919~0.197 1:0] · tr[0:1 0.499:0 1:1] · life 0.3-0.5 · rate 500 · spd -2.8-2.8 · rotSpd -200-200 · rot -180-180 · spread 180,180 · col ffffff · Cylinder/Surface/InAndOut
  - x2 · `13273852131` dark square with glow outline (pixel inverse) · LE -15 · B 15 · VPar · flip Grid2x2/Random/10-20/rand · size[0:0.919~0.197 1:0] · tr[0:1 0.499:0 1:1] · life 0.3-0.5 · rate 500 · spd -2.8-2.8 · rotSpd -200-200 · rot -180-180 · spread 180,180 · col ffffff · Cylinder/Surface/InAndOut
  - x1 · `130964266227460` chromatic sharp 4-point star · LE 1 · B 175 · VPar · flip Grid8x8/Random/24-32/rand · size[0:0.625 1:0] · tr[0:1 0.5:0 1:1] · life 0.75 · rate 250 · spd -0.02-0.02 · z -0.5 · squash[0:-0.292 1:-3] · col ffffff · Disc/Volume/Outward
  - x1 · `11458438415` flipbook 8x8 faint marks · LE 0 · B 1 · FC · flip Grid8x8/Loop/24-32/rand · size[0:2 1:2] · tr[0:1 0.103:0 … 1:1] · life 0.75 · rate 250 · spd -0.02-0.02 · rot -180-180 · z -0.7 · col 1f1f1f · Disc/Volume/Outward
  - x1 · `130964266227460` chromatic sharp 4-point star · LE 1 · B 175 · VPar · flip Grid8x8/Random/24-32/rand · size[0:0.313 1:0] · tr[0:1 0.5:0 1:1] · life 0.75 · rate 250 · spd 7.5 · z -0.5 · squash[0:-5 1:-5] · spread 180,180 · col ffffff · Disc/Volume/Outward
  - x1 · `130964266227460` chromatic sharp 4-point star · LE 1 · B 175 · VPar · flip Grid8x8/Random/24-32/rand · size[0:0.313 1:0] · tr[0:1 0.5:0 1:1] · life 0.75 · rate 250 · spd 25 · z -0.5 · drag 9 · spread 180,180 · col ffffff · Disc/Volume/Outward
  - …30 more distinct recipes
- Beams:
  - x12 · `15414248015` TV static noise tile (random pixel noise) · LE 0 · B 1 · 3D · Stretch · len 1 · w 6/6 · curve 0/0 · seg 10 · tspd 100 · tr[0:0.5 1:0.5] · col ffffff
  - x12 · `15414248015` TV static noise tile (random pixel noise) · LE 0 · B 1 · 3D · Stretch · len 1 · w 6/6 · curve 0/0 · seg 10 · tspd -100 · tr[0:0.5 1:0.5] · col ffffff
