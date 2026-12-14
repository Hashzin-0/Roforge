---
tags: [pro-block, map/overworld]
map: overworld
source: vfx test ReplicatedStorage.overworld.sovereign
---
# sovereign (Overworld)

Pro block from `ReplicatedStorage.overworld.sovereign` in the vfx test place. (extents 24,44.759,24; 100 emitters, 32 beams, 0 trails)

Map catalog: [[Overworld Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: UnionOperation Glass #2cff78 t0.42 x1, UnionOperation Neon #4bff82 t0.1 x1, Part Neon #42ff6d t0.1 x1, UnionOperation Glass #23ff6b t0.45 x1; invisible anchors: 15
- Other: Highlight fill #000000 t1 out #000000 t0.7 Occluded x1; SpotLight #1aff66 B4 R60 x1; PointLight #2aff83 B1 R18 x1; Highlight fill #000000 t1 out #000000 t0.8 Occluded x1
- Emitters (top recipes):
  - x12 · `14054627502` tiny vertical spike · LE 1 · B 0.3 · VPerp · size[0:0.799~0.732 1:0.888~0.888] · tr[0:1 0.5:0 1:1] · life 3-5 · rate 8 · spd -0.01-0.01 · rotSpd -10-10 · rot -180-180 · locked · spread 180,180 · col 58ff39>4affa2
  - x12 · `127008529900163` ring with side wings (eclipse ring) · LE 1 · B 0.3 · VPerp · size[0:0.75 1:0.75] · tr[0:1 0.5:0 1:1] · life 3-5 · rate 8 · spd -0.01-0.01 · rotSpd -10-10 · rot -180-180 · locked · spread 180,180 · col 58ff39>4affa2
  - x12 · `78348753856683` small 4-point sparkle star · LE 1 · B 4 · VPerp · size[0:1.5 1:1.5] · tr[0:1 0.5:0 1:1] · life 2 · rate 1 · spd -0.01-0.01 · locked · spread 1,0 · col 58ff39>4affa2
  - x12 · `78348753856683` small 4-point sparkle star · LE 1 · B 4 · VPerp · size[0:1.5 1:1.5] · tr[0:1 0.5:0 1:1] · life 2 · rate 1 · spd -0.01-0.01 · locked · spread 1,0 · col 58ff39>4affa2
  - x4 · `78348753856683` small 4-point sparkle star · LE 1 · B 4 · VPerp · size[0:3 1:3] · tr[0:1 0.5:0 1:1] · life 2 · rate 1 · spd -0.01-0.01 · locked · spread 1,0 · col 58ff39>4affa2
  - x4 · `78348753856683` small 4-point sparkle star · LE 1 · B 4 · VPerp · size[0:3 1:3] · tr[0:1 0.5:0 1:1] · life 2 · rate 1 · spd -0.01-0.01 · locked · spread 1,0 · col 58ff39>4affa2
  - x4 · `94356991724818` thin hexagon outline · LE 1 · B 0.01 · VPerp · size[0:0.8 1:0.8] · tr[0:1 0.5:0 1:1] · life 2 · rate 30 · spd -0.01-0.01 · locked · squash[0:0.5 1:0.5] · spread 180,0 · col 58ff39>4affa2
  - x4 · `94356991724818` thin hexagon outline · LE 1 · B 0.01 · VPerp · size[0:0.5 1:0.5] · tr[0:1 0.5:0 1:1] · life 2 · rate 20 · spd -0.01-0.01 · locked · squash[0:0.7 1:0.7] · spread 180,0 · col 58ff39>4affa2
  - x4 · `94356991724818` thin hexagon outline · LE 1 · B 0.01 · VPerp · size[0:0.3 1:0.3] · tr[0:1 0.5:0 1:1] · life 2 · rate 10 · spd -0.01-0.01 · locked · squash[0:1 1:1] · spread 180,0 · col 58ff39>4affa2
  - x2 · `78348753856683` small 4-point sparkle star · LE 1 · B 8 · FC · size[0:1.598~0.998 1:3.669~0.91] · tr[0:1 0.332:0.922 … 1:1] · life 0.7-1 · rate 13 · spd -0.01-0.01 · z 3 · spread 180,180 · col 1aff66 · Sphere/Volume/Outward
  - x2 · `78348753856683` small 4-point sparkle star · LE 1 · B 8 · FC · size[0:1.598~0.998 1:3.669~0.91] · tr[0:1 0.332:0.922 … 1:1] · life 0.7-1 · rate 13 · spd -0.01-0.01 · rot 90 · z 3 · spread 180,180 · col 1aff66 · Sphere/Volume/Outward
  - x1 · `122591036555829` faint speck field · LE 1 · B 2 · FC · size[0:5.71~1.206 1:6.686~1.442] · tr[0:1 0.5:0 1:1] · life 3-4 · rate 4 · spd 0.3-1 · rot -180-180 · z 3 · col 1aff66 · Sphere/Volume/Outward
  - x1 · `78348753856683` small 4-point sparkle star · LE 1 · B 0.05 · VPerp · size[0:3 1:3] · tr[0:1 0.5:0 1:1] · life 1.5 · rate 30 · spd -0.01-0.01 · rot -5-5 · locked · squash[0:-1 1:-1] · spread 0,180 · col 15ff2d
  - x1 · `8890667599` faint 4-point dark star glow · LE 1 · B 0.2 · VPerp · size[0:6.384~2.034 1:6.441~2.034] · tr[0:1 0.5:0.613 1:1] · life 3-5 · rate 15 · spd -0.01-0.01 · rotSpd -6-6 · rot -180-180 · locked · spread 180,180 · col 67ffa2>4affa2 · Sphere/Volume/Outward
  - …25 more distinct recipes
- Beams:
  - x4 · `17561584283` vertical smoke column (beam) · LE 1 · B 5 · face · Stretch · len 1 · w 1/1 · curve 10/3 · seg 50 · tspd 1 · tr[0:1 0.5:0 1:1] · col 09ff4c
  - x4 · `13712010449` flame/energy streak beam strip, multiple flic… · LE 1 · B 5 · face · Stretch · len 1 · w 0.5/0.5 · curve 10/3 · seg 50 · tspd 1 · tr[0:1 0.5:0 1:1] · col 09ff4c
  - x4 · `17561584283` vertical smoke column (beam) · LE 1 · B 5 · face · Stretch · len 1 · w 1/1 · curve 4/4 · seg 50 · tspd 1 · tr[0:1 0.5:0 1:1] · col 09ff4c
  - x4 · `13712010449` flame/energy streak beam strip, multiple flic… · LE 1 · B 5 · face · Stretch · len 1 · w 0.5/0.5 · curve 4/4 · seg 50 · tspd 1 · tr[0:1 0.5:0 1:1] · col 09ff4c
  - x4 · `17561584283` vertical smoke column (beam) · LE 1 · B 5 · face · Stretch · len 1 · w 1/1 · curve 3/10 · seg 50 · tspd 1 · tr[0:1 0.5:0 1:1] · col 09ff4c
  - x4 · `13712010449` flame/energy streak beam strip, multiple flic… · LE 1 · B 5 · face · Stretch · len 1 · w 0.5/0.5 · curve 3/10 · seg 50 · tspd 1 · tr[0:1 0.5:0 1:1] · col 09ff4c
  - x4 · `17561584283` vertical smoke column (beam) · LE 1 · B 5 · face · Stretch · len 1 · w 1/1 · curve 2/2 · seg 50 · tspd 1 · tr[0:1 0.198:0 0.748:0.954 1:1] · col 09ff4c
  - x4 · `13712010449` flame/energy streak beam strip, multiple flic… · LE 1 · B 5 · face · Stretch · len 1 · w 0.5/0.5 · curve 2/2 · seg 50 · tspd 1 · tr[0:1 0.198:0 0.748:0.954 1:1] · col 09ff4c
