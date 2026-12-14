---
tags: [pro-block, map/void]
map: void
source: vfx test ReplicatedStorage.void.nova
---
# nova (Void)

Pro block from `ReplicatedStorage.void.nova` in the vfx test place. (extents 6.955,6.955,6.955; 85 emitters, 21 beams, 0 trails)

Map catalog: [[Void Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Screenshot (Play mode, fully loaded)
![[void_nova.jpg]]

## What it looks like
- constellation cube: thin beam wireframe cube with star particles inside, constellations = star-flare particles connected by thin beams around it, two giant cross flares above/below on a vertical hairline beam, violet haze fog + sparse star specks. VERY polished.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #0a0b3b t0.5 x1; invisible anchors: 0
- Emitters (top recipes):
  - x24 · `12656840930` flipbook 4x4 smoke puff swirl (white) · LE 1 · B 1 · VPar · flip Grid4x4/Loop/10-20 · size[0:0 1:2.222] · tr[0:1 0.498:0.538 1:1] · life 2 · rate 5 · spd 0.004 · rotSpd -50-50 · rot -360-360 · z -1 · locked · ts 0.5 · spread -360,360 · col 624ff2
  - x23 · `15501867037` on black: sharp 4-point star with long rays · LE 1 · B 1 · FC · size[0:0.773 1:0.773] · tr[0:1 0.506:0 1:1] · life 2 · rate 2 · spd 0 · z 5 · locked · ts 0.5 · col 624ff2
  - x8 · `15501867037` on black: sharp 4-point star with long rays · LE 1 · B 1 · FC · size[0:0.386 1:0] · tr[0:1 0.104:0 1:1] · life 3 · rate 20 · spd 1.545 · rotSpd 100 · z 1 · locked · col 4939ff
  - x8 · `15501867037` on black: sharp 4-point star with long rays · LE 1 · B 1 · FC · size[0:0.386 1:0] · tr[0:1 0.104:0 1:1] · life 3 · rate 20 · spd 1.545 · rotSpd 100 · z 1 · locked · col 4939ff
  - x8 · `15501867037` on black: sharp 4-point star with long rays · LE 1 · B 1 · FC · size[0:0.386 1:0] · tr[0:1 0.104:0 1:1] · life 3 · rate 20 · spd 1.545 · rotSpd 100 · z 1 · locked · col 4939ff
  - x2 · `15501867037` on black: sharp 4-point star with long rays · LE 1 · B 1 · FC · size[0:3.864 1:3.864] · tr[0:1 0.506:0 1:1] · life 2 · rate 2 · spd 0 · z 5 · locked · ts 0.5 · col 624ff2
  - x2 · `12656840930` flipbook 4x4 smoke puff swirl (white) · LE 1 · B 1 · VPar · flip Grid4x4/Loop/10-20 · size[0:0 1:4.781] · tr[0:1 0.498:0.538 1:1] · life 2 · rate 5 · spd 0.004 · rotSpd -50-50 · rot -360-360 · z -1 · locked · ts 0.5 · spread -360,360 · col 624ff2
  - x1 · `15501867037` on black: sharp 4-point star with long rays · LE 1 · B 1 · FC · size[0:2.318 1:2.318] · tr[0:1 0.506:0 1:1] · life 2 · rate 2 · spd 0 · z -1 · locked · ts 0.5 · col 624ff2
  - x1 · `15501867037` on black: sharp 4-point star with long rays · LE 1 · B 10 · FC · size[0:0.193~0.193 1:0.193~0.193] · tr[0:1 0.299:1 0.494:0 1:1] · life 5 · rate 20 · spd 77.273-231.818 · rot -10-10 · z 1 · locked · drag 20 · spread 360,360 · col 4939ff
  - x1 · `1525327413` cumulus cloud puff, detailed · LE 0 · B 0 · VPerp · size[0:7.32 0.553:22.43 1:32.986] · tr[0:1 0.499:0.931 1:1] · life 2 · rate 30 · spd 0.004 · rot -360-360 · z -3 · locked · spread -360,360 · col 594aff
  - x1 · `8315463235` electric web / crackle burst (spider lightnin… · LE 1 · B 1 · VPerp · size[0:7.32 0.553:22.43 1:32.986] · tr[0:1 0.499:0.931 1:1] · life 2 · rate 30 · spd 0.004 · rot -360-360 · z -0.001 · locked · spread -360,360 · col 594aff
  - x1 · `1525327413` cumulus cloud puff, detailed · LE 1 · B 1 · VPerp · size[0:7.32 0.553:22.43 1:32.986] · tr[0:1 0.499:0.931 1:1] · life 2 · rate 30 · spd 0.004 · rot -360-360 · z -0.001 · locked · spread -360,360 · col 594aff
  - x1 · `15501867037` on black: sharp 4-point star with long rays · LE 1 · B 10 · FC · size[0:0.241~0.241 1:0.338~0.241] · tr[0:1 0.299:1 0.494:0 1:1] · life 5 · rate 20 · spd 0 · rot -10-10 · z 1 · locked · spread 360,360 · col 4939ff
  - x1 · `14354336687` faint scattered specks · LE 1 · B 10 · FC · flip Grid4x4/OneShot/30 · size[0:1.594~0.241 1:1.69~0.241] · tr[0:1 0.299:1 0.507:0.75 1:1] · life 2 · rate 20 · spd 0 · rot -360-360 · z 1 · locked · spread 360,360 · col 4939ff
  - …3 more distinct recipes
- Beams:
  - x21 · `446111271` lightning bolt beam strip (jagged vertical) · LE 1 · B 1 · face · Stretch · len 1 · w 0.773/0.773 · curve 0/0 · seg 10 · tspd 1 · tr[0:0.5 1:0.5] · col 4939ff
