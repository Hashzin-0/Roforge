---
tags: [pro-block, map/cave]
map: cave
source: vfx test ReplicatedStorage.cave.azure
---
# azure (Cave)

Pro block from `ReplicatedStorage.cave.azure` in the vfx test place. (extents 20,20,21.197; 18 emitters, 5 beams, 4 trails)

Map catalog: [[Cave Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #6182ab t0 x1, MeshPart Neon #01070c t0 x1; invisible anchors: 29
- MeshParts: `13490279224` x1
- Other: PointLight #6f99ff B1 R12 x1
- Emitters (top recipes):
  - x2 · `3052949762` horizontal thin flare line with soft glow (an… · LE 1 · B 1 · VPar · size[0:0 1:0.977~0.977] · tr[0:0 1:1] · life 1 · rate 20 · spd 0 · locked · squash[0:0.5 1:0.5] · spread 180,180 · col 75a5ff
  - x2 · `15989904878` chromatic sliver (thin rainbow-edged lens str… · LE 1 · B 1 · VPar · size[0:0 0.088:0.244~0.244 0.208:0.153~0.153 1:0] · tr[0:0 1:1] · life 1 · rate 100 · spd 1.466-2.932 · rot 90 · squash[0:0.5 1:0.5] · drag 3 · spread 50,50 · col 75a5ff
  - x1 · `14197920028` soft orb · LE 1 · B 1 · VPerp · size[0:7.564 0.071:7.596 … 1:12] · tr[0:1 0.497:0.919~0.081 1:1] · life 3-4 · rate 25 · spd 0.001 · rotSpd -5-5 · rot -180-180 · squash[0:1 1:1] · spread 180,180 · col 8faed1
  - x1 · `14197920028` soft orb · LE 1 · B 1 · VPerp · size[0:7.564 0.071:7.596 … 1:12] · tr[0:1 0.497:0.919~0.081 1:1] · life 3-4 · rate 25 · spd 0.001 · rotSpd -5-5 · rot -180-180 · squash[0:1 1:1] · spread 180,180 · col 5984d1
  - x1 · `7216854486` soft concentric glow rings (target orb) · LE 1 · B 0.005 · VPerp · size[0:0 0.071:0.131 … 1:18.128] · tr[0:1 0.492:0 1:1] · life 3-4 · rate 15 · spd 0.001 · rotSpd -5-5 · rot -180-180 · z -1 · spread 180,180 · col 003dd1
  - x1 · `15824417274` dark smoky ring · LE 0 · B 1 · VPerp · size[0:25 1:25] · tr[0:1 0.5:0.938~0.063 1:1] · life 3-4 · rate 15 · spd 0.001 · rotSpd -5-5 · rot -180-180 · z -1 · spread 180,180 · col 8ca3d1
  - x1 · `14005221169` thick soft ring glow (halo ring) · LE 1 · B 0.3 · VPerp · size[0:0 1:10] · tr[0:1 0.497:0.919~0.081 1:1] · life 3-4 · rate 15 · spd 0.001 · rotSpd -5-5 · rot -180-180 · spread 180,180 · col 5984d1
  - x1 · `3052949762` horizontal thin flare line with soft glow (an… · LE 1 · B 1 · VPar · size[0:0 1:0.772~0.772] · tr[0:0 1:1] · life 1 · rate 20 · spd 0 · locked · squash[0:0.5 1:0.5] · spread 180,180 · col 75a5ff
  - x1 · `15989904878` chromatic sliver (thin rainbow-edged lens str… · LE 1 · B 1 · VPar · size[0:0 0.088:0.193~0.193 0.208:0.121~0.121 1:0] · tr[0:0 1:1] · life 1 · rate 100 · spd 1.159-2.317 · rot 90 · squash[0:0.5 1:0.5] · drag 3 · spread 50,50 · col 75a5ff
  - x1 · `3052949762` horizontal thin flare line with soft glow (an… · LE 1 · B 1 · VPar · size[0:0 1:1.233~1.233] · tr[0:0 1:1] · life 1 · rate 20 · spd 0.001 · locked · squash[0:0.5 1:0.5] · spread 180,180 · col 75a5ff
  - x1 · `15989904878` chromatic sliver (thin rainbow-edged lens str… · LE 1 · B 1 · VPar · size[0:0 0.088:0.308~0.308 0.208:0.193~0.193 1:0] · tr[0:0 1:1] · life 1 · rate 100 · spd 1.85-3.7 · rot 90 · squash[0:0.5 1:0.5] · drag 3 · spread 50,50 · col 75a5ff
  - x1 · `136381635604038` faint dusty crescent · LE 1 · B 1 · FC · size[0:5 1:5] · tr[0:1 0.5:0.75~0.081 1:1] · life 3-4 · rate 25 · spd 0.001 · rotSpd -5-5 · rot -180-180 · spread 180,180 · col 5984d1
  - x1 · `8890671325` faint swirl line · LE 1 · B 1 · FC · size[0:5 1:5] · tr[0:1 0.497:0.881~0.081 1:1] · life 3-4 · rate 25 · spd 0.001 · rotSpd -5-5 · rot -180-180 · spread 180,180 · col 5984d1
  - x1 · `14183571391` soft faint orb · LE 1 · B 1 · FC · size[0:1 1:0] · tr[0:1 0.497:0.881~0.081 1:1] · life 1-2 · rate 25 · spd 0.001 · rotSpd -5-5 · rot -180-180 · spread 180,180 · col 5984d1
  - …2 more distinct recipes
- Beams:
  - x4 · `None` ? · LE 0 · B 1 · 3D · Stretch · len 1 · w 4.8/4.8 · curve 0/0 · seg 10 · tspd 1 · tr[0:0 1:1] · col 5873ff>58fff7>ffffff · z 0.1
  - x1 · `None` ? · LE 0 · B 1 · 3D · Stretch · len 1 · w 4.8/4.8 · curve 0/0 · seg 10 · tspd 1 · tr[0:0 1:0] · col 5873ff · z 0.1
- Trails:
  - x1 · `12111991408` on black: vertical wispy light strands (soft … · LE 1 · B 3 · life 2 · width[0:0.199 0.122:0.115 … 1:0] · tr[0:0 1:0] · face · col 75a5ff
  - x2 · `12111991408` on black: vertical wispy light strands (soft … · LE 1 · B 3 · life 2 · width[0:0.252 0.122:0.146 … 1:0] · tr[0:0 1:0] · face · col 75a5ff
  - x1 · `12111991408` on black: vertical wispy light strands (soft … · LE 1 · B 3 · life 2 · width[0:0.318 0.122:0.184 … 1:0] · tr[0:0 1:0] · face · col 75a5ff
