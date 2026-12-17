---
tags: [pro-block, map/ocean]
map: ocean
source: vfx test ReplicatedStorage.ocean.relic
---
# relic (Ocean)

Pro block from `ReplicatedStorage.ocean.relic` in the vfx test place. (extents 38.987,38.987,38.987; 20 emitters, 156 beams, 0 trails)

Map catalog: [[Ocean Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

> [!tip] Tier reference
> This is the user's matching pro block for **Tier 2 (1/100K-1/700K)**. See [[Tier Style Guide#Tier 2]] and [[Rarity Tiers and Size]].

## Screenshot (Play mode, fully loaded)
![[ocean_relic.jpg]]

## What it looks like
- blue cube and 3 pillars edged with blue-flame beams, rune glyph, rising fog.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Concrete #6f7dbc t0 x4, Part ForceField #55aaff t0.9 x3; invisible anchors: 21
- Other: SpecialMesh FileMesh `None` tex `7367444684` scale 7.797,7.797,7.797 x1; SpotLight #5a8bff B4 R20 x1; SpotLight #5a8bff B4 R51 x1
- Emitters (top recipes):
  - x1 · `14050526759` flipbook 2x2 big fluffy smoke clouds · LE 1 · B 1 · VPar · flip Grid2x2/Loop/1 · size[0:27.247 0.058:27.315~0.065 … 1:55.696~13.924] · tr[0:1 0.024:0.997 … 1:1] · life 1.5 · rate 20 · spd 0.001 · rot -360-360 · z 1 · spread 360,360 · col 577eff · BURST(disabled)
  - x1 · `81629302579760` hand-drawn rune stroke (scratch glyph) · LE 1 · B 2 · FC · size[0:0 0.052:0.085~0.019 … 1:39.068~5.57] · tr[0:0 0.127:0.002 … 1:1] · life 1.5 · rate 1 · spd 55.696 · rot -20-20 · z 2 · drag 1 · spread 360,360 · col 577eff · BURST(disabled)
  - x1 · `73851212528388` hand-drawn rune "4"-like scratch · LE 1 · B 2 · FC · size[0:0 0.052:0.085~0.019 … 1:39.068~5.57] · tr[0:0 0.127:0.002 … 1:1] · life 1.5 · rate 1 · spd 55.696 · rot -20-20 · z 2 · drag 1 · spread 360,360 · col 577eff · BURST(disabled)
  - x1 · `76058712839844` hand-drawn caret rune · LE 1 · B 2 · FC · size[0:0 0.052:0.085~0.019 … 1:39.068~5.57] · tr[0:0 0.127:0.002 … 1:1] · life 1.5 · rate 1 · spd 55.696 · rot -20-20 · z 2 · drag 1 · spread 360,360 · col 577eff · BURST(disabled)
  - x1 · `102857635437534` hand-drawn gate rune (scratch lines) · LE 1 · B 2 · FC · size[0:0 0.052:0.085~0.019 … 1:39.068~5.57] · tr[0:0 0.127:0.002 … 1:1] · life 1.5 · rate 1 · spd 55.696 · rot -20-20 · z 2 · drag 1 · spread 360,360 · col 577eff · BURST(disabled)
  - x1 · `7216848832` X starburst (sharp 4 spikes diagonal) · LE 1 · B 10 · FC · size[0:0 0.049:1.009~0.126 … 1:111.392~13.924] · tr[0:1 0.024:0.997 … 1:1] · life 2 · rate 20 · spd 0.001 · z 2.1 · spread 360,360 · col 577eff · BURST(disabled)
  - x1 · `16172858603` flipbook 4x4 dark smoke puffs · LE 0.8 · B 1 · FC · flip Grid4x4/OneShot/1 · size[0:3.466 0.071:3.456 … 1:2.023] · tr[0:1 0.009:0.997 … 1:1] · life 5 · rate 20 · spd 0.001 · rotSpd -5-5 · rot -360-360 · col 577eff
  - x1 · `16172858603` flipbook 4x4 dark smoke puffs · LE 0.8 · B 1 · FC · flip Grid4x4/OneShot/1 · size[0:3.466 0.071:3.456 … 1:2.023] · tr[0:1 0.009:0.997 … 1:1] · life 5 · rate 20 · spd 0.001 · rotSpd -5-5 · rot -360-360 · col 577eff
  - x1 · `16172858603` flipbook 4x4 dark smoke puffs · LE 0.8 · B 1 · FC · flip Grid4x4/OneShot/1 · size[0:3.466 0.071:3.456 … 1:2.023] · tr[0:1 0.009:0.997 … 1:1] · life 5 · rate 20 · spd 0.001 · rotSpd -5-5 · rot -360-360 · col 577eff
  - x1 · `13486412308` flipbook 4x4 leaf/petal flutters · LE 1 · B 1 · FC · flip Grid4x4/OneShot/1 · size[0:11.139 1:11.139] · tr[0:1 0.046:0.997 … 1:1] · life 5-10 · rate 5 · spd 0.001 · rot -360-360 · z -0.49 · col 588aff
  - x1 · `14006773822` flipbook 4x4 small smoke wisps · LE 1 · B 1 · FC · flip Grid4x4/OneShot/1 · size[0:11.139 1:11.139] · tr[0:1 0.046:0.998 … 1:1] · life 5-10 · rate 20 · spd 0.001 · rot -360-360 · z -0.5 · col 588aff
  - x1 · `12482525722` bright sparkle cluster · LE 1 · B 1 · FC · size[0:11.139 1:11.139] · tr[0:1 0.046:0.998 … 1:1] · life 5-10 · rate 5 · spd 0.001 · rot -360-360 · z -0.48 · col 588aff
  - x1 · `13463784319` scattered white triangle shards (debris sheet) · LE 1 · B 1 · FC · flip Grid4x4/OneShot/1 · size[0:0.278~0.278 1:0.278~0.278] · tr[0:1 0.046:0.964 … 1:1] · life 2.5-5 · rate 20 · spd 0.001 · rot -360-360 · z -0.48 · col 588aff
  - x1 · `13973317169` flipbook 4x4 triangle outlines · LE 1 · B 1 · FC · flip Grid4x4/OneShot/1 · size[0:0.278~0.278 1:0.278~0.278] · tr[0:1 0.046:0.964 … 1:1] · life 2.5-5 · rate 20 · spd 0.001 · rot -360-360 · z -0.48 · col 588aff
  - …6 more distinct recipes
- Beams:
  - x24 · `10472974536` blobby plasma/liquid beam strip · LE 1 · B 2 · face · Stretch · len 0.5 · w 0.325/0.325 · curve 0/0 · seg 10 · tspd 1 · tr[0:1 0.016:0.992 … 1:1] · col 2252ff
  - x24 · `14952985177` bright wispy flame strip (beam) · LE 1 · B 2 · face · Stretch · len 0.5 · w 1.3/1.3 · curve 0/0 · seg 10 · tspd 0.25 · tr[0:1 0.016:0.992 … 1:1] · col 2252ff · z -0.01
  - x23 · `14952985177` bright wispy flame strip (beam) · LE 1 · B 2 · face · Stretch · len 0.25 · w 0.65/0.65 · curve 0/0 · seg 10 · tspd 1 · tr[0:1 0.016:0.992 … 1:1] · col 2252ff
  - x12 · `10472974536` blobby plasma/liquid beam strip · LE 1 · B 2 · face · Stretch · len 0.5 · w 0.271/0.271 · curve 0/0 · seg 10 · tspd 1 · tr[0:1 0.016:0.992 … 1:1] · col 2252ff
  - x12 · `14952985177` bright wispy flame strip (beam) · LE 1 · B 2 · face · Stretch · len 0.5 · w 1.083/1.083 · curve 0/0 · seg 10 · tspd 0.25 · tr[0:1 0.016:0.992 … 1:1] · col 2252ff · z -0.01
  - x12 · `10472974536` blobby plasma/liquid beam strip · LE 1 · B 2 · face · Stretch · len 0.5 · w 0.19/0.19 · curve 0/0 · seg 10 · tspd 1 · tr[0:1 0.016:0.992 … 1:1] · col 2252ff
  - x12 · `14952985177` bright wispy flame strip (beam) · LE 1 · B 2 · face · Stretch · len 0.5 · w 0.758/0.758 · curve 0/0 · seg 10 · tspd 0.25 · tr[0:1 0.016:0.992 … 1:1] · col 2252ff · z -0.01
  - x4 · `None` ? · LE 1 · B 2 · 3D · Stretch · len 0.5 · w 2.785/2.785 · curve 0/0 · seg 10 · tspd 0.25 · tr[0:1 0.071:0.996 … 1:0.511] · col 2252ff · z -0.01
  - …12 more distinct recipes
