---
tags: [pro-block, map/cave]
map: cave
source: vfx test ReplicatedStorage.cave.resonance
---
# resonance (Cave)

Pro block from `ReplicatedStorage.cave.resonance` in the vfx test place. (extents 20.616,20.616,20.616; 27 emitters, 102 beams, 0 trails)

Map catalog: [[Cave Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part ForceField #ff55ff t0 x1; invisible anchors: 21
- Other: SpecialMesh FileMesh `None` tex `10044280909` scale 8.246,8.246,8.246 x1
- Emitters (top recipes):
  - x1 · `12482525722` bright sparkle cluster · LE 1 · B 1 · FC · size[0:4.123 1:4.123] · tr[0:1 0.046:0.996 … 1:1] · life 2.5-5 · rate 20 · spd 0.001 · rot -360-360 · z -0.112 · spread 360,-360 · col ff55ff
  - x1 · `13463784319` scattered white triangle shards (debris sheet) · LE 1 · B 2 · FC · flip Grid4x4/OneShot/1 · size[0:0.412~0.412 1:0.412~0.412] · tr[0:1 0.045:0.964 … 1:1] · life 2.5-5 · rate 10 · spd 0.001 · rot -360-360 · z -0.11 · spread 15,15 · col ff55ff
  - x1 · `13463784319` scattered white triangle shards (debris sheet) · LE 1 · B 2 · FC · flip Grid4x4/OneShot/1 · size[0:0.412~0.412 1:0.412~0.412] · tr[0:1 0.046:0.982~0.018 … 1:1] · life 2.5-5 · rate 10 · spd 4.948 · rot -360-360 · z -0.12 · spread 15,15 · col ff55ff
  - x1 · `17096211053` flipbook 8x8 white shard/triangle debris spin… · LE 1 · B 2 · FC · flip Grid8x8/OneShot/1 · size[0:0.412~0.412 1:0.412~0.412] · tr[0:1 0.046:0.982~0.018 … 1:1] · life 2.5-5 · rate 10 · spd 4.948 · rot -360-360 · z -0.134 · spread 15,15 · col ff55ff
  - x1 · `17096211053` flipbook 8x8 white shard/triangle debris spin… · LE 1 · B 2 · FC · flip Grid8x8/OneShot/1 · size[0:0.412~0.412 1:0.412~0.412] · tr[0:1 0.045:0.964 … 1:1] · life 2.5-5 · rate 10 · spd 0.001 · rot -360-360 · z -0.1 · spread 15,15 · col ff55ff
  - x1 · `15845909331` flipbook 8x8 small square flakes · LE 1 · B 2 · FC · flip Grid8x8/OneShot/1 · size[0:0.412~0.412 1:0.412~0.412] · tr[0:1 0.045:0.964 … 1:1] · life 2.5-5 · rate 10 · spd 0.001 · rot -360-360 · z -0.133 · spread 15,15 · col ff55ff
  - x1 · `15845909331` flipbook 8x8 small square flakes · LE 1 · B 2 · FC · flip Grid8x8/OneShot/1 · size[0:0.412~0.412 1:0.412~0.412] · tr[0:1 0.046:0.982~0.018 … 1:1] · life 2.5-5 · rate 10 · spd 4.948 · rot -360-360 · z -0.122 · spread 15,15 · col ff55ff
  - x1 · `17334135713` single tiny dot bottom-left · LE 1 · B 1 · FC · size[0:0.825~0.825 1:0.825~0.825] · tr[0:1 0.046:0.964 … 1:1] · life 2.5-5 · rate 20 · spd 2.474 · rot -360-360 · z -0.135 · spread 360,-360 · col f080ff
  - x1 · `17334135713` single tiny dot bottom-left · LE 1 · B 1 · FC · size[0:0.825~0.825 1:0.825~0.825] · tr[0:1 0.046:0.964 … 1:1] · life 2.5-5 · rate 20 · spd 4.948 · rot -360-360 · z -0.141 · spread 15,15 · col f080ff
  - x1 · `13828245530` white diamond/rhombus solid (crystal shard) · LE 1 · B 1 · VPerp · size[0:10.308~4.123 1:10.308~4.123] · tr[0:1 0.046:0.996~0.004 … 1:1] · life 5-10 · rate 0.5 · spd 0.001 · rot -360-360 · z -0.2 · spread 360,-360 · col ff55ff
  - x1 · `13828245530` white diamond/rhombus solid (crystal shard) · LE 1 · B 1 · VPerp · size[0:16.493~4.123 1:16.493~4.123] · tr[0:1 0.046:0.996 … 1:1] · life 5-10 · rate 0.25 · spd 0.001 · rot -360-360 · z -0.22 · spread 360,-360 · col ff55ff
  - x1 · `18446116015` white square with glow (same as 275) · LE 1 · B 1 · FC · size[0:0~20.616 0.041:0.19~20.616 … 1:82.463~20.616] · tr[0:1 0.054:1~0 … 1:1] · life 5 · rate 0.5 · spd 0.001 · rot -360-360 · z -0.21 · spread 360,-360 · col ff55ff
  - x1 · `15753665886` blurry torn wisp shapes · LE 1 · B 1 · FC · size[0:8.246 1:8.246] · tr[0:1 0.047:0.998 … 1:1] · life 2.5-5 · rate 20 · spd 4.948 · rot -360-360 · z -0.5 · spread 15,15 · col ff8efd
  - x1 · `11037784926` fluffy bright smoke burst · LE 1 · B 0 · FC · size[0:8.246 1:8.246] · tr[0:1 0.045:0.999 … 1:1] · life 2.5-5 · rate 20 · spd 4.948 · rot -360-360 · z -0.9 · spread 15,15 · col e57dff
  - …13 more distinct recipes
- Beams:
  - x12 · `10472974536` blobby plasma/liquid beam strip · LE 1 · B 5 · face · Stretch · len 0.25 · w 0.206/0.206 · curve 0/0 · seg 10 · tspd 0.25 · tr[0:1 0.015:0.992 … 1:1] · col ff55ff
  - x8 · `12781850191` jagged energy/flame curtain strip (beam) · LE 1 · B 1 · face · Stretch · len 0.25 · w 0.79/0 · curve 0/0 · seg 10 · tspd 0 · tr[0:1 0.028:0.991 … 1:0] · col f835ff
  - x8 · `12781850191` jagged energy/flame curtain strip (beam) · LE 1 · B 1 · face · Stretch · len 0.25 · w 0.909/0 · curve 0/0 · seg 10 · tspd 0 · tr[0:1 0.028:0.991 … 1:0] · col f835ff
  - x8 · `12781850191` jagged energy/flame curtain strip (beam) · LE 1 · B 1 · face · Stretch · len 0.25 · w 0.629/0 · curve 0/0 · seg 10 · tspd 0 · tr[0:1 0.028:0.991 … 1:0] · col f835ff
  - x6 · `14029063178` faint wispy flame strand vertical · LE 1 · B 2 · 3D · Stretch · len 2 · w 8.246/8.246 · curve 0/0 · seg 10 · tspd 0 · tr[0:1 0.029:0.964 … 1:1] · col f835ff · z 0.01
  - x6 · `6091474388` vertical scratchy glitter lines (rain beam) · LE 1 · B 1 · 3D · Stretch · len 1 · w 8.246/8.246 · curve 0/0 · seg 10 · tspd 0 · tr[0:1 0.032:0.982 … 1:1] · col f835ff · z 0.01
  - x4 · `18243064228` vertical gradient white->transparent (fade qu… · LE 1 · B 1 · 3D · Stretch · len 0.25 · w 4.741/0 · curve 0/0 · seg 10 · tspd 0 · tr[0:1 0.028:0.991 … 1:0] · col f835ff
  - x4 · `6091474388` vertical scratchy glitter lines (rain beam) · LE 1 · B 1 · 3D · Stretch · len 4 · w 5.531/0 · curve 0/0 · seg 10 · tspd 0 · tr[0:1 0.032:0.991 … 1:0] · col f835ff · z 0.01
  - …15 more distinct recipes
