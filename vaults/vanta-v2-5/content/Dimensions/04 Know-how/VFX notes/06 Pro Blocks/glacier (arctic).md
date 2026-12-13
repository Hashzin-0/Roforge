---
tags: [pro-block, map/arctic]
map: arctic
source: vfx test ReplicatedStorage.arctic.glacier
---
# glacier (Arctic)

Pro block from `ReplicatedStorage.arctic.glacier` in the vfx test place. (extents 309.487,323.478,289.532; 62 emitters, 54 beams, 0 trails)

Map catalog: [[Arctic Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Slate #adbcea t0 x6, MeshPart ForceField #88a2ea t-5 x6, Part Plastic #a3a2a5 t0 x4, Part ForceField #435c8b t-12 x1, MeshPart Neon #798dff t0.9 x1, MeshPart Glacier #5b7398 t0 x1; invisible anchors: 15
- MeshParts: `903888897` x2, `101901137359080` x2, `74297329961380` x2, `5922912719` x1, `113272920859301` x1, `5946436521` x1
- Other: Texture `14050889274` aurora curtain / icicle flame… t0 x6; PointLight #8fbcff B5 R120 x4; Highlight fill #3f3f3f t1.05 out #ffffff t0.99 Occluded x1; PointLight #5a99ff B2 R40 x1; PointLight #c2d2ff B35 R120 x1; PointLight #ffffff B12 R60 x1
- Emitters (top recipes):
  - x1 · `74212672665535` faint ring with bright arc highlight (bubble/… · LE 1 · B 0.05 · VPerp · size[0:80 1:80] · tr[0:1 0.508:0.188 1:1] · life 4 · rate 0.5 · spd 0.727 · rotSpd -11-11 · rot -360-360 · z 0.05 · locked · ts 0.5 · col 517fff
  - x1 · `87170178422305` flipbook 4x4 small spark splats fading · LE 0.5 · B 3 · VPerp · flip Grid4x4/OneShot/1 · size[0:0 0.1:16~16 … 1:159.999~20] · tr[0:0 1:0] · life 3 · rate 0.33 · spd 0.002 · rot -360-360 · z 0.1 · locked · ts 0.5 · col 589bf3>85aaf4>86abf4
  - x1 · `74302242594528` faint ring of specks · LE 1 · B 22 · VPerp · size[0:72.727 1:72.727] · tr[0:1 0.508:0.188 1:1] · life 4 · rate 1 · spd 0.364 · rotSpd -11-11 · rot -360-360 · locked · ts 0.5 · col 6fadff>7bb4ff
  - x1 · `90596369649487` invisible/faint · LE 1 · B 55 · VPerp · size[0:72.727 1:72.727] · tr[0:1 0.508:0.188 1:1] · life 4 · rate 2 · spd 0.364 · rotSpd -6-7 · rot -360-360 · locked · ts 0.5 · col 6fadff>7bb4ff
  - x1 · `90573478918250` thin circle ring outline · LE 1 · B 0.64 · VPerp · size[0:142 1:142] · tr[0:1 0.501:0 1:1] · life 3 · rate 2 · spd 0.001 · z 0.1 · locked · ts 0.5 · col 5896f3
  - x1 · `90573478918250` thin circle ring outline · LE 1 · B 0.065 · VPerp · size[0:142 1:142] · tr[0:1 0.501:0 1:1] · life 3 · rate 1 · spd 4.836 · z 0.1 · locked · ts 0.5 · col 57a0f3
  - x1 · `86384123147008` soft smoky ring · LE 1 · B 3 · VPerp · size[0:80 1:80] · tr[0:1 0.503:0.294~0.222 1:1] · life 4 · rate 0.5 · spd 0.364 · rotSpd -11-11 · rot -360-360 · locked · ts 0.5 · col 6fadff>a4cbff
  - x1 · `114766455290391` on black: glowing swirl orb with streaks · LE 1 · B 1 · VPerp · size[0:32 1:32] · tr[0:1 0.501:0 1:1] · life 3 · rate 2 · spd 0.001 · z 0.1 · locked · ts 0.5 · col 6192f3>61aaf3
  - x1 · `131784305937906` on black: flipbook 4x4 sparkle rings breaking · LE 1 · B 2 · VPerp · flip Grid4x4/Loop/0/rand · size[0:0 0.1:4.8~4.8 … 1:48~24] · tr[0:0 0.505:0 1:1] · life 3 · rate 1 · spd 0.001 · rot -360-360 · z 0.1 · locked · ts 0.5 · col 6aa8f3 · BURST(disabled)
  - x1 · `81568543378972` ring with smoky/icy crescent edge · LE 1 · B 3 · VPerp · size[0:61.44 1:61.44] · tr[0:1 0.501:0.119~0.094 1:1] · life 4 · rate 0.4 · spd 0.349 · rotSpd -11-11 · rot -360-360 · z 0.05 · locked · ts 0.5 · col 6fadff>86b4ff
  - x1 · `92480710176023` faint thin ring · LE 1 · B 0.3 · VPerp · size[0:115.602 1:115.602] · tr[0:1 0.508:0.188 1:1] · life 4 · rate 0.75 · spd 0.657 · rotSpd -11-11 · rot -360-360 · z 0.05 · locked · ts 0.5 · col 6fadff>7bb4ff
  - x1 · `138032554720676` faint dark ring/bubble outline · LE 1 · B 1.65 · VPerp · size[0:128 1:128] · tr[0:1 0.508:0.188 1:1] · life 4 · rate 0.5 · spd 0.727 · rotSpd -22-22 · rot -360-360 · z 0.05 · locked · ts 0.5 · col 6fadff>86b4ff
  - x1 · `138032554720676` faint dark ring/bubble outline · LE -3 · B 2 · VPerp · size[0:64 1:64] · tr[0:1 0.508:0.188 1:1] · life 4 · rate 0.5 · spd 0.364 · rotSpd -11-11 · rot -360-360 · z -0.05 · locked · ts 0.5 · col 7ba9ff>86c7ff
  - x1 · `114766455290391` on black: glowing swirl orb with streaks · LE 1 · B 1 · VPerp · size[0:0 0.1:5.804 … 1:58.036] · tr[0:1 0.302:0 0.697:0 1:1] · life 4 · rate 0.5 · spd 0.879 · rot -360-360 · z 0.05 · locked · ts 0.5 · col 6fb9ff>7daeff · BURST(disabled)
  - …48 more distinct recipes
- Beams:
  - x24 · `11624551967` thick lightning bolt strip bright core · LE 1 · B 3 · face · Stretch · len 1 · w 4/0 · curve 0/0 · seg 10 · tspd 3 · tr[0:1 0.1:0 1:0] · col 61a8ff
  - x14 · `107454342224231` vertical streak lines (rain/scratch strip) · LE 1 · B 0.15 · 3D · Wrap · len 960 · w 446.875/8.125 · curve 0/-81.25 · seg 7 · tspd 0.02 · tr[0:1 0.29:0.688 0.48:1 1:1] · col 86baff>467dff
  - x2 · `111048811919632` on black: twisted double-helix ribbon strands… · LE 1 · B 12 · face · Stretch · len 0.1 · w 56/0 · curve -55/0 · seg 45 · tspd 0.01 · tr[0:1 0.505:0 1:1] · col 5392ff
  - x2 · `111048811919632` on black: twisted double-helix ribbon strands… · LE 1 · B 12 · face · Stretch · len 0.1 · w 56/0 · curve 55/0 · seg 45 · tspd 0.01 · tr[0:1 0.505:0 1:1] · col 5392ff
  - x2 · `112026818256420` on black: chromatic vertical crack streak (le… · LE 1 · B 12 · face · Stretch · len 2 · w 100/25 · curve -55/0 · seg 45 · tspd 0.04 · tr[0:1 0.085:0 … 1:1] · col 5392ff
  - x2 · `112026818256420` on black: chromatic vertical crack streak (le… · LE 1 · B 12 · face · Stretch · len 2 · w 100/25 · curve 55/0 · seg 45 · tspd 0.04 · tr[0:1 0.085:0 … 1:1] · col 5392ff
  - x1 · `103154446443770` twisting smoke column strip (vertical wisp) · LE 0.15 · B 2.27 · 3D · Stretch · len 1 · w 209/209 · curve 40.829/40.829 · seg 200 · tspd -0.01 · tr[0:0 1:0] · col 78aeff
  - x1 · `103154446443770` twisting smoke column strip (vertical wisp) · LE 0.15 · B 2.27 · 3D · Stretch · len 1 · w 209/209 · curve 40.829/40.83 · seg 200 · tspd -0.01 · tr[0:0 1:0] · col 78aeff
  - …6 more distinct recipes
