---
tags: [pro-block, map/lava]
map: lava
source: vfx test ReplicatedStorage.lava.temporal
---
# temporal (Lava)

Pro block from `ReplicatedStorage.lava.temporal` in the vfx test place. (extents 6,6,6; 17 emitters, 0 beams, 0 trails)

Map catalog: [[Lava Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #6a3a18 t0.5 x1; invisible anchors: 0
- Other: PointLight #ff6e1a B4 R20 x1
- Emitters (top recipes):
  - x1 · `2545904564` tiny dot · LE 1 · B 5 · VPerp · size[0:0 0.096:10 1:0] · tr[0:1 0.101:1 0.503:0.244 1:1] · life 2-10 · rate 20 · spd 10 · rotSpd -50-50 · rot -360-360 · drag 2 · spread -360,360 · col ec691e
  - x1 · `8599882518` vertical sharp needle glow · LE 1 · B 1 · VPar · size[0:5 1:5] · tr[0:0 1:1] · life 2.5 · rate 5 · spd 15 · rot 90 · spread -1,1 · col ec691e
  - x1 · `8599882518` vertical sharp needle glow · LE 1 · B 1 · VPar · size[0:5 1:5] · tr[0:0 1:1] · life 2.5 · rate 5 · spd 15 · rot 90 · spread -1,1 · col ec691e
  - x1 · `875113764` very soft faint orb (haze) · LE 1 · B 5 · VPerp · flip Grid2x2/Loop/1 · size[0:20 1:38.787] · tr[0:1 0.102:0.975 0.893:0.981 1:1] · life 5 · rate 5 · spd 0.005 · rotSpd -10-10 · rot -360-360 · z -0.1 · spread -360,360 · col ec691e
  - x1 · `12221915979` flipbook 2x2 torn flame splats · LE 1 · B 5 · VPerp · flip Grid2x2/Loop/1 · size[0:34.626 1:37.434] · tr[0:1 0.102:0.975 0.893:0.981 1:1] · life 5 · rate 5 · spd 0.005 · rotSpd -10-10 · rot -360-360 · z -0.1 · spread -360,360 · col ec691e
  - x1 · `8890667599` faint 4-point dark star glow · LE 1 · B 5 · VPerp · size[0:16 1:16] · tr[0:1 0.103:0.706 0.895:0.712 1:1] · life 5 · rate 10 · spd 0.005 · rotSpd -10-10 · rot -360-360 · z -0.1 · spread -360,360 · col ec691e
  - x1 · `8966886535` clock hand (ornate needle) · LE 5 · B 0 · VPerp · size[0:30 1:30] · tr[0:1 0.487:0.3 1:1] · life 1.5 · rate 1 · spd 0.002 · rotSpd 360 · locked · col ec691e
  - x1 · `12713358795` on black: X-shaped 4-point starburst · LE 1 · B 1 · VPerp · size[0:10 1:10] · tr[0:1 0.097:0.519 … 1:1] · life 5 · rate 10 · spd 0.005 · z 1 · spread -360,360 · col 6a3a18
  - x1 · `1778625824` Roman numeral clock face (time sigil) · LE 1 · B 1 · VPerp · size[0:30 1:30] · tr[0:1 0.512:0.488 1:1] · life 1 · rate 2 · spd 0.005 · rotSpd -200 · z -0.1 · locked · col ec691e
  - x1 · `8084911316` thin crescent arc left · LE 1 · B 1 · VPerp · size[0:16.689~1.219 1:21.385~2.432] · tr[0:1 0.512:0.488 1:1] · life 4 · rate 20 · spd 0.005 · rotSpd -200 · z -0.1 · locked · spread -2,2 · col ec691e
  - x1 · `1075864321` big soft radial glow (bright center) · LE 1 · B 1 · VPerp · size[0:0.5 1:0.5] · tr[0:1 0.501:0.494 1:1] · life 2 · rate 100 · spd 0.01 · rot 50 · z -0.2 · locked · col ec691e
  - x1 · `1075864321` big soft radial glow (bright center) · LE 1 · B 1 · VPerp · size[0:0.5 1:0.5] · tr[0:1 0.501:0.494 1:1] · life 2 · rate 100 · spd 0.01 · rot 50 · z -0.2 · locked · col ec691e
  - x1 · `1075864321` big soft radial glow (bright center) · LE 1 · B 1 · VPerp · size[0:0.5 1:0.5] · tr[0:1 0.501:0.494 1:1] · life 2 · rate 100 · spd 0.01 · rot 50 · z -0.2 · locked · col ec691e
  - x1 · `1075864321` big soft radial glow (bright center) · LE 1 · B 1 · VPerp · size[0:0.5 1:0.5] · tr[0:1 0.501:0.494 1:1] · life 2 · rate 100 · spd 0.01 · rot 50 · z -0.2 · locked · col ec691e
  - …3 more distinct recipes
