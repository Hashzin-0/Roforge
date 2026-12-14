---
tags: [pro-block, map/cave]
map: cave
source: vfx test ReplicatedStorage.cave.exagonios
---
# exagonios (Cave)

Pro block from `ReplicatedStorage.cave.exagonios` in the vfx test place. (extents 47,42.2,54.271; 110 emitters, 18 beams, 0 trails)

Map catalog: [[Cave Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## What it looks like
- white cube with hexagon ring lines (beams) and dotted ring fog.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Neon #515151 t0.95 x1, MeshPart Neon #7a7a7a t0.95 x1, MeshPart Neon #999999 t0.95 x1, MeshPart Neon #afafaf t0.95 x1, MeshPart Neon #e2e2e2 t0.95 x1, MeshPart ForceField #ffffff t-2.5 x1; invisible anchors: 32
- MeshParts: `12812752267` x5, `75112911631719` x1
- Other: Sound `4288784832` vol0.35 loop=False x1; Sound `4398878054` vol0.35 loop=False x1; Sound `4398922591` vol0.35 loop=False x1
- Emitters (top recipes):
  - x6 · `18543716576` faint speckle field · LE 1 · B 0.25 · FC · size[0:2.714 0.5:1.809 1:2.714] · tr[0:1 0.5:0 1:1] · life 3-5 · rate 7 · spd -0.452-0.452 · rot -360-360 · locked · spread 35,35 · col ffffff
  - x6 · `14608917498` faint scattered specks · LE 1 · B 3 · VPerp · size[0:1.809 1:1.809] · tr[0:1 0.5:0 1:1] · life 3-5 · rate 7 · spd 0.181-0.452 · rot -360-360 · locked · col ffffff · Cylinder/Volume/Outward
  - x6 · `16877832428` flipbook 4x4 smoke rings · LE 1 · B 0.1 · FC · flip Grid4x4/OneShot/1 · size[0:1.538 1:1.538] · tr[0:1 0.5:0.85 1:1] · life 4-6.5 · rate 15 · spd 0.181-0.452 · rot -360-360 · locked · spread 360,360 · col ffffff
  - x6 · `123745944369120` soft cloud ball · LE 1 · B 0.1 · FC · size[0:1.583 0.5:3.618 1:0.226] · tr[0:1 0.5:0.85 1:1] · life 3.85-5 · rate 17 · spd 0.181-0.452 · rot -360-360 · locked · spread 360,360 · col ffffff
  - x6 · `18870857123` sparse specks · LE 1 · B 50 · FC · size[0:0.543 1:0] · tr[0:1 0.5:0 1:1] · life 3-5 · rate 7 · spd -0.452-0.452 · rotSpd -25-25 · rot -360-360 · locked · spread 35,35 · col ffffff
  - x6 · `16877832428` flipbook 4x4 smoke rings · LE 1 · B 0.1 · FC · flip Grid4x4/OneShot/1 · size[0:1.025 1:1.025] · tr[0:1 0.5:0.85 1:1] · life 4-6.5 · rate 16 · spd 0.121-0.301 · rot -360-360 · locked · spread 360,360 · col ffffff
  - x6 · `7216852031` cloudy noise puff (medium detail) · LE 0 · B 0.01 · FC · size[0:5.727 1:3.24] · tr[0:1 0.5:0.85 1:1] · life 3-4 · rate 5 · spd 0.121-0.301 · rot -360-360 · z -1 · locked · spread 360,360 · col ffffff
  - x6 · `123745944369120` soft cloud ball · LE 1 · B 0.1 · FC · size[0:1.055 0.5:2.411 1:0.151] · tr[0:1 0.5:0.85 1:1] · life 4-5.5 · rate 14 · spd 0.121-0.301 · rot -360-360 · locked · spread 360,360 · col ffffff
  - x6 · `16512006463` small soft dot glow · LE 1 · B 10 · FC · size[0:0.301~0.301 1:0.06] · tr[0:1 0.5:0 1:1] · life 0.85-1.35 · rate 35 · spd -0.603-0.603 · locked · col ffffff
  - x6 · `16877832428` flipbook 4x4 smoke rings · LE 1 · B 0.25 · FC · flip Grid4x4/OneShot/1 · size[0:1.025 1:1.025] · tr[0:1 0.5:0.85 1:1] · life 3-4.5 · rate 8 · spd 0.06-0.151 · rot -360-360 · locked · spread 360,360 · col ffffff
  - x6 · `16512006463` small soft dot glow · LE 1 · B 10 · FC · size[0:0.151~0.151 1:0.03] · tr[0:1 0.5:0 1:1] · life 1-1.65 · rate 20 · spd -0.482-0.482 · locked · col ffffff
  - x5 · `7216852031` cloudy noise puff (medium detail) · LE 0 · B 0.01 · FC · size[0:8.515 1:5.652] · tr[0:1 0.501:0.719 1:1] · life 2-2.5 · rate 20 · spd 0.181-0.452 · rot -360-360 · z -1 · locked · spread 360,360 · col ffffff
  - x5 · `16512006463` small soft dot glow · LE 1 · B 10 · FC · size[0:0.452~0.452 1:0.09] · tr[0:1 0.5:0 1:1] · life 1-1.85 · rate 40 · spd -1.809-1.809 · locked · col ffffff
  - x5 · `123745944369120` soft cloud ball · LE 1 · B 0.1 · FC · size[0:1.281 0.5:2.185 0.996:1.281 1:0.075] · tr[0:1 0.5:0.85 1:1] · life 3-4 · rate 10 · spd 0.06-0.151 · rot -360-360 · locked · spread 360,360 · col ffffff
  - …21 more distinct recipes
- Beams:
  - x6 · `7216855914` soft blurry orb (flat) · LE 1 · B 10 · face · Stretch · len 0.25 · w 0.905/0.905 · curve 0/0 · seg 10 · tspd 0.25 · tr[0:1 0.5:0 1:1] · col ffffff
  - x6 · `7216855914` soft blurry orb (flat) · LE 1 · B 10 · face · Stretch · len 0.25 · w 0.603/0.603 · curve 0/0 · seg 10 · tspd 0.25 · tr[0:1 0.5:0 1:1] · col ffffff
  - x6 · `7216855914` soft blurry orb (flat) · LE 1 · B 10 · face · Stretch · len 0.25 · w 0.301/0.301 · curve 0/0 · seg 10 · tspd 0.25 · tr[0:1 0.5:0 1:1] · col ffffff
