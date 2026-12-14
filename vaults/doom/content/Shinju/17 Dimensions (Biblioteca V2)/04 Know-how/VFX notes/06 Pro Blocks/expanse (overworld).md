---
tags: [pro-block, map/overworld]
map: overworld
source: vfx test ReplicatedStorage.overworld.expanse
---
# expanse (Overworld)

Pro block from `ReplicatedStorage.overworld.expanse` in the vfx test place. (extents 132.306,116.502,132.306; 88 emitters, 96 beams, 0 trails)

Map catalog: [[Overworld Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Screenshot (Play mode, fully loaded)
![[Everywhere_expanse.jpg]]

Black-hole ring nebula with a cosmic interior and a flare cube.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart ForceField #3068a5 t0 x1, MeshPart ForceField #b50063 t0.7 x1, MeshPart ForceField #1733d0 t0.7 x1; invisible anchors: 7
- MeshParts: `131179470660323` x2, `13490279224` x1
- Emitters (top recipes):
  - x7 · `91924863141962` anamorphic lens flare (horizontal streak + ha… · LE 1 · B 35 · VPerp · size[0:1.052 1:1.052] · tr[0:1 0.493:0.875 1:1] · life 3-4 · rate 25 · spd 0.022 · rot -360-360 · locked · spread 360,360 · col 9d3200
  - x7 · `91924863141962` anamorphic lens flare (horizontal streak + ha… · LE 1 · B 35 · VPerp · size[0:1.052 1:1.052] · tr[0:1 0.493:0.875 1:1] · life 3-4 · rate 25 · spd 0.022 · rot -360-360 · locked · spread 360,360 · col 9a1a9d
  - x7 · `91924863141962` anamorphic lens flare (horizontal streak + ha… · LE 1 · B 35 · VPerp · size[0:1.052 1:1.052] · tr[0:1 0.493:0.875 1:1] · life 3-4 · rate 25 · spd 0.022 · rot -360-360 · locked · spread 360,360 · col 1d269d
  - x2 · `111339308132848` paper/leaf flake sheet (like 79) · LE 1 · B 35 · VPar · flip Grid4x4/Loop/25-55/rand · size[0:0.601 1:0.601] · tr[0:1 0.453:0.081 … 1:1] · life 5-6 · rate 4.5 · spd 0.022 · rotSpd 80 · rot -360-360 · z -2.8 · locked · ts 0.5 · spread 360,-360 · col ff25be · Disc/Volume/Outward
  - x2 · `88465303352145` flipbook star outlines filling (rating stars) · LE 1 · B 35 · FC · flip Grid4x4/Loop/25 · size[0:0.601 1:0.601] · tr[0:1 0.2:0 … 1:1] · life 6-7 · rate 5 · spd 0.002 · locked · ts 0.5 · spread 18,18 · col ff4200
  - x1 · `7216979420` horizontal soft streak (comet/wind streak) · LE 1 · B 12 · VPar · size[0:0.802 0.1:0.718 … 1:0] · tr[0:1 0.175:0 … 1:1] · life 2-3 · rate 22.5 · spd 1.002-8.017 · locked · ts 0.22 · spread 360,360 · col aae7ff
  - x1 · `7216979420` horizontal soft streak (comet/wind streak) · LE 1 · B 12 · VPar · size[0:0.802 0.1:0.718 … 1:0] · tr[0:1 0.175:0 … 1:1] · life 2-3 · rate 22.5 · spd 1.002-8.017 · locked · ts 0.22 · spread 360,360 · col 4f72ff
  - x1 · `124243121513617` faint scratchy ring · LE 1 · B 0.05 · VPerp · size[0:22.047 0.1:22.047 … 1:22.047] · tr[0:1 0.125:0 … 1:1] · life 3 · rate 14 · spd 0.02-0.2 · rotSpd -3-3 · rot -180-180 · z -3 · locked · spread 180,180 · col 4f72ff
  - x1 · `114514980738104` dark swirling vortex (black hole spiral, dark… · LE 1 · B 0.02 · VPerp · size[0:0~2.135 0.07:0.643~2.133 … 1:19.914~1.898] · tr[0:1 0.129:0 … 1:1] · life 4-6 · rate 7 · spd 0.02 · rotSpd 30 · rot -180-180 · locked · ts 0.5 · spread 180,180 · col 7dffc3>9effdf>4515ff
  - x1 · `12363771993` compass-rose starburst (8 sharp rays) · LE 1 · B 0.5 · VPerp · size[0:0 1:8.246~2.709] · tr[0:1 0.5:0.238 1:1] · life 3 · rate 14 · spd 0.02 · rotSpd -3-3 · rot -180-180 · locked · spread 180,180 · col aae7ff
  - x1 · `100173379619646` radial petal sparkle burst · LE 1 · B 0.2 · VPerp · size[0:97.71 0.1:82.939 … 1:52.613] · tr[0:1 0.5:0.238 1:1] · life 3 · rate 15 · spd 0.02 · rotSpd -3-3 · rot -180-180 · z -37 · locked · spread 180,180 · col 4589ff
  - x1 · `18506657740` faint speck cluster · LE 1 · B 25 · VPerp · size[0:67.645 0.1:74.672 … 1:90.193] · tr[0:1 0.507:0 1:1] · life 3 · rate 7 · spd 0.015 · rotSpd 1.0000000150474662e+30 · z -99 · locked · ts 0.3 · spread 180,180 · col e15bc6
  - x1 · `100323521162436` swirling dust disk faint · LE 1 · B 12 · VPerp · size[0:67.645 0.1:72.329 … 1:82.677] · tr[0:1 0.501:0.738 1:1] · life 3 · rate 7 · spd 0.015 · rotSpd 1.0000000150474662e+30 · rot 180 · z -98 · locked · ts 0.3 · spread 180,180 · col ff6f00
  - x1 · `100323521162436` swirling dust disk faint · LE 1 · B 55 · VPerp · size[0:67.645 0.1:72.329 … 1:82.677] · tr[0:1 0.501:0.738 1:1] · life 3 · rate 7 · spd 0.015 · rotSpd 1.0000000150474662e+30 · z -99 · locked · ts 0.3 · spread 180,180 · col 790d43
  - …54 more distinct recipes
- Beams:
  - x32 · `76597795513833` twisted smoke wisps sheet (flowing tendrils) · LE 1 · B 0.5 · 3D · Stretch · len 0.5 · w 7.516/52.613 · curve 0/4.51 · seg 80 · tspd 0.2 · tr[0:1 0.501:0.494 1:1] · col 461234 · z 1
  - x32 · `105620597187485` dark swirling particle vortex · LE 1 · B 1 · 3D · Stretch · len 1 · w 7.516/37.581 · curve 0/4.51 · seg 80 · tspd 0.2 · tr[0:1 0.5:0 1:1] · col 3d64b8 · z 1
  - x32 · `15253421443` dense grainy mist strip vertical (beam) · LE 1 · B 0.3 · 3D · Stretch · len 0.5 · w 7.516/52.613 · curve 0/4.51 · seg 80 · tspd 0.2 · tr[0:1 0.501:0.494 1:1] · col 592600 · z 1
