---
tags: [pro-block, map/glitch]
map: glitch
source: vfx test ReplicatedStorage.glitch.cyberspace
---
# cyberspace (Glitch)

Pro block from `ReplicatedStorage.glitch.cyberspace` in the vfx test place. (extents 167.308,145,167.308; 124 emitters, 86 beams, 8 trails)

Map catalog: [[Glitch Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Screenshot (Play mode, fully loaded)
![[glitch_cyberspace.jpg]]

## What it looks like
- wireframe grid cube inside big blue fog cloud (FC fog, bright), vertical light streaks.
- wire cube, blue accretion disc of VPerp fog, data bits, light columns.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart ForceField #4e69ff t0.1 x1, MeshPart ForceField #4e69ff t0.6 x1, MeshPart ForceField #4e69ff t0.3 x1; invisible anchors: 14
- MeshParts: `129481243737806` x3
- Other: Sound `1202657035` vol0.6 loop=False x1
- Emitters (top recipes):
  - x4 · `16056965573` flipbook 4x4 tiny dots · LE 1 · B 25 · VPerp · flip Grid4x4/OneShot/1 · size[0:2.353 1:2.353] · tr[0:1 0.502:0.075~0.075 1:1] · life 0.5 · rate 20 · spd 0.005 · rot -180-180 · locked · spread 180,180 · col 4e69ff
  - x4 · `15691415178` scattered squiggle scratches · LE 1 · B 5 · VPerp · flip Grid4x4/OneShot/1 · size[0:2.823 1:2.823] · tr[0:1 0.502:0.075~0.075 1:1] · life 0.5 · rate 20 · spd 0.005 · rot -180-180 · locked · spread 180,180 · col 4e69ff
  - x4 · `13762974205` flipbook 4x4 small comet/spark smears · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/1 · size[0:1.882 1:0] · tr[0:1 0.115:0 … 1:1] · life 2-3 · rate 20 · spd 0.005 · rot -180-180 · locked · spread 180,180 · col 4e69ff
  - x4 · `16878181512` small bright dot glow · LE 1 · B 8 · FC · size[0:1.882~0.885 1:0] · tr[0:0 1:0] · life 0.4-0.7 · rate 20 · spd 14.117 · rotSpd -360-360 · rot -180-180 · spread 180,180 · col 4e69ff
  - x1 · `104123573384505` dark noisy cloud · LE 0.2 · B 0.2 · FC · size[0:41.827 1:41.827] · tr[0:1 0.495:0.866 1:1] · life 3-6 · rate 6 · spd 2.788-5.577 · rot -180-180 · z -8 · col 4e69ff · Disc/Volume/Outward
  - x1 · `12656840930` flipbook 4x4 smoke puff swirl (white) · LE 0 · B 1 · FC · flip Grid4x4/OneShot/1 · size[0:30.983 1:30.983] · tr[0:1 0.498:0.909 1:1] · life 3-6 · rate 6 · spd 2.788-5.577 · rot -360-360 · z -9 · col 060915 · Disc/Volume/Outward
  - x1 · `12656840930` flipbook 4x4 smoke puff swirl (white) · LE 1 · B 1 · FC · flip Grid4x4/OneShot/1 · size[0:27.885 1:27.885] · tr[0:1 0.487:0.872 1:1] · life 3-6 · rate 6 · spd 2.788-5.577 · rot -180-180 · z -8 · col 4e69ff · Disc/Volume/Outward
  - x1 · `13927257008` flipbook 4x4 dark swirl blots · LE 1 · B 0.2 · FC · flip Grid4x4/OneShot/0.216/rand · size[0:55.769 1:55.769] · tr[0:1 0.505:0.915 1:1] · life 1-3 · rate 5 · spd 1.859-3.098 · rot -180-180 · z -8 · locked · spread 7,7 · col 4e69ff · Disc/Volume/Outward
  - x1 · `15011474319` faint glitch bars · LE 1 · B 0.3 · FC · flip Grid4x4/OneShot/0.216/rand · size[0:44.615 1:44.615] · tr[0:1 0.518:0.72 1:1] · life 1-3 · rate 15 · spd 1.859-3.718 · rot -180-180 · z -9 · locked · spread 7,7 · col 4e69ff · Disc/Volume/Outward
  - x1 · `104123573384505` dark noisy cloud · LE 1 · B 0.2 · FC · size[0:41.827 1:41.827] · tr[0:1 0.52:0.671 1:1] · life 3-6 · rate 6 · spd 2.788-5.577 · rot -180-180 · z -8 · col 4e69ff · Disc/Volume/Outward
  - x1 · `13927257008` flipbook 4x4 dark swirl blots · LE 0 · B 1 · FC · flip Grid4x4/OneShot/0.216/rand · size[0:30.983 1:30.983] · tr[0:1 0.493:0.866 1:1] · life 1-3 · rate 15 · spd 0.62-1.239 · rot -180-180 · z -9 · locked · spread 7,7 · col 080b1a · Disc/Volume/Outward
  - x1 · `12363817944` vertical soft ellipse needle · LE 1 · B 0.5 · VPar · size[0:68.162 1:68.162] · tr[0:1 0.5:0.913~0.087 1:1] · life 5-10 · rate 10 · spd 2.788-5.577 · rot 90 · z -3.555 · col 4e69ff · Disc/Volume/Outward
  - x1 · `14050526759` flipbook 2x2 big fluffy smoke clouds · LE 0.7 · B 0.05 · FC · flip Grid2x2/Loop/0/rand · size[0:41.827 1:41.827] · tr[0:1 0.498:0.756 1:1] · life 5-10 · rate 10 · spd 0.002 · rot -180-180 · z -8 · locked · col 4e69ff · Disc/Volume/Inward
  - x1 · `18450717315` thin diamond outline · LE 1 · B 50 · FC · size[0:3.098 1:3.098] · tr[0:1 0.499:0.381~0.213 1:1] · life 0.5-1 · rate 15 · spd -0.062-0.062 · z 3.5 · col 4e69ff · Sphere/Volume/Outward
  - …98 more distinct recipes
- Beams:
  - x12 · `15811402156` soft vertical light streak (beam) · LE 1 · B 12 · face · Stretch · len 1 · w 0.929/0.929 · curve 0/0 · seg 5 · tspd 1 · tr[0:1 0.01:0 0.989:0 1:1] · col 4e69ff
  - x12 · `15811402156` soft vertical light streak (beam) · LE 1 · B 5 · face · Stretch · len 1 · w 0.929/0.929 · curve 0/0 · seg 5 · tspd 1 · tr[0:1 0.1:0 0.901:0 1:1] · col 4e69ff
  - x12 · `14050898403` twisting ribbon strands grey (beam) · LE 0 · B 1 · face · Stretch · len 0.1 · w 0.929/0.929 · curve 0/0 · seg 5 · tspd 1 · tr[0:1 0.1:0 0.901:0 1:1] · col 070a18
  - x12 · `17635258784` thin HUD bracket lines (tech frame lines) · LE 0 · B 1 · face · Stretch · len 0.1 · w 0.651/0.651 · curve 0/0 · seg 5 · tspd 1 · tr[0:1 0.1:0 0.901:0 1:1] · col 070a18
  - x12 · `123310848` 2x2 grid outline squares (window frame) · LE 1 · B 5 · face · Stretch · len 1 · w 0.558/0.558 · curve 0/0 · seg 5 · tspd 1 · tr[0:1 0.1:0 0.901:0 1:1] · col 4a6bff
  - x12 · `17280363388` chromatic 4-point star (RGB fringes) · LE 1 · B 6 · face · Stretch · len 0.4 · w 0.929/0.929 · curve 0/0 · seg 5 · tspd 1 · tr[0:1 0.1:0 0.901:0 1:1] · col 4a6bff
  - x12 · `129213416522992` chromatic thin ring (rainbow-edge circle) · LE 1 · B 25 · face · Stretch · len 0.1 · w 0.929/0.929 · curve 0/0 · seg 5 · tspd 1 · tr[0:1 0.1:0 0.901:0 1:1] · col 4a6bff
  - x1 · `11624551967` thick lightning bolt strip bright core · LE 1 · B 8.49 · face · Stretch · len 4.5 · w 1.239/0 · curve 0/0 · seg 100 · tspd 2 · tr[0:1 0.363:0.06 1:0] · col 4f6cff
  - …1 more distinct recipes
- Trails:
  - x4 · `13712010449` flame/energy streak beam strip, multiple flic… · LE 1 · B 1 · life 1 · width[0:1.394 0.041:1.391 … 1:0.013] · tr[0:1 0.008:0 0.969:0 1:1] · face · col 4e69ff
  - x4 · `12781806168` lightning bolt with soft outer glow, winding · LE 1 · B 1 · life 1 · width[0:1.394 0.041:1.391 … 1:0.013] · tr[0:1 0.008:0 0.969:0 1:1] · face · col 4e69ff
