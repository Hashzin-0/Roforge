---
tags: [pro-block, map/glitch]
map: glitch
source: vfx test ReplicatedStorage.glitch.amalgam
---
# amalgam (Glitch)

Pro block from `ReplicatedStorage.glitch.amalgam` in the vfx test place. (extents 119.855,95.819,119.855; 21 emitters, 0 beams, 0 trails)

Map catalog: [[Glitch Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Neon #49aaff t0 x1, MeshPart Neon #6225d1 t0 x1, MeshPart Neon #000000 t0 x1, MeshPart Marble #b2afff t0 x1, MeshPart Neon #595959 t0.75 x1, MeshPart ForceField #000000 t0 x1; invisible anchors: 17
- MeshParts: `12812752275` x6, `6494551359` x1
- Other: SurfaceLight #000000 B1 R60 x10; SurfaceLight #ff2cc0 B1 R39 x5; SurfaceLight #26ff59 B1 R39 x5; SpotLight #000000 B1.0000000138484279e+24 R16 x2; Highlight fill #e065f0 t-10 out #4255ff t-10000000 Occluded x1; Highlight fill #d633ff t-10 out #000000 t-10000000 Occluded x1; Highlight fill #d7d7f5 t-15 out #000000 t1 Occluded x1; SpotLight #7d0cff B1000000 R51 x1
- Emitters (top recipes):
  - x1 · `75542841051997` 4-point star flare thin · LE -1 · B 11 · VPerp · flip Grid8x8/OneShot/100 · size[0:4.5 1:4.5] · tr[0:1 0.5:0 1:1] · life 1 · rate 100 · spd 0.01 · rot 45 · z 5 · locked · spread 180,0 · col 762f00
  - x1 · `105542632319158` 4-point star flare with dark outline (stylize… · LE -3 · B 10000 · VPerp · flip Grid8x8/OneShot/100 · size[0:4.5 1:4.5] · tr[0:1 0.5:0 1:1] · life 1 · rate 100 · spd 0.01 · rot 45 · z 2.02 · locked · spread 180,0 · col 7818ff
  - x1 · `77466523484849` chromatic 4-point cross flare · LE -100 · B 10000 · VPerp · flip Grid8x8/OneShot/100 · size[0:5.5 1:5.5] · tr[0:1 0.5:0 1:1] · life 1 · rate 100 · spd 0.01 · rot 45 · z 2.01 · locked · spread 180,0 · col 991dff
  - x1 · `92489502550990` thin 4-point cross flare, very long thin · LE -20 · B 18 · VPerp · size[0:0 1:10] · tr[0:1 0.5:0 1:1] · life 2 · rate 1 · spd 0.01 · rotSpd 30 · z 3 · locked · col ffffff
  - x1 · `92489502550990` thin 4-point cross flare, very long thin · LE -20 · B 18 · VPerp · size[0:0 1:10] · tr[0:1 0.5:0 1:1] · life 2 · rate 1 · spd 0.01 · rotSpd 30 · z 2.99 · locked · col ffffff
  - x1 · `92489502550990` thin 4-point cross flare, very long thin · LE -20 · B 18 · VPerp · size[0:0 1:10] · tr[0:1 0.5:0 1:1] · life 2 · rate 1 · spd 0.01 · rotSpd 30 · z 2.98 · locked · col ffffff
  - x1 · `135345122142415` dense fine speckle disc (particle cloud) · LE -5 · B 30 · VPerp · flip Grid8x8/OneShot/100 · size[0:1.953~0.592 1:1.982~0.592] · tr[0:1 0.5:0 1:1] · life 3 · rate 300 · spd 0.01 · z 1 · locked · col 9d00ff · Sphere/Surface/Outward
  - x1 · `97240055953130` concentric square ripple (tunnel squares) · LE 1 · B 2 · VPerp · flip Grid4x4/OneShot/100 · size[0:1.953~0.592 1:1.982~0.592] · tr[0:1 0.5:0 1:1] · life 0.5-1 · rate 300 · spd 0.01 · z 2 · locked · col ff7777 · Sphere/Surface/Outward
  - x1 · `111264901914115` speckle nebula cluster · LE 1 · B 1000 · VPerp · size[0:2.959~0.592 1:2.929~0.592] · tr[0:1 0.5:0 1:1] · life 0.1-0.4 · rate 250 · spd 0.01 · rot -180-180 · z 2.1 · locked · col 002762 · Sphere/Surface/Outward
  - x1 · `18460775450` sparse speckle dust field · LE -5 · B 10000 · VPerp · size[0:2.959~0.592 1:2.929~0.592] · tr[0:1 0.5:0 1:1] · life 0.1-0.4 · rate 250 · spd 0.01 · z 2.11 · locked · col ff0004 · Sphere/Surface/Outward
  - x1 · `84780559857749` chromatic glitch fragments (rainbow smears) · LE -5 · B 100 · VPerp · size[0:1.746~0.592 1:1.746~0.592] · tr[0:1 0.5:0 1:1] · life 0.1-0.2 · rate 500 · spd 0.01 · z 2.12 · locked · squash[0:-1 1:-1] · col ffffff · Sphere/Surface/Outward
  - x1 · `84780559857749` chromatic glitch fragments (rainbow smears) · LE -5 · B 100 · VPerp · size[0:1.746~0.592 1:1.746~0.592] · tr[0:1 0.5:0 1:1] · life 0.1-0.2 · rate 300 · spd 0.01 · z 2.12 · locked · squash[0:-1 1:-1] · col ffffff · Sphere/Surface/Outward
  - x1 · `106136255464464` tangled glowing tendril (smoke vein) · LE -2 · B 5 · VPerp · flip Grid8x8/OneShot/100 · size[0:2.189~0.592 1:2.041~0.592] · tr[0:1 0.5:0 1:1] · life 0.5-1 · rate 90 · spd 0.01 · z 2.2 · locked · col ffffff · Sphere/Surface/Outward
  - x1 · `18460775450` sparse speckle dust field · LE -10 · B 10 · FC · size[0:5.148~1.095 1:5.207~1.213] · tr[0:1 0.5:0 1:1] · life 0.5-1 · rate 18 · spd 0.01 · z 2.3 · locked · col ff0000 · Sphere/Volume/Outward
  - …7 more distinct recipes
