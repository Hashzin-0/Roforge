---
tags: [pro-block, map/arctic]
map: arctic
source: vfx test ReplicatedStorage.arctic.snowstorm
---
# snowstorm (Arctic)

Pro block from `ReplicatedStorage.arctic.snowstorm` in the vfx test place. (extents 25.686,22.983,25.926; 13 emitters, 4 beams, 0 trails)

Map catalog: [[Arctic Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Plastic #363636 t0.5 x2, MeshPart Sand #576372 t0 x1, MeshPart Sand #728197 t0 x1, MeshPart Sand #9cabcc t0 x1, MeshPart Sand #acb5cc t0 x1; invisible anchors: 2
- MeshParts: `18746437083` x4
- Emitters (top recipes):
  - x1 · `11355872735` flipbook 8x8 smoke puffs (grey) · LE 1 · B 0.25 · FC · flip Grid8x8/Loop/5-7/rand · size[0:13.028 1:13.028] · tr[0:1 0.497:0.881~0.119 1:1] · life 0.8-1.3 · rate 50 · spd 32.571 · rotSpd -2-2 · rot -180-180 · z -1.05 · spread 5,5 · col aeb8cd
  - x1 · `11355872735` flipbook 8x8 smoke puffs (grey) · LE 0 · B 0.8 · FC · flip Grid8x8/Loop/5-7/rand · size[0:13.028 1:13.028] · tr[0:1 0.5:0.944~0.056 1:1] · life 0.8-1.3 · rate 50 · spd 32.571 · rotSpd -2-2 · rot -180-180 · z -1.2 · spread 5,5 · col aeb8cd
  - x1 · `15989904878` chromatic sliver (thin rainbow-edged lens str… · LE 1 · B 1 · VPar · size[0:0 0.5:2.28~0.285 1:0] · tr[0:1 0.099:0 … 1:1] · life 0.8-1.2 · rate 15 · spd 32.571 · rotSpd -2-2 · rot 85-95 · z 0.5 · squash[0:1~0.5 1:1~0.5] · spread 10,10 · col aeb8cd
  - x1 · `14735002879` single tiny dot off-center (maybe spark) · LE 1 · B 1 · FC · size[0:0 0.498:4.071~0.285 1:0] · tr[0:1 0.099:0 … 1:1] · life 0.8-1.2 · rate 25 · spd 32.571 · rotSpd 50 · rot -180-180 · z 0.5 · spread 10,10 · col aeb8cd
  - x1 · `11355872735` flipbook 8x8 smoke puffs (grey) · LE 1 · B 1 · FC · flip Grid8x8/Loop/5-7/rand · size[0:0.814 1:0] · tr[0:1 0.354:1 0.926:0 1:1] · life 0.8-1.3 · rate 50 · spd 32.571 · rotSpd -2-2 · rot -180-180 · z -1.2 · spread 10,10 · col aeb8cd
  - x1 · `12800351571` flipbook 2x2 twisted smoke puffs (pinwheel wi… · LE 1 · B 10 · FC · flip Grid8x8/Random/5-10/rand · size[0:0.163 1:0] · tr[0:1 0.099:0 … 1:1] · life 0.8-1.2 · rate 25 · spd 32.571 · rotSpd 50 · rot -180-180 · z 0.5 · spread 10,10 · col aeb8cd
  - x1 · `16486778065` very faint dark · LE 1 · B 1 · FC · flip Grid8x8/PingPong/10-20/rand · size[0:19.543 1:19.543] · tr[0:1 0.5:0.906~0.094 1:1] · life 0.8-1.3 · rate 40 · spd 32.571 · rotSpd -2-2 · rot -180-180 · z -1.2 · spread 5,5 · col aeb8cd
  - x1 · `15232757562` broken ring shards (fractured ring) · LE 1 · B 1 · VPerp · size[0:16.286 0.071:16.264 … 1:13.276] · tr[0:1 0.498:0.931~0.069 1:1] · life 0.8-1.3 · rate 50 · spd 26.057-32.571 · rotSpd 200 · rot -180-180 · z -1.2 · spread 5,5 · col aeb8cd
  - x1 · `10358014393` bold swirling ring slash (thick wispy ring) · LE 1 · B 1 · VPerp · size[0:16.286 0.071:16.264 … 1:13.276] · tr[0:1 0.498:0.969~0.031 1:1] · life 0.8-1.3 · rate 35 · spd 26.057-32.571 · rotSpd 200 · rot -180-180 · z -1.2 · spread 5,5 · col aeb8cd
  - x1 · `15783804541` flipbook 4x4 star-shaped splats / snow crysta… · LE 1 · B 25 · FC · flip Grid4x4/OneShot/5-7 · size[0:0 0.491:1.214~0.285 1:0] · tr[0:1 0.099:0 … 1:1] · life 0.8-1.2 · rate 25 · spd 32.571 · rotSpd 50 · rot -180-180 · z 0.5 · spread 10,10 · col aeb8cd
  - x1 · `11355872735` flipbook 8x8 smoke puffs (grey) · LE 1 · B 2 · FC · flip Grid8x8/Loop/5-7/rand · size[0:2.345 1:2.345] · tr[0:1 0.5:0.9~0.1 1:1] · life 2-4 · rate 15 · spd 0.031-0.063 · rotSpd -2-2 · rot -180-180 · z -1.05 · acc 0,-0.391,0 · spread 180,180 · col aeb8cd
  - x1 · `14735002879` single tiny dot off-center (maybe spark) · LE 1 · B 30 · FC · size[0:0.625 0.1:0.479 … 1:0] · tr[0:1 0.299:0 … 1:1] · life 5-6 · rate 15 · spd 0.031-0.063 · rotSpd -45-45 · rot -180-180 · z 2 · acc 0,-0.625,0 · spread 180,180 · col 728ecd
  - x1 · `75202463` bright soft orb glow · LE 1 · B 30 · FC · size[0:0.078 0.1:0.06 … 1:0] · tr[0:1 0.299:0 … 1:1] · life 5-6 · rate 15 · spd 0.031-0.063 · z 2 · locked · acc 0,-0.625,0 · spread 180,180 · col 42484f
- Beams:
  - x3 · `140266427875388` star specks field · LE 1 · B 1 · 3D · Stretch · len 1 · w 32.571/32.571 · curve 8.469/-8.469 · seg 20 · tspd 1 · tr[0:1 0.096:0.631 1:1] · col c8c9cd
  - x1 · `140266427875388` star specks field · LE 1 · B 1 · 3D · Stretch · len 1 · w 32.571/32.571 · curve 8.469/-8.469 · seg 20 · tspd 2 · tr[0:1 0.096:0.631 1:1] · col c8c9cd
