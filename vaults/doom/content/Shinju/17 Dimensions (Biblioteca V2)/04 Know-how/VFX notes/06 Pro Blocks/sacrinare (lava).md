---
tags: [pro-block, map/lava]
map: lava
source: vfx test ReplicatedStorage.lava.sacrinare
---
# sacrinare (Lava)

Pro block from `ReplicatedStorage.lava.sacrinare` in the vfx test place. (extents 81.339,194.501,86.265; 45 emitters, 78 beams, 0 trails)

Map catalog: [[Lava Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Screenshot (Play mode, fully loaded)
![[lava_sacrinare.jpg]]

## What it looks like
- red+black: black alpha smoke wisps (negative LE / dark), red curved beam cage arcs meeting at top, glowing inverted-cross sigil (image), red crack lightning in core. Dark contrast technique.
- red and black beam arch cage, inverted cross, dark smoke.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Plastic #ff8a8a t0 x2, Part ForceField #d53030 t-3 x1, MeshPart Neon #a53f3f t0 x1, MeshPart ForceField #190202 t-1.5 x1, MeshPart ForceField #ff3434 t0.7 x1, MeshPart ForceField #270505 t0.4 x1; invisible anchors: 45
- MeshParts: `108221071233741` x2, `5188651386` x2, `100121450818622` x1, `5705014362` x1, `78449766190951` x1, `105142103233817` x1
- Other: Sound `9068935533` vol0.1 loop=True x1; Sound `9048840285` vol6 loop=False x1; Sound `9113464418` vol10 loop=True x1; Sound `78768656830550` vol3 loop=True x1; SpecialMesh FileMesh `None` tex `12352572126` scale 8,8,8 x1; PointLight #ff2c2c B9 R40 x1; Highlight fill #ff0000 t0.9 out #ff0000 t0.6 Occluded x1
- Emitters (top recipes):
  - x2 · `11458438415` flipbook 8x8 faint marks · LE 0 · B 1500 · FC · flip Grid8x8/OneShot/1 · size[0:0 0.202:4.55~0.438 … 1:36.396] · tr[0:0 1:1] · life 0.5-0.8 · rate 15 · spd 5-50 · rot -360-360 · z 0.001 · acc 0,40,0 · spread 10,10 · col e7423d>000000>120303
  - x2 · `14919880888` flipbook 4x4 dark smoke puffs · LE -5 · B 250 · FC · flip Grid4x4/OneShot/1 · size[0:0 0.204:2.625~2.383 … 1:10] · tr[0:0 1:1] · life 0.5-0.8 · rate 45 · spd 25-75 · rot -360-360 · drag 8 · acc 0,160,0 · spread 10,10 · col e72020>461212>120303
  - x2 · `11941047152` flipbook 8x8 faint wisps · LE -2 · B 500 · VPar · flip Grid8x8/OneShot/1 · size[0:6 1:8.688] · tr[0:1 0.118:0.12 1:1] · life 0.7 · rate 20 · spd 5-10 · rot 80-100 · z 15 · squash[0:0.2 1:0.2] · acc 0,25,0 · spread 10,10 · col ff3939>000000>b52c2c
  - x2 · `11458438415` flipbook 8x8 faint marks · LE -15 · B 1000 · FC · flip Grid8x8/OneShot/1 · size[0:0 0.199:3.313~0.438 … 1:10] · tr[0:0 1:1] · life 0.6 · rate 35 · spd 5-15 · rot -360-360 · z 3 · locked · acc 0,40,0 · spread 10,10 · col e71f1f>000000>120303
  - x1 · `11941047152` flipbook 8x8 faint wisps · LE -2 · B 70 · VPar · flip Grid8x8/OneShot/1 · size[0:6 1:6] · tr[0:0 1:0] · life 0.4-0.7 · rate 20 · spd 5-15 · rot 90 · z 2.01 · squash[0:0.2 1:0.2] · spread 10,10 · col b41c1c>000000>460202
  - x1 · `11941047152` flipbook 8x8 faint wisps · LE -2 · B 70 · VPar · flip Grid8x8/OneShot/1 · size[0:6 1:6] · tr[0:0 1:0] · life 0.4-0.7 · rate 20 · spd 5-15 · rot 90 · z 2.01 · locked · squash[0:0.2 1:0.2] · acc 0,120,0 · spread 10,10 · col b41c1c>000000>460202
  - x1 · `11458438415` flipbook 8x8 faint marks · LE 0 · B 250 · FC · flip Grid8x8/OneShot/1 · size[0:0 0.199:3.313~0.438 … 1:10] · tr[0:0 1:1] · life 0.6 · rate 75 · spd 5-15 · rot -360-360 · z 3 · locked · acc 0,40,0 · spread 10,10 · col e7423d>000000>120303
  - x1 · `11458438415` flipbook 8x8 faint marks · LE 0 · B 250 · FC · flip Grid8x8/OneShot/1 · size[0:0 0.199:3.313~0.438 … 1:10] · tr[0:0 1:1] · life 0.6 · rate 75 · spd 5-25 · rot -360-360 · z 3 · locked · acc 0,40,0 · spread 100,100 · col e7423d>000000>120303
  - x1 · `15222191191` flipbook 8x8 dim dark smoke · LE -2 · B 200 · FCup · flip Grid8x8/OneShot/1 · size[0:0 0.199:3.313~1.688 … 1:0] · tr[0:0 1:1] · life 1 · rate 15 · spd 25 · z 1 · squash[0:1 1:1] · drag 5 · acc 0,-100,0 · spread 15,15 · col fe0606>000000
  - x1 · `11446801985` flipbook 8x8 tiny faint specks · LE 1 · B 100 · FCup · flip Grid8x8/OneShot/1 · size[0:0 0.065:6.688~1.688 … 1:0] · tr[0:0 1:0] · life 1 · rate 15 · spd 25 · rot 90 · z 1.01 · squash[0:-1 1:-1] · drag 5 · acc 0,-100,0 · spread 15,15 · col fe2f2f>000000>fe0606
  - x1 · `132218055971337` flipbook 4x4 flame/smoke curls · LE 0 · B 150 · FC · flip Grid4x4/OneShot/1 · size[0:0 0.188:2.375~1.563 … 1:10] · tr[0:0 0.16:0.047 0.227:0.793 1:1] · life 0.6 · rate 25 · spd 5-25 · rot -360-360 · z 3.01 · locked · acc 0,40,0 · spread 100,100 · col e72020>000000>120303
  - x1 · `132218055971337` flipbook 4x4 flame/smoke curls · LE 0 · B 150 · FC · flip Grid4x4/OneShot/1 · size[0:0 0.188:2.375~1.563 … 1:10] · tr[0:0 0.16:0.047 0.227:0.793 1:1] · life 0.6 · rate 25 · spd 5-15 · rot -360-360 · z 3.01 · locked · acc 0,40,0 · spread 10,10 · col e72020>000000>120303
  - x1 · `16056966102` flipbook small droplet/flame tongues (few) · LE -2 · B 600 · VPar · flip Grid4x4/OneShot/1 · size[0:2 1:2] · tr[0:1 0.49:0 1:1] · life 0.4-0.8 · rate 25 · spd -40--20 · rot -90 · z 1 · squash[0:1 1:1] · drag 5 · acc 0,-650,0 · spread 45,45 · col ff2020>530000>a51515 · Sphere/Volume/Outward/0.3
  - x1 · `17332847873` flipbook 8x8 colored fire/dust puffs (orange/… · LE -2 · B 15 · FC · flip Grid8x8/OneShot/1 · size[0:0 1:10~3.832] · tr[0:1 0.286:0.858~0.073 0.388:0.8~0.152 1:1] · life 0.4-0.8 · rate 250 · spd -40--20 · rot -360-360 · z -4 · drag 5 · acc 0,-300,0 · spread 30,30 · col ff2020>530000>5d0021 · Sphere/Volume/Outward/0.4
  - …27 more distinct recipes
- Beams:
  - x12 · `7151842823` thin wiggly lightning strand vertical · LE 1 · B 100 · face · Stretch · len 0.3 · w 3/3 · curve 0/0 · seg 1 · tspd 1 · tr[0:0 1:0] · col ff0f0f
  - x8 · `12713360851` on black: vertical lightning bolt zigzag (bea… · LE 1 · B 15.01 · face · Stretch · len 0.3 · w 2/2 · curve -0.24/0 · seg 10 · tspd 2 · tr[0:0 1:0] · col ff1e1e
  - x5 · `12713360851` on black: vertical lightning bolt zigzag (bea… · LE 1 · B 15.01 · face · Stretch · len 0.3 · w 2/2 · curve 1.201/0 · seg 10 · tspd 2 · tr[0:0 1:0] · col ff1e1e
  - x4 · `12713360851` on black: vertical lightning bolt zigzag (bea… · LE 1 · B 15.01 · face · Stretch · len 0.3 · w 2/2 · curve -1.682/0.24 · seg 10 · tspd 2 · tr[0:0 1:0] · col ff1e1e
  - x4 · `12713360851` on black: vertical lightning bolt zigzag (bea… · LE 1 · B 15.01 · face · Stretch · len 0.3 · w 2/2 · curve 0.481/-0.24 · seg 10 · tspd 2 · tr[0:0 1:0] · col ff1e1e
  - x4 · `12713360851` on black: vertical lightning bolt zigzag (bea… · LE 1 · B 15.01 · face · Stretch · len 0.3 · w 2/2 · curve 0.481/0.24 · seg 10 · tspd 2 · tr[0:0 1:0] · col ff1e1e
  - x4 · `12713360851` on black: vertical lightning bolt zigzag (bea… · LE 1 · B 15.01 · face · Stretch · len 0.3 · w 2/2 · curve 2.403/0.24 · seg 10 · tspd 2 · tr[0:0 1:0] · col ff1e1e
  - x4 · `12713360851` on black: vertical lightning bolt zigzag (bea… · LE 1 · B 15.01 · face · Stretch · len 0.3 · w 2/2 · curve 2.403/0 · seg 10 · tspd 2 · tr[0:0 1:0] · col ff1e1e
  - …17 more distinct recipes
