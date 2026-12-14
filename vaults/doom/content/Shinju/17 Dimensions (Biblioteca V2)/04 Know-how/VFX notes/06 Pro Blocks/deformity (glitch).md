---
tags: [pro-block, map/glitch]
map: glitch
source: vfx test ReplicatedStorage.glitch.deformity
---
# deformity (Glitch)

Pro block from `ReplicatedStorage.glitch.deformity` in the vfx test place. (extents 4.838,9.3,4.839; 57 emitters, 78 beams, 0 trails)

Map catalog: [[Glitch Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part ForceField #000000 t-1 x1, MeshPart ForceField #ededed t0.7 x1, MeshPart SmoothPlastic #000000 t0 x1; invisible anchors: 17
- MeshParts: `89165101624851` x1, `13490279224` x1
- Other: SurfaceLight #d3d9d4 B800 R0.3 x6; SpecialMesh FileMesh `None` tex `137516861557886` scale 4.838,4.838,4.838 x1; PointLight #d3d9d4 B0.56 R17 x1; PointLight #000000 B1 R8 x1
- Emitters (top recipes):
  - x8 · `13273852131` dark square with glow outline (pixel inverse) · LE 1 · B 15 · FC · size[0:0 0.1:0.173 … 1:1.075] · tr[0:0 1:1] · life 1 · rate 1 · spd 0.001 · rot 45 · z 3 · col d3d9d4
  - x8 · `13273852131` dark square with glow outline (pixel inverse) · LE 0.85 · B 1 · FC · size[0:0.538 1:0.538] · tr[0:0 1:0] · life 2 · rate 2 · spd 0.001 · rot 45 · z 3 · col d3d9d4
  - x6 · `81870497056732` flipbook 4x4 cracked shards/explosion splats · LE -4 · B 0.5 · VPerp · flip Grid4x4/Loop/9/rand · size[0:0.806 1:0.806] · tr[0:1 0.507:0.876~0.062 1:1] · life 0.556-1.111 · rate 17.1 · spd 0.004 · z 0.101 · locked · squash[0:0.5 1:0.5] · col d3d9d4
  - x6 · `137699772040003` on black: flipbook 4x4 dim sparkle clouds · LE 1 · B 55 · VPerp · flip Grid8x8/Loop/1.8-9/rand · size[0:0.538 1:0.538] · tr[0:1 0.504:0 1:1] · life 0.556 · rate 45 · spd 0.004 · z 0.1 · locked · col d3d9d4
  - x6 · `134254043650523` flipbook 4x4 small puff/sparkle clusters · LE 1 · B 100 · VPerp · flip Grid4x4/OneShot/9 · size[0:0.457 1:0.457] · tr[0:1 0.101:0.472~0.181 … 1:1] · life 0.556 · rate 30 · spd 0.004 · z 2 · locked · squash[0:0.5~0.41 1:0.5~0.373] · col d3d9d4
  - x6 · `105226333032359` flipbook 8x8 on black: bright smoke/explosion… · LE 1 · B 0.3 · VPerp · flip Grid8x8/OneShot/1.8 · size[0:0.914 1:0.914] · tr[0:1 0.504:0 1:1] · life 0.556-1.111 · rate 13.2 · spd 0.004 · z 0.1 · locked · col d3d9d4
  - x6 · `103785833837849` invisible/very faint · LE 1 · B 55 · VPerp · flip Grid2x2/Loop/9/rand · size[0:1.613 1:1.613] · tr[0:1 0.502:0.447~0.398 1:1] · life 0.556-1.111 · rate 17.1 · spd 0.004 · z 0.2 · locked · col d3d9d4
  - x1 · `1075864321` big soft radial glow (bright center) · LE 0.3 · B 0 · FC · size[0:4.301 1:4.301] · tr[0:1 0.5:0.913~0.056 1:1] · life 2 · rate 5 · spd 0.054-1.075 · z 4 · spread 360,360 · col d3d9d4
  - x1 · `137462662362184` on black: horizontal scanline stripes (CRT li… · LE 1 · B 0.3 · VPar · size[0:8.064 1:8.064] · tr[0:1 0.5:0.764~0.124 1:1] · life 2 · rate 11 · spd 0.004 · rot 90 · z -3 · locked · squash[0:-1 1:-1] · col d3d9d4
  - x1 · `1075864321` big soft radial glow (bright center) · LE 1 · B 0.15 · FC · size[0:3.763 1:3.763] · tr[0:1 0.5:0.913~0.056 1:1] · life 2 · rate 20 · spd 0.054-1.075 · z 3 · spread 360,360 · col d3d9d4
  - x1 · `12237413962` flipbook 4x4 glitch fragment debris · LE -8 · B 100 · FC · flip Grid4x4/Loop/30-60 · size[0:0.806~0.806 1:0.806~0.806] · tr[0:1 0.202:1 … 1:1] · life 0.667-1.333 · rate 7 · spd 32.254-53.757 · z 5 · locked · drag 15 · spread 360,360 · col d3d9d4
  - x1 · `12237413962` flipbook 4x4 glitch fragment debris · LE -8 · B 100 · FC · flip Grid8x8/Loop/30-60 · size[0:0.806~0.806 1:0.806~0.806] · tr[0:1 0.202:1 … 1:1] · life 0.667-1.333 · rate 3 · spd 32.254-53.757 · z 5 · locked · drag 15 · spread 360,360 · col d3d9d4
  - x1 · `8733226116` flipbook 4x4 pixel sparkle bursts · LE -8 · B 20 · FC · flip Grid4x4/Loop/30-60 · size[0:0.806~0.806 1:0.806~0.806] · tr[0:1 0.202:1 … 1:1] · life 0.667-1.333 · rate 1 · spd 32.254-53.757 · z 5 · locked · drag 15 · spread 360,360 · col d3d9d4
  - x1 · `81870497056732` flipbook 4x4 cracked shards/explosion splats · LE -8 · B 25 · VPar · flip Grid4x4/Loop/30-60 · size[0:0.638~0.638 1:0] · tr[0:1 0.202:1 … 1:1] · life 0.667-1.333 · rate 14 · spd 4.301-8.601 · rot 90 · z 5 · locked · squash[0:1 1:1] · spread 360,360 · col d3d9d4
  - …4 more distinct recipes
- Beams:
  - x24 · `73841350732619` on black: blue sparkle vertical column (beam) · LE 1 · B 9 · 3D · Stretch · len 0.2 · w 12.902/0 · curve 0/0 · seg 2 · tspd 0.1 · tr[0:0.528 0.011:0 0.989:0 1:0.503] · col d3d9d4
  - x24 · `97769553170325` on black: glowing glass sphere with swirling … · LE 1 · B 0.1 · 3D · Static · len 537.574 · w 5.376/10.751 · curve 0/0 · seg 2 · tspd 0.1 · tr[0:1 0.5:0 1:1] · col d3d9d4
  - x12 · `7151842823` thin wiggly lightning strand vertical · LE 1 · B 22 · face · Stretch · len 0.15 · w 1.344/1.344 · curve 0/0 · seg 2 · tspd 0.5 · tr[0:0.528 0.011:0 0.989:0 1:0.503] · col d3d9d4
  - x12 · `18450523933` faint noisy dust cloud · LE 1 · B 50 · 3D · Stretch · len 0.15 · w 6.451/6.451 · curve 0/0 · seg 2 · tspd 0.5 · tr[0:0.8 1:0.8] · col d3d9d4
  - x6 · `108563768265542` faint code text lines (terminal text) · LE 1 · B 85 · 3D · Stretch · len 1.8 · w 4.596/4.596 · curve 0/0 · seg 2 · tspd -1 · tr[0:0 0.175:0 … 1:0] · col d3d9d4
