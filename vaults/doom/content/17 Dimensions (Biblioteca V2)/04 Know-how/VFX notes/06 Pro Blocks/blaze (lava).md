---
tags: [pro-block, map/lava]
map: lava
source: vfx test ReplicatedStorage.lava.blaze
---
# blaze (Lava)

Pro block from `ReplicatedStorage.lava.blaze` in the vfx test place. (extents 4,4,4; 11 emitters, 0 beams, 0 trails)

Map catalog: [[Lava Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #ff854c t0 x1; invisible anchors: 0
- Other: Sound `5787990050` vol0.7 loop=False x1; PointLight #ff9742 B1 R8 x1
- Emitters (top recipes):
  - x1 · `12222002958` soft dot glow off-center top-left (small orb) · LE 1 · B 10 · FC · size[0:0.201 1:0.111] · tr[0:1 0.146:0.091 … 1:1] · life 3.25 · rate 15 · spd 200-600 · rotSpd -90-90 · rot -180-180 · locked · squash[0:0 0.128:-0.132 … 1:0] · drag 500 · acc 0,5,0 · spread 360,360 · col ff8330 · BURST(disabled)
  - x1 · `12656840930` flipbook 4x4 smoke puff swirl (white) · LE 1 · B 6.955 · FC · flip Grid4x4/Loop/11.1-24.9 · size[0:2.203~1.79 1:1.057~0.37] · tr[0:0.964 0.12:0 1:1] · life 0.75-1.5 · rate 80 · spd 1-13 · rot -180-180 · drag 2.25 · acc 0,7.5,0 · spread 360,-360 · col ff4517 · BURST(disabled)
  - x1 · `12807576476` on black: flipbook fire flick blobs (flame sp… · LE 1 · B 1.955 · FC · flip Grid4x4/Loop/8.1-15.6 · size[0:3.312~0.35 1:1.78] · tr[0:0.964 0.158:0.221~0.24 1:1] · life 0.75-2 · rate 6 · spd 47-600 · rotSpd -50-40 · rot -180-180 · drag 500 · acc 0,5,0 · spread 360,360 · col ff6017
  - x1 · `6893847210` white tapered spike/fang (cone blade) · LE 1 · B 10 · VPar · size[0:0.804~0.367 1:0] · tr[0:1 0.104:0 1:0.6] · life 1.5-2.5 · rate 38 · spd 3-25 · rot 270 · drag 0.75 · acc 0,-10,0 · spread 360,-360 · col ff531e · BURST(disabled)
  - x1 · `12222002958` soft dot glow off-center top-left (small orb) · LE 1 · B 10 · FC · size[0:0.281~0.2 1:0.111] · tr[0:1 0.144:0.074 … 1:1] · life 1-2 · rate 15 · spd 8-30 · rotSpd -90-90 · rot -180-180 · squash[0:0 0.128:-0.132 … 1:0] · drag 3.5 · acc 0,1,0 · spread 360,360 · col ff8330 · BURST(disabled)
  - x1 · `12713360200` on black: soft plasma swirl blob · LE 2 · B 1 · VPar · size[0:3.75~0.313 1:6~0.438] · tr[0:1 0.682:1 0.816:0.931 1:1] · life 8 · rate 10 · spd 1 · rotSpd -30-30 · rot -360-360 · z 0.2 · locked · spread 360,-360 · col ad5523
  - x1 · `7216854921` faint smoke swirl · LE 2 · B 2.175 · VPar · size[0:1.125~2.12 0.264:4.401~2.455 … 1:9.273~5.806] · tr[0:1 0.51:0.251~0.491 1:1] · life 2.5-3 · rate 4 · spd 0.001 · rot -360-360 · z -2 · locked · spread 360,360 · col ff6720
  - x1 · `12713360200` on black: soft plasma swirl blob · LE 2 · B 2.825 · FC · size[0:0 0.255:2.25~1.375 1:5.813~1.313] · tr[0:1 0.33:1 0.67:0.832 1:1] · life 2 · rate 20 · spd 2 · rotSpd 20-40 · rot 0-180 · z -0.13 · locked · spread 360,-360 · col ff8c39
  - x1 · `12713360200` on black: soft plasma swirl blob · LE 2 · B 1 · FC · size[0:7.95 0.293:3.54~0.692 1:0] · tr[0:1 0.498:0.901 1:1] · life 2 · rate 20 · spd 1 · rotSpd 20-40 · rot 0-180 · z -0.12 · locked · spread 360,-360 · col ff5d1d
  - x1 · `12713360200` on black: soft plasma swirl blob · LE 2 · B 1 · VPar · size[0:3.75~0.313 1:7.564~2.153] · tr[0:1 0.701:1 0.864:0.971 1:1] · life 8 · rate 10 · spd 1 · rotSpd -30-30 · rot -360-360 · z 0.2 · locked · spread 360,-360 · col df8235
  - x1 · `11355872735` flipbook 8x8 smoke puffs (grey) · LE 2 · B 1 · VPar · flip Grid4x4/Loop/7 · size[0:4.936~2.741 1:20.311~2.804] · tr[0:1 0.494:0.951~0.025 1:1] · life 2-3 · rate 20 · spd 0.1-2 · rot -360-360 · z -9 · locked · ts 0.5 · spread 360,-360 · col ff783a
