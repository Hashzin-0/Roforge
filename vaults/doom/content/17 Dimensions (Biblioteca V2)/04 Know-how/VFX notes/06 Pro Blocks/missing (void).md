---
tags: [pro-block, map/void]
map: void
source: vfx test ReplicatedStorage.void.missing
---
# missing (Void)

Pro block from `ReplicatedStorage.void.missing` in the vfx test place. (extents 40,17.302,40.001; 101 emitters, 144 beams, 0 trails)

Map catalog: [[Void Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## What it looks like
- dark blue cube with violet lightning crackle beams swirling around + side flares, two black spheres flanking (dark alpha orbs).

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Neon #111111 t0 x3; invisible anchors: 10
- MeshParts: `12812752275` x1, `10695004167` x1
- Other: PointLight #291aff B10 R15 x2; PointLight #b218ff B5 R20 x2; PointLight #000000 B100 R33 x1
- Emitters (top recipes):
  - x1 · `84005297314519` flipbook glitch symbols (dup of 313) · LE -2 · B 0 · FC · flip Grid4x4/OneShot/30 · size[0:1 1:1] · tr[0:1 0.5:0 1:1] · life 0.5 · rate 2 · spd -0.01 · rotSpd -0.1-0.1 · rot -3-3 · z 1 · locked · spread 0.3,0.3 · col 5100ff · Disc/Volume/Outward
  - x1 · `84005297314519` flipbook glitch symbols (dup of 313) · LE 1 · B 100 · FC · flip Grid4x4/OneShot/30 · size[0:1.25 1:0.769] · tr[0:1 0.5:0 1:1] · life 0.5 · rate 2 · spd -0.01 · rotSpd -0.1-0.1 · rot -3-3 · locked · spread 0.3,0.3 · col 1a4fff>2b47ff>b909ff · Disc/Volume/Outward
  - x1 · `3052949762` horizontal thin flare line with soft glow (an… · LE 1 · B 50 · VPar · flip Grid8x8/Random/24-32 · size[0:0.744~0.4 0.051:0.761~0.4 … 1:0.859~0.4] · tr[0:1 0.5:0 1:1] · life 0.375-0.6 · rate 120 · spd 0.08-0.24 · z -0.5 · squash[0:0 0.21:-0.186 … 1:0.115] · drag -10 · col 8b06ff>0f33ff · Disc/Volume/Outward
  - x1 · `89353525350224` grungy noise static tile (dirty) · LE -150 · B 50 · FC · flip Grid4x4/Random/24-32 · size[0:0.929~0.5 0.051:0.951~0.5 … 1:1.074~0.5] · tr[0:1 0.5:0 1:1] · life 0.5 · rate 150 · spd 0.2 · z -1 · drag -10 · col 8b06ff>0f33ff · Disc/Volume/Outward
  - x1 · `83784868925844` flipbook 8x8 faint dark bits · LE 1 · B 300 · VPerp · flip Grid8x8/Loop/24-32 · size[0:0.558~0.3 0.051:0.571~0.3 … 1:0.644~0.3] · tr[0:1 0.5:0 1:1] · life 2.5-3 · rate 40 · spd 0.01 · z 0.1 · locked · col 134aff>1945ff>4b1cff · Sphere/Surface/Outward
  - x1 · `3052949762` horizontal thin flare line with soft glow (an… · LE 1 · B 200 · VPar · size[0:0.279~0.15 0.051:0.285~0.15 … 1:0.322~0.15] · tr[0:1 0.5:0 1:1] · life 2.5-3 · rate 40 · spd 0.001 · z 0.1 · locked · squash[0:0.265 0.059:-0.053 … 1:-6] · drag -6 · col 134aff>1945ff>4b1cff · Sphere/Surface/Outward
  - x1 · `97150015500227` faint scratch arcs · LE -10 · B 0 · VPerp · flip Grid8x8/Loop/24-32 · size[0:0.372~0.2 0.051:0.38~0.2 … 1:0.429~0.2] · tr[0:1 0.5:0 1:1] · life 2.5-3 · rate 70 · spd 0.01 · z 0.2 · locked · col 134aff>1945ff>4b1cff · Sphere/Surface/Outward
  - x1 · `18460775450` sparse speckle dust field · LE 1 · B 150 · FC · flip Grid8x8/Random/24-32 · size[0:0.929~0.5 0.051:0.951~0.5 … 1:1.074~0.5] · tr[0:1 0.5:0 1:1] · life 0.75 · rate 250 · spd -0.2-0.2 · z -0.5 · drag -7 · col 4c34ff · Disc/Volume/Outward
  - x1 · `83784868925844` flipbook 8x8 faint dark bits · LE -5 · B 600 · FC · flip Grid8x8/Loop/24-32 · size[0:1.859~1 0.051:1.902~1 … 1:2.147~1] · tr[0:1 0.5:0 1:1] · life 2.5-3 · rate 5 · spd 0.01 · z -1 · locked · col 134aff>1945ff>4b1cff · Sphere/Surface/Outward
  - x1 · `3113323162` solid white hexagon · LE 1 · B 175 · VPar · flip Grid8x8/Random/24-32 · size[0:0.223~0.12 0.051:0.228~0.12 … 1:0.258~0.12] · tr[0:1 0.5:0 1:1] · life 0.75 · rate 75 · spd -0.02-0.02 · z -0.5 · squash[0:-0.292 1:-3] · drag -7 · col 0f07ff · Disc/Volume/Outward
  - x1 · `84005297314519` flipbook glitch symbols (dup of 313) · LE -2 · B 0 · FC · flip Grid4x4/OneShot/30 · size[0:1 1:1] · tr[0:1 0.5:0 1:1] · life 0.5 · rate 2 · spd -0.01 · rotSpd -0.1-0.1 · rot -3-3 · z 1 · locked · spread 0.3,0.3 · col 5100ff · Disc/Volume/Outward
  - x1 · `84005297314519` flipbook glitch symbols (dup of 313) · LE 1 · B 100 · FC · flip Grid4x4/OneShot/30 · size[0:1.25 1:0.769] · tr[0:1 0.5:0 1:1] · life 0.5 · rate 2 · spd -0.01 · rotSpd -0.1-0.1 · rot -3-3 · locked · spread 0.3,0.3 · col 1a4fff>2b47ff>b909ff · Disc/Volume/Outward
  - x1 · `3052949762` horizontal thin flare line with soft glow (an… · LE 1 · B 50 · VPar · flip Grid8x8/Random/24-32 · size[0:0.744~0.4 0.051:0.761~0.4 … 1:0.859~0.4] · tr[0:1 0.5:0 1:1] · life 0.375-0.6 · rate 120 · spd 0.08-0.24 · z -0.5 · squash[0:0 0.21:-0.186 … 1:0.115] · drag -10 · col 8b06ff>0f33ff · Disc/Volume/Outward
  - x1 · `89353525350224` grungy noise static tile (dirty) · LE -150 · B 50 · FC · flip Grid4x4/Random/24-32 · size[0:0.929~0.5 0.051:0.951~0.5 … 1:1.074~0.5] · tr[0:1 0.5:0 1:1] · life 0.5 · rate 150 · spd 0.2 · z -1 · drag -10 · col 8b06ff>0f33ff · Disc/Volume/Outward
  - …87 more distinct recipes
- Beams:
  - x16 · `84005297314519` flipbook glitch symbols (dup of 313) · LE 1 · B 10 · face · Stretch · len 0.1 · w 0.5/0.5 · curve 0/0 · seg 10 · tspd 10 · tr[0:1 0.101:1 … 1:1] · col 140cff · z 0.1
  - x16 · `91681350254173` vertical light streak columns (beam) · LE 1 · B 30 · face · Stretch · len 0.1 · w 1/1 · curve 0/0 · seg 10 · tspd 1 · tr[0:1 0.101:1 … 1:1] · col d919ff · z 0.1
  - x16 · `6806785166` spring coil helix (vertical spiral beam) · LE 1 · B 25 · face · Stretch · len 0.1 · w 0.75/0.75 · curve 0/0 · seg 10 · tspd 5 · tr[0:1 0.101:1 … 1:1] · col 0e2eff · z 0.1
  - x16 · `74708732229945` flipbook 4x4 crescent/leaf flicks dark · LE 1 · B 10 · 3D · Stretch · len 0.1 · w 5/5 · curve 0/0 · seg 10 · tspd 0.5 · tr[0:1 0.2:0.746 … 1:1] · col 2727ff
  - x16 · `18140248952` flipbook sparkle ring bursts · LE 1 · B 20 · 3D · Stretch · len 0.1 · w 8/8 · curve 0/0 · seg 10 · tspd 0.6 · tr[0:1 0.2:0.746 … 1:1] · col 5825ff
  - x16 · `16520870801` crescent arc with bright point (slash/moon fl… · LE 1 · B 50 · 3D · Stretch · len 0.5 · w 32/32 · curve 0/0 · seg 100 · tspd 0.6 · tr[0:1 0.2:0.746 … 1:1] · col 0e06ff
  - x8 · `139710406632503` invisible · LE 1 · B 10 · 3D · Stretch · len 0.1 · w 6/8 · curve 8/8 · seg 10 · tspd 1 · tr[0:0 1:0] · col 641cff
  - x8 · `18450523933` faint noisy dust cloud · LE 0 · B 10 · 3D · Stretch · len 0.1 · w 8/8 · curve 8/8 · seg 10 · tspd 1 · tr[0:0 1:0] · col 161238
  - …6 more distinct recipes
