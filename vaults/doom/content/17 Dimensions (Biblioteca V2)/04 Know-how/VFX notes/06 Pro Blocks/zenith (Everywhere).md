---
tags: [pro-block, map/everywhere]
map: Everywhere
source: vfx test ReplicatedStorage.Everywhere.zenith
---
# zenith (Everywhere)

Pro block from `ReplicatedStorage.Everywhere.zenith` in the vfx test place. (extents 364.537,254.221,365.999; 209 emitters, 12 beams, 0 trails)

Map catalog: [[Everywhere Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Screenshot (Play mode, fully loaded)
![[Everywhere_zenith.jpg]]

## What it looks like
- dark rock platform with glowing ring vent erupting a tall white light/smoke plume (FC flame-like wisps, tall), sparkle ring at base. 294 Textures = rock surface detail.
- ice-blue vs fire-orange split explosion, cracked glass sphere, god rays.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Metal #0c48f9 t0 x7, MeshPart Neon #3477fb t0 x7, MeshPart Neon #6dd85a t0 x7, MeshPart Neon #e56b30 t0 x6, MeshPart Metal #6dd85a t0 x6, MeshPart Metal #a15236 t0 x5; invisible anchors: 41
- MeshParts: `94625719867109` x8, `74301966737736` x8, `110715652280143` x6, `79372115249691` x6, `74145351397664` x4, `130303311883682` x3
- Other: Texture `18762827354` caustic web tile (like 6, liq… t0 x120; Texture `134160165648626` soft wispy ring t0 x114; Texture `87523041579344` on black: faint chromatic bok… t0.97 x12; Texture `14545014898` wispy energy beam strip (soft… t0 x12; Texture `18470709110` flowing flame-like streak she… t0.5 x12; Texture `81896358276668` horizontal wispy dash lines (… t0 x6; Texture `10816143374` caustic water pattern tile (l… t0 x6; Texture `15059550875` radial petal flower burst (da… t0.7 x6
- Emitters (top recipes):
  - x3 · `123675807271031` flipbook 4x4 faint puffs · LE -1 · B 25 · FC · flip Grid4x4/OneShot/1 · size[0:4.996~4.623 0.168:7.324~4.967 … 1:11.588~6.04] · tr[0:1 0.335:0.05~0.05 0.509:0.275~0.275 1:1] · life 0.2-0.3 · rate 70 · spd 9.137-36.546 · rot -360-360 · z 14.06 · acc 0,50,0 · spread 90,90 · col b03609>762803>df5702
  - x2 · `91924863141962` anamorphic lens flare (horizontal streak + ha… · LE 1 · B 25 · FC · size[0:25~2.646 1:26.594] · tr[0:1 0.335:0.05~0.05 0.509:0.275~0.275 1:1] · life 0.05-0.1 · rate 45 · spd 0 · rot -4 · spread 90,90 · col b03609>762803>df5702
  - x2 · `123675807271031` flipbook 4x4 faint puffs · LE -1 · B 25 · FC · flip Grid4x4/OneShot/1 · size[0:4.996~4.623 0.168:7.324~4.967 … 1:11.588~6.04] · tr[0:1 0.335:0.05~0.05 0.509:0.275~0.275 1:1] · life 0.2-0.3 · rate 70 · spd 9.137-36.546 · rot -360-360 · z 14.06 · acc 0,50,0 · spread 90,90 · col 0c49fa>0b1b89
  - x2 · `123675807271031` flipbook 4x4 faint puffs · LE -1 · B 25 · FC · flip Grid4x4/OneShot/1 · size[0:4.996~4.623 0.168:7.324~4.967 … 1:11.588~6.04] · tr[0:1 0.335:0.05~0.05 0.509:0.275~0.275 1:1] · life 0.2-0.3 · rate 70 · spd 9.137-36.546 · rot -360-360 · z 14.06 · acc 0,50,0 · spread 90,90 · col 00461b>325913>013c22
  - x1 · `103607439203825` flipbook 4x4 small puffy splats · LE -0.3 · B 150 · FC · flip Grid4x4/OneShot/1 · size[0:13.669~12.65 0.168:20.039~13.591 … 1:31.709~16.526] · tr[0:1 0.509:0.275~0.275 1:1] · life 0.5 · rate 250 · spd 25 · rot -360-360 · z 5.01 · acc -250,170,0 · col 0c49fa
  - x1 · `134011190273375` flipbook 4x4 small sparks dissolving · LE -15 · B 1500 · FC · flip Grid4x4/OneShot/1 · size[0:15.41 0.496:59.68~17.822 1:27.528] · tr[0:1 0.509:0.275~0.275 1:1] · life 0.1-0.3 · rate 50 · spd 5 · rot -360-360 · z 5.02 · acc 0,25,100 · col 0c49fa
  - x1 · `15222191191` flipbook 8x8 dim dark smoke · LE -2 · B 50 · FC · flip Grid8x8/OneShot/1 · size[0:6.226~12.441 0.39:25.555~16.385 0.652:30.311~11.099 1:49.876~16.891] · tr[0:1 0.356:0 0.679:0 1:1] · life 0.2-0.5 · rate 100 · spd 5 · rot -360-360 · z 9 · acc -100,25,0 · col 0c49fa
  - x1 · `9295449811` invisible · LE 1 · B 15 · FC · flip Grid4x4/OneShot/1 · size[0:0 0.116:3.996~3.497 1:9.298~7.635] · tr[0:1 0.448:0.175~0.175 1:1] · life 0.9-1.1 · rate 40 · spd 25-100 · rot -360-360 · z 17 · acc -250,135,0 · spread 45,45 · col 0c49fa
  - x1 · `15222191191` flipbook 8x8 dim dark smoke · LE -15 · B 1500 · FC · flip Grid8x8/OneShot/1 · size[0:6.226~12.441 0.29:28.461~36.16 0.656:41.292~29.973 1:48.02~30.045] · tr[0:1 0.53:0.25~0.25 1:1] · life 0.2-0.5 · rate 15 · spd 0 · rot -360-360 · z 13 · col 0c49fa
  - x1 · `83727995611577` flipbook 2x2 wispy flame tongues · LE -2 · B 175 · VPar · flip Grid2x2/OneShot/1 · size[0:13.669~12.65 0.184:31.739~13.591 … 1:0] · tr[0:1 0.464:0.162~0.162 1:1] · life 0.7-0.8 · rate 35 · spd 25-100 · rot -90 · z 5.03 · squash[0:-0.075 0.444:-0.15 1:1] · acc -250,200,0 · col 0c49fa
  - x1 · `106835138892794` faint star specks · LE 1 · B 75 · FC · size[0:2.685~5.36 0.168:18.041~22.917 … 1:27.772~26.511] · tr[0:1 0.448:0.175~0.175 1:1] · life 0.7-1 · rate 50 · spd 25-100 · rot -360-360 · z 13 · acc -250,135,0 · spread 25,25 · col 0c49fa
  - x1 · `15194500627` flipbook 8x8 orange/colored ember dots · LE 0 · B 2 · FC · flip Grid8x8/OneShot/1 · size[0:15.41 0.476:76.757~17.822 1:71.504~28.556] · tr[0:1 0.37:0.55~0.075 0.447:0.406~0.075 1:1] · life 0.7-0.8 · rate 50 · spd 5 · rot -360-360 · z 12 · acc -200,150,0 · col 0c49fa
  - x1 · `13575704611` bright 4-point star flare · LE 1 · B 5 · FC · size[0:150~114.911 1:182.837~151.657] · tr[0:1 0.171:0.531~0.267 1:1] · life 0.7 · rate 5 · spd 0 · rot 15 · z 25.02 · col 0c49fa
  - x1 · `120003538191552` on black: very faint point · LE 1 · B 4 · FC · size[0:150~114.911 1:182.837~151.657] · tr[0:1 0.171:0.531~0.267 1:1] · life 0.3-0.9 · rate 25 · spd 0 · rot -360-360 · z 25.01 · col 0c49fa
  - …190 more distinct recipes
- Beams:
  - x5 · `13135259077` vertical wavy thick ribbon (beam) · LE 1 · B 150 · 3D · Stretch · len 0.1 · w 24.868/2.487 · curve -37.302/74.605 · seg 25 · tspd 4 · tr[0:0 0.044:0.87 … 1:1] · col ffffff
  - x1 · `18470709110` flowing flame-like streak sheet · LE 1 · B 15 · face · Stretch · len 1 · w 25/250 · curve 0/0 · seg 25 · tspd 0.3 · tr[0:0.5 0.139:0.839 0.48:1 1:1] · col ffffff
  - x1 · `18454698699` twisted sparkle strands (DNA glitter helix be… · LE 1 · B 150 · face · Stretch · len 1 · w 25/250 · curve 0/0 · seg 25 · tspd 0.6 · tr[0:0 0.154:0.267 … 1:1] · col ffffff
  - x1 · `13135259077` vertical wavy thick ribbon (beam) · LE 1 · B 150 · 3D · Stretch · len 0.1 · w 47.25/2.487 · curve -37.302/74.605 · seg 25 · tspd 4 · tr[0:0 0.044:0.87 … 1:1] · col ffffff
  - x1 · `13135259077` vertical wavy thick ribbon (beam) · LE 1 · B 150 · 3D · Stretch · len 0.1 · w 42.276/2.487 · curve -37.302/74.605 · seg 25 · tspd 4 · tr[0:0 0.044:0.87 … 1:1] · col ffffff
  - x1 · `15501861373` on black: soft glowing swirl orb (nebula core) · LE 1 · B 15 · face · Stretch · len 1 · w 5/300 · curve 0/0 · seg 20 · tspd -3 · tr[0:1 0.139:0.719 0.836:0.663 1:1] · col ffffff>bcc1ff
  - x1 · `102697831417964` chromatic starburst flare (rainbow rays) · LE 1 · B 2 · face · Stretch · len 0.1 · w 100/300 · curve 0/0 · seg 20 · tspd -15 · tr[0:1 0.139:0.719 0.836:0.663 1:1] · col ffffff>dce8ff
  - x1 · `115544666170781` on black: vertical smoke wisp strip (beam) · LE 1 · B 5 · face · Stretch · len 0.1 · w 5/200 · curve 0/0 · seg 20 · tspd -0.4 · tr[0:1 0.139:0.719 0.836:0.663 1:1] · col ffffff>bcc1ff
