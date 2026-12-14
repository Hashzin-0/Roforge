---
tags: [pro-block, map/lava]
map: lava
source: vfx test ReplicatedStorage.lava.mercury
---
# mercury (Lava)

Pro block from `ReplicatedStorage.lava.mercury` in the vfx test place. (extents 41.129,41.129,41.129; 152 emitters, 84 beams, 0 trails)

Map catalog: [[Lava Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## What it looks like
- orange ForceField-material SPHERE shell around a neon-edged cube with a glowing diamond core; dark Union plates/fins studded on the sphere. Material-driven look (ForceField glow shell).

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #ff6842 t0 x30, UnionOperation Neon #ff6842 t0 x24, Part DiamondPlate #111111 t0 x18, Part DiamondPlate #392c27 t0 x12, Part DiamondPlate #1b2a35 t0 x12, Part Neon #ff6d50 t0 x12; invisible anchors: 6
- MeshParts: `12812752271` x1, `10695004167` x1
- Other: SpotLight #ff4a13 B9 R36 x6; PointLight #ff4f14 B20 R60 x1
- Emitters (top recipes):
  - x1 · `100791795683661` dark dense smoke cloud · LE -3 · B 0 · FC · size[0:0~2.4 0.094:-0.061~2.4 … 1:5.154~2.4] · tr[0:1 0.297:0 1:1] · life 0.3-0.5 · rate 350 · spd 75-150 · rotSpd -200-200 · rot -180-180 · z 0.5 · ts 0.5 · drag 2 · spread 6,6 · col 7d99b1
  - x1 · `106136255464464` tangled glowing tendril (smoke vein) · LE 1 · B 25 · FC · size[0:0~2 0.105:0.046~2 … 1:4.295~2] · tr[0:1 0.297:0 1:1] · life 0.3-0.5 · rate 350 · spd 75-150 · rotSpd -200-200 · rot -180-180 · z 1 · ts 0.5 · drag 2 · spread 6,6 · col ff3502
  - x1 · `79020163922107` faint radial sun ring spikes · LE 1 · B 35 · FC · size[0:0~3.4 0.105:0.079~3.4 … 1:7.301~3.4] · tr[0:1 0.297:0 1:1] · life 0.3-0.5 · rate 200 · spd 75-150 · rotSpd -200-200 · rot -180-180 · z 1 · ts 0.5 · drag 2 · spread 6,6 · col ff5420
  - x1 · `91166737800498` radial ray burst (spiky starburst) · LE 1 · B 2 · FC · size[0:0~3.4 0.105:0.079~3.4 … 1:7.301~3.4] · tr[0:1 0.183:0 … 1:1] · life 0.3-0.5 · rate 350 · spd 75-150 · rotSpd -200-200 · rot -180-180 · z 1 · ts 0.5 · drag 2 · spread 6,6 · col 0741ff>17c9dd>de7622
  - x1 · `78994688675001` flipbook vertical small streak dashes · LE 1 · B 50 · VPar · flip Grid4x4/OneShot/24-32 · size[0:0~0.6 0.123:0.044~0.6 … 1:0~0.6] · tr[0:1 0.297:0 1:1] · life 0.3-0.5 · rate 350 · spd 75-150 · rot 90 · z 1 · squash[0:2.381 1:0.575] · ts 0.5 · drag 1 · spread 15,15 · col ff5623
  - x1 · `16056965573` flipbook 4x4 tiny dots · LE 1 · B 100 · VPar · flip Grid4x4/OneShot/24-32 · size[0:0~1.6 0.123:0.118~1.6 … 1:0~1.6] · tr[0:1 0.297:0 1:1] · life 0.3-0.5 · rate 350 · spd 75-150 · rot -90 · z 1 · ts 0.5 · drag 1 · spread 15,15 · col ff2d08
  - x1 · `18765326355` smoke ring / vortex ring (circular wispy ring) · LE -2 · B 2 · FC · size[0:0~3.2 0.094:-0.081~3.2 … 1:6.872~3.2] · tr[0:1 0.243:0 … 1:1] · life 0.3-0.5 · rate 350 · spd 75-150 · rotSpd -200-200 · rot -180-180 · ts 0.5 · drag 2 · spread 6,6 · col ff5a07
  - x1 · `100791795683661` dark dense smoke cloud · LE -3 · B 0 · FC · size[0:0~2.4 0.094:-0.061~2.4 … 1:5.154~2.4] · tr[0:1 0.297:0 1:1] · life 0.3-0.5 · rate 350 · spd 75-150 · rotSpd -200-200 · rot -180-180 · z 0.5 · ts 0.5 · drag 2 · spread 6,6 · col 7d99b1
  - x1 · `106136255464464` tangled glowing tendril (smoke vein) · LE 1 · B 25 · FC · size[0:0~2 0.105:0.046~2 … 1:4.295~2] · tr[0:1 0.297:0 1:1] · life 0.3-0.5 · rate 350 · spd 75-150 · rotSpd -200-200 · rot -180-180 · z 1 · ts 0.5 · drag 2 · spread 6,6 · col ff3502
  - x1 · `79020163922107` faint radial sun ring spikes · LE 1 · B 35 · FC · size[0:0~3.4 0.105:0.079~3.4 … 1:7.301~3.4] · tr[0:1 0.297:0 1:1] · life 0.3-0.5 · rate 200 · spd 75-150 · rotSpd -200-200 · rot -180-180 · z 1 · ts 0.5 · drag 2 · spread 6,6 · col ff5420
  - x1 · `91166737800498` radial ray burst (spiky starburst) · LE 1 · B 2 · FC · size[0:0~3.4 0.105:0.079~3.4 … 1:7.301~3.4] · tr[0:1 0.183:0 … 1:1] · life 0.3-0.5 · rate 350 · spd 75-150 · rotSpd -200-200 · rot -180-180 · z 1 · ts 0.5 · drag 2 · spread 6,6 · col 0741ff>17c9dd>de7622
  - x1 · `78994688675001` flipbook vertical small streak dashes · LE 1 · B 50 · VPar · flip Grid4x4/OneShot/24-32 · size[0:0~0.6 0.123:0.044~0.6 … 1:0~0.6] · tr[0:1 0.297:0 1:1] · life 0.3-0.5 · rate 350 · spd 75-150 · rot 90 · z 1 · squash[0:2.381 1:0.575] · ts 0.5 · drag 1 · spread 15,15 · col ff5623
  - x1 · `16056965573` flipbook 4x4 tiny dots · LE 1 · B 100 · VPar · flip Grid4x4/OneShot/24-32 · size[0:0~1.6 0.123:0.118~1.6 … 1:0~1.6] · tr[0:1 0.297:0 1:1] · life 0.3-0.5 · rate 350 · spd 75-150 · rot -90 · z 1 · ts 0.5 · drag 1 · spread 15,15 · col ff2d08
  - x1 · `18765326355` smoke ring / vortex ring (circular wispy ring) · LE -2 · B 2 · FC · size[0:0~3.2 0.094:-0.081~3.2 … 1:6.872~3.2] · tr[0:1 0.243:0 … 1:1] · life 0.3-0.5 · rate 350 · spd 75-150 · rotSpd -200-200 · rot -180-180 · ts 0.5 · drag 2 · spread 6,6 · col ff5a07
  - …138 more distinct recipes
- Beams:
  - x12 · `13712010449` flame/energy streak beam strip, multiple flic… · LE 1 · B 5 · face · Stretch · len 0.1 · w 1/1 · curve 0/0 · seg 5 · tspd 0.5 · tr[0:1 0.1:0 0.899:0 1:1] · col ffbe18>ff5b0b>ff1803 · z 0.2
  - x12 · `17561811734` caustic/electric web tile (wrap beam texture) · LE 1 · B 20 · face · Stretch · len 0.1 · w 0.5/0.5 · curve 0/0 · seg 5 · tspd 0.5 · tr[0:1 0.1:0 0.899:0 1:1] · col ffbe18>ff5b0b>ff1803 · z 0.2
  - x12 · `16520870801` crescent arc with bright point (slash/moon fl… · LE 1 · B 50 · face · Stretch · len 0.1 · w 4/4 · curve 0/0 · seg 5 · tspd 0.3 · tr[0:1 0.1:0 0.899:0 1:1] · col ffbe18>ff5b0b>ff1803 · z 0.2
  - x12 · `13712010449` flame/energy streak beam strip, multiple flic… · LE 1 · B 5 · face · Stretch · len 0.1 · w 1/1 · curve -1.5/-1.5 · seg 30 · tspd 0.5 · tr[0:1 0.1:0 0.899:0 1:1] · col ffbe18>ff5b0b>ff1803 · z 0.2
  - x12 · `17561811734` caustic/electric web tile (wrap beam texture) · LE 1 · B 20 · face · Stretch · len 0.1 · w 0.5/0.5 · curve -1.5/-1.5 · seg 30 · tspd 0.5 · tr[0:1 0.1:0 0.899:0 1:1] · col ffbe18>ff5b0b>ff1803 · z 0.2
  - x6 · `13712010449` flame/energy streak beam strip, multiple flic… · LE 1 · B 5 · face · Stretch · len 0.1 · w 1/1 · curve 1.5/-1.5 · seg 30 · tspd 0.5 · tr[0:1 0.1:0 0.899:0 1:1] · col ffbe18>ff5b0b>ff1803 · z 0.2
  - x6 · `17561811734` caustic/electric web tile (wrap beam texture) · LE 1 · B 20 · face · Stretch · len 0.1 · w 0.5/0.5 · curve 1.5/-1.5 · seg 30 · tspd 0.5 · tr[0:1 0.1:0 0.899:0 1:1] · col ffbe18>ff5b0b>ff1803 · z 0.2
  - x6 · `13712010449` flame/energy streak beam strip, multiple flic… · LE 1 · B 5 · face · Stretch · len 0.1 · w 1/1 · curve -1.5/1.5 · seg 30 · tspd 0.5 · tr[0:1 0.1:0 0.899:0 1:1] · col ffbe18>ff5b0b>ff1803 · z 0.2
  - …1 more distinct recipes
