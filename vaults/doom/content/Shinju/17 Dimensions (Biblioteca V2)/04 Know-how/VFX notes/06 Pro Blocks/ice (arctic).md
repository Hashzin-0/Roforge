---
tags: [pro-block, map/arctic]
map: arctic
source: vfx test ReplicatedStorage.arctic.ice
---
# ice (Arctic)

Pro block from `ReplicatedStorage.arctic.ice` in the vfx test place. (extents 6,6,6; 31 emitters, 0 beams, 0 trails)

Map catalog: [[Arctic Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Neon #cae8ff t0 x1, MeshPart Neon #ffffff t0 x1, MeshPart ForceField #b5e8ff t0.5 x1, MeshPart Ice #b5e8ff t0 x1, MeshPart Neon #617686 t0 x1, Part ForceField #78b3ff t-10 x1; invisible anchors: 4
- MeshParts: `81090068273594` x3, `133898730493339` x2, `11801122501` x1
- Other: Highlight fill #1900ff t1 out #006bff t0 AlwaysOnTop x2
- Emitters (top recipes):
  - x1 · `74048537509914` flipbook 8x8 shard/flake debris white · LE 1 · B 1 · FC · flip Grid8x8/Loop/8-10/rand · size[0:0.1~0.1 1:0] · tr[0:1 0.504:0.813~0.188 1:1] · life 2-3 · rate 15 · spd 0 · rot -180-180 · z 2 · acc 0,-0.1,0 · spread 15,15 · col 4000ff
  - x1 · `13336761812` flipbook 4x4 fire/flame burst dissipating · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/3-10 · size[0:1.8 1:1.163] · tr[0:1 0.501:0.806~0.112 1:1] · life 5-6 · rate 10 · spd 0.001 · rotSpd -2-2 · rot -180-180 · col 006bff
  - x1 · `13336761812` flipbook 4x4 fire/flame burst dissipating · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/3-10 · size[0:1.8 1:1.163] · tr[0:1 0.501:0.806~0.112 1:1] · life 5-6 · rate 10 · spd 0.001 · rotSpd -2-2 · rot -180-180 · col 006bff
  - x1 · `13336761812` flipbook 4x4 fire/flame burst dissipating · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/3-10 · size[0:1.8 1:1.163] · tr[0:1 0.501:0.806~0.112 1:1] · life 5-6 · rate 10 · spd 0.001 · rotSpd -2-2 · rot -180-180 · col 006bff
  - x1 · `13336761812` flipbook 4x4 fire/flame burst dissipating · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/3-10 · size[0:1.8 1:1.163] · tr[0:1 0.501:0.806~0.112 1:1] · life 5-6 · rate 10 · spd 0.001 · rotSpd -2-2 · rot -180-180 · col 006bff
  - x1 · `13336761812` flipbook 4x4 fire/flame burst dissipating · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/3-10 · size[0:1.8 1:1.163] · tr[0:1 0.501:0.806~0.112 1:1] · life 5-6 · rate 10 · spd 0.001 · rotSpd -2-2 · rot -180-180 · col 006bff
  - x1 · `13336761812` flipbook 4x4 fire/flame burst dissipating · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/3-10 · size[0:1.8 1:1.163] · tr[0:1 0.501:0.806~0.112 1:1] · life 5-6 · rate 10 · spd 0.001 · rotSpd -2-2 · rot -180-180 · col 006bff
  - x1 · `11846336638` flipbook 4x4 impact splash/spike burst · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/3-10 · size[0:0.563~0.188 1:0] · tr[0:1 0.501:0.806~0.112 1:1] · life 4-6 · rate 15 · spd 0.001 · rotSpd -2-2 · rot -180-180 · col 006bff
  - x1 · `11846336638` flipbook 4x4 impact splash/spike burst · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/3-10 · size[0:0.563~0.188 1:0] · tr[0:1 0.501:0.806~0.112 1:1] · life 4-6 · rate 15 · spd 0.001 · rotSpd -2-2 · rot -180-180 · col 006bff
  - x1 · `11846336638` flipbook 4x4 impact splash/spike burst · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/3-10 · size[0:0.563~0.188 1:0] · tr[0:1 0.501:0.806~0.112 1:1] · life 4-6 · rate 15 · spd 0.001 · rotSpd -2-2 · rot -180-180 · col 006bff
  - x1 · `11846336638` flipbook 4x4 impact splash/spike burst · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/3-10 · size[0:0.563~0.188 1:0] · tr[0:1 0.501:0.806~0.112 1:1] · life 4-6 · rate 15 · spd 0.001 · rotSpd -2-2 · rot -180-180 · col 006bff
  - x1 · `11846336638` flipbook 4x4 impact splash/spike burst · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/3-10 · size[0:0.563~0.188 1:0] · tr[0:1 0.501:0.806~0.112 1:1] · life 4-6 · rate 15 · spd 0.001 · rotSpd -2-2 · rot -180-180 · col 006bff
  - x1 · `11846336638` flipbook 4x4 impact splash/spike burst · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/3-10 · size[0:0.563~0.188 1:0] · tr[0:1 0.501:0.806~0.112 1:1] · life 4-6 · rate 15 · spd 0.001 · rotSpd -2-2 · rot -180-180 · col 006bff
  - x1 · `13455668887` flipbook 4x4 big cloud puff bursts dissipating · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/3-10 · size[0:0.48 1:0.48] · tr[0:1 0.501:0.806~0.112 1:1] · life 4-6 · rate 10 · spd 0.001 · rotSpd -2-2 · rot -180-180 · col 006bff
  - …17 more distinct recipes
