---
tags: [pro-block, map/arctic]
map: arctic
source: vfx test ReplicatedStorage.arctic.primordial
---
# primordial (Arctic)

Pro block from `ReplicatedStorage.arctic.primordial` in the vfx test place. (extents 13,13,13; 66 emitters, 244 beams, 0 trails)

Map catalog: [[Arctic Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## What it looks like
- BLACK cube + cage of FaceCamera lightning beams forming tetrahedra/star spikes around it, blue glow. Wireframe-by-beams technique.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #111111 t0.5 x1; invisible anchors: 0
- Emitters (top recipes):
  - x18 · `14590086212` 4-point star flare, long thin rays · LE 1 · B 1 · FC · size[0:2 1:2] · tr[0:1 0.497:0 1:1] · life 1 · rate 4 · spd 0.005 · locked · spread -360,360 · col 4274ff
  - x8 · `12364323338` on black: tribal/ornate swirl emblem · LE 1 · B 1 · FC · size[0:0.875 1:0] · tr[0:1 0.104:0 1:1] · life 5 · rate 20 · spd 2 · rotSpd 150 · z 1 · locked · col 183bff
  - x8 · `12364323338` on black: tribal/ornate swirl emblem · LE 1 · B 1 · FC · size[0:0.875 1:0] · tr[0:1 0.104:0 1:1] · life 5 · rate 20 · spd 2 · rotSpd 150 · z 1 · locked · col 183bff
  - x8 · `12364323338` on black: tribal/ornate swirl emblem · LE 1 · B 1 · FC · size[0:0.875 1:0] · tr[0:1 0.104:0 1:1] · life 5 · rate 20 · spd 2 · rotSpd 150 · z 1 · locked · col 183bff
  - x1 · `14590086212` 4-point star flare, long thin rays · LE 1 · B 1 · FC · size[0:4 1:4] · tr[0:1 0.497:0 1:1] · life 1 · rate 4 · spd 0.005 · locked · spread -360,360 · col 4274ff
  - x1 · `14590086212` 4-point star flare, long thin rays · LE 1 · B 1 · FC · size[0:2.5~0.4 1:0.4~0.4] · tr[0:1 0.299:1 0.494:0 1:1] · life 0.75 · rate 50 · spd 100-300 · rot -360-360 · z 1 · squash[0:-3 1:-3] · drag 20 · acc 0,-400,0 · spread 360,360 · col 346aff
  - x1 · `11137599166` flipbook-like sheet of white paper/leaf flake… · LE 1 · B 1 · FC · flip Grid4x4/Loop/30 · size[0:0.5~0.5 1:0.5~0.5] · tr[0:1 0.299:1 0.494:0 1:1] · life 0.75 · rate 50 · spd 100-300 · rot -360-360 · z 1 · drag 20 · acc 0,-400,0 · spread 360,360 · col 346aff
  - x1 · `14735002879` single tiny dot off-center (maybe spark) · LE 1 · B 10 · FC · size[0:3 1:3] · tr[0:1 0.498:0.506 1:1] · life 0.75 · rate 50 · spd 100-300 · rotSpd -200-200 · rot -360-360 · z 1 · drag 20 · acc 0,-400,0 · spread 360,360 · col 346aff
  - x1 · `8214516993` on black: glittering sparkle sphere/galaxy ba… · LE 1 · B 0.25 · VPerp · size[0:2.875 1:0] · tr[0:1 0.497:0.8 1:1] · life 5 · rate 20 · spd 0.005 · rot -360-360 · z 2 · locked · col 4274ff
  - x1 · `8214516993` on black: glittering sparkle sphere/galaxy ba… · LE 1 · B 0.25 · VPerp · size[0:2.875 1:0] · tr[0:1 0.497:0.8 1:1] · life 5 · rate 20 · spd 0.005 · rot -360-360 · z 2 · locked · col 4274ff
  - x1 · `8214516993` on black: glittering sparkle sphere/galaxy ba… · LE 1 · B 0.25 · VPerp · size[0:2.875 1:0] · tr[0:1 0.497:0.8 1:1] · life 5 · rate 20 · spd 0.005 · rot -360-360 · z 2 · locked · col 4274ff
  - x1 · `13350929609` Omega symbol (engraved glyph) · LE 1 · B 1 · VPerp · size[0:5.875 1:5.188] · tr[0:1 0.502:0.481 1:1] · life 1 · rate 20 · spd 0.5 · z 2 · locked · col 2b4bff
  - x1 · `7216851225` fluffy snow/cloud puff · LE 1 · B 2 · VPerp · size[0:26.426 0.289:32.86 0.569:30.945 1:58.649] · tr[0:1 0.499:0.988 1:1] · life 3 · rate 30 · spd 0.005 · rot -360-360 · z -1.02 · spread -360,360 · col 346aff
  - x1 · `8315463235` electric web / crackle burst (spider lightnin… · LE 1 · B 2 · VPerp · size[0:26.426 0.289:32.86 0.569:30.945 1:58.649] · tr[0:1 0.502:0.956 1:1] · life 3 · rate 30 · spd 0.005 · rot -360-360 · z -1 · spread -360,360 · col 346aff
  - …14 more distinct recipes
- Beams:
  - x108 · `1134824633` on black: thin vertical crackle line (electri… · LE 1 · B 5 · face · Stretch · len 1 · w 0.75/0.75 · curve 0/0 · seg 10 · tspd 1 · tr[0:1 0.103:0.5 … 1:1] · col 4274ff
  - x108 · `12713360567` lightning/energy wavy bolt strip w/ glow · LE 1 · B 1 · face · Stretch · len 1 · w 1/1 · curve 0/0 · seg 10 · tspd -1 · tr[0:1 0.103:0.5 … 1:1] · col 4274ff
  - x12 · `1134824633` on black: thin vertical crackle line (electri… · LE 1 · B 5 · face · Stretch · len 1 · w 0.5/0.5 · curve 0/0 · seg 10 · tspd 1 · tr[0:1 0.103:0.5 … 1:1] · col 4274ff
  - x12 · `12713360567` lightning/energy wavy bolt strip w/ glow · LE 1 · B 1 · face · Stretch · len 1 · w 0.5/0.5 · curve 0/0 · seg 10 · tspd -1 · tr[0:1 0.103:0.5 … 1:1] · col 4274ff
  - x2 · `1134824633` on black: thin vertical crackle line (electri… · LE 1 · B 5 · face · Stretch · len 1 · w 4/0 · curve 0/0 · seg 10 · tspd 1 · tr[0:1 0.103:0.5 … 1:1] · col 4274ff
  - x2 · `12713360567` lightning/energy wavy bolt strip w/ glow · LE 1 · B 1 · face · Stretch · len 1 · w 4/0 · curve 0/0 · seg 10 · tspd -1 · tr[0:1 0.103:0.5 … 1:1] · col 4274ff
