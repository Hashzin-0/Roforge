---
tags: [pro-block, map/cave]
map: cave
source: vfx test ReplicatedStorage.cave.caverna
---
# caverna (Cave)

Pro block from `ReplicatedStorage.cave.caverna` in the vfx test place. (extents 129.354,141.252,105.112; 139 emitters, 629 beams, 0 trails)

Map catalog: [[Cave Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

> [!tip] Tier reference
> This is the user's matching pro block for **Tier 5 (1/30M-1/99M)**. See [[Tier Style Guide#Tier 5]] and [[Rarity Tiers and Size]].

## Screenshot (Play mode, fully loaded)
![[cave_caverna.jpg]]

## What it looks like
- floating rocks, colourful crystals, beam flower sigils, prism wire cube, rainbow orbit ribbons, confetti, ground rings.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Slate #6d7e83 t0 x55, Part WoodPlanks #ae7986 t0 x7, Part WoodPlanks #cf8f9f t0 x4, Part ForceField #9ea5ae t0 x1, Part Neon #ae7986 t0 x1; invisible anchors: 66
- MeshParts: `16711902163` x49
- Other: PointLight #748aff B2 R7 x1; PointLight #ff32d3 B2 R7 x1; PointLight #ff6099 B2 R7 x1; PointLight #d4ff5b B2 R7 x1; PointLight #66ffe8 B2 R7 x1; PointLight #ff9081 B2 R7 x1; PointLight #af97ff B2 R7 x1; PointLight #ffecfb B2 R22 x1
- Emitters (top recipes):
  - x2 · `75542841051997` 4-point star flare thin · LE 1 · B 12 · FC · size[0:9.16 1:0] · tr[0:1 0.299:0 1:0] · life 0.502 · rate 0.67 · spd 0 · rotSpd -239.242 · z 1.1 · col ffecfb
  - x2 · `75542841051997` 4-point star flare thin · LE 1 · B 12 · FC · size[0:9.16 1:0] · tr[0:1 0.299:0 1:0] · life 0.502 · rate 0.997 · spd 0 · rotSpd -239.242 · z 1.1 · col ffecfb
  - x1 · `138340322744613` on black: soft point glow · LE 1 · B 1 · FC · size[0:14.307 1:0] · tr[0:1 0.507:0 1:1] · life 1 · rate 4 · spd 0 · col 5574e5
  - x1 · `138340322744613` on black: soft point glow · LE 1 · B 1 · FC · size[0:14.307 1:0] · tr[0:1 0.507:0 1:1] · life 1 · rate 4 · spd 0 · col ff4bd9
  - x1 · `138340322744613` on black: soft point glow · LE 1 · B 1 · FC · size[0:14.307 1:0] · tr[0:1 0.507:0 1:1] · life 1 · rate 4 · spd 0 · col e55597
  - x1 · `138340322744613` on black: soft point glow · LE 1 · B 1 · FC · size[0:14.307 1:0] · tr[0:1 0.507:0 1:1] · life 1 · rate 4 · spd 0 · col d1e555
  - x1 · `138340322744613` on black: soft point glow · LE 1 · B 1 · FC · size[0:14.307 1:0] · tr[0:1 0.507:0 1:1] · life 1 · rate 4 · spd 0 · col 55e5bf
  - x1 · `138340322744613` on black: soft point glow · LE 1 · B 1 · FC · size[0:14.307 1:0] · tr[0:1 0.507:0 1:1] · life 1 · rate 4 · spd 0 · col e57a55
  - x1 · `138340322744613` on black: soft point glow · LE 1 · B 1 · FC · size[0:14.307 1:0] · tr[0:1 0.507:0 1:1] · life 1 · rate 4 · spd 0 · col 6455e5
  - x1 · `124284659328694` faint tiny specks grid · LE 1 · B 12 · VPerp · flip Grid4x4/OneShot/0.25 · size[0:0 1:30.72] · tr[0:0 1:1] · life 4 · rate 5 · spd 0.001 · rot -360-360 · spread 360,360 · col ffecfb
  - x1 · `106880439890999` dark curly smoke cluster · LE 1 · B 0.06 · VPerp · size[0:0 1:54.704] · tr[0:0 1:1] · life 4 · rate 5 · spd 0.001 · rot -360-360 · spread 360,360 · col ffecfb
  - x1 · `130349753568504` chromatic prism fan (rainbow reflections, top… · LE 1 · B 0.06 · VPerp · size[0:0 1:54.704] · tr[0:0 1:1] · life 4 · rate 5 · spd 0.001 · rot -360-360 · spread 360,360 · col ffecfb
  - x1 · `106880439890999` dark curly smoke cluster · LE 0 · B 0.06 · VPerp · size[0:0 1:54.704] · tr[0:0.512 1:1] · life 4 · rate 5 · spd 0.001 · rot -360-360 · z -3.3 · spread 360,360 · col ffecfb
  - x1 · `86675933909444` on black: chromatic anamorphic flare (blue/or… · LE 1 · B 0.1 · FC · size[0:0 1:61.441] · tr[0:0.875 1:1] · life 4 · rate 5 · spd 0.002 · z -4 · squash[0:1.163 1:-1.987] · col ffecfb
  - …123 more distinct recipes
- Beams:
  - x16 · `117603286277337` on black: glitter strands vertical (beam, lik… · LE 1 · B 4 · face · Stretch · len 2 · w 0/0.386 · curve 0/0 · seg 10 · tspd 1 · tr[0:0 0.49:0 0.661:1 1:1] · col ff44ab
  - x16 · `117603286277337` on black: glitter strands vertical (beam, lik… · LE 1 · B 4 · face · Stretch · len 2 · w 0.386/0 · curve 0/0 · seg 10 · tspd 1 · tr[0:1 0.495:1 0.59:0 1:0] · col ff44ab
  - x16 · `117603286277337` on black: glitter strands vertical (beam, lik… · LE 1 · B 4 · face · Stretch · len 2 · w 0/0.517 · curve 0/0 · seg 10 · tspd 1 · tr[0:0 0.49:0 0.661:1 1:1] · col 6ea3ff
  - x16 · `117603286277337` on black: glitter strands vertical (beam, lik… · LE 1 · B 4 · face · Stretch · len 2 · w 0.517/0 · curve 0/0 · seg 10 · tspd 1 · tr[0:1 0.495:1 0.59:0 1:0] · col 6ea3ff
  - x16 · `117603286277337` on black: glitter strands vertical (beam, lik… · LE 1 · B 4 · face · Stretch · len 2 · w 0/0.679 · curve 0/0 · seg 10 · tspd 1 · tr[0:0 0.49:0 0.661:1 1:1] · col 7378ff
  - x16 · `117603286277337` on black: glitter strands vertical (beam, lik… · LE 1 · B 4 · face · Stretch · len 2 · w 0.679/0 · curve 0/0 · seg 10 · tspd 1 · tr[0:1 0.495:1 0.59:0 1:0] · col 7378ff
  - x16 · `117603286277337` on black: glitter strands vertical (beam, lik… · LE 1 · B 4 · face · Stretch · len 2 · w 0/0.347 · curve 0/0 · seg 10 · tspd 1 · tr[0:0 0.49:0 0.661:1 1:1] · col 9b8cff
  - x16 · `117603286277337` on black: glitter strands vertical (beam, lik… · LE 1 · B 4 · face · Stretch · len 2 · w 0.347/0 · curve 0/0 · seg 10 · tspd 1 · tr[0:1 0.495:1 0.59:0 1:0] · col 9b8cff
  - …84 more distinct recipes
