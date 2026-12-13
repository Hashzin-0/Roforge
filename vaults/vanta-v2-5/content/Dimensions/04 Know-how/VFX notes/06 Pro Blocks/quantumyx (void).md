---
tags: [pro-block, map/void]
map: void
source: vfx test ReplicatedStorage.void.quantumyx
---
# quantumyx (Void)

Pro block from `ReplicatedStorage.void.quantumyx` in the vfx test place. (extents 90.004,104.901,119.507; 40 emitters, 60 beams, 0 trails)

Map catalog: [[Void Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## What it looks like
- black diamond crystal parts with thin violet outline (Highlight/neon edge) + violet wireframe icosahedron (beams).

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Neon #000000 t0.025 x3, MeshPart Metal #111111 t-5 x3, MeshPart Glass #8f00ff t0 x3, MeshPart Glacier #9763e8 t0 x1, MeshPart Glass #9d0fe8 t0 x1, MeshPart Glass #000000 t0 x1; invisible anchors: 22
- MeshParts: `18882761570` x9, `14002440938` x3, `17605532275` x1, `10695030336` x1
- Other: PointLight #a154ff B3 R45 x1
- Emitters (top recipes):
  - x2 · `16511766235` flipbook 8x8 tiny dots · LE 1 · B 12 · FC · flip Grid8x8/Loop/12-24 · size[0:6 0.1:5.973 … 1:0] · tr[0:1 0.1:0.481 … 1:1] · life 3-4 · rate 2 · spd 0.02 · rot -360-360 · z 2 · col b25cff
  - x2 · `131197606107666` soft dusty cloud faint · LE 1 · B 12 · FC · size[0:4 1:4] · tr[0:1 0.1:0.481 … 1:1] · life 3-4 · rate 3 · spd 0.02 · rot -360-360 · locked · col b25cff
  - x1 · `12822942887` on black: sharp 4-point star · LE 1 · B 0.5 · VPerp · size[0:7.542 1:7.542] · tr[0:1 0.502:0 1:1] · life 3-4 · rate 3 · spd 0.008 · locked · spread 0,0.1 · col 8939ff
  - x1 · `12822942887` on black: sharp 4-point star · LE 1 · B 0.5 · VPerp · size[0:29.226 1:0] · tr[0:1 0.502:0 1:1] · life 3-4 · rate 3 · spd 0.008 · locked · squash[0:0.5 1:0.5] · spread 0,0.1 · col 8939ff
  - x1 · `12822942887` on black: sharp 4-point star · LE 1 · B 0.5 · VPerp · size[0:29.226 1:0] · tr[0:1 0.502:0 1:1] · life 3-4 · rate 3 · spd 0.008 · locked · squash[0:0.5 1:0.5] · spread 0,0.1 · col 8939ff
  - x1 · `83822956631622` on black: chromatic fiery ring portal (like 6… · LE 1 · B 0.3 · VPerp · size[0:2 0.1:2.302 … 1:70] · tr[0:1 0.499:0 1:1] · life 3-4 · rate 12 · spd 0.02 · rotSpd 55 · locked · ts 0.3 · spread 360,-360 · col 8939ff
  - x1 · `8890673700` small crescent swoosh with soft smoke · LE 1 · B 2 · FC · size[0:2 0.1:2.302 … 1:70] · tr[0:1 0.499:0 1:1] · life 3-4 · rate 12 · spd 0.02 · rot -360-360 · z -3 · locked · ts 0.3 · spread 360,-360 · col 8939ff
  - x1 · `16511766235` flipbook 8x8 tiny dots · LE 1 · B 12 · FC · flip Grid8x8/Loop/12-24 · size[0:8 1:8] · tr[0:1 0.1:0.481 … 1:1] · life 3-4 · rate 3 · spd 1.568 · rot -360-360 · z 2 · col b25cff
  - x1 · `131197606107666` soft dusty cloud faint · LE 1 · B 12 · FC · size[0:8 1:8] · tr[0:1 0.1:0.481 … 1:1] · life 3-4 · rate 3 · spd 1.568 · rot -360-360 · locked · col b25cff
  - x1 · `12822942887` on black: sharp 4-point star · LE 1 · B 0.5 · VPerp · size[0:10.084 1:0] · tr[0:1 0.501:0 1:1] · life 3-4 · rate 3 · spd 0.003 · locked · squash[0:0.5 1:0.5] · spread 0,0.1 · col 8939ff
  - x1 · `12822942887` on black: sharp 4-point star · LE 1 · B 0.5 · VPerp · size[0:2.602 1:2.602] · tr[0:1 0.501:0 1:1] · life 3-4 · rate 3 · spd 0.003 · locked · spread 0,0.1 · col 8939ff
  - x1 · `12822942887` on black: sharp 4-point star · LE 1 · B 0.5 · VPerp · size[0:10.084 1:0] · tr[0:1 0.501:0 1:1] · life 3-4 · rate 3 · spd 0.003 · locked · squash[0:0.5 1:0.5] · spread 0,0.1 · col 8939ff
  - x1 · `83822956631622` on black: chromatic fiery ring portal (like 6… · LE 1 · B 0.3 · VPerp · size[0:2 0.1:2.098 … 1:24] · tr[0:1 0.499:0 1:1] · life 3-4 · rate 12 · spd 0.02 · rotSpd 55 · locked · ts 0.4 · spread 360,-360 · col 8939ff
  - x1 · `8890673700` small crescent swoosh with soft smoke · LE 1 · B 2 · FC · size[0:2 0.1:2.098 … 1:24] · tr[0:1 0.499:0 1:1] · life 3-4 · rate 12 · spd 0.02 · rot -360-360 · z -3 · locked · ts 0.3 · spread 360,-360 · col 8939ff
  - …24 more distinct recipes
- Beams:
  - x30 · `12781750620` bright vertical light column strip (beam) · LE 1 · B 3 · face · Stretch · len 0.5 · w 0.72/0.72 · curve 0/0 · seg 10 · tspd 1 · tr[0:1 0.013:0 … 1:1] · col 8939ff
  - x30 · `12781765651` horizontal flowing wisp band (beam) · LE 1 · B 3 · face · Stretch · len 0.2 · w 0.518/0.518 · curve 0/0 · seg 10 · tspd 1 · tr[0:1 0.013:0 … 1:1] · col 8939ff · z 0.001
