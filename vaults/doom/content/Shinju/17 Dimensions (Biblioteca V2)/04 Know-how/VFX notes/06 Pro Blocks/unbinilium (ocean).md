---
tags: [pro-block, map/ocean]
map: ocean
source: vfx test ReplicatedStorage.ocean.unbinilium
---
# unbinilium (Ocean)

Pro block from `ReplicatedStorage.ocean.unbinilium` in the vfx test place. (extents 90.006,90.003,90.007; 134 emitters, 96 beams, 6 trails)

Map catalog: [[Ocean Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

> [!tip] Tier reference
> This is the user's matching pro block for **Tier 4 (1/10M-1/30M)**. See [[Tier Style Guide#Tier 4]] and [[Rarity Tiers and Size]].

## Screenshot (Play mode, fully loaded)
![[ocean_unbinilium.jpg]]

## What it looks like
- sphere of ~12 small neon-outlined cubes with star glyphs orbiting a sparkling core; radial cyan dash particles (VPar streaks) + many thin wispy spherical ring beams; soft blue haze. (close to user's 10M-30M "blue cosmic" reference style)
- sphere of star cubes, orbit ribbon beams, dash streaks, blue.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Neon #6c68a5 t0 x12, MeshPart Neon #5ba1c0 t0.1 x12, MeshPart Neon #5ba1c0 t0.5 x12, MeshPart Neon #5ba1c0 t0.8 x12, MeshPart Neon #5ba1c0 t0.93 x12, Part Glass #12bcff t0.5 x12; invisible anchors: 79
- MeshParts: `12812752267` x20, `4886514859` x5
- Other: PointLight #5b9dff B4.7 R10 x12; PointLight #65c5ff B1 R33 x1; Sound `18636193848` vol0.5 loop=False x1; PointLight #56bfff B0 R0 x1
- Emitters (top recipes):
  - x24 · `90779291713897` thin hexagon outline · LE 1 · B 20 · VPerp · size[0:0.533 1:0.29] · tr[0:1 0.501:0 1:1] · life 3 · rate 1 · spd 0.016-0.033 · rotSpd -90-90 · z 1 · locked · spread 180,180 · col 126aff
  - x24 · `14124153904` very soft round glow, low contrast · LE 1 · B 60 · FC · size[0:0.194 1:0.327] · tr[0:1 0.501:0 1:1] · life 1.5 · rate 1 · spd 0.016-0.033 · rotSpd -90-90 · z 1 · locked · spread 180,180 · col 3c9fff
  - x6 · `90779291713897` thin hexagon outline · LE 1 · B 0.002 · VPerp · size[0:9.683~1.888 1:7.988~1.356] · tr[0:1 0.501:0 1:1] · life 4-6 · rate 4 · spd 0.016-0.033 · rotSpd -20-20 · rot -180-180 · locked · spread 180,180 · col 32abff
  - x6 · `78348753856683` small 4-point sparkle star · LE 1 · B 3 · VPerp · size[0:5.18~1.888 1:3.679~1.356] · tr[0:1 0.501:0 1:1] · life 4-6 · rate 1 · spd 0.016-0.033 · rotSpd -1-1 · locked · spread 180,180 · col 1174ff
  - x3 · `125552156591532` soft blotchy fog cloud · LE 1 · B 0.08 · FC · size[0:2.505~0.763 1:3.014~0.799] · tr[0:1 0.5:0 1:1] · life 4-6 · rate 4 · spd 0.245-0.614 · rotSpd -10-10 · rot -180-180 · z 3 · locked · col 62bfff · Sphere/Volume/Outward
  - x3 · `98972505760150` sparkle speck cluster dense · LE 1 · B 0.025 · FC · size[0:2.505~0.763 1:3.014~0.799] · tr[0:1 0.5:0 1:1] · life 4-6 · rate 4 · spd 0.245-0.614 · rotSpd -10-10 · rot -180-180 · locked · col 40bdff · Sphere/Volume/Outward
  - x2 · `125552156591532` soft blotchy fog cloud · LE 1 · B 0.08 · FC · size[0:3.809~0.678 1:4.099~0.71] · tr[0:1 0.5:0 1:1] · life 4-6 · rate 4 · spd 0.218-0.545 · rotSpd -10-10 · rot -180-180 · z 3 · locked · col 62bfff · Sphere/Volume/Outward
  - x2 · `98972505760150` sparkle speck cluster dense · LE 1 · B 0.025 · FC · size[0:3.809~0.678 1:4.099~0.71] · tr[0:1 0.5:0 1:1] · life 4-6 · rate 4 · spd 0.218-0.545 · rotSpd -10-10 · rot -180-180 · locked · col 40bdff · Sphere/Volume/Outward
  - x2 · `111929153399942` very faint tiny speck stars · LE 1 · B 40 · FC · size[0:2.292~0.678 0.817:2.582~0.705 … 1:0.904~0.71] · tr[0:1 0.5:0 1:1] · life 4-6 · rate 3 · spd 0.218-0.545 · rotSpd -5-5 · rot -180-180 · z 3 · locked · col 53ccff · Sphere/Volume/Outward
  - x2 · `125552156591532` soft blotchy fog cloud · LE 1 · B 0.08 · FC · size[0:1.561~0.763 1:2.433~0.799] · tr[0:1 0.5:0 1:1] · life 4-6 · rate 4 · spd 0.245-0.614 · rotSpd -10-10 · rot -180-180 · z 3 · locked · col 62bfff · Sphere/Volume/Outward
  - x2 · `98972505760150` sparkle speck cluster dense · LE 1 · B 0.025 · FC · size[0:1.271~0.763 1:2.215~0.799] · tr[0:1 0.5:0 1:1] · life 4-6 · rate 4 · spd 0.245-0.614 · rotSpd -10-10 · rot -180-180 · locked · col 40bdff · Sphere/Volume/Outward
  - x2 · `125552156591532` soft blotchy fog cloud · LE 1 · B 0.08 · FC · size[0:3.264~0.581 1:3.513~0.609] · tr[0:1 0.5:0 1:1] · life 4-6 · rate 4 · spd 0.187-0.468 · rotSpd -10-10 · rot -180-180 · z 3 · locked · col 62bfff · Sphere/Volume/Outward
  - x2 · `98972505760150` sparkle speck cluster dense · LE 1 · B 0.025 · FC · size[0:3.264~0.581 1:3.513~0.609] · tr[0:1 0.5:0 1:1] · life 4-6 · rate 4 · spd 0.187-0.468 · rotSpd -10-10 · rot -180-180 · locked · col 40bdff · Sphere/Volume/Outward
  - x2 · `111929153399942` very faint tiny speck stars · LE 1 · B 40 · FC · size[0:1.964~0.581 0.817:2.213~0.605 … 1:0.775~0.609] · tr[0:1 0.5:0 1:1] · life 4-6 · rate 3 · spd 0.187-0.468 · rotSpd -5-5 · rot -180-180 · z 3 · locked · col 53ccff · Sphere/Volume/Outward
  - …52 more distinct recipes
- Beams:
  - x24 · `114227609287213` glowing square outline (neon frame) · LE 1 · B 6 · 3D · Stretch · len 0.1 · w 0.818/0.818 · curve 0/0 · seg 25 · tspd 0.2 · tr[0:1 0.1:0 0.9:0 1:1] · col 196eff
  - x24 · `13273852131` dark square with glow outline (pixel inverse) · LE 0.9 · B 6 · 3D · Stretch · len 0.1 · w 0.818/0.818 · curve 0/0 · seg 25 · tspd 0.3 · tr[0:1 0.1:0 0.9:0 1:1] · col 196eff · z 0.1
  - x24 · `111983827344492` on black: ornate symmetric filigree tile (kal… · LE 1 · B 0.25 · 3D · Stretch · len 0.5 · w 9.818/0 · curve 0/0 · seg 25 · tspd 0.05 · tr[0:0.808 0.099:0.251 0.897:0.249 1:0.773] · col 3e9dff
  - x24 · `98117279975189` dotted grid with corner brackets (HUD) · LE 1 · B 4 · 3D · Stretch · len 0.1 · w 9.818/0 · curve 0/0 · seg 25 · tspd 0.03 · tr[0:0.808 0.099:0.251 0.897:0.249 1:0.773] · col 3e9dff
- Trails:
  - x6 · `None` ? · LE 1 · B 5 · life 18 · width[0:0.187 1:0] · tr[0:0 1:1] · face · col 2c7aff>00232b
