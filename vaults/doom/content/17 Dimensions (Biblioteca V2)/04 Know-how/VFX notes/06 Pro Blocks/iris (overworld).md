---
tags: [pro-block, map/overworld]
map: overworld
source: vfx test ReplicatedStorage.overworld.iris
---
# iris (Overworld)

Pro block from `ReplicatedStorage.overworld.iris` in the vfx test place. (extents 220,220,220; 159 emitters, 256 beams, 6 trails)

Map catalog: [[Overworld Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

> [!tip] Tier reference
> This is the user's matching pro block for **Tier 6 (1/100M-1/300M)**. See [[Tier Style Guide#Tier 6]] and [[Rarity Tiers and Size]].

## Screenshot (Play mode, fully loaded)
![[overworld_iris.jpg]]

## What it looks like
- emerald cube, crystal wings with beam outlines and veins, dense glitter dust, god-ray spikes, stem ribbon.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part ForceField #000000 t-55 x1; invisible anchors: 31
- Other: PointLight #bbfcff B15 R60 x1
- Emitters (top recipes):
  - x6 · `129718016511843` iridescent bubble/shell fragments · LE 1 · B 0.6 · FC · size[0:0~4.033 0.1:2.579~4.033 … 1:16.133~4.033] · tr[0:1 0.478:0.05 1:1] · life 7.366-14.733 · rate 0.543 · spd 0.1 · rotSpd -2.715-2.715 · rot -360-360 · locked · acc 0,0.005,0 · col bbfcff>78ffc6>c7ffef
  - x6 · `93487822444578` RGB glitch noise ball · LE 1 · B 0.05 · VPar · size[0:0~4.033 0.1:2.579~4.033 … 1:16.133~4.033] · tr[0:1 0.478:0.05 1:1] · life 7.366-14.733 · rate 0.543 · spd 1.008 · rot 90 · locked · squash[0:1 1:1] · acc 0,0.004,0 · col bbfcff>78ffc6>c7ffef
  - x6 · `78487061408389` sparkle dust cloud · LE 1 · B 0.1 · VPar · size[0:68.063 1:0] · tr[0:1 0.518:0.794 1:1] · life 7.366-14.733 · rate 0.543 · spd 1.008 · rot 90 · z 0.656 · locked · acc 0,0.033,0 · col bbfcff>78ffc6>c7ffef
  - x4 · `129718016511843` iridescent bubble/shell fragments · LE 1 · B 0.6 · FC · size[0:0~4.033 0.1:2.579~4.033 … 1:16.133~4.033] · tr[0:1 0.478:0.05 1:1] · life 7.366-14.733 · rate 1.357 · spd 0.1 · rotSpd -2.715-2.715 · rot -360-360 · locked · acc 0,0.005,0 · col bbfcff>78ffc6>c7ffef
  - x4 · `93487822444578` RGB glitch noise ball · LE 1 · B 0.05 · VPar · size[0:0~4.033 0.1:2.579~4.033 … 1:16.133~4.033] · tr[0:1 0.478:0.05 1:1] · life 7.366-14.733 · rate 1.357 · spd 1.008 · rot 90 · locked · squash[0:1 1:1] · acc 0,0.004,0 · col bbfcff>78ffc6>c7ffef
  - x4 · `78487061408389` sparkle dust cloud · LE 1 · B 0.1 · VPar · size[0:68.063 1:0] · tr[0:1 0.518:0.794 1:1] · life 7.366-14.733 · rate 1.357 · spd 1.008 · rot 90 · z 0.656 · locked · acc 0,0.033,0 · col bbfcff>78ffc6>c7ffef
  - x1 · `80244106364223` flipbook 4x4 tiny sparkles · LE 1 · B 10 · FC · flip Grid4x4/Loop/12-21 · size[0:0~0.403 0.071:0.037~0.406 … 1:5.042~0.807] · tr[0:1 0.054:0.972~0.011 … 1:1] · life 0.6-0.7 · rate 10 · spd 1.008 · rotSpd -3-3 · locked · drag 0.15 · col bbfcff>78ffc6>c7ffef
  - x1 · `131197606107666` soft dusty cloud faint · LE 1 · B 2 · VPar · size[0:10.083 1:10.083] · tr[0:1 0.194:0 … 1:1] · life 2.5 · rate 3 · spd 4.033 · rotSpd -3-3 · rot 90 · locked · squash[0:0.488 1:1] · drag 0.15 · col bbfcff>78ffc6>c7ffef
  - x1 · `15308015146` flipbook 8x8 small blue swirl puffs · LE -1 · B 1 · VPar · flip Grid8x8/OneShot/12-21 · size[0:12.1 1:12.1] · tr[0:1 0.51:0.881 1:1] · life 5.5 · rate 5 · spd 1.008-2.017 · rotSpd -3-3 · rot 90 · z -10 · locked · squash[0:0.5 1:0.5] · drag 0.15 · col bbfcff>78ffc6>c7ffef
  - x1 · `84079558714526` faint wispy cloud · LE 1 · B 2 · VPar · size[0:4.033~4.033 1:4.033~4.033] · tr[0:1 0.5:0.594 1:1] · life 5.5 · rate 5 · spd 1.008-2.017 · rotSpd -3-3 · rot -360-360 · z 0.5 · locked · drag 0.15 · col bbfcff>78ffc6>c7ffef
  - x1 · `75542841051997` 4-point star flare thin · LE 1 · B 15 · FC · size[0:0~0.403 0.071:0.037~0.406 … 1:5.042~0.807] · tr[0:1 0.068:0.972~0.003 … 1:1] · life 0.7-0.8 · rate 4 · spd 1.008 · rotSpd -3-3 · locked · drag 0.15 · col bbfcff>78ffc6>c7ffef
  - x1 · `135326978114122` faint electric field lines (magnetic) · LE 1 · B 1 · VPar · size[0:0~4.033 0.1:2.579~4.033 … 1:16.133~4.033] · tr[0:1 0.507:0.65 1:1] · life 5.5 · rate 5 · spd 1.008-2.017 · rotSpd -3-3 · rot -360-360 · z 0.32 · locked · drag 0.15 · col bbfcff>78ffc6>c7ffef
  - x1 · `128655661691531` flipbook 8x8 small flame/ember tongues · LE 1 · B 6 · FC · flip Grid8x8/OneShot/12-21 · size[0:1.765~1.765 1:0] · tr[0:1 0.054:0.972~0.011 … 1:1] · life 3.5-6 · rate 6 · spd 4.41-8.821 · rotSpd -3-3 · rot -360-360 · drag 0.2 · acc 0,-1.137,0 · spread 360,360 · col bbfcff>78ffc6>c7ffef
  - x1 · `75460826773982` faint dust cloud · LE 1 · B 2 · FC · size[0:0~4.033 0.1:3.868~4.033 … 1:24.2~4.033] · tr[0:1 0.507:0.425 1:1] · life 6.446-11.05 · rate 1 · spd 3.285-6.57 · rotSpd -1.629-1.629 · rot -360-360 · z -0.7 · drag 0.271 · acc 0,-0.403,0 · spread 360,360 · col bbfcff>78ffc6>c7ffef
  - …121 more distinct recipes
- Beams:
  - x54 · `18454669652` vertical dotted sparkle chain (beam) · LE 1 · B 1 · face · Stretch · len 0.1 · w 0/24.2 · curve 0/0 · seg 10 · tspd 0.02 · tr[0:0 1:1] · col bbfcff>78ffc6>c7ffef · z -1
  - x54 · `18454568370` thin grainy vertical line (beam) · LE 1 · B 1 · face · Stretch · len 0.1 · w 6.05/6.05 · curve 0/0 · seg 10 · tspd 0.2 · tr[0:0 1:0] · col bbfcff>78ffc6>c7ffef · z -1
  - x24 · `15022676703` horizontal soft bar gradient (beam cross-prof… · LE 1 · B 0.05 · face · Stretch · len 0.1 · w 10.083/10.083 · curve 0/0 · seg 10 · tspd 0.1 · tr[0:1 0.024:0.985 … 1:1] · col bbfcff>78ffc6>c7ffef · z -1
  - x24 · `121803756043246` on black: glittering vertical sparkle strip (… · LE 1 · B 3 · face · Stretch · len 1 · w 4.4/0 · curve 0/0 · seg 10 · tspd 0.06 · tr[0:1 0.1:0 1:1] · col bbfcff>78ffc6>c7ffef
  - x24 · `117603286277337` on black: glitter strands vertical (beam, lik… · LE 1 · B 2 · face · Stretch · len 1 · w 4.4/0 · curve 0/0 · seg 10 · tspd 0.06 · tr[0:1 0.1:0 1:1] · col bbfcff>78ffc6>c7ffef
  - x18 · `18454669652` vertical dotted sparkle chain (beam) · LE 1 · B 1 · face · Stretch · len 0.1 · w 22/0 · curve 0/0 · seg 10 · tspd 0.1 · tr[0:1 0.309:1 0.59:0 1:0] · col bbfcff>78ffc6>c7ffef · z -1
  - x18 · `88460091981595` on black: vertical twisted ribbon with chroma… · LE 1 · B 0.2 · face · Stretch · len 0.1 · w 0/458.333 · curve 0/0 · seg 10 · tspd 0.02 · tr[0:1 0.14:1 … 1:1] · col bbfcff>78ffc6>c7ffef · z -2
  - x16 · `117603286277337` on black: glitter strands vertical (beam, lik… · LE 1 · B 0.6 · face · Stretch · len 1 · w 0/136.125 · curve 0/0 · seg 10 · tspd 0.1 · tr[0:1 0.186:1 … 1:1] · col bbfcff>78ffc6>c7ffef · z -1.2
  - …5 more distinct recipes
- Trails:
  - x6 · `18454669652` vertical dotted sparkle chain (beam) · LE 1 · B 5 · life 3 · width[0:1.833 1:0] · tr[0:1 0.199:0.75 1:1] · 3D · col bbfcff>78ffc6>c7ffef
