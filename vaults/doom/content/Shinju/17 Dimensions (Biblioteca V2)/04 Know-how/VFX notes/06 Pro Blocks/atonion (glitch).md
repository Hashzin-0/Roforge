---
tags: [pro-block, map/glitch]
map: glitch
source: vfx test ReplicatedStorage.glitch.atonion
---
# atonion (Glitch)

Pro block from `ReplicatedStorage.glitch.atonion` in the vfx test place. (extents 35,35,35; 20 emitters, 84 beams, 18 trails)

Map catalog: [[Glitch Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Screenshot (Play mode, fully loaded)
![[glitch_atonion.jpg]]

## What it looks like
- white-hot cube core with atom orbit ellipse beams, red/violet nebula smoke, black and red glitch pixel blocks drifting at the sides, ring motes.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part ForceField #a3a3a5 t0 x1; invisible anchors: 39
- Other: SpecialMesh FileMesh `None` tex `17224652765` scale 7,7,7 x1
- Emitters (top recipes):
  - x2 · `77869930049791` on black: flipbook 2x2 rough glitchy rings (c… · LE 1 · B 15 · VPerp · flip Grid2x2/OneShot/1/rand · size[0:4 1:4] · tr[0:0 1:0] · life 0.1 · rate 20 · spd 0.1 · squash[0:0.2 1:0.2] · col ef0606
  - x2 · `77869930049791` on black: flipbook 2x2 rough glitchy rings (c… · LE 1 · B 15 · VPerp · flip Grid2x2/OneShot/1/rand · size[0:4 1:4] · tr[0:0 1:0] · life 0.1 · rate 20 · spd 0.1 · squash[0:0.2 1:0.2] · col 0018ef
  - x1 · `73947304495769` flipbook 8x8 dot/ring sprites · LE 1 · B 1 · FC · flip Grid8x8/OneShot/1/rand · size[0:1 1:1] · tr[0:0 1:0] · life 0.25 · rate 40 · spd 30 · col ff0000
  - x1 · `16502428362` flipbook 4x4 small rings · LE 1 · B 25 · FC · flip Grid4x4/OneShot/1 · size[0:0 0.041:0.215 … 1:0] · tr[0:0 1:0] · life 0.4-0.6 · rate 50 · spd 1-5 · rot -5-5 · z 1 · locked · squash[0:0.3 0.072:0.412 … 1:0.3] · spread 360,360 · col ff0004>ff1e21>d1184e
  - x1 · `87790026409442` faint horizontal specks · LE 1 · B 3 · FC · flip Grid8x8/OneShot/1 · size[0:0 1:10] · tr[0:0 1:0] · life 0.2 · rate 75 · spd 1-5 · rot -360-360 · z 1.001 · locked · spread 360,360 · col ffffff · Sphere/Volume/Outward
  - x1 · `16511071584` invisible · LE 1 · B 250 · VPar · flip Grid8x8/OneShot/1 · size[0:2 1:2] · tr[0:1 0.479:0.084~0.084 1:1] · life 0.3 · rate 25 · spd 0.1 · z 3 · spread 360,360 · col ffffff
  - x1 · `88301471259954` flipbook 8x8 tiny faint marks · LE 1 · B 100 · FC · flip Grid8x8/OneShot/1 · size[0:0.5 1:1.375~0.75] · tr[0:0 1:0] · life 0.4 · rate 75 · spd 13 · rot -360-360 · z 0.7 · locked · col ff0004>ff1e21>1100ff · Sphere/Surface/Inward
  - x1 · `14006773822` flipbook 4x4 small smoke wisps · LE -15 · B 15 · FC · flip Grid4x4/OneShot/1 · size[0:7 1:7] · tr[0:1 0.282:0.745~0.142 1:1] · life 0.3-0.4 · rate 350 · spd 0 · rot -360-360 · z -13.03 · locked · col ff0004>ff1e21>1100ff
  - x1 · `12506004739` flipbook 4x4 purple blobs (purple smoke) · LE 1 · B 1 · FC · flip Grid4x4/OneShot/1 · size[0:0 1:12.231] · tr[0:1 0.498:0.644~0.142 1:1] · life 0.3-0.5 · rate 500 · spd 0 · rot -360-360 · locked · col ff0004>ff1e21>1100ff
  - x1 · `73401626133942` flipbook 8x8 small dim wisps · LE -2 · B 0 · FC · flip Grid8x8/OneShot/1 · size[0:3.063 1:10.858~1.518] · tr[0:1 0.117:0 … 1:1] · life 0.6-0.8 · rate 250 · spd 0 · rot -360-360 · z -13.02 · locked · col ff0004>ff1e21>1100ff
  - x1 · `13934610516` flipbook 4x4 dark swirl (dark alpha) · LE 1 · B 25 · FC · flip Grid4x4/Loop/1 · size[0:0 0.101:3.715~1.247 … 1:0] · tr[0:1 0.506:0.782 1:1] · life 0.2 · rate 100 · spd 0 · rot -360-360 · locked · col ff0004>ff1014>1100ff
  - x1 · `14006773822` flipbook 4x4 small smoke wisps · LE -4 · B 5 · FC · flip Grid4x4/OneShot/1 · size[0:0 1:23.04~13.278] · tr[0:1 0.248:0.851 1:1] · life 0.05-0.4 · rate 200 · spd 25 · rot -360-360 · z -14.99 · locked · drag 3 · col 000000>130102>ff3134 · Sphere/Surface/Inward
  - x1 · `103320631160808` glitch datamosh bars tile · LE -1 · B 5 · FC · flip Grid4x4/OneShot/1 · size[0:5~2.125 1:5~2.188] · tr[0:1 0.271:0.28 1:1] · life 0.05-0.4 · rate 76 · spd 25 · rot -5-5 · z -15 · locked · squash[0:-0.2 1:-0.262~2.138] · drag 3 · col 000000>130102>ff3134 · Sphere/Surface/Inward
  - x1 · `15142050539` vertical thin lines sparse (rain) · LE 1 · B 0.5 · FC · size[0:0 0.115:0.159 … 1:0] · tr[0:1 0.421:0.32~0.251 1:1] · life 0.2-0.3 · rate 50 · spd 5-25 · rotSpd -360-360 · z 1 · locked · drag 3 · col ff1c20 · Sphere/Surface/Inward
  - …4 more distinct recipes
- Beams:
  - x12 · `14364460918` on black: smooth wavy ribbon (single S swirl … · LE 1 · B 25 · face · Stretch · len 0.4 · w 1/1 · curve 0/0 · seg 10 · tspd -4 · tr[0:0 1:0] · col ff0000
  - x12 · `14364462554` on black: sine wave ribbon (beam) · LE 1 · B 50 · face · Stretch · len 0.4 · w 1/1 · curve 0/0 · seg 10 · tspd -4 · tr[0:0 1:0] · col ff0000
  - x12 · `14364460918` on black: smooth wavy ribbon (single S swirl … · LE 1 · B 25 · face · Stretch · len 0.4 · w 1/1 · curve 0/0 · seg 10 · tspd -4 · tr[0:0 1:0] · col 0026ff
  - x12 · `14364462554` on black: sine wave ribbon (beam) · LE 1 · B 25 · face · Stretch · len 0.4 · w 1/1 · curve 0/0 · seg 10 · tspd -4 · tr[0:0 1:0] · col 0026ff
  - x3 · `11037548844` on black: thin cross flare · LE 1 · B 25 · face · Stretch · len 0.1 · w 0.3/0.3 · curve 16.55/-16.55 · seg 50 · tspd 15 · tr[0:0 1:0] · col ffffff
  - x3 · `11037548844` on black: thin cross flare · LE 1 · B 25 · face · Stretch · len 0.1 · w 0.3/0.3 · curve -16.55/16.55 · seg 50 · tspd 15 · tr[0:0 1:0] · col ffffff
  - x2 · `None` ? · LE 1 · B 2 · 3D · Stretch · len 0.2 · w 2/5 · curve 0/0 · seg 45 · tspd 15 · tr[0:0.8 1:0.8] · col ffffff
  - x2 · `None` ? · LE 1 · B 2 · 3D · Stretch · len 0.2 · w 3/0 · curve 0/0 · seg 45 · tspd 15 · tr[0:0.8 1:0.8] · col ffffff
  - …22 more distinct recipes
- Trails:
  - x3 · `75202463` bright soft orb glow · LE 1 · B 500 · life 0.03 · width[0:1 1:1] · tr[0:0 1:0] · face · col ff0808
  - x3 · `12159555294` soft orb glow · LE 1 · B 250 · life 0.1 · width[0:0.3 1:0.3] · tr[0:0 1:0] · face · col ff0808
  - x3 · `8944330604` on black: electric smoke cloud · LE 1 · B 1 · life 0.4 · width[0:1 1:1] · tr[0:0 1:1] · face · col ff0808
  - x3 · `75202463` bright soft orb glow · LE 1 · B 500 · life 0.03 · width[0:1 1:1] · tr[0:0 1:0] · face · col 0808ff
