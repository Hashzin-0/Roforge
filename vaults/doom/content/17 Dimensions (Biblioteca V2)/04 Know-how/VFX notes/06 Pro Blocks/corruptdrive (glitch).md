---
tags: [pro-block, map/glitch]
map: glitch
source: vfx test ReplicatedStorage.glitch.corruptdrive
---
# corruptdrive (Glitch)

Pro block from `ReplicatedStorage.glitch.corruptdrive` in the vfx test place. (extents 72.366,76.093,70; 467 emitters, 140 beams, 0 trails)

Map catalog: [[Glitch Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Screenshot (Play mode, fully loaded)
![[glitch_corruptdrive.jpg]]

## What it looks like
- dark arena: blue glowing pillars (parts w/ neon stripes), beam catenary cables, light pillar streak particles (VPar needles), floor grid, ring pulses. Scene/world-building w/ many small parts.
- pillar arena with warning panels and cables.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #5251d0 t0 x158, Part Leather #5251d0 t0 x142, MeshPart Neon #5251d0 t0 x2, MeshPart Leather #5251d0 t0 x1, MeshPart Neon #5251d0 t0.25 x1, MeshPart Metal #5251d0 t0 x1; invisible anchors: 130
- MeshParts: `13643719674` x5
- Emitters (top recipes):
  - x8 · `91514218727808` flipbook glitch symbols: "CORRUPT", "!", "X",… · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:0.7 1:0.7] · tr[0:0 1:0] · life 0.25 · rate 4 · spd 0.001 · rot -20-20 · z 0.11 · locked · col 5352d0
  - x8 · `108853188293882` flipbook 4x4 soft white squares (pixels) · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:1 1:1] · tr[0:0.6 1:0.6] · life 0.5 · rate 2 · spd 0.001 · z 0.11 · locked · col 5352d0
  - x4 · `108853188293882` flipbook 4x4 soft white squares (pixels) · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:6 1:6] · tr[0:0.8 1:0.8] · life 0.5 · rate 2 · spd 0.001 · z 0.2 · col 5352d0
  - x4 · `91514218727808` flipbook glitch symbols: "CORRUPT", "!", "X",… · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:0.882 1:0.882] · tr[0:0 1:0] · life 0.25 · rate 4 · spd 0.001 · rot -20-20 · z 0.11 · locked · col 5352d0
  - x4 · `108853188293882` flipbook 4x4 soft white squares (pixels) · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:1.261 1:1.261] · tr[0:0.6 1:0.6] · life 0.5 · rate 2 · spd 0.001 · z 0.11 · locked · col 5352d0
  - x4 · `91514218727808` flipbook glitch symbols: "CORRUPT", "!", "X",… · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:0.457 1:0.457] · tr[0:0 1:0] · life 0.25 · rate 4 · spd 0.001 · rot -20-20 · z 0.11 · locked · col 5352d0
  - x4 · `108853188293882` flipbook 4x4 soft white squares (pixels) · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:0.653 1:0.653] · tr[0:0.6 1:0.6] · life 0.5 · rate 2 · spd 0.001 · z 0.11 · locked · col 5352d0
  - x4 · `91514218727808` flipbook glitch symbols: "CORRUPT", "!", "X",… · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:0.752 1:0.752] · tr[0:0 1:0] · life 0.25 · rate 4 · spd 0.001 · rot -20-20 · z 0.11 · locked · col 5352d0
  - x4 · `108853188293882` flipbook 4x4 soft white squares (pixels) · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:1.074 1:1.074] · tr[0:0.6 1:0.6] · life 0.5 · rate 2 · spd 0.001 · z 0.11 · locked · col 5352d0
  - x4 · `91514218727808` flipbook glitch symbols: "CORRUPT", "!", "X",… · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:1.123 1:1.123] · tr[0:0 1:0] · life 0.25 · rate 4 · spd 0.002 · rot -20-20 · z 0.11 · locked · col 5352d0
  - x4 · `108853188293882` flipbook 4x4 soft white squares (pixels) · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:1.604 1:1.604] · tr[0:0.6 1:0.6] · life 0.5 · rate 2 · spd 0.002 · z 0.11 · locked · col 5352d0
  - x1 · `91514218727808` flipbook glitch symbols: "CORRUPT", "!", "X",… · LE 1 · B 1 · FC · flip Grid4x4/OneShot/1 · size[0:0.7~0.7 1:0.7~0.7] · tr[0:0 1:0] · life 0.2 · rate 20 · spd 0.001 · rot -20-20 · z 0.11 · col 5352d0
  - x1 · `13027513864` solid white square · LE 1 · B 1 · FC · size[0:1~0.25 1:1~0.25] · tr[0:0.7 1:0.7] · life 0.1 · rate 50 · spd 0.001 · locked · squash[0:0~1 0:0~2 … 1:0~1] · col 5352d0
  - x1 · `14447188478` soft round glow · LE 1 · B 1 · FC · size[0:4~0.5 1:4~0.5] · tr[0:1 0.039:0.999 … 1:1] · life 1 · rate 20 · spd 0.001 · z 0.13 · col 5352d0
  - …412 more distinct recipes
- Beams:
  - x5 · `15507852294` thin vertical energy line with glow (beam) · LE 1 · B 2 · face · Stretch · len 1 · w 0.2/0.2 · curve 10/-10 · seg 30 · tspd 1 · tr[0:1 0.035:0.964 … 1:1] · col 5352d0
  - x5 · `14952999944` vertical wispy smoke strip (beam) · LE 1 · B 2 · face · Stretch · len 1 · w 2/2 · curve 10/-10 · seg 30 · tspd 0.25 · tr[0:1 0.03:0.994 … 1:1] · col 5352d0
  - x5 · `11829306338` thin smooth curved line (S wave beam) · LE 1 · B 2 · face · Stretch · len 1 · w 2/2 · curve 10/-10 · seg 30 · tspd 1 · tr[0:1 0.03:0.993 … 1:1] · col 5352d0
  - x5 · `12781785184` on black: interwoven helix strands (DNA beam) · LE 1 · B 2 · face · Stretch · len 1 · w 0.5/0.5 · curve 10/-10 · seg 30 · tspd 1 · tr[0:1 0.035:0.964 … 1:1] · col 5352d0
  - x4 · `116844654302440` vertical dotted data column (beam) · LE 1 · B 1 · 3D · Stretch · len 1 · w 3/3 · curve 1/1 · seg 10 · tspd 0.2 · tr[0:1 0.015:0.974 … 1:1] · col 5352d0
  - x4 · `133715359120474` vertical spine flare (audio waveform glow) · LE 1 · B 1 · 3D · Stretch · len 1 · w 2/2 · curve 1/1 · seg 10 · tspd 0.3 · tr[0:1 0.014:0.968 … 1:1] · col 5352d0 · z 0.1
  - x4 · `132331209097942` vertical techy chain/texture strip (beam) · LE 1 · B 1 · 3D · Stretch · len 1 · w 5/5 · curve 1/1 · seg 10 · tspd 0.1 · tr[0:1 0.015:0.989 … 1:1] · col 5352d0 · z -0.1
  - x4 · `4537267850` smooth S curve line · LE 1 · B 1 · 3D · Stretch · len 2 · w 1.5/1.5 · curve 1/1 · seg 10 · tspd 1 · tr[0:1 0.014:0.99 … 1:1] · col 5352d0 · z -0.1
  - …69 more distinct recipes
