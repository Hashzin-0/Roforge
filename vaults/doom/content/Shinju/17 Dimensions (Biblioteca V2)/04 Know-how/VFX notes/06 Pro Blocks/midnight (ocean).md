---
tags: [pro-block, map/ocean]
map: ocean
source: vfx test ReplicatedStorage.ocean.midnight
---
# midnight (Ocean)

Pro block from `ReplicatedStorage.ocean.midnight` in the vfx test place. (extents 10.2,5.44,10.2; 30 emitters, 0 beams, 0 trails)

Map catalog: [[Ocean Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #111111 t0.2 x1; invisible anchors: 4
- Emitters (top recipes):
  - x1 · `13365068138` flipbook 8x8 tiny dim dots · LE 0 · B 0 · VPerp · flip Grid8x8/OneShot/1 · size[0:2.125 1:9.126~0.68] · tr[0:0 1:0] · life 2-3 · rate 15 · spd 0.001 · rot -360-360 · z 0.002 · col 000000
  - x1 · `106835138892794` faint star specks · LE 1 · B 0.1 · VPerp · size[0:2.125 1:5.448~0.68] · tr[0:1 0.5:0 1:1] · life 0.8-1.25 · rate 13 · spd 0.001 · rot -360-360 · z 0.004 · col 0049c2
  - x1 · `13365068138` flipbook 8x8 tiny dim dots · LE 1 · B 1 · VPerp · flip Grid8x8/OneShot/1 · size[0:2.125 1:9.126~0.68] · tr[0:0 1:0] · life 2-3 · rate 5 · spd 0.001 · rot -360-360 · z 0.002 · col 001033
  - x1 · `6246398215` double glossy ring arcs (bubble ring) · LE 1 · B 0.1 · VPerp · flip Grid8x8/OneShot/1 · size[0:0 1:3.655] · tr[0:1 0.499:0.544 1:1] · life 1-2 · rate 8 · spd 0.001 · rot -360-360 · z 0.003 · col 0049c2
  - x1 · `106835138892794` faint star specks · LE 1 · B 1.25 · VPerp · size[0:2.125 1:5.448~0.68] · tr[0:1 0.5:0 1:1] · life 0.8-1.25 · rate 5 · spd 0.001 · rot -360-360 · z 0.004 · col 0049c2
  - x1 · `13365068138` flipbook 8x8 tiny dim dots · LE 1 · B 0.1 · VPerp · flip Grid8x8/OneShot/1 · size[0:2.125 1:9.126~0.68] · tr[0:0 1:0] · life 2-3 · rate 5 · spd 0.001 · rot -360-360 · z 0.004 · col 0049c2
  - x1 · `10372847108` thick wispy ring (foamy ring) · LE 0 · B 0 · VPerp · size[0:1.105 1:4.335~1.317] · tr[0:1 0.5:0.375 1:1] · life 1-1.25 · rate 15 · spd 0.001 · rot -360-360 · z 0.005 · col 000000
  - x1 · `120320962206652` thin crescent arc large · LE 0 · B 0 · VPerp · size[0:1.105 1:4.335~1.317] · tr[0:1 0.5:0 1:1] · life 1-1.25 · rate 15 · spd 0.001 · rot -360-360 · z 0.005 · col 000000
  - x1 · `120320962206652` thin crescent arc large · LE 1 · B 0.5 · VPerp · size[0:1.105 1:3.23~1.317] · tr[0:1 0.5:0 1:1] · life 1-1.25 · rate 15 · spd 0.001 · rot -360-360 · z 0.005 · col 0049c2
  - x1 · `10372847108` thick wispy ring (foamy ring) · LE 1 · B 0.1 · VPerp · size[0:1.105 1:4.335~1.317] · tr[0:1 0.5:0.375 1:1] · life 1-1.25 · rate 5 · spd 0.001 · rot -360-360 · z 0.006 · col 0049c2
  - x1 · `91458692181989` shattered glass crack web · LE 0 · B 1 · VPerp · size[0:0.68 1:1.615] · tr[0:1 0.499:0.581 1:1] · life 2-3 · rate 15 · spd 0.001 · rot -360-360 · z 0.1 · col 000000 · Disc/Volume/Outward
  - x1 · `17223810605` wispy vortex ring (thick) · LE 0 · B 1 · VPerp · size[0:0.382 1:1.02] · tr[0:1 0.5:0.25 1:1] · life 0.8-1.25 · rate 40 · spd 0.001 · rot -360-360 · z 0.1 · col 000000 · Disc/Volume/Outward
  - x1 · `99369537300149` soft haze orb · LE 0 · B 1 · VPerp · size[0:1.232 1:2.21] · tr[0:1 0.5:0.512 1:1] · life 0.8-1.25 · rate 40 · spd 0.001 · rot -360-360 · z 0.1 · col 000000 · Disc/Volume/Outward
  - x1 · `8030760338` tiny hard dot glow · LE -3 · B 1 · FC · size[0:0.68~0.298 1:0] · tr[0:1 0.5:0 1:0] · life 2-4 · rate 12 · spd 0.17-0.34 · z -1 · acc 0,0.68,0 · spread 25,25 · col 0069c2
  - …16 more distinct recipes
