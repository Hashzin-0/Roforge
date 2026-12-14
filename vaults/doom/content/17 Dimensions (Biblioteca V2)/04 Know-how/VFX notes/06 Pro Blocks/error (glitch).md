---
tags: [pro-block, map/glitch]
map: glitch
source: vfx test ReplicatedStorage.glitch.error
---
# error (Glitch)

Pro block from `ReplicatedStorage.glitch.error` in the vfx test place. (extents 10,10,10; 11 emitters, 0 beams, 0 trails)

Map catalog: [[Glitch Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #dd86ff t0 x1, MeshPart ForceField #dd86ff t0.4 x1, MeshPart ForceField #dd86ff t0.6 x1; invisible anchors: 1
- MeshParts: `16563767062` x2
- Other: Decal `16510058099` checker 2x2 white squares t0 x18; Highlight fill #dd86ff t0.9 out #000000 t0 Occluded x1
- Emitters (top recipes):
  - x1 · `135586203185317` blocky pixel pattern (white blocks, datamosh) · LE -4 · B 4 · FC · flip Grid8x8/PingPong/8-15/rand · size[0:0.1 1:0.1] · tr[0:1 0.101:0 … 1:1] · life 0.5-1 · rate 20 · spd -2--1 · z 2 · drag 2 · acc 0,-1,0 · spread 180,180 · col dd86ff
  - x1 · `8733731095` flipbook 4x4 spiral swirls · LE -4 · B 4 · FC · flip Grid4x4/OneShot/8-15/rand · size[0:0.2 1:0.2] · tr[0:1 0.101:0 … 1:1] · life 0.5-1 · rate 20 · spd -2--1 · z 1.999 · drag 2 · acc 0,-1,0 · spread 180,180 · col dd86ff
  - x1 · `1861106267` soft-edged white square glow · LE -10 · B 5 · FC · size[0:0.1 0.5:0.2 1:0.1] · tr[0:1 0.498:0.756~0.106 1:1] · life 0.2-0.4 · rate 25 · spd 0 · z 5 · squash[0:-0.2 1:-0.2] · drag 1 · spread 180,180 · col dd86ff · Sphere/Volume/Outward
  - x1 · `1861106267` soft-edged white square glow · LE -10 · B 5 · FC · size[0:0.1 0.5:0.2 1:0.1] · tr[0:1 0.494:0 1:1] · life 0.2-0.4 · rate 25 · spd 0 · z 5 · squash[0:-0.5 0.501:0.188 1:-0.5] · drag 1 · spread 180,180 · col dd86ff · Sphere/Volume/Outward
  - x1 · `14162753420` small white square (pixel) · LE -14 · B 5 · FC · flip Grid2x2/Loop/25-50/rand · size[0:0 0.502:0.563 1:0.1] · tr[0:1 0.101:0 … 1:1] · life 1-1.5 · rate 20 · spd -5--2 · z 1.999 · drag 1 · acc 0,-1,0 · spread 180,180 · col dd86ff
  - x1 · `15264895013` solid white square · LE 1 · B 5 · FC · size[0:0 0.501:0.438 1:0] · tr[0:1 0.5:0 1:1] · life 0.1-0.2 · rate 25 · spd 0 · z 5 · drag 1 · spread 180,180 · col dd86ff · Sphere/Volume/Outward
  - x1 · `15264895013` solid white square · LE 0 · B 0 · FC · size[0:0 0.501:0.438 1:0] · tr[0:1 0.5:0 1:1] · life 0.1-0.2 · rate 25 · spd 0 · z 5 · drag 1 · spread 180,180 · col dd86ff · Sphere/Volume/Outward
  - x1 · `14050078974` soft plasma swirl · LE 1 · B 1 · VPerp · size[0:3.563 1:8.25] · tr[0:1 0.5:0.925~0.075 1:1] · life 2-3 · rate 25 · spd 0.002 · rotSpd -20-20 · rot -180-180 · z -5 · spread 180,180 · col d984f5
  - x1 · `14050078974` soft plasma swirl · LE 0 · B 1 · VPerp · size[0:3.563 1:8.25] · tr[0:1 0.5:0.925~0.075 1:1] · life 2-3 · rate 25 · spd 0.002 · rotSpd -20-20 · rot -180-180 · z -2 · spread 180,180 · col 100b12
  - x1 · `242292288` soft square glow (pillow square) · LE -2 · B 0 · FC · size[0:2 1:2] · tr[0:1 0.495:0.969~0.031 1:1] · life 0.2-0.3 · rate 120 · spd 0 · z -5 · squash[0:-0.5 1:-0.5] · drag 1 · spread 180,180 · col dd86ff · Sphere/Volume/Outward
  - x1 · `242292288` soft square glow (pillow square) · LE -2 · B 5 · FC · size[0:2 1:2] · tr[0:1 0.495:0.969~0.031 1:1] · life 0.2-0.3 · rate 120 · spd 0 · z -5 · squash[0:-0.5 1:-0.5] · drag 1 · spread 180,180 · col dd86ff · Sphere/Volume/Outward
