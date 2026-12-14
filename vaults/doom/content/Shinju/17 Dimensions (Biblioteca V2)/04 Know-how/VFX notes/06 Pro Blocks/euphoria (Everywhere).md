---
tags: [pro-block, map/everywhere]
map: Everywhere
source: vfx test ReplicatedStorage.Everywhere.euphoria
---
# euphoria (Everywhere)

Pro block from `ReplicatedStorage.Everywhere.euphoria` in the vfx test place. (extents 234.209,218.611,205.803; 180 emitters, 392 beams, 16 trails)

Map catalog: [[Everywhere Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

> [!tip] Tier reference
> This is the user's matching pro block for **Tier 7 (1/500M+)**. See [[Tier Style Guide#Tier 7]] and [[Rarity Tiers and Size]].

## Screenshot (Play mode, fully loaded)
![[Everywhere_euphoria.jpg]]

## What it looks like
- magenta wire cube in a tilted cube, diagonal spine, ring halos, ribbons, petal flakes, dense magenta nebula.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Neon #d285ff t0.5 x12, MeshPart Neon #d285ff t0.9 x12, MeshPart ForceField #ff5ecf t0 x8, MeshPart ForceField #ff86f3 t0 x1, MeshPart ForceField #ff86f3 t0.5 x1; invisible anchors: 13
- MeshParts: `87818535868275` x9, `90262156470167` x4
- Other: Sound `100129643700291` vol10 loop=False x1
- Emitters (top recipes):
  - x24 · `132397344502727` on black: tiny spark · LE 1 · B 2.725 · VPerp · size[0:4.852 1:9.578] · tr[0:1 0.502:0 1:1] · life 1 · rate 3 · spd 0.005 · rot -360-360 · z 4 · locked · spread 360,360 · col ff53c2
  - x24 · `72422620405641` on black: point star with thin cross · LE 1 · B 0.455 · FC · size[0:4.852 1:9.578] · tr[0:1 0.502:0 1:1] · life 1 · rate 3 · spd 0.005 · z 4 · locked · spread 360,360 · col ff53c2
  - x12 · `72422620405641` on black: point star with thin cross · LE 1 · B 10 · FC · size[0:0 1:2.435] · tr[0:1 0.502:0 1:1] · life 1 · rate 20 · spd 0.002 · z 4 · locked · col fa51be
  - x12 · `140324718477845` on black: sparse glitter cloud · LE 1 · B 0.39 · FC · size[0:2.435 1:2.435] · tr[0:1 0.502:0 1:1] · life 3 · rate 10 · spd 0.002 · rotSpd -20-20 · rot -360-360 · z 4 · locked · col fa51be
  - x12 · `95941917493751` faint · LE 1 · B 10 · FC · flip Grid8x8/OneShot/1 · size[0:2.435 1:5.931] · tr[0:1 0.502:0 1:1] · life 3 · rate 3 · spd 0.002 · rotSpd -20-20 · rot -360-360 · z 4 · locked · col fa51be
  - x12 · `72422620405641` on black: point star with thin cross · LE 1 · B 10 · FC · size[0:0 1:2.426] · tr[0:1 0.502:0 1:1] · life 1 · rate 20 · spd 0.002 · z 4 · locked · col ff53c2
  - x12 · `140324718477845` on black: sparse glitter cloud · LE 1 · B 0.39 · FC · size[0:2.426 1:2.426] · tr[0:1 0.502:0 1:1] · life 3 · rate 10 · spd 0.002 · rotSpd -20-20 · rot -360-360 · z 4 · locked · col ff53c2
  - x12 · `95941917493751` faint · LE 1 · B 10 · FC · flip Grid8x8/OneShot/1 · size[0:2.426 1:5.908] · tr[0:1 0.502:0 1:1] · life 3 · rate 3 · spd 0.002 · rotSpd -20-20 · rot -360-360 · z 4 · locked · col ff53c2
  - x1 · `14004145197` flipbook 4x4 small bright splats · LE 1 · B 10 · FC · flip Grid4x4/OneShot/1 · size[0:4.852 1:4.852] · tr[0:1 0.507:0 1:1] · life 5 · rate 10 · spd 4.116 · rot -360-360 · z 1.52 · locked · col e157bb · Sphere/Volume/Outward
  - x1 · `13762623803` flipbook 4x4 small flame wisps · LE 1 · B 0.39 · FC · flip Grid4x4/OneShot/1 · size[0:20.58 1:20.58] · tr[0:1 0.507:0 1:1] · life 2 · rate 2 · spd 4.116 · rot -360-360 · z 1.53 · locked · col e157bb · Sphere/Volume/Outward
  - x1 · `124619276075298` flipbook 8x8 small flame tongues · LE 1 · B 10 · FC · flip Grid8x8/OneShot/1 · size[0:4.116 1:4.116] · tr[0:1 0.507:0 1:1] · life 5 · rate 4 · spd 4.116 · rot -360-360 · z 1.5 · locked · col e157bb · Sphere/Volume/Outward
  - x1 · `123782296718441` flipbook 8x8 faint marks · LE 1 · B 0.26 · FC · flip Grid8x8/OneShot/1 · size[0:42.198 1:42.198] · tr[0:1 0.507:0 1:1] · life 5 · rate 4 · spd 0.002 · rot -360-360 · z 0.1 · locked · col e157bb · Sphere/Surface/Outward
  - x1 · `15419160032` tiny white square bottom-left · LE 1 · B 10 · FC · size[0:4.116 1:4.116] · tr[0:1 0.507:0 1:1] · life 5 · rate 4 · spd 4.116 · rotSpd -60-60 · rot -360-360 · z 1.57 · locked · col e157bb · Sphere/Volume/Outward
  - x1 · `95941917493751` faint · LE 1 · B 10 · VPar · flip Grid8x8/OneShot/1 · size[0:0 1:41.16] · tr[0:1 0.507:0 1:1] · life 5 · rate 4 · spd 4.116 · rot 90 · z 1.56 · locked · col e157bb · Sphere/Volume/Outward
  - …54 more distinct recipes
- Beams:
  - x24 · `130168789772049` faint symmetric ornament · LE 1 · B 10 · 3D · Stretch · len 5 · w 0/7.278 · curve 0/-4.852 · seg 50 · tspd 0.6 · tr[0:1 0.703:0 1:1] · col e563ff
  - x24 · `125488210374229` on black: vertical dim glitter strip (beam) · LE 1 · B 10 · 3D · Stretch · len 2.25 · w 0/7.278 · curve 0/-4.852 · seg 50 · tspd 0.6 · tr[0:1 0.703:0 1:1] · col e563ff
  - x24 · `13280050232` vertical smoke plume strip (beam) · LE 1 · B 10 · 3D · Stretch · len 4 · w 0/2.426 · curve 0/-4.852 · seg 50 · tspd 1 · tr[0:1 0.703:0 1:1] · col e563ff
  - x24 · `130168789772049` faint symmetric ornament · LE 1 · B 10 · 3D · Stretch · len 5 · w 0/7.278 · curve 0/4.852 · seg 50 · tspd 0.6 · tr[0:1 0.703:0 1:1] · col e563ff
  - x24 · `125488210374229` on black: vertical dim glitter strip (beam) · LE 1 · B 10 · 3D · Stretch · len 2.25 · w 0/7.278 · curve 0/4.852 · seg 50 · tspd 0.6 · tr[0:1 0.703:0 1:1] · col e563ff
  - x24 · `13280050232` vertical smoke plume strip (beam) · LE 1 · B 10 · 3D · Stretch · len 4 · w 0/2.426 · curve 0/4.852 · seg 50 · tspd 1 · tr[0:1 0.703:0 1:1] · col e563ff
  - x24 · `130168789772049` faint symmetric ornament · LE 1 · B 1.17 · face · Stretch · len 1.125 · w 0/15.059 · curve 0/0 · seg 50 · tspd 0.6 · tr[0:1 0.703:0 1:1] · col e563ff
  - x24 · `125488210374229` on black: vertical dim glitter strip (beam) · LE 1 · B 1.17 · face · Stretch · len 0.5 · w 0/15.059 · curve 0/0 · seg 50 · tspd 0.3 · tr[0:1 0.703:0 1:1] · col e563ff
  - …23 more distinct recipes
- Trails:
  - x2 · `12278581364` on black: thin twisting smoke strand (beam) · LE 1 · B 10 · life 8 · width[0:0.738 1:0.231] · tr[0:1 0.497:0 1:1] · face · col dd65fa
  - x2 · `100711747748543` chromatic twisted ribbons (rainbow-edged stra… · LE 1 · B 10 · life 8 · width[0:0.738 1:0.231] · tr[0:1 0.497:0 1:1] · face · col dd65fa
  - x2 · `72550815923180` glitter streak strip vertical (sparkle beam) · LE 1 · B 10 · life 8 · width[0:0.738 1:0.231] · tr[0:1 0.497:0 1:1] · face · col dd65fa
  - x2 · `105733359835962` vertical white band soft edges (plain column … · LE 1 · B 4.285 · life 8 · width[0:0.106 1:0] · tr[0:1 0.497:0 1:1] · face · col dd65fa
