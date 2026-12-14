---
tags: [pro-block, map/overworld]
map: overworld
source: vfx test ReplicatedStorage.overworld.beyond
---
# beyond (Overworld)

Pro block from `ReplicatedStorage.overworld.beyond` in the vfx test place. (extents 266,266,266; 151 emitters, 24 beams, 0 trails)

Map catalog: [[Overworld Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Screenshot (Play mode, fully loaded)
![[overworld_beyond.jpg]]

## What it looks like
- glass cube with ghostly flowing light wisps over the faces (wispy beam/particles); 151 emitters mostly event bursts (266-stud extents from a big anchor).
- 266-stud ultra-subtle white halo: faint concentric ring haze, god-ray lines, tiny bright core with stacked flat ring discs. Scale by subtlety.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #4f4f4f t0 x1; invisible anchors: 1
- Other: PointLight #ffffff B1 R40 x1
- Emitters (top recipes):
  - x4 · `86675933909444` on black: chromatic anamorphic flare (blue/or… · LE 1 · B 0.3 · VPar · size[0:5~0.707 0.397:6.002 … 1:0] · tr[0:1 0.101:1 … 1:1] · life 1.4-2 · rate 5 · spd 15 · rot 180 · squash[0:-1 1:-1] · col ffffff
  - x4 · `86675933909444` on black: chromatic anamorphic flare (blue/or… · LE 1 · B 0.3 · VPar · size[0:5~0.707 0.397:6.002 … 1:0] · tr[0:1 0.101:1 … 1:1] · life 1.4-2 · rate 5 · spd 15 · rot 180 · squash[0:-1 1:-1] · col ffffff
  - x2 · `125507370794992` faint wisp · LE 1 · B 0.1 · VPar · size[0:7 1:7] · tr[0:1 0.101:1 0.547:0.931~0.069 1:1] · life 5.6-8 · rate 3 · spd 3.75 · rot -360-360 · col ffffff
  - x2 · `125507370794992` faint wisp · LE 1 · B 0.1 · VPar · size[0:7 1:7] · tr[0:1 0.101:1 0.547:0.931~0.069 1:1] · life 5.6-8 · rate 3 · spd 3.75 · rot -360-360 · col ffffff
  - x2 · `125507370794992` faint wisp · LE 1 · B 0.1 · VPar · size[0:7 1:7] · tr[0:1 0.101:1 0.547:0.931~0.069 1:1] · life 5.6-8 · rate 6.25 · spd 3.75 · rot -360-360 · col ffffff
  - x2 · `125507370794992` faint wisp · LE 1 · B 0.1 · VPar · size[0:7 1:7] · tr[0:1 0.101:1 0.547:0.931~0.069 1:1] · life 5.6-8 · rate 6.25 · spd 3.75 · rot -360-360 · col ffffff
  - x2 · `15501811581` on black: soft radial gradient orb (big fallo… · LE 1 · B 0.01 · VPerp · size[0:56.616 1:56.616] · tr[0:1 0.5:0 1:1] · life 8 · rate 0.625 · spd 0 · rot -360-360 · locked · spread 12,12 · col 9d9d9d
  - x2 · `3052949762` horizontal thin flare line with soft glow (an… · LE 1 · B 0.01 · FC · size[0:56.616 1:56.616] · tr[0:1 0.5:0 1:1] · life 8 · rate 0.625 · spd 0 · locked · spread 12,12 · col 9d9d9d
  - x2 · `104604482569407` on black: chromatic cracked ring portal (fier… · LE 1 · B 0.001 · FC · size[0:28.383 1:0] · tr[0:1 0.5:0 1:1] · life 8 · rate 4 · spd 0.002 · rot -360-360 · locked · spread 12,12 · col 9d9d9d
  - x2 · `16618677089` ornate runic ring (magic circle with glyphs) · LE 1 · B 0.01 · VPerp · size[0:11.543 1:12.264] · tr[0:1 0.095:0.669 … 1:1] · life 2 · rate 10 · spd 1.154 · locked · col 9d9d9d
  - x2 · `16618677089` ornate runic ring (magic circle with glyphs) · LE 1 · B 0.01 · VPerp · size[0:11.543 1:12.264] · tr[0:1 0.095:0.669 … 1:1] · life 2 · rate 10 · spd 1.154 · locked · col 9d9d9d
  - x2 · `16618677089` ornate runic ring (magic circle with glyphs) · LE 1 · B 0.03 · VPerp · size[0:11.071 1:11.071] · tr[0:1 0.057:0.841 0.314:0.963 1:1] · life 2 · rate 11 · spd 3.195 · rotSpd -0.5-0.5 · z 0.1 · locked · col 9d9d9d
  - x2 · `13244082271` bright ring with inner spikes (sun corona rin… · LE 1 · B 0.03 · VPerp · size[0:14.379 1:14.379] · tr[0:1 0.057:0.841 0.314:0.963 1:1] · life 2 · rate 11 · spd 3.195 · rotSpd -0.5-0.5 · z 0.1 · locked · col 9d9d9d
  - x2 · `16618677089` ornate runic ring (magic circle with glyphs) · LE 1 · B 0.03 · VPerp · size[0:11.071 1:11.071] · tr[0:1 0.057:0.841 0.314:0.963 1:1] · life 2 · rate 11 · spd 3.195 · rotSpd -0.5-0.5 · z 0.1 · locked · col 9d9d9d
  - …102 more distinct recipes
- Beams:
  - x8 · `14029063178` faint wispy flame strand vertical · LE 1 · B 5 · face · Stretch · len 0.5 · w 2/0 · curve 0/0 · seg 10 · tspd 0.2 · tr[0:1 1:0] · col ffffff
  - x8 · `14029063178` faint wispy flame strand vertical · LE 1 · B 5 · face · Stretch · len 0.5 · w 4.5/0 · curve 0/0 · seg 10 · tspd 0.2 · tr[0:1 1:0] · col ffffff
  - x4 · `14029063178` faint wispy flame strand vertical · LE 1 · B 0.4 · 3D · Stretch · len 0.1 · w 14/14 · curve 0/0 · seg 10 · tspd 0.2 · tr[0:1 0.149:0 1:0] · col ffffff
  - x4 · `14029063178` faint wispy flame strand vertical · LE 1 · B 5 · face · Stretch · len 0.5 · w 2.952/0 · curve 0/0 · seg 10 · tspd 0.2 · tr[0:1 0.149:0 1:0] · col ffffff
