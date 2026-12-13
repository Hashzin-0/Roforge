---
tags: [pro-block, map/overworld]
map: overworld
source: vfx test ReplicatedStorage.overworld.evergreen
---
# evergreen (Overworld)

Pro block from `ReplicatedStorage.overworld.evergreen` in the vfx test place. (extents 26.309,16.32,26.309; 43 emitters, 34 beams, 8 trails)

Map catalog: [[Overworld Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Neon #041908 t0 x1; invisible anchors: 34
- MeshParts: `16563767062` x2
- Other: PointLight #157d27 B2 R29.55 x1
- Emitters (top recipes):
  - x4 · `3052949762` horizontal thin flare line with soft glow (an… · LE 1 · B 2 · VPar · size[0:0 1:2.057~2.057] · tr[0:0 1:1] · life 1 · rate 20 · spd 0.001 · locked · squash[0:0.5 1:0.5] · spread 180,180 · col 00a210
  - x4 · `8030760338` tiny hard dot glow · LE 1 · B 5 · FC · size[0:0.39~0.221 1:0] · tr[0:0 1:1] · life 0.8-1 · rate 20 · spd 1.63 · spread 180,180 · col 00a210
  - x1 · `16995731379` soft white blob (droplet highlight) · LE 1 · B 1 · FC · size[0:0.813~0.813 1:0] · tr[0:1 0.495:0 1:1] · life 1-2 · rate 5 · spd 0.001 · rotSpd -25-25 · rot -180-180 · z -1 · locked · squash[0:0.3 1:0.3] · spread 180,180 · col 19a236
  - x1 · `16995731379` soft white blob (droplet highlight) · LE 1 · B 1 · FC · size[0:0.813~0.813 1:0] · tr[0:1 0.495:0 1:1] · life 1-2 · rate 5 · spd 0.001 · rotSpd -25-25 · rot -180-180 · z -1 · locked · squash[0:0.3 1:0.3] · spread 180,180 · col 19a236
  - x1 · `16995731379` soft white blob (droplet highlight) · LE 1 · B 1 · FC · size[0:0.813~0.813 1:0] · tr[0:1 0.495:0 1:1] · life 1-2 · rate 5 · spd 0.001 · rotSpd -25-25 · rot -180-180 · z -1 · locked · squash[0:0.3 1:0.3] · spread 180,180 · col 19a236
  - x1 · `16995731379` soft white blob (droplet highlight) · LE 1 · B 1 · FC · size[0:0.813~0.813 1:0] · tr[0:1 0.495:0 1:1] · life 1-2 · rate 5 · spd 0.001 · rotSpd -25-25 · rot -180-180 · z -1 · locked · squash[0:0.3 1:0.3] · spread 180,180 · col 19a236
  - x1 · `16995731379` soft white blob (droplet highlight) · LE 1 · B 1 · FC · size[0:0.813~0.813 1:0] · tr[0:1 0.495:0 1:1] · life 1-2 · rate 5 · spd 0.001 · rotSpd -25-25 · rot -180-180 · z -1 · locked · squash[0:0.3 1:0.3] · spread 180,180 · col 19a236
  - x1 · `16995731379` soft white blob (droplet highlight) · LE 1 · B 1 · FC · size[0:0.813~0.813 1:0] · tr[0:1 0.495:0 1:1] · life 1-2 · rate 5 · spd 0.001 · rotSpd -25-25 · rot -180-180 · z -1 · locked · squash[0:0.3 1:0.3] · spread 180,180 · col 19a236
  - x1 · `16995731379` soft white blob (droplet highlight) · LE 1 · B 1 · FC · size[0:0.813~0.813 1:0] · tr[0:1 0.495:0 1:1] · life 1-2 · rate 5 · spd 0.001 · rotSpd -25-25 · rot -180-180 · z -1 · locked · squash[0:0.3 1:0.3] · spread 180,180 · col 19a236
  - x1 · `16995731379` soft white blob (droplet highlight) · LE 1 · B 1 · FC · size[0:0.813~0.813 1:0] · tr[0:1 0.495:0 1:1] · life 1-2 · rate 5 · spd 0.001 · rotSpd -25-25 · rot -180-180 · z -1 · locked · squash[0:0.3 1:0.3] · spread 180,180 · col 19a236
  - x1 · `16995731379` soft white blob (droplet highlight) · LE 1 · B 1 · FC · size[0:0.813~0.813 1:0] · tr[0:1 0.495:0 1:1] · life 1-2 · rate 5 · spd 0.001 · rotSpd -25-25 · rot -180-180 · z -1 · locked · squash[0:0.3 1:0.3] · spread 180,180 · col 19a236
  - x1 · `15018582991` dark disc with glowing rim (eclipse ring) · LE 1 · B 0.5 · VPerp · size[0:0.569 0.059:1.123 … 1:20] · tr[0:1 0.495:0 1:1] · life 6 · rate 0.5 · spd 0.001 · rotSpd -5-5 · rot -180-180 · z -1 · locked · spread 1,1 · col 19a236
  - x1 · `16860461660` flipbook 4x4 small smoke curls · LE 1 · B 0.3 · FC · flip Grid4x4/Loop/2-4/rand · size[0:12 1:12] · tr[0:1 0.5:0.913~0.087 1:1] · life 3-5 · rate 10 · spd 5-7 · rotSpd -2-2 · rot -180-180 · locked · spread 2,2 · col 19a236
  - x1 · `11355872735` flipbook 8x8 smoke puffs (grey) · LE 1 · B 0.3 · FC · flip Grid8x8/PingPong/10-18/rand · size[0:10 1:10] · tr[0:1 0.501:0.863~0.138 1:1] · life 3-5 · rate 10 · spd 5-7 · rotSpd -2-2 · rot -180-180 · locked · spread 2,2 · col 19a236
  - …23 more distinct recipes
- Beams:
  - x13 · `12781806168` lightning bolt with soft outer glow, winding · LE 1 · B 2 · face · Stretch · len 0.8 · w 0.5/0.5 · curve 0.2/0.2 · seg 10 · tspd 1.5 · tr[0:1 0.5:0 1:1] · col 19a236
  - x13 · `14191603094` vertical soft streaks (waterfall/light beam s… · LE 1 · B 1 · face · Stretch · len 0.8 · w 1/1 · curve 0.2/0.2 · seg 10 · tspd 1.5 · tr[0:1 0.5:0 1:1] · col 19a236
  - x4 · `17671381935` leaf outline (leaf with veins) · LE 1 · B 1 · 3D · Stretch · len 1 · w 10.8/10.8 · curve 9.6/0.24 · seg 20 · tspd 0 · tr[0:1 0.013:0 0.694:0 1:1] · col 19a236
  - x4 · `17671381935` leaf outline (leaf with veins) · LE 1 · B 1 · 3D · Stretch · len 1 · w 7.56/7.56 · curve 6.72/0.168 · seg 20 · tspd 0 · tr[0:1 0.013:0 0.694:0 1:1] · col 19a236
- Trails:
  - x4 · `14191603094` vertical soft streaks (waterfall/light beam s… · LE 1 · B 3 · life 2 · width[0:0.53 0.122:0.307 … 1:0] · tr[0:0 1:0] · face · col 0ba22b
  - x4 · `11829306338` thin smooth curved line (S wave beam) · LE 1 · B 3 · life 2 · width[0:0.53 0.122:0.307 … 1:0] · tr[0:0 1:0] · face · col 0ba22b
