---
tags: [pro-block, map/ocean]
map: ocean
source: vfx test ReplicatedStorage.ocean.whirlpool
---
# whirlpool (Ocean)

Pro block from `ReplicatedStorage.ocean.whirlpool` in the vfx test place. (extents 8.476,8.898,8.898; 63 emitters, 40 beams, 0 trails)

Map catalog: [[Ocean Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

> [!tip] Tier reference
> This is the user's matching pro block for **Tier 4 (1/10M-1/30M)**. See [[Tier Style Guide#Tier 4]] and [[Rarity Tiers and Size]].

## Screenshot (Play mode, fully loaded)
![[ocean_whirlpool.jpg]]

## What it looks like
- dark nebula core; stacked fast-spinning VPerp swirl rings forming a tornado, a spiral disc, radial streaks and bokeh motes, blue.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Sand #111111 t0 x1; invisible anchors: 1
- Emitters (top recipes):
  - x1 · `7185003058` bubble sphere (translucent circle with rim) · LE 1 · B 1 · VPerp · size[0:0 1:21.835] · tr[0:0 1:1] · life 0.3-0.5 · rate 20 · spd 0.012 · rotSpd 600-800 · rot -360-360 · locked · squash[0:0.1 1:0.1] · spread 5,5 · col 3a89ff
  - x1 · `10558425570` thin crescent arc · LE 1 · B 3 · VPerp · size[0:0 1:21.835] · tr[0:0 1:1] · life 0.3-0.5 · rate 50 · spd 0.012 · rotSpd 600-800 · rot -360-360 · locked · squash[0:0.2 0.1:0.2 … 1:0.2] · spread 5,5 · col 3a89ff
  - x1 · `13542725208` on black: tiny curved streak (droplet glint) · LE 1 · B 5 · VPerp · size[0:0 1:29.04] · tr[0:0 1:1] · life 1 · rate 20 · spd 0.012 · rotSpd 600-800 · rot -360-360 · locked · spread 5,5 · col 3a89ff
  - x1 · `13712006632` crescent arc (bottom arc glow) · LE 1 · B 5 · VPerp · size[0:0 1:29.04] · tr[0:0 1:1] · life 1 · rate 20 · spd 0.012 · rotSpd 600-800 · rot -360-360 · locked · spread 5,5 · col 3a89ff
  - x1 · `12302665387` noisy speckle cloud (dense dust/sparkle clust… · LE 1 · B 5 · VPerp · size[0:0 1:36.196] · tr[0:0.481 1:1] · life 1 · rate 20 · spd 0.012 · rotSpd 200-500 · rot -360-360 · locked · spread 10,10 · col 3a89ff
  - x1 · `12386363554` sparse star specks · LE 1 · B 12 · VPerp · size[0:0 1:36.196] · tr[0:0.481 1:1] · life 1 · rate 20 · spd 0.012 · rotSpd 200-500 · rot -360-360 · locked · spread 10,10 · col 3a89ff
  - x1 · `12683695494` flipbook 8x8 small comet sparks · LE 1 · B 0.5 · FC · flip Grid8x8/Loop/40/rand · size[0:0 1:18.437] · tr[0:0.5 1:1] · life 2 · rate 50 · spd 48.436-96.871 · rot -360-360 · locked · drag 5 · spread 180,5 · col 3a89ff
  - x1 · `12222002958` soft dot glow off-center top-left (small orb) · LE 1 · B 2 · FC · size[0:0 0.1:0.593~0.593 … 1:0] · tr[0:0 1:0] · life 0.5-1 · rate 80 · spd 48.436-121.089 · rotSpd -200-200 · rot -360-360 · locked · drag 5 · spread 180,10 · col 3a89ff
  - x1 · `15224581305` vertical diamond needle glint · LE 1 · B 5 · VPerp · size[0:2.422~1.453 0.1:2.422~1.453 … 1:2.422~1.453] · tr[0:1 0.197:1 … 1:1] · life 2-3 · rate 30 · spd 36.327-96.871 · rot 90 · locked · squash[0:1 1:1] · drag 5 · spread 180,10 · col 3a89ff
  - x1 · `3052949762` horizontal thin flare line with soft glow (an… · LE 1 · B 5 · VPerp · size[0:4.844~2.422 0.1:4.844~2.422 … 1:4.844~2.422] · tr[0:1 0.197:1 … 1:1] · life 1-2 · rate 10 · spd 36.327-96.871 · locked · drag 5 · spread 180,10 · col 3a89ff
  - x1 · `12302665387` noisy speckle cloud (dense dust/sparkle clust… · LE 1 · B 0.4 · FC · size[0:0 1:12.109] · tr[0:0.463 1:1] · life 1 · rate 50 · spd 48.436-96.871 · rotSpd -100-100 · rot -360-360 · locked · drag 5 · spread 180,5 · col 3a89ff
  - x1 · `12386363554` sparse star specks · LE 1 · B 12 · FC · size[0:0 1:9.006] · tr[0:0 1:1] · life 1 · rate 50 · spd 48.436-96.871 · rotSpd -100-100 · rot -360-360 · locked · drag 5 · spread 180,5 · col 3a89ff
  - x1 · `13712007548` radial spiky wisp burst ring · LE 1 · B 5 · VPerp · size[0:0 1:53.611] · tr[0:0.625 1:1] · life 0.6-1 · rate 20 · spd 0.012 · rot -360-360 · locked · spread 10,10 · col 3a89ff
  - x1 · `13712001324` soft star-shaped wisp burst · LE 1 · B 5 · VPerp · size[0:0 1:57.41] · tr[0:0.625 1:1] · life 1-1.5 · rate 20 · spd 0.012 · rot -360-360 · locked · spread 10,10 · col 3a89ff
  - …49 more distinct recipes
- Beams:
  - x8 · `14878903031` foamy water/bubble strip vertical (beam) · LE 1 · B 0.5 · 3D · Stretch · len 1.8 · w 18.163/3.633 · curve -14.531/14.531 · seg 40 · tspd -2 · tr[0:1 0.2:0.875 0.502:0 1:1] · col 3a89ff
  - x8 · `15781442586` on black: flowing water/smoke lines vertical … · LE 1 · B 0.2 · 3D · Stretch · len 1 · w 33.905/8.476 · curve -14.531/14.531 · seg 40 · tspd -3 · tr[0:1 0.198:0.887 0.5:0.469 1:1] · col 3a89ff
  - x8 · `13712011229` soft wavy streak sheet (underwater light rays) · LE 1 · B 0.2 · 3D · Stretch · len 2 · w 16.952/6.054 · curve -14.531/14.531 · seg 40 · tspd -2 · tr[0:1 0.198:0.906 0.476:0 1:1] · col 3a89ff
  - x8 · `13509311302` on black: vertical light shafts (god rays bea… · LE 1 · B 0.2 · 3D · Stretch · len 1 · w 21.796/6.054 · curve -14.531/14.531 · seg 40 · tspd -2 · tr[0:1 0.197:0.863 0.476:0 1:1] · col 3a89ff
  - x8 · `14878903342` foamy bubbly strip vertical (beam) · LE 1 · B 0.2 · 3D · Stretch · len 2 · w 20.585/6.054 · curve -14.531/14.531 · seg 40 · tspd -2 · tr[0:1 0.203:0.894 0.502:0.769 1:1] · col 3a89ff
