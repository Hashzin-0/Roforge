---
tags: [pro-block, map/ocean]
map: ocean
source: vfx test ReplicatedStorage.ocean.luminescent
---
# luminescent (Ocean)

Pro block from `ReplicatedStorage.ocean.luminescent` in the vfx test place. (extents 32,32,32; 31 emitters, 66 beams, 0 trails)

Map catalog: [[Ocean Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Screenshot (Play mode, fully loaded)
![[ocean_luminescent.jpg]]

## What it looks like
- green glass cube with aurora/galaxy interior (SurfaceGui/texture), tentacle wisps below (jellyfish-like beams), caustic light rays, teal motes/bubble rings, dark teal fog.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #0f3a28 t0 x1; invisible anchors: 1
- Emitters (top recipes):
  - x1 · `13958121160` twisted smoke tendrils (wispy knot) · LE 1 · B 1 · VPar · size[0:5 1:8.75] · tr[0:1 0.498:0.956~0.044 1:1] · life 2-3 · rate 25 · spd 2 · rotSpd -25-25 · rot -180-180 · spread 180,180 · col 42ffb3
  - x1 · `11414312820` wispy smoke curl (single) · LE 1 · B 1 · VPar · size[0:5 1:8.75] · tr[0:1 0.498:0.956~0.044 1:1] · life 2-3 · rate 25 · spd 3-5 · rotSpd -25-25 · rot -180-180 · spread 180,180 · col 42ffb3
  - x1 · `7216979420` horizontal soft streak (comet/wind streak) · LE 1 · B 1 · VPar · size[0:12 1:12] · tr[0:1 0.498:0.956~0.044 1:1] · life 2-3 · rate 25 · spd 2-3 · squash[0:1 1:1] · spread 180,180 · col 42ffb3
  - x1 · `15989904878` chromatic sliver (thin rainbow-edged lens str… · LE 1 · B 1 · VPar · size[0:12 1:12] · tr[0:1 0.498:0.913~0.044 1:1] · life 4-5 · rate 15 · spd 8 · rot 90 · squash[0:-0.5 1:-0.5] · drag 1 · spread 180,180 · col 42ffb3
  - x1 · `18155595035` tiny dot center · LE 1 · B 25 · VPerp · size[0:1.2 1:1.2] · tr[0:1 0.5:0 1:1] · life 2-3 · rate 10 · spd 0.05 · rotSpd -2-2 · rot -180-180 · col 42ffb3
  - x1 · `18155595035` tiny dot center · LE 1 · B 25 · VPerp · size[0:1.2 1:1.2] · tr[0:1 0.5:0 1:1] · life 2-3 · rate 10 · spd 0.05 · rotSpd -2-2 · rot -180-180 · col 42ffb3
  - x1 · `87160246794036` scattered star specks field · LE 1 · B 25 · VPerp · size[0:1.2 1:1.2] · tr[0:1 0.5:0 1:1] · life 2-3 · rate 25 · spd 0.05 · rotSpd -2-2 · rot -180-180 · col 42ffb3
  - x1 · `18155595035` tiny dot center · LE 1 · B 25 · VPerp · size[0:1.2 1:1.2] · tr[0:1 0.5:0 1:1] · life 2-3 · rate 10 · spd 0.05 · rotSpd -2-2 · rot -180-180 · col 42ffb3
  - x1 · `18155595035` tiny dot center · LE 1 · B 25 · VPerp · size[0:1.2 1:1.2] · tr[0:1 0.5:0 1:1] · life 2-3 · rate 10 · spd 0.05 · rotSpd -2-2 · rot -180-180 · col 42ffb3
  - x1 · `18155595035` tiny dot center · LE 1 · B 25 · VPerp · size[0:1.2 1:1.2] · tr[0:1 0.5:0 1:1] · life 2-3 · rate 10 · spd 0.05 · rotSpd -2-2 · rot -180-180 · col 42ffb3
  - x1 · `18155595035` tiny dot center · LE 1 · B 25 · VPerp · size[0:1.2 1:1.2] · tr[0:1 0.5:0 1:1] · life 2-3 · rate 10 · spd 0.05 · rotSpd -2-2 · rot -180-180 · col 42ffb3
  - x1 · `11414312820` wispy smoke curl (single) · LE 1 · B 0.2 · VPerp · size[0:3 1:3] · tr[0:1 0.501:0.813~0.188 1:1] · life 2-3 · rate 25 · spd 0.05 · rotSpd -25-25 · rot -180-180 · col 42ffb3
  - x1 · `11414312820` wispy smoke curl (single) · LE 1 · B 0.2 · VPerp · size[0:3 1:3] · tr[0:1 0.501:0.813~0.188 1:1] · life 2-3 · rate 25 · spd 0.05 · rotSpd -25-25 · rot -180-180 · col 42ffb3
  - x1 · `11414312820` wispy smoke curl (single) · LE 1 · B 0.2 · VPerp · size[0:3 1:3] · tr[0:1 0.501:0.813~0.188 1:1] · life 2-3 · rate 25 · spd 0.05 · rotSpd -25-25 · rot -180-180 · col 42ffb3
  - …17 more distinct recipes
- Beams:
  - x12 · `12781806168` lightning bolt with soft outer glow, winding · LE 1 · B 1 · face · Stretch · len 0.8 · w 0.4/0.4 · curve 0/0 · seg 10 · tspd 1 · tr[0:1 0.098:0 … 1:1] · col 31bc84
  - x7 · `11829306338` thin smooth curved line (S wave beam) · LE 1 · B 1 · face · Stretch · len 1.2 · w 10.9/8 · curve 0/13.45 · seg 15 · tspd 0.4 · tr[0:1 0.098:0 … 1:1] · col 31bc84
  - x6 · `11829306338` thin smooth curved line (S wave beam) · LE 1 · B 1 · face · Stretch · len 0.5 · w 5.6/1 · curve 0/0 · seg 10 · tspd 0.5 · tr[0:1 0.1:0 … 1:1] · col 31bc84
  - x4 · `11829306338` thin smooth curved line (S wave beam) · LE 1 · B 1 · face · Stretch · len 1.2 · w 12/4 · curve 2/10 · seg 15 · tspd 0.4 · tr[0:1 0.098:0 … 1:1] · col 31bc84
  - x4 · `11829306338` thin smooth curved line (S wave beam) · LE 1 · B 1 · face · Stretch · len 1.2 · w 12/4 · curve 0/6 · seg 15 · tspd 0.4 · tr[0:1 0.098:0 … 1:1] · col 31bc84
  - x4 · `11829306338` thin smooth curved line (S wave beam) · LE 1 · B 2 · face · Stretch · len 1.5 · w 1/15 · curve 12/-9 · seg 20 · tspd 0.3 · tr[0:1 0.152:0.95 0.6:0.825 1:1] · col 42ffb3
  - x4 · `11829306338` thin smooth curved line (S wave beam) · LE 1 · B 2 · face · Stretch · len 1.2 · w 1/15 · curve 12/-9 · seg 20 · tspd 0.3 · tr[0:1 0.152:0.95 0.6:0.825 1:1] · col 42ffb3
  - x4 · `11829306338` thin smooth curved line (S wave beam) · LE 1 · B 0.2 · 3D · Stretch · len 0.2 · w 25/25 · curve 0/0 · seg 96 · tspd 0.3 · tr[0:1 0.026:0 0.987:0 1:1] · col 2abcb1
  - …11 more distinct recipes
