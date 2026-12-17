---
tags: [pro-block, map/void]
map: void
source: vfx test ReplicatedStorage.void.hypergiant
---
# hypergiant (Void)

Pro block from `ReplicatedStorage.void.hypergiant` in the vfx test place. (extents 161.512,161.52,161.512; 11 emitters, 0 beams, 0 trails)

Map catalog: [[Void Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Neon #462517 t0 x1, Part Plastic #111111 t0 x1; invisible anchors: 1
- MeshParts: `7746757129` x1
- Other: PointLight #ff9763 B30 R60 x18
- Emitters (top recipes):
  - x1 · `77608515494657` soft star burst glow · LE 1 · B 0.1 · VPar · size[0:0 0.1:62.994 … 1:394.087] · tr[0:1 0.493:0 1:1] · life 8 · rate 5 · spd 0 · locked · spread 360,360 · col ff784a
  - x1 · `16511790647` flipbook 8x8 small puffs · LE 1 · B 4 · VPerp · flip Grid8x8/OneShot/1 · size[0:41.962 1:41.962] · tr[0:1 0.493:0 1:1] · life 5-8 · rate 10 · spd 0.003 · rotSpd -4-4 · rot -360-360 · z 2.2 · locked · col ff784a · Sphere/Surface/Outward
  - x1 · `11446801985` flipbook 8x8 tiny faint specks · LE 1 · B 12 · FC · flip Grid8x8/OneShot/1/rand · size[0:43.067 1:43.067] · tr[0:1 0.497:0.381 1:1] · life 8 · rate 30 · spd 0.002-10.875 · rotSpd -4-4 · rot -360-360 · z -2.3 · drag 3 · col ff784a · Sphere/Surface/Outward
  - x1 · `111264901914115` speckle nebula cluster · LE 1 · B 5 · VPerp · size[0:26.055 1:26.055] · tr[0:1 0.507:0.156 1:1] · life 5-8 · rate 40 · spd 0.002 · rotSpd -4-4 · rot -360-360 · z 1.4 · locked · col ff784a · Sphere/Surface/Outward
  - x1 · `11446801985` flipbook 8x8 tiny faint specks · LE 1 · B 2 · VPerp · flip Grid8x8/OneShot/1/rand · size[0:43.067 1:43.067] · tr[0:1 0.507:0.156 1:1] · life 8 · rate 50 · spd 0.002 · rotSpd -4-4 · rot -360-360 · z 1.4 · locked · col ff784a · Sphere/Surface/Outward
  - x1 · `75579560954402` flipbook 4x4 small dark wisps · LE 1 · B 1.9 · VPerp · flip Grid4x4/Loop/1 · size[0:35.889 1:35.889] · tr[0:1 0.507:0.156 1:1] · life 5-8 · rate 40 · spd 0.002 · rotSpd -4-4 · rot -360-360 · z 1.4 · locked · col ff784a · Sphere/Surface/Outward
  - x1 · `11446801985` flipbook 8x8 tiny faint specks · LE -2 · B 2 · VPerp · flip Grid8x8/OneShot/1/rand · size[0:43.067 1:43.067] · tr[0:1 0.497:0.381 1:1] · life 8 · rate 50 · spd 0.002 · rotSpd -4-4 · rot -360-360 · z -2 · locked · col ff784a · Sphere/Surface/Outward
  - x1 · `12528455353` flipbook 8x8 faint wisps · LE -2 · B 3 · VPerp · flip Grid8x8/OneShot/1/rand · size[0:43.067 1:43.067] · tr[0:1 0.497:0.381 1:1] · life 8 · rate 50 · spd 0.002 · rotSpd -4-4 · rot -360-360 · z -2 · locked · col ff784a · Sphere/Surface/Outward
  - x1 · `12528455353` flipbook 8x8 faint wisps · LE 1 · B 3 · VPerp · flip Grid8x8/OneShot/1/rand · size[0:43.067 1:43.067] · tr[0:1 0.497:0.381 1:1] · life 8 · rate 50 · spd 0.002 · rotSpd -4-4 · rot -360-360 · z 1.432 · locked · col ff784a · Sphere/Surface/Outward
  - x1 · `97095404538384` on black: faint star speck field (additive) · LE 1 · B 12 · VPerp · size[0:28.661 1:28.661] · tr[0:1 0.5:0 1:1] · life 5-8 · rate 30 · spd 0.002 · rotSpd -4-4 · rot -360-360 · z 1.4 · locked · col ff784a · Sphere/Surface/Outward
  - x1 · `16511790647` flipbook 8x8 small puffs · LE -0.2 · B 0.5 · VPerp · flip Grid8x8/OneShot/1 · size[0:33.989 1:33.989] · tr[0:1 0.493:0 1:1] · life 5-8 · rate 10 · spd 0.003 · rotSpd -4-4 · rot -360-360 · z 2.3 · locked · col ff784a · Sphere/Surface/Outward
