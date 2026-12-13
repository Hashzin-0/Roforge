---
tags: [pro-block, map/ocean]
map: ocean
source: vfx test ReplicatedStorage.ocean.jellyfish
---
# jellyfish (Ocean)

Pro block from `ReplicatedStorage.ocean.jellyfish` in the vfx test place. (extents 180.883,101.52,78.96; 51 emitters, 58 beams, 0 trails)

Map catalog: [[Ocean Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Screenshot (Play mode, fully loaded)
![[ocean_jellyfish.jpg]]

## What it looks like
- bell dome built from VPerp radial streak particles (hemisphere shape), wavy tentacles from beams/trails trailing sideways; dark cube inside. Creature-silhouette-from-particles technique.
- particle bell, beam tentacles, squiggle motes, fog.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #1e2632 t0.2 x1; invisible anchors: 10
- Other: PointLight #0055ff B2 R30 x1
- Emitters (top recipes):
  - x4 · `10537588488` spiral galaxy swirl (bright arms) · LE 1 · B 1 · FC · size[0:1.099 1:0] · tr[0:1 1:0.497] · life 4 · rate 20 · spd 2.235 · rotSpd -360 · z 0.2 · locked · col 4e7dff
  - x4 · `10537588488` spiral galaxy swirl (bright arms) · LE 1 · B 1 · FC · size[0:1.099 1:0] · tr[0:1 1:0.497] · life 4 · rate 20 · spd 2.235 · rotSpd -360 · z 0.2 · locked · col 4e7dff
  - x4 · `10537588488` spiral galaxy swirl (bright arms) · LE 1 · B 1 · FC · size[0:1.099 1:0] · tr[0:1 1:0.497] · life 4 · rate 20 · spd 2.235 · rotSpd -360 · z 0.2 · locked · col 4e7dff
  - x3 · `10537588488` spiral galaxy swirl (bright arms) · LE 1 · B 1 · FC · size[0:1.099 1:0] · tr[0:1 1:0.497] · life 4 · rate 20 · spd 2.235 · rotSpd -360 · z 0.2 · locked · col 4e7dff
  - x3 · `10537588488` spiral galaxy swirl (bright arms) · LE 1 · B 1 · FC · size[0:1.099 1:0] · tr[0:1 1:0.497] · life 4 · rate 20 · spd 2.235 · rotSpd -360 · z 0.2 · locked · col 4e7dff
  - x3 · `10537588488` spiral galaxy swirl (bright arms) · LE 1 · B 1 · FC · size[0:1.099 1:0] · tr[0:1 1:0.497] · life 4 · rate 20 · spd 2.235 · rotSpd -360 · z 0.2 · locked · col 4e7dff
  - x2 · `13365068138` flipbook 8x8 tiny dim dots · LE 1 · B 10 · VPerp · flip Grid8x8/OneShot/1 · size[0:0 0.1:0.879 … 1:5.466] · tr[0:1 0.499:0.836 1:1] · life 5 · rate 40 · spd 0.039 · rot -180-180 · z 0.1 · locked · col 4e7dff
  - x2 · `13365068138` flipbook 8x8 tiny dim dots · LE 1 · B 10 · VPerp · flip Grid8x8/OneShot/1 · size[0:0 0.1:0.879 … 1:5.466] · tr[0:1 0.499:0.836 1:1] · life 5 · rate 40 · spd 0.039 · rot -180-180 · z 0.1 · locked · col 4e7dff
  - x2 · `13365068138` flipbook 8x8 tiny dim dots · LE 1 · B 10 · VPerp · flip Grid8x8/OneShot/1 · size[0:0 0.1:0.879 … 1:5.466] · tr[0:1 0.499:0.836 1:1] · life 5 · rate 40 · spd 0.039 · rot -180-180 · z 0.1 · locked · col 4e7dff
  - x2 · `13365068138` flipbook 8x8 tiny dim dots · LE 1 · B 10 · VPerp · flip Grid8x8/OneShot/1 · size[0:0 0.1:0.879 … 1:5.466] · tr[0:1 0.499:0.836 1:1] · life 5 · rate 40 · spd 0.039 · rot -180-180 · z 0.1 · locked · col 4e7dff
  - x2 · `13365068138` flipbook 8x8 tiny dim dots · LE 1 · B 10 · VPerp · flip Grid8x8/OneShot/1 · size[0:0 0.1:0.879 … 1:5.466] · tr[0:1 0.499:0.836 1:1] · life 5 · rate 40 · spd 0.039 · rot -180-180 · z 0.1 · locked · col 4e7dff
  - x2 · `13365068138` flipbook 8x8 tiny dim dots · LE 1 · B 10 · VPerp · flip Grid8x8/OneShot/1 · size[0:0 0.1:0.879 … 1:5.466] · tr[0:1 0.499:0.836 1:1] · life 5 · rate 40 · spd 0.039 · rot -180-180 · z 0.1 · locked · col 4e7dff
  - x1 · `10537588488` spiral galaxy swirl (bright arms) · LE 1 · B 1 · FC · size[0:1.099 1:0] · tr[0:1 1:0.486] · life 4 · rate 20 · spd 2.235 · rotSpd -360 · z 0.2 · locked · col 4e7dff
  - x1 · `10537588488` spiral galaxy swirl (bright arms) · LE 1 · B 1 · FC · size[0:1.099 1:0] · tr[0:1 1:0.486] · life 4 · rate 20 · spd 2.235 · rotSpd -360 · z 0.2 · locked · col 4e7dff
  - …16 more distinct recipes
- Beams:
  - x8 · `14191603094` vertical soft streaks (waterfall/light beam s… · LE 1 · B 1 · 3D · Stretch · len 6 · w 47.376/47.376 · curve -67.116/67.116 · seg 100 · tspd 0.2 · tr[0:1 0.494:0.738 1:1] · col 4e7dff
  - x8 · `14191603094` vertical soft streaks (waterfall/light beam s… · LE 1 · B 1 · 3D · Stretch · len 6 · w 47.376/47.376 · curve -67.116/67.116 · seg 100 · tspd -0.2 · tr[0:1 0.494:0.738 1:1] · col 4e7dff
  - x8 · `14191603094` vertical soft streaks (waterfall/light beam s… · LE 0 · B 0 · 3D · Stretch · len 6 · w 71.064/63.168 · curve -67.116/67.116 · seg 100 · tspd 0.2 · tr[0:1 0.099:0.847 … 1:1] · col 4e7dff · z -0.06
  - x8 · `14191603094` vertical soft streaks (waterfall/light beam s… · LE 0 · B 0 · 3D · Stretch · len 6 · w 71.064/63.168 · curve -67.116/67.116 · seg 100 · tspd -0.2 · tr[0:1 0.099:0.847 … 1:1] · col 4e7dff · z -0.06
  - x4 · `14191603094` vertical soft streaks (waterfall/light beam s… · LE 0 · B 0 · 3D · Stretch · len 10 · w 67.116/67.116 · curve -51.324/51.324 · seg 100 · tspd -0.2 · tr[0:1 0.099:0.874 … 1:1] · col 4e7dff · z -0.06
  - x4 · `14191603094` vertical soft streaks (waterfall/light beam s… · LE 0 · B 0 · 3D · Stretch · len 10 · w 67.116/67.116 · curve -51.324/51.324 · seg 100 · tspd 0.2 · tr[0:1 0.099:0.874 … 1:1] · col 4e7dff · z -0.06
  - x4 · `14191603094` vertical soft streaks (waterfall/light beam s… · LE 1 · B 7 · 3D · Stretch · len 10 · w 51.324/51.324 · curve -51.324/51.324 · seg 100 · tspd 0.2 · tr[0:1 0.513:0.891 1:1] · col 4e7dff
  - x4 · `14191603094` vertical soft streaks (waterfall/light beam s… · LE 1 · B 7 · 3D · Stretch · len 10 · w 51.324/51.324 · curve -51.324/51.324 · seg 100 · tspd -0.2 · tr[0:1 0.513:0.891 1:1] · col 4e7dff
  - …10 more distinct recipes
