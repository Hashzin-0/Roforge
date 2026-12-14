---
tags: [pro-block, map/lava]
map: lava
source: vfx test ReplicatedStorage.lava.thermos
---
# thermos (Lava)

Pro block from `ReplicatedStorage.lava.thermos` in the vfx test place. (extents 70.578,30.499,70.578; 44 emitters, 4 beams, 0 trails)

Map catalog: [[Lava Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part ForceField #ff4000 t0.1 x1, Part Neon #ff4000 t0 x1; invisible anchors: 15
- Emitters (top recipes):
  - x1 · `15013979783` flipbook 4x4 small smoke curls · LE 1 · B 1 · FC · flip Grid4x4/OneShot/1 · size[0:10.083~3.025 1:10.083~3.025] · tr[0:1 0.046:0.996 … 1:1] · life 5-10 · rate 15 · spd 0.001 · rot -360-360 · z -0.2 · locked · col ff2a00 · Disc/Volume/Outward
  - x1 · `11037547494` on black: small star cluster points · LE 1 · B 1 · FC · size[0:7.562~3.025 1:7.562~3.025] · tr[0:1 0.046:0.996 … 1:1] · life 5-10 · rate 15 · spd 0.001 · rot -360-360 · z 1 · locked · col ff2a00 · Disc/Volume/Outward
  - x1 · `13047163430` tiny dot · LE 1 · B 1 · FC · size[0:2.521~3.025 1:2.521~3.025] · tr[0:1 0.046:0.982 … 1:1] · life 5-10 · rate 15 · spd 0.001 · rotSpd -50-50 · rot -360-360 · z 1 · locked · col ff2a00 · Disc/Volume/Outward
  - x1 · `13047163430` tiny dot · LE 1 · B 1 · FC · size[0:10.083~3.025 1:10.083~3.025] · tr[0:1 0.046:0.998 … 1:1] · life 5-10 · rate 15 · spd 0.001 · rotSpd -50-50 · rot -360-360 · z 1 · locked · col ff2a00 · Disc/Volume/Outward
  - x1 · `14006773822` flipbook 4x4 small smoke wisps · LE 1 · B 1 · FC · flip Grid4x4/OneShot/1 · size[0:10.083~3.025 1:10.083~3.025] · tr[0:1 0.046:0.996 … 1:1] · life 5-10 · rate 15 · spd 0.001 · rot -360-360 · z -0.2 · locked · col ff2a00 · Disc/Volume/Outward
  - x1 · `18452750306` fine noise speckle disk · LE 1 · B 3 · VPerp · size[0:5.041~0.504 1:5.041~0.504] · tr[0:1 0.046:0.99 … 1:1] · life 5-10 · rate 15 · spd 2.017 · rot 180 · z 1 · locked · squash[0:-1 1:-1] · spread 20,20 · col ff2a00 · Cylinder/Surface/Outward
  - x1 · `14198026924` horizontal thin line streak · LE 1 · B 3 · VPerp · size[0:0.504~0.504 1:0.504~0.504] · tr[0:1 0.046:0.964 … 1:1] · life 5-10 · rate 15 · spd 2.017 · rot 180 · z 1 · locked · squash[0:-1 1:-1] · spread 20,20 · col ff2a00 · Cylinder/Surface/Outward
  - x1 · `7216979420` horizontal soft streak (comet/wind streak) · LE 1 · B 10 · VPerp · size[0:0.504~0.504 1:0.504~0.504] · tr[0:1 0.046:0.964 … 1:1] · life 5-10 · rate 30 · spd 2.017 · rot 180 · z 1 · locked · squash[0:-1 1:-1] · spread 20,20 · col ff2a00 · Cylinder/Surface/Outward
  - x1 · `14006773822` flipbook 4x4 small smoke wisps · LE 0.7 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:1.008~0.504 1:1.008~0.504] · tr[0:1 0.031:0.964 … 1:1] · life 1-2.5 · rate 40 · spd 0.001 · rot -360-360 · locked · col ff4000
  - x1 · `14006773822` flipbook 4x4 small smoke wisps · LE 0.5 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:1.008~0.504 1:1.008~0.504] · tr[0:1 0.015:0.997 … 1:1] · life 1-2.5 · rate 40 · spd 0.001 · rot -360-360 · z 0.01 · locked · col ff4000
  - x1 · `14006773822` flipbook 4x4 small smoke wisps · LE 0.7 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:1.008~0.504 1:1.008~0.504] · tr[0:1 0.031:0.964 … 1:1] · life 1-2.5 · rate 40 · spd 0.001 · rot -360-360 · locked · col ff4000
  - x1 · `14006773822` flipbook 4x4 small smoke wisps · LE 0.5 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:1.008~0.504 1:1.008~0.504] · tr[0:1 0.015:0.997 … 1:1] · life 1-2.5 · rate 40 · spd 0.001 · rot -360-360 · z 0.01 · locked · col ff4000
  - x1 · `14006773822` flipbook 4x4 small smoke wisps · LE 0.7 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:1.008~0.504 1:1.008~0.504] · tr[0:1 0.031:0.964 … 1:1] · life 1-2.5 · rate 40 · spd 0.001 · rot -360-360 · locked · col ff4000
  - x1 · `14006773822` flipbook 4x4 small smoke wisps · LE 0.5 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:1.008~0.504 1:1.008~0.504] · tr[0:1 0.015:0.997 … 1:1] · life 1-2.5 · rate 40 · spd 0.001 · rot -360-360 · z 0.01 · locked · col ff4000
  - …30 more distinct recipes
- Beams:
  - x1 · `10472974536` blobby plasma/liquid beam strip · LE 1 · B 1 · face · Stretch · len 1 · w 10.083/0 · curve 0/0 · seg 10 · tspd 1 · tr[0:1 0.007:0.991 … 1:1] · col ff5500
  - x1 · `14952985177` bright wispy flame strip (beam) · LE 1 · B 1 · face · Stretch · len 1 · w 10.083/0 · curve 0/0 · seg 10 · tspd 1 · tr[0:1 0.007:0.991 … 1:1] · col ff5500 · z -0.1
  - x1 · `14952985177` bright wispy flame strip (beam) · LE 1 · B 1 · face · Stretch · len 0.5 · w 151.239/75.619 · curve 0/0 · seg 10 · tspd 0.5 · tr[0:1 0.015:0.992 … 1:1] · col ff5500 · z -0.11
  - x1 · `15398097961` molten/lava flow strip vertical soft (beam) · LE 1 · B 1 · face · Stretch · len 0.25 · w 50.413/25.206 · curve 0/0 · seg 10 · tspd 0.5 · tr[0:1 0.046:0.984 … 1:1] · col ff5500 · z -0.09
