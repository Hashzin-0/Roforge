---
tags: [pro-block, map/arctic]
map: arctic
source: vfx test ReplicatedStorage.arctic.lucid
---
# lucid (Arctic)

Pro block from `ReplicatedStorage.arctic.lucid` in the vfx test place. (extents 9,9,9; 184 emitters, 330 beams, 0 trails)

Map catalog: [[Arctic Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## What it looks like
- glass cube whose faces are covered in ornate swirl filigree drawn entirely by 330 curved FaceCamera lightning beams (LE1, B~4) + side flares. Filigree-by-beams technique.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: none; invisible anchors: 1
- Emitters (top recipes):
  - x26 · `8030760338` tiny hard dot glow · LE 1 · B 2 · FC · size[0:2.313~0.188 0.087:0.188~0.171 1:0] · tr[0:1 0.105:0 0.9:0 1:1] · life 1 · rate 50 · spd 1-2 · rotSpd 100 · locked · ts 0.4 · spread 80,80 · col 7cbbff
  - x16 · `12713360362` on black: spiral swirl (3-arm vortex) · LE 1 · B 0.5 · FC · size[0:0.375 1:0] · tr[0:1 0.098:0.765 0.901:0.781 1:1] · life 0.75 · rate 70 · spd 1 · rotSpd -400 · locked · col 7cbbff
  - x16 · `8030760338` tiny hard dot glow · LE 1 · B 0.5 · FC · size[0:2.313~0.188 0.087:0.188~0.171 1:0] · tr[0:1 0.105:0 0.9:0 1:1] · life 0.5 · rate 50 · spd 1-2 · rotSpd 100 · locked · ts 0.2 · spread 80,80 · col 7cbbff
  - x16 · `12713360362` on black: spiral swirl (3-arm vortex) · LE 1 · B 0.5 · FC · size[0:0.75 1:0] · tr[0:1 0.098:0.765 0.901:0.781 1:1] · life 1.5 · rate 30 · spd 1 · rotSpd 200 · locked · col 7cbbff
  - x8 · `3052949762` horizontal thin flare line with soft glow (an… · LE 1 · B 1 · VPerp · size[0:0 1:1.375~1.25] · tr[0:1 0.501:0.754 1:1] · life 3 · rate 10 · spd 0.001 · rot -360-360 · locked · spread 180,180 · col 7dabff
  - x8 · `12713360362` on black: spiral swirl (3-arm vortex) · LE 1 · B 0.5 · FC · size[0:1 1:0] · tr[0:1 0.098:0.765 0.901:0.781 1:1] · life 3 · rate 20 · spd 1 · rotSpd -120 · locked · col 7cbbff
  - x8 · `12713360362` on black: spiral swirl (3-arm vortex) · LE 1 · B 0.1 · FC · size[0:0 0.296:0.375 0.74:0.313 1:0] · tr[0:1 0.299:0.508 0.502:0.497 1:1] · life 3 · rate 40 · spd 1 · rotSpd -80 · locked · col 6fa9ff
  - x8 · `12713360362` on black: spiral swirl (3-arm vortex) · LE 1 · B 0.1 · FC · size[0:0 0.295:0.625 0.742:0.438 1:0] · tr[0:1 0.299:0.508 0.502:0.497 1:1] · life 5 · rate 20 · spd 1 · rotSpd -80 · locked · col 6fa9ff
  - x8 · `12713360362` on black: spiral swirl (3-arm vortex) · LE 1 · B 0.1 · FC · size[0:0 0.295:0.25 0.737:0.188 1:0] · tr[0:1 0.299:0.508 0.502:0.497 1:1] · life 2 · rate 60 · spd 1 · rotSpd -200 · locked · col 6fa9ff
  - x8 · `12713360362` on black: spiral swirl (3-arm vortex) · LE 1 · B 0.1 · FC · size[0:0 0.295:0.25 0.737:0.125 1:0] · tr[0:1 0.299:0.508 0.502:0.497 1:1] · life 1.5 · rate 80 · spd 1 · rotSpd -250 · locked · col 6fa9ff
  - x7 · `1195495135` solid white square · LE -155 · B 0 · VPerp · size[0:4.5 1:4.5] · tr[0:1 0.502:0.94 1:1] · life 1 · rate 10 · spd 0.001 · z -14 · locked · col 021e00
  - x6 · `12713360362` on black: spiral swirl (3-arm vortex) · LE 1 · B 0.1 · FC · size[0:0 0.295:0.25 0.737:0.125 1:0] · tr[0:1 0.299:0.508 0.502:0.497 1:1] · life 1 · rate 80 · spd 1 · rotSpd -250 · locked · col 6fa9ff
  - x4 · `3052949762` horizontal thin flare line with soft glow (an… · LE 1 · B 15 · VPar · size[0:0.5 1:0.813~0.5] · tr[0:1 0.451:0.76 1:1] · life 0.2-0.3 · rate 50 · spd 0.001 · locked · squash[0:-5~1 0.1:-5~1 … 1:-5~1] · col 698aff
  - x4 · `3052949762` horizontal thin flare line with soft glow (an… · LE 1 · B 0.1 · VPar · size[0:4~1 0.1:3.577~1 … 1:0~1] · tr[0:1 0.501:0.503 1:1] · life 1 · rate 10 · spd 5 · locked · squash[0:0.019 0.265:-2.143~0.231 1:-2.143~0.708] · col 6fa9ff
  - …33 more distinct recipes
- Beams:
  - x56 · `446111271` lightning bolt beam strip (jagged vertical) · LE 1 · B 4 · face · Stretch · len 0.1 · w 0.5/0.5 · curve 0/0 · seg 10 · tspd 0.1 · tr[0:1 0.096:0.503 0.9:0.508 1:1] · col 69a5ff
  - x32 · `446111271` lightning bolt beam strip (jagged vertical) · LE 1 · B 4 · face · Stretch · len 0.1 · w 0.5/0.5 · curve 0/-1.5 · seg 20 · tspd 0.1 · tr[0:1 0.096:0.503 0.9:0.508 1:1] · col 69a5ff
  - x24 · `446111271` lightning bolt beam strip (jagged vertical) · LE 1 · B 4 · face · Stretch · len 0.1 · w 0.5/0.5 · curve -2/-2 · seg 20 · tspd 0.1 · tr[0:1 0.096:0.503 0.9:0.508 1:1] · col 69a5ff
  - x24 · `446111271` lightning bolt beam strip (jagged vertical) · LE 1 · B 4 · face · Stretch · len 0.1 · w 0.5/0.5 · curve 0.9/-0.84 · seg 20 · tspd 0.1 · tr[0:1 0.096:0.503 0.9:0.508 1:1] · col 69a5ff
  - x16 · `446111271` lightning bolt beam strip (jagged vertical) · LE 1 · B 4 · face · Stretch · len 0.1 · w 0.5/0.5 · curve 0.4/0.5 · seg 20 · tspd 0.1 · tr[0:1 0.096:0.503 0.9:0.508 1:1] · col 69a5ff
  - x16 · `446111271` lightning bolt beam strip (jagged vertical) · LE 1 · B 4 · face · Stretch · len 0.1 · w 0.5/0.5 · curve 1/-1 · seg 10 · tspd 0.1 · tr[0:1 0.096:0.503 0.9:0.508 1:1] · col 69a5ff
  - x16 · `446111271` lightning bolt beam strip (jagged vertical) · LE 1 · B 4 · face · Stretch · len 0.1 · w 0.5/0.5 · curve 0.9/-0.9 · seg 10 · tspd 0.1 · tr[0:1 0.096:0.503 0.9:0.508 1:1] · col 69a5ff
  - x16 · `446111271` lightning bolt beam strip (jagged vertical) · LE 1 · B 4 · face · Stretch · len 0.1 · w 0.5/0.2 · curve -0.5/0.5 · seg 20 · tspd 0.1 · tr[0:1 0.096:0.503 0.9:0.508 1:1] · col 69a5ff
  - …19 more distinct recipes
