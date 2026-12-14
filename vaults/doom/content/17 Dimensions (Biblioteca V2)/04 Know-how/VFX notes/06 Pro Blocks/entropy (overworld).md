---
tags: [pro-block, map/overworld]
map: overworld
source: vfx test ReplicatedStorage.overworld.entropy
---
# entropy (Overworld)

Pro block from `ReplicatedStorage.overworld.entropy` in the vfx test place. (extents 10,10,10; 53 emitters, 64 beams, 4 trails)

Map catalog: [[Overworld Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Screenshot (Play mode, fully loaded)
![[overworld_entropy.jpg]]

## What it looks like
- green SMOKE-FILLED cube (flipbook smoke LockedToPart on faces, dark+light), glowing edge beams, crown of curved electric blade beams above and petal blades below, root lightning, flat green shard debris floating, rune glyph particles, dense green haze with dark wisps. VERY polished.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #111111 t0 x1; invisible anchors: 0
- Emitters (top recipes):
  - x8 · `12364141355` stacked triangles (triforce stack, solid whit… · LE 1 · B 1 · FC · size[0:0.5 1:0] · tr[0:1 0.104:0 1:1] · life 3 · rate 20 · spd 2 · rotSpd 100 · z 1 · locked · col 1aff00>00fff7
  - x8 · `12364141355` stacked triangles (triforce stack, solid whit… · LE 1 · B 1 · FC · size[0:0.5 1:0] · tr[0:1 0.104:0 1:1] · life 3 · rate 20 · spd 2 · rotSpd 100 · z 1 · locked · col 1aff00>00fff7
  - x8 · `12364141355` stacked triangles (triforce stack, solid whit… · LE 1 · B 1 · FC · size[0:0.5 1:0] · tr[0:1 0.104:0 1:1] · life 3 · rate 20 · spd 2 · rotSpd 100 · z 1 · locked · col 1aff00>00fff7
  - x2 · `867619398` big soft white orb · LE 1 · B 1 · FC · size[0:1.5~0.75 1:0] · tr[0:1 0.095:0.875 0.503:0.844 1:1] · life 2 · rate 30 · spd 10 · z 1 · drag 14 · spread -360,360 · col 78ff47>2afff8
  - x1 · `7216851225` fluffy snow/cloud puff · LE 1 · B 1 · VPerp · size[0:2.438~0.5 1:0] · tr[0:1 0.497:0.8 1:1] · life 5 · rate 20 · spd 0.005 · rot -360-360 · locked · col 78ff47>2afff8
  - x1 · `12656840930` flipbook 4x4 smoke puff swirl (white) · LE 1 · B 10 · VPerp · flip Grid4x4/Loop/10 · size[0:2.438~0.5 1:0] · tr[0:1 0.497:0.8 1:1] · life 5 · rate 20 · spd 0.005 · rot -360-360 · locked · col 78ff47>2afff8
  - x1 · `12656840930` flipbook 4x4 smoke puff swirl (white) · LE 1 · B 10 · VPerp · flip Grid4x4/Loop/10 · size[0:2.438~0.5 1:0] · tr[0:1 0.497:0.8 1:1] · life 5 · rate 20 · spd 0.005 · rot -360-360 · locked · col 78ff47>2afff8
  - x1 · `12656840930` flipbook 4x4 smoke puff swirl (white) · LE 1 · B 10 · VPerp · flip Grid4x4/Loop/10 · size[0:2.438~0.5 1:0] · tr[0:1 0.497:0.8 1:1] · life 5 · rate 20 · spd 0.005 · rot -360-360 · locked · col 78ff47>2afff8
  - x1 · `12656840930` flipbook 4x4 smoke puff swirl (white) · LE 1 · B 10 · VPerp · flip Grid4x4/Loop/10 · size[0:2.438~0.5 1:0] · tr[0:1 0.497:0.8 1:1] · life 5 · rate 20 · spd 0.005 · rot -360-360 · locked · col 78ff47>2afff8
  - x1 · `12656840930` flipbook 4x4 smoke puff swirl (white) · LE 1 · B 10 · VPerp · flip Grid4x4/Loop/10 · size[0:2.438~0.5 1:0] · tr[0:1 0.497:0.8 1:1] · life 5 · rate 20 · spd 0.005 · rot -360-360 · locked · col 78ff47>2afff8
  - x1 · `12656840930` flipbook 4x4 smoke puff swirl (white) · LE 1 · B 10 · VPerp · flip Grid4x4/Loop/10 · size[0:2.438~0.5 1:0] · tr[0:1 0.497:0.8 1:1] · life 5 · rate 20 · spd 0.005 · rot -360-360 · locked · col 78ff47>2afff8
  - x1 · `14735002879` single tiny dot off-center (maybe spark) · LE 1 · B 10 · FC · size[0:4~0.375 1:4~0.313] · tr[0:1 0.295:1 0.498:0.506 1:1] · life 1.5 · rate 50 · spd 100-300 · rotSpd -200-200 · rot -360-360 · z 1 · locked · drag 20 · acc 0,400,0 · spread 360,360 · col 3eff1c>4fffb6
  - x1 · `14735002879` single tiny dot off-center (maybe spark) · LE 0 · B 0 · FC · size[0:4~0.375 1:4~0.313] · tr[0:1 0.295:1 0.498:0.506 1:1] · life 1.5 · rate 50 · spd 100-300 · rotSpd -200-200 · rot -360-360 · z 1 · locked · drag 20 · acc 0,400,0 · spread 360,360 · col 65ff3a
  - x1 · `14590086212` 4-point star flare, long thin rays · LE 1 · B 1 · FC · size[0:1.875~0.4 1:0.4~0.4] · tr[0:1 0.299:1 0.494:0 1:1] · life 1.5 · rate 50 · spd 100-300 · rot -360-360 · z 1 · locked · squash[0:-3 1:-3] · drag 20 · acc 0,400,0 · spread 360,360 · col 3eff1c>4fffb6
  - …17 more distinct recipes
- Beams:
  - x16 · `12788868051` flowing wispy sheets (heat haze, like 509) · LE 1 · B 10 · 3D · Stretch · len 1 · w 0/3 · curve 0/-2 · seg 100 · tspd 1 · tr[0:0.5 1:0.5] · col 29ff66
  - x16 · `446111271` lightning bolt beam strip (jagged vertical) · LE 1 · B 10 · 3D · Stretch · len 1 · w 1/4 · curve 0/-2 · seg 100 · tspd 1 · tr[0:0.5 1:0.5] · col 29ff66
  - x16 · `12788868051` flowing wispy sheets (heat haze, like 509) · LE 1 · B 10 · 3D · Stretch · len 1 · w 3/0 · curve 0/3 · seg 100 · tspd 1 · tr[0:0.5 1:0.5] · col 29ff66
  - x16 · `446111271` lightning bolt beam strip (jagged vertical) · LE 1 · B 10 · 3D · Stretch · len 1 · w 4/0 · curve 0/3 · seg 100 · tspd 1 · tr[0:0.5 1:0.5] · col 29ff66
- Trails:
  - x2 · `12111991408` on black: vertical wispy light strands (soft … · LE 1 · B 1 · life 2 · width[0:1 1:0] · tr[0:1 0.101:0 … 1:1] · face · col 4bff23>00ffff
  - x2 · `None` ? · LE 1 · B 10 · life 2 · width[0:1 1:0] · tr[0:1 0.101:0 … 1:1] · face · col 4bff23>00ffff
