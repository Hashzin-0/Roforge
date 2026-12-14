---
tags: [pro-block, map/cave]
map: cave
source: vfx test ReplicatedStorage.cave.geode
---
# geode (Cave)

Pro block from `ReplicatedStorage.cave.geode` in the vfx test place. (extents 40.004,36.002,36.005; 150 emitters, 62 beams, 0 trails)

Map catalog: [[Cave Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Screenshot (Play mode, fully loaded)
![[cave_geode.jpg]]

## What it looks like
- dark cube with blue neon edges, 8 crystal petals (wedge parts) around it, fog stacked in COLOR BANDS (teal top, orange middle, violet bottom) + tiny triangle shard motes; curved beam tendrils (feathered) at both ends of a flat disc.
- tri-colour banded fog, crystal petals.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Glass #9c2515 t0.5 x3, MeshPart Glass #1a389c t0.5 x3, MeshPart Glass #179c65 t0.5 x2, MeshPart Glass #53209c t0.5 x2, MeshPart Glass #279c15 t0.5 x2, MeshPart Glass #9c3719 t0.5 x2; invisible anchors: 7
- MeshParts: `112595161689481` x20, `10695004167` x1
- Other: SpotLight #1a809c B250 R6 x3; SpotLight #9c117e B250 R6 x3; SpotLight #9c773c B250 R6 x3; SpotLight #17369c B250 R6 x3; SpotLight #9c2419 B5000 R2.8 x3; SpotLight #11559c B5000 R2.8 x3; SpotLight #90979c B250 R10 x3; SpotLight #9c908c B250 R10 x3
- Emitters (top recipes):
  - x1 · `105542632319158` 4-point star flare with dark outline (stylize… · LE 1 · B 3 · VPerp · size[0:1 0.529:0.828 … 1:0] · tr[0:1 0.5:0 1:1] · life 1.5-2 · rate 7 · spd 0.05 · locked · col 9c0d09
  - x1 · `105542632319158` 4-point star flare with dark outline (stylize… · LE 1 · B 3 · VPerp · size[0:1 0.529:0.828 … 1:0] · tr[0:1 0.5:0 1:1] · life 1.5-2 · rate 7 · spd 0.05 · locked · col 9c0d09
  - x1 · `105542632319158` 4-point star flare with dark outline (stylize… · LE 1 · B 3 · VPerp · size[0:1 0.529:0.828 … 1:0] · tr[0:1 0.5:0 1:1] · life 1.5-2 · rate 7 · spd 0.05 · locked · spread 1,0 · col 9c0d09
  - x1 · `105542632319158` 4-point star flare with dark outline (stylize… · LE 1 · B 3 · VPerp · size[0:1 0.529:0.828 … 1:0] · tr[0:1 0.5:0 1:1] · life 1.5-2 · rate 7 · spd 0.05 · locked · col 9c0d09
  - x1 · `105542632319158` 4-point star flare with dark outline (stylize… · LE 1 · B 3 · VPerp · size[0:1 0.529:0.828 … 1:0] · tr[0:1 0.5:0 1:1] · life 1.5-2 · rate 7 · spd 0.05 · locked · col 9c0d09
  - x1 · `105542632319158` 4-point star flare with dark outline (stylize… · LE 1 · B 3 · VPerp · size[0:1 0.529:0.828 … 1:0] · tr[0:1 0.5:0 1:1] · life 1.5-2 · rate 7 · spd 0.05 · locked · spread 1,0 · col 9c0d09
  - x1 · `131410914029395` invisible/faint · LE -20 · B 750 · VPerp · flip Grid8x8/OneShot/24-32 · size[0:3.5 1:3.5] · tr[0:0 0.5:0 1:1] · life 2.5 · rate 1.25 · spd 0.01 · rot 180 · z 0.01 · locked · ts 0.8 · col 109c5b>7c9c11
  - x1 · `131410914029395` invisible/faint · LE -20 · B 750 · VPerp · flip Grid8x8/OneShot/24-32 · size[0:3.5 1:3.5] · tr[0:0 0.5:0 1:1] · life 2.5 · rate 1.25 · spd 0.02 · z 0.02 · locked · ts 0.8 · col 9c200a>9c751a
  - x1 · `105542632319158` 4-point star flare with dark outline (stylize… · LE 1 · B 3 · VPerp · size[0:1 0.529:0.828 … 1:0] · tr[0:1 0.5:0 1:1] · life 1.5-2 · rate 7 · spd 0.05 · locked · col 09139c
  - x1 · `105542632319158` 4-point star flare with dark outline (stylize… · LE 1 · B 3 · VPerp · size[0:1 0.529:0.828 … 1:0] · tr[0:1 0.5:0 1:1] · life 1.5-2 · rate 7 · spd 0.05 · locked · col 09139c
  - x1 · `105542632319158` 4-point star flare with dark outline (stylize… · LE 1 · B 3 · VPerp · size[0:1 0.529:0.828 … 1:0] · tr[0:1 0.5:0 1:1] · life 1.5-2 · rate 7 · spd 0.05 · locked · spread 1,0 · col 09139c
  - x1 · `105542632319158` 4-point star flare with dark outline (stylize… · LE 1 · B 3 · VPerp · size[0:1 0.529:0.828 … 1:0] · tr[0:1 0.5:0 1:1] · life 1.5-2 · rate 7 · spd 0.05 · locked · col 09139c
  - x1 · `105542632319158` 4-point star flare with dark outline (stylize… · LE 1 · B 3 · VPerp · size[0:1 0.529:0.828 … 1:0] · tr[0:1 0.5:0 1:1] · life 1.5-2 · rate 7 · spd 0.05 · locked · col 09139c
  - x1 · `105542632319158` 4-point star flare with dark outline (stylize… · LE 1 · B 3 · VPerp · size[0:1 0.529:0.828 … 1:0] · tr[0:1 0.5:0 1:1] · life 1.5-2 · rate 7 · spd 0.05 · locked · spread 1,0 · col 09139c
  - …136 more distinct recipes
- Beams:
  - x1 · `114556864641053` faint vertical ornamental strip · LE 1 · B 10 · face · Stretch · len 1 · w 4/4 · curve 0/0 · seg 10 · tspd 0.15 · tr[0:1 0.198:0 0.798:0 1:1] · col 079c25>9c110c · z 0.1
  - x1 · `102033975360642` soft vertical streaks (light rain/curtain bea… · LE 1 · B 25 · face · Stretch · len 1 · w 1/1 · curve 0/0 · seg 10 · tspd 0.2 · tr[0:1 0.198:0 0.798:0 1:1] · col 079c25>9c110c · z 0.1
  - x1 · `18454669652` vertical dotted sparkle chain (beam) · LE 1 · B 5 · face · Stretch · len 4 · w 1/1 · curve 0/0 · seg 10 · tspd 0.75 · tr[0:1 0.198:0 0.798:0 1:1] · col 079c25>9c110c · z 0.1
  - x1 · `18454669652` vertical dotted sparkle chain (beam) · LE 1 · B 5 · face · Stretch · len 4 · w 1/1 · curve 0/0 · seg 10 · tspd 0.75 · tr[0:1 0.198:0 0.798:0 1:1] · col 9c110c · z 0.1
  - x1 · `114556864641053` faint vertical ornamental strip · LE 1 · B 10 · face · Stretch · len 1 · w 4/4 · curve 0/0 · seg 10 · tspd 0.15 · tr[0:1 0.198:0 0.798:0 1:1] · col 9c110c · z 0.1
  - x1 · `102033975360642` soft vertical streaks (light rain/curtain bea… · LE 1 · B 25 · face · Stretch · len 1 · w 1/1 · curve 0/0 · seg 10 · tspd 0.2 · tr[0:1 0.198:0 0.798:0 1:1] · col 9c110c · z 0.1
  - x1 · `18454669652` vertical dotted sparkle chain (beam) · LE 1 · B 5 · face · Stretch · len 4 · w 1/1 · curve 0/0 · seg 10 · tspd 0.75 · tr[0:1 0.198:0 0.798:0 1:1] · col 9c110c>079c25 · z 0.1
  - x1 · `114556864641053` faint vertical ornamental strip · LE 1 · B 10 · face · Stretch · len 1 · w 4/4 · curve 0/0 · seg 10 · tspd 0.15 · tr[0:1 0.198:0 0.798:0 1:1] · col 9c110c>079c25 · z 0.1
  - …54 more distinct recipes
