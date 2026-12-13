---
tags: [pro-block, map/lava]
map: lava
source: vfx test ReplicatedStorage.lava.scorched
---
# scorched (Lava)

Pro block from `ReplicatedStorage.lava.scorched` in the vfx test place. (extents 12,8.001,12; 73 emitters, 4 beams, 0 trails)

Map catalog: [[Lava Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

> [!tip] Tier reference
> This is the user's matching pro block for **Tier 1 (1/5K-1/99K)**. See [[Tier Style Guide#Tier 1]] and [[Rarity Tiers and Size]].

## Screenshot (Play mode, fully loaded)
![[lava_scorched.jpg]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Granite #5b2e19 t0 x100, Part Neon #bf5e3e t0 x1; invisible anchors: 8
- MeshParts: `16329846815` x13
- Other: PointLight #ff5f15 B2 R9 x1
- Emitters (top recipes):
  - x6 · `14050038331` dense tangled wisp cluster · LE -0.5 · B 0 · VPerp · size[0:1.124~0.296 1:1.627~0.503] · tr[0:1 0.5:0 1:1] · life 4-5 · rate 3 · spd 0.01 · rotSpd -4-4 · rot -180-180 · locked · col ff431e · Disc/Surface/Outward
  - x6 · `80514058454844` nearly invisible/very faint texture · LE -2 · B 0 · VPerp · size[0:1.124~0.296 1:1.627~0.503] · tr[0:1 0.5:0 1:1] · life 4-5 · rate 3 · spd 0.01 · rotSpd -4-4 · rot -180-180 · z 0.02 · locked · col ff4a4a · Disc/Surface/Outward
  - x6 · `90005892805641` faint dust cloud · LE 1 · B 20 · VPerp · size[0:1.124~0.296 1:1.627~0.503] · tr[0:1 0.5:0 1:1] · life 4-5 · rate 3 · spd 0.01 · rotSpd -4-4 · rot -180-180 · z 0.01 · locked · col ff4925 · Disc/Surface/Outward
  - x6 · `75012882715286` bright fluffy fire-smoke burst · LE 0 · B 3 · VPerp · size[0:1.124~0.296 1:1.627~0.503] · tr[0:1 0.5:0 1:1] · life 4-5 · rate 3 · spd 0.01 · rotSpd -4-4 · rot -180-180 · z 0.001 · locked · col ff8026 · Disc/Surface/Outward
  - x6 · `7216852031` cloudy noise puff (medium detail) · LE 1 · B 3 · VPerp · size[0:1.124~0.296 1:1.627~0.503] · tr[0:1 0.5:0 1:1] · life 4-5 · rate 3 · spd 0.01 · rotSpd -4-4 · rot -180-180 · z 0.01 · locked · col ec0b03 · Disc/Surface/Outward
  - x6 · `125115541693480` faint dusty arc · LE 1 · B 50 · VPerp · size[0:1.124~0.296 1:0.888~0.296] · tr[0:1 0.5:0 1:1] · life 4-5 · rate 3 · spd 0.01 · rotSpd -20-20 · rot -180-180 · z 0.02 · locked · col ff3705 · Disc/Surface/Outward
  - x4 · `9841245292` dark soft smoke curl · LE 1 · B 10 · FC · size[0:1.509~0.296 1:0] · tr[0:1 0.2:0 … 1:1] · life 2-3 · rate 6.7 · spd 1-2 · rotSpd -4-4 · rot -180-180 · locked · drag -0.1 · acc 0,0.5,0 · spread 8,8 · col 3cabff>ff480b · Disc/Surface/Outward
  - x4 · `126860210777207` bright blotchy fire/smoke chunk · LE 0 · B 0.3 · FC · size[0:1.509~0.296 1:0] · tr[0:1 0.2:0 … 1:1] · life 2-3 · rate 6.7 · spd 1-2 · rotSpd -4-4 · rot -180-180 · z -0.1 · locked · drag -0.1 · acc 0,0.5,0 · spread 8,8 · col 3cabff>ff480b · Disc/Surface/Outward
  - x4 · `15419162005` tiny dot bottom-left · LE 1 · B 250 · FC · size[0:0.533~0.296 1:1.006~0.355] · tr[0:1 0.2:0 … 1:1] · life 1-1.2 · rate 12 · spd 0.5-3 · rotSpd -70-70 · rot -180-180 · locked · ts 0.5 · drag -2 · acc 0,0.5,0 · spread 8,8 · col ff5227 · Disc/Surface/Outward
  - x4 · `14734980747` tiny dot · LE -10 · B 0 · FC · size[0:1.095~0.059 1:1.124~0.059] · tr[0:1 0.2:0 … 1:1] · life 3 · rate 5 · spd 0.5-3 · rotSpd -100-100 · rot -180-180 · z 1 · locked · ts 0.8 · drag -2 · acc 0,0.5,0 · spread 20,20 · col 000000 · Disc/Surface/Outward
  - x4 · `8890667599` faint 4-point dark star glow · LE 1 · B 20 · FC · size[0:0.71~0.296 1:0] · tr[0:1 0.2:0 … 1:1] · life 1-2 · rate 6.7 · spd 1-2 · rotSpd -4-4 · rot -180-180 · locked · acc 0,0.1,0 · spread 8,8 · col ffa467 · Disc/Surface/Outward
  - x1 · `13916934000` faint radial burst · LE 0.9 · B 1 · VPerp · size[0:1.834~0.296 1:8.166] · tr[0:1 0.5:0 1:1] · life 6-7 · rate 5 · spd 0.01 · rotSpd -7-7 · rot -180-180 · z 0.61 · locked · col ff4b1e · Disc/Surface/Outward
  - x1 · `17222880434` wispy spiral ring (tornado ring) · LE -0.5 · B 0 · VPerp · size[0:1.657~0.296 1:7.633] · tr[0:1 0.2:0 … 1:1] · life 6-7 · rate 5 · spd 0.01 · rotSpd -7-7 · rot -180-180 · z 0.2 · locked · col ff5c1c · Disc/Surface/Outward
  - x1 · `15683692190` thin crescent arc · LE 1 · B 12 · VPerp · size[0:2.009~0.207 0.082:2.51~0.204 … 1:7] · tr[0:1 0.5:0 1:1] · life 6-7 · rate 5 · spd 0.01 · rotSpd 50-60 · rot -180-180 · z 0.6 · locked · col ff4203 · Disc/Surface/Outward
  - …14 more distinct recipes
- Beams:
  - x4 · `17561811734` caustic/electric web tile (wrap beam texture) · LE 1 · B 2 · 3D · Stretch · len 0.3 · w 5/14 · curve 0/0 · seg 10 · tspd 0.06 · tr[0:1 0.2:0 … 1:1] · col ff2f0a · z 0.04
