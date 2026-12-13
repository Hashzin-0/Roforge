---
tags: [pro-block, map/overworld]
map: overworld
source: vfx test ReplicatedStorage.overworld.arboric
---
# arboric (Overworld)

Pro block from `ReplicatedStorage.overworld.arboric` in the vfx test place. (extents 103.383,96.982,107.018; 83 emitters, 24 beams, 0 trails)

Map catalog: [[Overworld Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## What it looks like
- dark green shard cluster (wedge parts) with white scribble ribbons (trails) looping, big green light-ray fan sheet (beams) behind. Asymmetric composition.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Granite #7f8f79 t0.6 x106, UnionOperation Cardboard #786859 t0 x4, Part Cardboard #786859 t0 x2, MeshPart ForceField #142111 t-222 x1, MeshPart Neon #7dc663 t-222 x1; invisible anchors: 29
- MeshParts: `16794475090` x2
- Emitters (top recipes):
  - x8 · `71254194809253` two tiny specks · LE 1 · B 1 · FC · size[0:0 0.505:3.701~3.701 1:0] · tr[0:0 1:0] · life 8-16 · rate 1 · spd 3 · rot -360-360 · z 2.6 · locked · acc 0,0,-0.54 · spread 25,25 · col 9aff56
  - x8 · `96193744320513` triangle shard sheet (like 60) · LE 1 · B 4 · FC · flip Grid4x4/Loop/0/rand · size[0:0 0.498:0.656~0.656 1:0] · tr[0:0 1:0] · life 8-16 · rate 4 · spd 3 · rotSpd -20-20 · rot -360-360 · z 2.6 · locked · acc 0,0,-0.54 · spread 25,25 · col 9aff56
  - x8 · `619393574` realistic cumulus cloud (side view) · LE 1 · B 1 · FC · size[0:7.5 1:7.5] · tr[0:1 0.401:0.863 1:1] · life 8-16 · rate 0.5 · spd 3 · rotSpd -20-20 · rot -360-360 · z 2.6 · locked · acc 0,0,-0.54 · spread 25,25 · col 9aff56
  - x8 · `99449054021582` sparse specks · LE 1 · B 12 · FC · size[0:7.313~2.688 1:8~2] · tr[0:1 0.11:0 0.798:0 1:1] · life 11.925-23.85 · rate 0.15 · spd 2.013 · rot -360-360 · z 2.6 · locked · acc 0,0,-0.243 · spread 12,12 · col 9aff56
  - x8 · `99449054021582` sparse specks · LE 1 · B 12 · FC · size[0:7.313~2.688 1:8~2] · tr[0:1 0.11:0 0.798:0 1:1] · life 11.925-23.85 · rate 0.15 · spd 2.013 · rot -360-360 · z 2.6 · locked · acc 0,0,-0.243 · spread 12,12 · col fff583
  - x7 · `11163763158` flipbook 4x4 blob splash dissolve · LE -0.2 · B 0.2 · FC · flip Grid4x4/OneShot/0.25 · size[0:0 0.1:5.829 … 1:36.336] · tr[0:1 0.503:0.938 1:1] · life 4-8 · rate 3 · spd 6.813 · rot -360-360 · z 2.5 · locked · acc 0,0,-1.325 · col 9aff5a
  - x7 · `11841348746` flipbook 4x4 splash bursts · LE -0.2 · B 0.2 · FC · flip Grid4x4/OneShot/0.25 · size[0:0 0.1:5.829 … 1:36.336] · tr[0:1 0.503:0.938 1:1] · life 4-8 · rate 3 · spd 6.813 · rot -360-360 · z 2.5 · locked · acc 0,0,-1.325 · col 9aff5a
  - x1 · `11841348746` flipbook 4x4 splash bursts · LE -0.2 · B 0.2 · FC · flip Grid4x4/OneShot/0.25 · size[0:0 0.1:5.829 … 1:36.336] · tr[0:1 0.503:0.938 1:1] · life 4-8 · rate 3 · spd 5.241 · rot -360-360 · z 2.5 · locked · acc 0,0,-1.019 · col 9aff5a
  - x1 · `11163763158` flipbook 4x4 blob splash dissolve · LE -0.2 · B 0.2 · FC · flip Grid4x4/OneShot/0.25 · size[0:0 0.1:5.829 … 1:36.336] · tr[0:1 0.503:0.938 1:1] · life 4-8 · rate 3 · spd 5.241 · rot -360-360 · z 2.5 · locked · acc 0,0,-1.019 · col 9aff5a
  - x1 · `102251252675953` very faint · LE 1 · B 12 · VPerp · size[0:35.78~13.417 1:35.78~13.417] · tr[0:1 0.513:0 1:1] · life 3.708-6.18 · rate 1.618 · spd 0.014 · rotSpd 2-10.113 · rot -360-360 · locked · spread 10,10 · col 86ff6b
  - x1 · `73993317962863` chromatic faint ring bubble · LE 1 · B 0.1 · VPerp · size[0:69.402~26.026 1:69.402~26.026] · tr[0:1 0.513:0 1:1] · life 3.708-6.18 · rate 1.618 · spd 0.2-1 · rotSpd 2-10.113 · rot -360-360 · locked · spread 10,10 · col 86ff6b
  - x1 · `13365068138` flipbook 8x8 tiny dim dots · LE 1 · B 12 · FC · flip Grid8x8/OneShot/0.342 · size[0:0 0.1:8.233 … 1:16.545] · tr[0:1 0.5:0.95 1:1] · life 2.924-5.847 · rate 6.841 · spd 5.645 · rot -360-360 · z 0.21 · spread 12,12 · col 749a64
  - x1 · `17332847873` flipbook 8x8 colored fire/dust puffs (orange/… · LE 1 · B 3 · FC · flip Grid8x8/OneShot/0.342 · size[0:0 0.1:7.842 … 1:15.758] · tr[0:1 0.5:0.95 1:1] · life 2.924-5.847 · rate 11.972 · spd 5.645 · rot -360-360 · z 0.211 · spread 12,12 · col 749a64
  - x1 · `17332831347` flipbook 8x8 tiny faint puffs · LE 1 · B 1 · FC · flip Grid8x8/OneShot/0.342 · size[0:0 0.1:7.842 … 1:15.758] · tr[0:1 0.5:0.95 1:1] · life 2.924-5.847 · rate 11.972 · spd 5.645 · rot -360-360 · z 0.212 · spread 12,12 · col 749a64
  - …22 more distinct recipes
- Beams:
  - x6 · `15268901293` black jagged crack sliver (dark alpha) · LE 1 · B 2 · face · Stretch · len 0.1 · w 5/5 · curve 79.42/43.818 · seg 34 · tspd 0.1 · tr[0:1 1:0] · col ddffd3
  - x2 · `13712010899` flowing wispy tendrils (heat/ghost) · LE 1 · B 5 · 3D · Stretch · len 0.6 · w 0/99 · curve -33/-10.5 · seg 55 · tspd 0.1 · tr[0:1 0.099:1 … 1:1] · col 7eff41
  - x2 · `13712010899` flowing wispy tendrils (heat/ghost) · LE 1 · B 5 · 3D · Stretch · len 0.6 · w 0/99 · curve 33/10.5 · seg 55 · tspd 0.1 · tr[0:1 0.099:1 … 1:1] · col 7eff41
  - x2 · `102251252675953` very faint · LE 1 · B 12 · 3D · Stretch · len 0.1 · w 12/165 · curve -33/-10.5 · seg 77 · tspd 0.02 · tr[0:0 1:1] · col 46ff31
  - x2 · `102251252675953` very faint · LE 1 · B 12 · 3D · Stretch · len 0.1 · w 12/165 · curve 33/10.5 · seg 77 · tspd 0.02 · tr[0:0 1:1] · col 46ff31
  - x2 · `94076359420491` vertical dark smoky/noise strip (beam) · LE 1 · B 12 · 3D · Stretch · len 1 · w 0/165 · curve 33/10.5 · seg 77 · tspd 0.1 · tr[0:0 1:1] · col aaff65
  - x2 · `94076359420491` vertical dark smoky/noise strip (beam) · LE 1 · B 12 · 3D · Stretch · len 1 · w 0/165 · curve -33/-10.5 · seg 77 · tspd 0.1 · tr[0:0 1:1] · col aaff65
  - x1 · `15268901293` black jagged crack sliver (dark alpha) · LE 1 · B 2 · face · Stretch · len 0.1 · w 5/5 · curve -13.693/5.477 · seg 34 · tspd 0.1 · tr[0:1 1:0] · col ddffd3
  - …5 more distinct recipes
