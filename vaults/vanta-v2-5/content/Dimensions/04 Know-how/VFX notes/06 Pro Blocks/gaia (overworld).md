---
tags: [pro-block, map/overworld]
map: overworld
source: vfx test ReplicatedStorage.overworld.gaia
---
# gaia (Overworld)

Pro block from `ReplicatedStorage.overworld.gaia` in the vfx test place. (extents 100,114.175,100; 81 emitters, 58 beams, 6 trails)

Map catalog: [[Overworld Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Screenshot (Play mode, fully loaded)
![[overworld_gaia.jpg]]

## What it looks like
- green: small green glass cube w/ curved green blade beams rising like a sprout (ribbons), root tendrils below, big flat ring with leaf decals/leaf particle border, flower sigil particles on ring, faint column haze. Nature = curved ribbon beams + leaf flipbooks.
- sprout blade ribbons, grass ring with leaves, god rays, leaf flakes.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part ForceField #69ff40 t0.1 x2, Part ForceField #69ff40 t0.2 x1, MeshPart Neon #000000 t0 x1; invisible anchors: 27
- MeshParts: `16563767062` x1
- Other: PointLight #85ff77 B2 R60 x1
- Emitters (top recipes):
  - x3 · `8030760338` tiny hard dot glow · LE 1 · B 5 · FC · size[0:1.438~0.813 1:0] · tr[0:0 1:1] · life 0.8-1 · rate 20 · spd 6 · spread 180,180 · col 73ff42
  - x1 · `13366434456` wispy smoke plume curl · LE 1 · B 1 · FC · size[0:7.5 1:7.5] · tr[0:1 0.498:0.831~0.169 1:1] · life 1-2 · rate 8 · spd 22.5 · rotSpd -5-5 · rot -180-180 · z -1 · locked · drag 2 · acc 0,0,-2 · spread 45,45 · col 8dff79
  - x1 · `18765326355` smoke ring / vortex ring (circular wispy ring) · LE 1 · B 1 · VPerp · size[0:0 0.041:0.017 … 1:7.5] · tr[0:1 0.496:0.762~0.206 1:1] · life 1-2 · rate 8 · spd 0.001 · rotSpd -25-25 · rot -180-180 · z -1 · locked · spread 15,15 · col 8dff79
  - x1 · `12656877787` flipbook 8x8 small bubble rings · LE 1 · B 1 · VPerp · flip Grid8x8/PingPong/10-18/rand · size[0:0 1:4.969] · tr[0:1 0.496:0.762~0.206 1:1] · life 1-2 · rate 8 · spd 0.001 · rotSpd -25-25 · rot -180-180 · z -1 · locked · spread 10,10 · col 8dff79
  - x1 · `13366434456` wispy smoke plume curl · LE 1 · B 1 · FC · size[0:7.5 1:7.5] · tr[0:1 0.498:0.831~0.169 1:1] · life 1-2 · rate 8 · spd 22.5 · rotSpd -5-5 · rot -180-180 · z -1 · locked · drag 2 · acc 0,0,-2 · spread 45,45 · col 8dff79
  - x1 · `18765326355` smoke ring / vortex ring (circular wispy ring) · LE 1 · B 1 · VPerp · size[0:0 0.041:0.017 … 1:7.5] · tr[0:1 0.496:0.762~0.206 1:1] · life 1-2 · rate 8 · spd 0.001 · rotSpd -25-25 · rot -180-180 · z -1 · locked · spread 15,15 · col 8dff79
  - x1 · `12656877787` flipbook 8x8 small bubble rings · LE 1 · B 1 · VPerp · flip Grid8x8/PingPong/10-18/rand · size[0:0 1:4.969] · tr[0:1 0.496:0.762~0.206 1:1] · life 1-2 · rate 8 · spd 0.001 · rotSpd -25-25 · rot -180-180 · z -1 · locked · spread 10,10 · col 8dff79
  - x1 · `13366434456` wispy smoke plume curl · LE 1 · B 1 · FC · size[0:7.5 1:7.5] · tr[0:1 0.498:0.831~0.169 1:1] · life 1-2 · rate 8 · spd 22.5 · rotSpd -5-5 · rot -180-180 · z -1 · locked · drag 2 · acc 0,0,-2 · spread 45,45 · col 8dff79
  - x1 · `18765326355` smoke ring / vortex ring (circular wispy ring) · LE 1 · B 1 · VPerp · size[0:0 0.041:0.017 … 1:7.5] · tr[0:1 0.496:0.762~0.206 1:1] · life 1-2 · rate 8 · spd 0.001 · rotSpd -25-25 · rot -180-180 · z -1 · locked · spread 15,15 · col 8dff79
  - x1 · `12656877787` flipbook 8x8 small bubble rings · LE 1 · B 1 · VPerp · flip Grid8x8/PingPong/10-18/rand · size[0:0 1:4.969] · tr[0:1 0.496:0.762~0.206 1:1] · life 1-2 · rate 8 · spd 0.001 · rotSpd -25-25 · rot -180-180 · z -1 · locked · spread 10,10 · col 8dff79
  - x1 · `13366434456` wispy smoke plume curl · LE 1 · B 1 · FC · size[0:7.5 1:7.5] · tr[0:1 0.498:0.831~0.169 1:1] · life 1-2 · rate 8 · spd 22.5 · rotSpd -5-5 · rot -180-180 · z -1 · locked · drag 2 · acc 0,0,-2 · spread 45,45 · col 8dff79
  - x1 · `18765326355` smoke ring / vortex ring (circular wispy ring) · LE 1 · B 1 · VPerp · size[0:0 0.041:0.017 … 1:7.5] · tr[0:1 0.496:0.762~0.206 1:1] · life 1-2 · rate 8 · spd 0.001 · rotSpd -25-25 · rot -180-180 · z -1 · locked · spread 15,15 · col 8dff79
  - x1 · `12656877787` flipbook 8x8 small bubble rings · LE 1 · B 1 · VPerp · flip Grid8x8/PingPong/10-18/rand · size[0:0 1:4.969] · tr[0:1 0.496:0.762~0.206 1:1] · life 1-2 · rate 8 · spd 0.001 · rotSpd -25-25 · rot -180-180 · z -1 · locked · spread 10,10 · col 8dff79
  - x1 · `109845035152958` flipbook 8x8 tiny leaf/grass bits · LE 1 · B 1 · VPar · flip Grid8x8/PingPong/50-80/rand · size[0:5 1:5] · tr[0:1 0.496:0.762~0.206 1:1] · life 3-5 · rate 25 · spd 0.001 · rot 90 · z -1 · locked · col 8dff79
  - …65 more distinct recipes
- Beams:
  - x8 · `11829306338` thin smooth curved line (S wave beam) · LE 1 · B 1 · face · Stretch · len 1 · w 0/12 · curve -12.5/-12.5 · seg 15 · tspd -0.25 · tr[0:1 0.099:0 0.701:0 1:1] · col 8dff79
  - x8 · `14191603094` vertical soft streaks (waterfall/light beam s… · LE 1 · B 1 · face · Stretch · len 1 · w 0/5 · curve -12.5/-12.5 · seg 15 · tspd -0.25 · tr[0:1 0.099:0 0.701:0 1:1] · col 8dff79
  - x4 · `17671381935` leaf outline (leaf with veins) · LE 1 · B 1 · 3D · Stretch · len 1 · w 5.4/5.4 · curve 4.8/0.12 · seg 20 · tspd 0 · tr[0:1 0.023:0 0.953:0 1:1] · col 8dff79
  - x4 · `17671394210` soft vertical ellipse wisp (spirit) · LE 1 · B 1 · 3D · Stretch · len 1 · w 5.4/5.4 · curve 4.8/0.12 · seg 20 · tspd 0 · tr[0:1 0.023:0 0.953:0 1:1] · col 8dff79
  - x4 · `17671379919` leaf outline detailed (feather leaf veins) · LE 1 · B 1 · 3D · Stretch · len 1 · w 5.4/5.4 · curve 4.8/0.12 · seg 20 · tspd 0 · tr[0:1 0.023:0 0.953:0 1:1] · col 8dff79
  - x4 · `14191603094` vertical soft streaks (waterfall/light beam s… · LE 1 · B 1 · 3D · Stretch · len 0.8 · w 0/10 · curve 4.8/0.12 · seg 20 · tspd -1 · tr[0:1 0.198:0 0.953:0 1:1] · col 8dff79
  - x4 · `11829306338` thin smooth curved line (S wave beam) · LE 1 · B 1 · 3D · Stretch · len 0.8 · w 0/9 · curve 4.8/0.12 · seg 20 · tspd -1 · tr[0:1 0.023:0 0.953:0 1:1] · col 8dff79
  - x4 · `17671381935` leaf outline (leaf with veins) · LE 1 · B 1 · 3D · Stretch · len 1 · w 18/18 · curve 16/0.4 · seg 20 · tspd 0 · tr[0:1 0.023:0 0.953:0 1:1] · col 8dff79
  - …16 more distinct recipes
- Trails:
  - x1 · `14191603094` vertical soft streaks (waterfall/light beam s… · LE 1 · B 3 · life 2 · width[0:1.222 0.122:0.707 … 1:0] · tr[0:0 1:0] · face · col 7aff63
  - x1 · `11829306338` thin smooth curved line (S wave beam) · LE 1 · B 3 · life 2 · width[0:1.222 0.122:0.707 … 1:0] · tr[0:0 1:0] · face · col 7aff63
  - x1 · `14191603094` vertical soft streaks (waterfall/light beam s… · LE 1 · B 3 · life 2 · width[0:1.547 0.122:0.894 … 1:0] · tr[0:0 1:0] · face · col 7aff63
  - x1 · `11829306338` thin smooth curved line (S wave beam) · LE 1 · B 3 · life 2 · width[0:1.547 0.122:0.894 … 1:0] · tr[0:0 1:0] · face · col 7aff63
