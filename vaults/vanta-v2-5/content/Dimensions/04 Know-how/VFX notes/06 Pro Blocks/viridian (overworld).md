---
tags: [pro-block, map/overworld]
map: overworld
source: vfx test ReplicatedStorage.overworld.viridian
---
# viridian (Overworld)

Pro block from `ReplicatedStorage.overworld.viridian` in the vfx test place. (extents 13,14,17; 26 emitters, 29 beams, 4 trails)

Map catalog: [[Overworld Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #68d199 t0.95 x1; invisible anchors: 19
- Other: SpotLight #6affa8 B1.21 R16 x2; PointLight #82ffa5 B0.81 R12 x1
- Emitters (top recipes):
  - x2 · `84427792951578` horizontal soft flare · LE 1 · B 0.2 · VPerp · size[0:1 1:1.5] · tr[0:1 0.5:0 1:1] · life 1.8-2.3 · rate 8 · spd 0.001 · rotSpd -25-25 · rot 0-360 · locked · spread 360,360 · col 6ad163
  - x2 · `110170832236629` soft glow orb · LE 1 · B 1 · FC · size[0:0.25 1:0] · tr[0:1 0.5:0 1:1] · life 1.8-2.3 · rate 8 · spd 0.25-2 · rotSpd -25-25 · rot 0-360 · drag 2 · spread 360,360 · col 6ad163
  - x2 · `84427792951578` horizontal soft flare · LE 0 · B 0.2 · VPerp · size[0:1.563 1:3.188] · tr[0:1 0.5:0.825 1:1] · life 1.8-2.3 · rate 8 · spd 0.001 · rotSpd -25-25 · rot 0-360 · z -1 · locked · spread 360,360 · col 6ad163
  - x2 · `15013979783` flipbook 4x4 small smoke curls · LE 1 · B 0.2 · FC · flip Grid4x4/OneShot/1 · size[0:1.188 1:0.25] · tr[0:1 0.5:0.331 1:1] · life 2.3-7 · rate 8 · spd 0.001 · rotSpd -25-25 · rot 0-360 · spread 360,360 · col 6ad163
  - x2 · `15013979783` flipbook 4x4 small smoke curls · LE 1 · B 0.085 · VPerp · flip Grid4x4/OneShot/1 · size[0:1 1:1.5] · tr[0:1 0.5:0 1:1] · life 1.8-2.3 · rate 8 · spd 0.001 · rotSpd -25-25 · rot 0-360 · locked · spread 360,360 · col 6ad163
  - x1 · `13992190852` flipbook 4x4 faint dark ring puffs · LE 1 · B 15 · FC · flip Grid4x4/OneShot/1 · size[0:0.125 1:1] · tr[0:1 0.498:0 1:1] · life 2.3-3.5 · rate 12 · spd 0.001 · rot 0-360 · col 7dff87
  - x1 · `13992190852` flipbook 4x4 faint dark ring puffs · LE 1 · B 1 · FC · flip Grid4x4/OneShot/1 · size[0:1.188 1:3.938] · tr[0:1 0.498:0 1:1] · life 2.3-3.5 · rate 12 · spd 0.001 · rot 0-360 · col 7dff87
  - x1 · `14050256259` lacy swirl cloud (flower pollen) · LE 1 · B 0.5 · FC · size[0:1 1:2.688] · tr[0:1 0.499:0.762 1:1] · life 2.3-3.5 · rate 12 · spd 0.001 · rot 0-360 · col 7dff87
  - x1 · `12302665387` noisy speckle cloud (dense dust/sparkle clust… · LE 0 · B 0.05 · FC · size[0:2 1:4.25] · tr[0:1 0.5:0.65 1:1] · life 2.3-3.5 · rate 12 · spd 0.001 · rot 0-360 · z -2.1 · col 7dff87
  - x1 · `13802408466` flipbook 4x4 petal/leaf flakes · LE 1 · B 1 · FC · flip Grid4x4/OneShot/1 · size[0:0.313~0.25 1:0] · tr[0:1 0.5:0 1:0] · life 2-2.28 · rate 6 · spd 0.001 · rotSpd -10-10 · rot 0-360 · ts 0.7 · col 6fffa9
  - x1 · `12302665387` noisy speckle cloud (dense dust/sparkle clust… · LE 0 · B 0.01 · FC · size[0:3.375 1:5] · tr[0:1 0.501:0.856 1:1] · life 2.3-3.5 · rate 12 · spd 0.001 · rot 0-360 · z -1.73 · col 7dff87
  - x1 · `90699600186298` faint specks · LE 1 · B 0.5 · FC · size[0:2 1:2] · tr[0:1 0.5:0 1:1] · life 2-2.28 · rate 5 · spd 0.001 · rotSpd -10-10 · rot 0-360 · col 6fffa9
  - x1 · `110170832236629` soft glow orb · LE 1 · B 5 · FC · size[0:0 0.035:0.625~0.313 1:0] · tr[0:1 0.101:0.181 … 1:0.781] · life 2.1-4.7 · rate 5 · spd 0.001 · rotSpd -10-10 · rot 0-360 · z 0.5 · col 6fffa9
  - x1 · `14050256259` lacy swirl cloud (flower pollen) · LE 1 · B 0.5 · FC · size[0:1 1:0.5] · tr[0:1 0.499:0.762 1:1] · life 2.3-3.5 · rate 12 · spd 0.001 · rot 0-360 · col 7dff87
  - …7 more distinct recipes
- Beams:
  - x13 · `15318023961` soft wispy flame strip (beam) · LE 1 · B 0.025 · 3D · Stretch · len 0.5 · w 3/0 · curve 3/0 · seg 50 · tspd 0.25 · tr[0:1 0.5:0 1:0] · col 82ff89
  - x12 · `15781441958` on black: wavy flame/wisp tile (beam) · LE 1 · B 5 · face · Stretch · len 0.1 · w 0.1/0.1 · curve -0.25/0.25 · seg 50 · tspd 0.25 · tr[0:1 0.5:0 1:1] · col 6fffa3
  - x4 · `15781441958` on black: wavy flame/wisp tile (beam) · LE 1 · B 5 · face · Stretch · len 0.1 · w 0.1/0 · curve -1.5/-0.5 · seg 509 · tspd 0.25 · tr[0:1 0.25:0 1:0] · col 7effa6
- Trails:
  - x2 · `15781441958` on black: wavy flame/wisp tile (beam) · LE 1 · B 0.5 · life 5 · width[0:1 1:0] · tr[0:0 1:0] · face · col 7eff90
  - x2 · `15781441958` on black: wavy flame/wisp tile (beam) · LE 1 · B 2.5 · life 5 · width[0:0.7 1:0] · tr[0:0 1:0] · face · col 7eff90
