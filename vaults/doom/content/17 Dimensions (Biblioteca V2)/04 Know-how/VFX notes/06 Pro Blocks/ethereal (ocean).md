---
tags: [pro-block, map/ocean]
map: ocean
source: vfx test ReplicatedStorage.ocean.ethereal
---
# ethereal (Ocean)

Pro block from `ReplicatedStorage.ocean.ethereal` in the vfx test place. (extents 20,19.5,20; 24 emitters, 84 beams, 0 trails)

Map catalog: [[Ocean Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part ForceField #83a4ff t0.9 x1, MeshPart ForceField #6c98ff t0 x1, Part ForceField #213141 t0.2 x1, MeshPart ForceField #6c98ff t-6 x1, MeshPart Neon #617eff t0 x1, MeshPart ForceField #000000 t0.2 x1; invisible anchors: 6
- MeshParts: `116309038552133` x2, `103748134777219` x1, `124751891255457` x1
- Other: PointLight #87a7ff B1 R30 x1; Highlight fill #cdff42 t2 out #ffffff t0.4 Occluded x1
- Emitters (top recipes):
  - x1 · `71358984643933` dusty speckle ring cloud · LE 1 · B 1 · FC · size[0:6 1:6] · tr[0:1 0.504:0 1:1] · life 2-5 · rate 12 · spd 0.001 · rotSpd -10-10 · rot -360-360 · z 1 · locked · col 689dff · Sphere/Volume/Outward
  - x1 · `111264901914115` speckle nebula cluster · LE 0 · B 0.3 · FC · size[0:12 1:12] · tr[0:1 0.497:0.775 1:1] · life 2-5 · rate 12 · spd 0.001 · rotSpd -10-10 · rot -360-360 · z -10 · locked · col 5e96ff · Sphere/Volume/Outward
  - x1 · `129568142890714` faint smoky ring · LE 1 · B 1 · FC · size[0:6~0.813 1:4.875~0.75] · tr[0:1 0.504:0 1:1] · life 2-5 · rate 8 · spd 0.001 · rotSpd -10-10 · rot -360-360 · z -1 · locked · col 689dff · Sphere/Volume/Outward
  - x1 · `129568142890714` faint smoky ring · LE 1 · B 0.15 · VPerp · size[0:17 1:17] · tr[0:1 0.504:0 1:1] · life 3 · rate 12 · spd 0.001 · rotSpd -10-10 · rot -360-360 · z -1 · locked · spread 180,0 · col 689dff
  - x1 · `18870856433` two tiny dots (sparse) · LE 1 · B 3 · FC · size[0:3 1:3] · tr[0:1 0.419:1 0.673:0 1:1] · life 5 · rate 10 · spd 26 · rotSpd 55 · rot 45 · z -1 · locked · drag 4 · spread 0,180 · col 6895ff
  - x1 · `111929153399942` very faint tiny speck stars · LE 1 · B 10 · FC · flip Grid2x2/OneShot/1 · size[0:6 1:6] · tr[0:1 0.199:0 … 1:1] · life 2-5 · rate 3 · spd 0.001 · rotSpd -10-10 · rot -360-360 · z 1 · locked · col 689dff · Sphere/Volume/Outward
  - x1 · `18870856433` two tiny dots (sparse) · LE 1 · B 6 · FC · size[0:2.9 1:2.9] · tr[0:1 0.504:0 1:1] · life 2.667-6.667 · rate 6.75 · spd 0.75-1.5 · rotSpd -41.25-41.25 · rot -360-360 · z 1 · locked · spread 360,360 · col 4570ff · Sphere/Surface/Outward
  - x1 · `16879578139` flipbook 8x8 small curved flakes · LE 1 · B 5 · FC · flip Grid8x8/OneShot/0.75 · size[0:0.35~0.33 1:0.26~0.12] · tr[0:1 0.2:0 … 1:1] · life 4-8 · rate 14.25 · spd 1.5-2.25 · rotSpd -41.25-41.25 · rot -360-360 · z 1 · locked · spread 360,360 · col 4570ff · Sphere/Volume/Outward
  - x1 · `72596724147924` blurry smeared cloud · LE 1 · B 0.5 · VPerp · size[0:3~0.438 1:3~0.75] · tr[0:1 0.504:0 1:1] · life 2-5 · rate 15 · spd 0.001 · rotSpd -10-10 · rot -360-360 · z 1 · locked · col 4b7eff · Sphere/Surface/Outward
  - x1 · `8890659125` small twisted wisp (figure-8 glow) · LE 1 · B 0.65 · VPerp · flip Grid8x8/OneShot/1 · size[0:3.086 1:1.806] · tr[0:1 0.495:0 1:1] · life 4 · rate 16 · spd 0.001 · rot -360-360 · z 1 · locked · col 557aff · Sphere/Surface/Outward
  - x1 · `122095002207836` sparkle cluster · LE 1 · B 0.8 · VPerp · size[0:3.688 1:3] · tr[0:1 0.504:0 1:1] · life 2-5 · rate 5 · spd 0.001 · rotSpd -10-10 · rot -360-360 · z 1 · locked · col 4570ff · Sphere/Surface/Outward
  - x1 · `129686026550546` splatter speckle cloud (foam) · LE 1 · B 0.3 · VPerp · size[0:2.93 1:2.93] · tr[0:1 0.504:0 1:1] · life 2-5 · rate 10 · spd 0.001 · rotSpd -10-10 · rot -360-360 · z 1 · locked · col 5993ff · Sphere/Surface/Outward
  - x1 · `130665832047450` very faint dust · LE 1 · B 40 · FC · size[0:3.6~0.525 1:3.6~0.9] · tr[0:1 0.504:0 1:1] · life 2-5 · rate 15 · spd 0.001 · rotSpd 20 · rot -360-360 · z 1 · locked · col 4d7aff · Sphere/Surface/Outward
  - x1 · `129275412277054` flipbook 8x8 small bubble/foam bits · LE 1 · B 0.15 · VPerp · flip Grid8x8/OneShot/1 · size[0:3.4~0.372 0.995:3.453~0.006 1:1.116] · tr[0:1 0.498:0 1:1] · life 4 · rate 25 · spd 0.001 · rot -360-360 · z 1 · locked · col 5373ff · Sphere/Surface/Outward
  - …10 more distinct recipes
- Beams:
  - x36 · `106439449216814` on black: vertical glitter drip strip (beam) · LE 1 · B 0.3 · 3D · Stretch · len 2 · w 0/30 · curve 0/10 · seg 3 · tspd 0.1 · tr[0:0 1:1] · col 000000>5a83ff>1d2951
  - x36 · `102798883322216` on black: vertical faint glitter drips (beam) · LE 1 · B 8 · 3D · Stretch · len 1 · w 0/27 · curve 0/10 · seg 50 · tspd 0.1 · tr[0:0 1:1] · col 000000>598bff>1d2951
  - x4 · `84335294670524` faint jellyfish/eye-like wisps · LE 1 · B 5 · 3D · Stretch · len 0.1 · w 15/0 · curve -12/-6 · seg 10 · tspd 0.1 · tr[0:1 0.196:0 0.807:0 1:1] · col 5b8cff
  - x4 · `12352572126` on black: wispy smoke lines tile (beam) · LE 1 · B 0.1 · 3D · Stretch · len 0.1 · w 24/0 · curve -12/-6 · seg 10 · tspd 0.1 · tr[0:1 0.196:0 0.807:0 1:1] · col 5b8cff
  - x1 · `84335294670524` faint jellyfish/eye-like wisps · LE 1 · B 0.2 · 3D · Stretch · len 0.1 · w 0/15 · curve -13.8/13.8 · seg 25 · tspd -0.125 · tr[0:1 0.12:0 … 1:1] · col 547fff
  - x1 · `84335294670524` faint jellyfish/eye-like wisps · LE 1 · B 0.2 · 3D · Stretch · len 0.1 · w 15/0 · curve 13.8/-13.8 · seg 25 · tspd 0.125 · tr[0:1 0.12:0 … 1:1] · col 547fff
  - x1 · `84335294670524` faint jellyfish/eye-like wisps · LE 1 · B 0.2 · 3D · Stretch · len 0.1 · w 0/15 · curve 13.8/-13.8 · seg 25 · tspd 0.125 · tr[0:1 0.12:0 … 1:1] · col 547fff
  - x1 · `84335294670524` faint jellyfish/eye-like wisps · LE 1 · B 0.2 · 3D · Stretch · len 0.1 · w 15/0 · curve -13.8/13.8 · seg 25 · tspd -0.125 · tr[0:1 0.12:0 … 1:1] · col 547fff
