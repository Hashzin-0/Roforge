---
tags: [pro-block, map/lava]
map: lava
source: vfx test ReplicatedStorage.lava.eruption
---
# eruption (Lava)

Pro block from `ReplicatedStorage.lava.eruption` in the vfx test place. (extents 5,5,5; 73 emitters, 0 beams, 0 trails)

Map catalog: [[Lava Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #da8816 t0.9 x1; invisible anchors: 0
- Other: Sound `9114428742` vol5 loop=False x1; PointLight #ff5218 B1 R12 x1
- Emitters (top recipes):
  - x8 · `867619398` big soft white orb · LE 1 · B 1 · FC · size[0:0.1 1:0.1] · tr[0:1 0.05:0.5 1:1] · life 1.25 · rate 20 · spd 1.25 · rotSpd -15-15 · rot -180-180 · locked · acc 0.5,0.5,0 · spread 1,1 · col ff7b39
  - x8 · `867619398` big soft white orb · LE 1 · B 1 · FC · size[0:0.1 1:0.1] · tr[0:1 0.05:0.5 1:1] · life 1.25 · rate 20 · spd 1.25 · rotSpd -15-15 · rot -180-180 · locked · acc 0,0.5,0.5 · spread 1,1 · col ff7b39
  - x8 · `867619398` big soft white orb · LE 1 · B 1 · FC · size[0:0.1 1:0.1] · tr[0:1 0.05:0.5 1:1] · life 1.25 · rate 20 · spd 1.25 · rotSpd -15-15 · rot -180-180 · locked · acc 0.5,0,0.5 · spread 1,1 · col ff7b39
  - x2 · `12713358795` on black: X-shaped 4-point starburst · LE 1 · B 0.4 · FC · size[0:2.183~0.545 0.062:1.851~0.775 … 1:2.711~0.472] · tr[0:1 0.128:0.421 … 1:1] · life 0.5-1 · rate 5 · spd 0.01 · rot 45 · z 6 · locked · col ff792b
  - x2 · `8030760338` tiny hard dot glow · LE 1 · B 0.49 · FC · size[0:10.19~0.444 1:0] · tr[0:1 0.112:0.781~0.273 0.486:0.748~0.28 1:1] · life 0.75 · rate 27 · spd 0 · locked · col ff3108
  - x2 · `12807576476` on black: flipbook fire flick blobs (flame sp… · LE 1 · B 3.835 · VPar · flip Grid4x4/OneShot/20 · size[0:0.628~1 1:0.617~1] · tr[0:0 0.772:0 1:1] · life 0.5-1 · rate 3 · spd 5-12 · rotSpd -60-60 · rot -360-360 · z 0.123 · locked · squash[0:0~0.2 0.1:0~0.2 … 1:0~0.2] · ts 0.45 · drag 15 · spread 360,360 · col a13409
  - x2 · `8030760338` tiny hard dot glow · LE 1 · B 0.49 · FC · size[0:0.737~1.112 1:0] · tr[0:0 1:1] · life 1.75-3.5 · rate 300 · spd 1-3 · spread 2,2 · col ff3108 · BURST(disabled)
  - x2 · `8030760338` tiny hard dot glow · LE 1 · B 10 · FC · size[0:0.651~0.613 1:0] · tr[0:0 1:1] · life 0.75-3.5 · rate 300 · spd 3-12 · locked · drag 5 · spread 360,360 · col ff3108 · BURST(disabled)
  - x2 · `1084969997` on black: spiral streak swirl (vortex lines) · LE 1 · B 0.5 · VPerp · size[0:0.989 1:2.637] · tr[0:1 0.456:0.46 1:1] · life 1 · rate 60 · spd 0.1 · rotSpd -180-180 · rot -180-180 · locked · spread 10,10 · col d55413 · BURST(disabled)
  - x2 · `12800351571` flipbook 2x2 twisted smoke puffs (pinwheel wi… · LE 1 · B 0.5 · FC · flip Grid2x2/Loop/1.5 · size[0:4.182 0.62:5.496~3.005 1:9.094~4.823] · tr[0:1 0.496:0.954~0.053 1:1] · life 1-2 · rate 130 · spd 14-47 · rotSpd -10-10 · rot -180-180 · z -1 · drag 1.25 · acc 0,-10,0 · spread 8,8 · col ff4d06 · BURST(disabled)
  - x2 · `1269254614` small vertical ellipse glow · LE 1 · B 0.41 · VPar · size[0:5.184 0.501:4.78 1:4.67] · tr[0:1 0.094:0.754~0.007 1:1] · life 0.5 · rate 360 · spd 15-23 · rot 90 · spread 10,10 · col d53703 · BURST(disabled)
  - x2 · `564847326` clock/wheel dial sigil (concentric rings + sp… · LE 1 · B 0.5 · VPerp · size[0:1.978 1:2.613] · tr[0:1 0.5:0.747 1:1] · life 1 · rate 20 · spd 0.1 · rotSpd -180-180 · rot -180-180 · locked · spread 5,5 · col d54908 · BURST(disabled)
  - x2 · `12224333321` on black: four sparkle stars (4-point) sheet · LE 1 · B 10 · FC · flip Grid2x2/Loop/16.2-50 · size[0:0.364~0.364 0.64:0.328~0.22 1:0] · tr[0:1 0.339:0 1:0] · life 0.75-2 · rate 100 · spd 16-43 · rotSpd -10-10 · rot -180-180 · drag 0.5 · acc 0,-3,0 · spread 10,10 · col ff3108 · BURST(disabled)
  - x2 · `12656840930` flipbook 4x4 smoke puff swirl (white) · LE 1 · B 1.095 · FC · flip Grid4x4/Loop/40/rand · size[0:1.088 0.459:0.791~0.459 1:1.044] · tr[0:1 0.363:0 0.5:0 1:1] · life 0.5-0.75 · rate 32 · spd 1-5 · rot 0-360 · z 2 · locked · ts 0.5 · drag 1 · spread 40,40 · col ff5410 · BURST(disabled)
  - …27 more distinct recipes
