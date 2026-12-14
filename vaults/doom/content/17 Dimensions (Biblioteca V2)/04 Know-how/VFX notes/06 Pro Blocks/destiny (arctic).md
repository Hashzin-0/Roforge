---
tags: [pro-block, map/arctic]
map: arctic
source: vfx test ReplicatedStorage.arctic.destiny
---
# destiny (Arctic)

Pro block from `ReplicatedStorage.arctic.destiny` in the vfx test place. (extents 10,10,10; 62 emitters, 0 beams, 0 trails)

Map catalog: [[Arctic Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #111111 t0.5 x1; invisible anchors: 0
- Other: Sound `919941001` vol3 loop=False x1
- Emitters (top recipes):
  - x8 · `7216979305` horizontal soft bar glow (flat lens streak) · LE 1 · B 1 · VPar · size[0:1 1:1] · tr[0:1 0.104:0 1:1] · life 1 · rate 20 · spd 2 · z 20 · locked · col 547cff
  - x8 · `7216979305` horizontal soft bar glow (flat lens streak) · LE 1 · B 1 · VPar · size[0:1 1:1] · tr[0:1 0.104:0 1:1] · life 1 · rate 20 · spd 2 · z 20 · locked · col 547cff
  - x8 · `7216979305` horizontal soft bar glow (flat lens streak) · LE 1 · B 1 · VPar · size[0:1 1:1] · tr[0:1 0.104:0 1:1] · life 1 · rate 20 · spd 2 · z 20 · locked · col 547cff
  - x8 · `7216979305` horizontal soft bar glow (flat lens streak) · LE 1 · B 1 · VPar · size[0:1 1:1] · tr[0:1 0.104:0 1:1] · life 2 · rate 20 · spd 2 · z 20 · locked · col 547cff
  - x8 · `7216979305` horizontal soft bar glow (flat lens streak) · LE 1 · B 1 · VPar · size[0:1 1:1] · tr[0:1 0.104:0 1:1] · life 2 · rate 20 · spd 2 · z 20 · locked · col 547cff
  - x8 · `7216979305` horizontal soft bar glow (flat lens streak) · LE 1 · B 1 · VPar · size[0:1 1:1] · tr[0:1 0.104:0 1:1] · life 2 · rate 20 · spd 2 · z 20 · locked · col 547cff
  - x1 · `12684715885` horizontal flare line with bright core · LE 1 · B 1 · VPar · size[0:1 1:1] · tr[0:1 0.502:0.494 1:1] · life 5 · rate 10 · spd 1500 · squash[0:-1 1:0.112] · drag 500 · acc 0,1000,0 · spread -360,360 · col 6c87ff
  - x1 · `12656891076` flipbook 8x8 small ring bubbles · LE 1 · B 1 · VPerp · flip Grid8x8/OneShot/1 · size[0:51.215~7.618 1:0] · tr[0:1 0.5:0.825 1:1] · life 3 · rate 10 · spd 0.005 · rotSpd -30-30 · rot -360-360 · z -0.2 · locked · spread 360,-360 · col 547cff
  - x1 · `12713360200` on black: soft plasma swirl blob · LE 1 · B 1 · FC · size[0:20 1:20] · tr[0:1 0.502:0.956 1:1] · life 10 · rate 10 · spd 5 · rot -360-360 · z -0.5 · locked · spread -360,360 · col 547cff
  - x1 · `7216849075` soft 4-point sparkle glow · LE 1 · B 1 · FC · size[0:3.029 0.503:262.275 0.837:260.009 1:0.204] · tr[0:1 0.501:0.512 1:1] · life 1.5 · rate 20 · spd 0.005 · locked · col 547cff · BURST(disabled)
  - x1 · `12656891465` flipbook 8x8 ring puffs (circles) · LE 1 · B 1 · VPerp · flip Grid8x8/OneShot/1/rand · size[0:3.029 1:266.757] · tr[0:1 0.501:0.512 1:1] · life 2 · rate 20 · spd 0.005 · rotSpd 10-100 · rot -360-360 · locked · spread -360,360 · col 547cff · BURST(disabled)
  - x1 · `8180428772` sharp 4-point star (solid white) · LE 1 · B 1 · FC · size[0:2 1:2] · tr[0:1 0.504:0 1:1] · life 1 · rate 3 · spd 0 · z 20 · locked · col 547cff
  - x1 · `12684715885` horizontal flare line with bright core · LE 1 · B 1 · FC · size[0:45 1:45] · tr[0:1 0.499:0.506 1:1] · life 1 · rate 3 · spd 0 · z -0.3 · locked · col 547cff
  - x1 · `7216851225` fluffy snow/cloud puff · LE -2 · B 1 · FC · size[0:91.236 1:95.428] · tr[0:1 0.501:0.981 1:1] · life 3 · rate 20 · spd 5 · rotSpd -10-10 · rot -360-360 · z -20 · locked · spread 360,-360 · col 6d72d6
  - …6 more distinct recipes
