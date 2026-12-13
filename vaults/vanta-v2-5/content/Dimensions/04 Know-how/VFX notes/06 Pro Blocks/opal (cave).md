---
tags: [pro-block, map/cave]
map: cave
source: vfx test ReplicatedStorage.cave.opal
---
# opal (Cave)

Pro block from `ReplicatedStorage.cave.opal` in the vfx test place. (extents 4,4,4; 10 emitters, 0 beams, 0 trails)

Map catalog: [[Cave Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part ForceField #000000 t0 x1; invisible anchors: 0
- Emitters (top recipes):
  - x1 · `13886149913` solid 4-point star (curved concave) · LE 1 · B 3 · FC · size[0:0.563~0.219 1:0] · tr[0:0 1:0] · life 0.5-1 · rate 20 · spd 2.5-5 · rotSpd -100-100 · rot -360-360 · z 1 · locked · ts 0.7 · drag 3 · spread 180,180 · col ff0b0f>7dff66>5980ff
  - x1 · `12222002958` soft dot glow off-center top-left (small orb) · LE 1 · B 6 · FC · size[0:0.563~0.219 1:0] · tr[0:0 1:0] · life 2-3 · rate 20 · spd 2.5-5 · rotSpd -100-100 · rot -360-360 · z 1 · locked · ts 0.7 · drag 3 · spread 180,180 · col ff0b0f>7dff66>5980ff
  - x1 · `11137599166` flipbook-like sheet of white paper/leaf flake… · LE 1 · B 3 · FC · flip Grid4x4/Loop/15-25 · size[0:0.281~0.188 1:0] · tr[0:0 1:0] · life 2-3 · rate 15 · spd 0 · rotSpd -100-100 · rot -360-360 · z 1 · locked · ts 0.7 · drag 3 · spread 180,180 · col ff0b0f>7dff66>5980ff
  - x1 · `2671910894` soft dark grey cloud · LE 0 · B 0 · FC · size[0:2 1:2.469] · tr[0:1 0.495:0.431 1:1] · life 2-3 · rate 20 · spd 5 · rotSpd -20-20 · rot -360-360 · locked · drag 3 · spread 180,180 · col 000000
  - x1 · `12713359614` on black: electric plasma ball (lightning web… · LE 1 · B 4 · FC · size[0:1.5 1:1.5] · tr[0:1 0.503:0.887 1:1] · life 2-3 · rate 30 · spd 0 · rotSpd -40-40 · rot -360-360 · z 1 · locked · drag 3 · spread 180,180 · col ff0004>1aff00>001aff
  - x1 · `13712006632` crescent arc (bottom arc glow) · LE 1 · B 6 · VPerp · size[0:5~1 0.1:5~1 … 1:5~1] · tr[0:1 0.502:0.913 1:1] · life 4 · rate 10 · spd 0.005 · rotSpd -20-20 · rot -360-360 · locked · spread 180,180 · col ff0b0f>7dff66>5980ff
  - x1 · `17110165592` flipbook 8x8 triangle shards (like 52) · LE 1 · B 3 · FC · flip Grid8x8/Loop/40-50/rand · size[0:0 0.199:0.469~0.125 1:0] · tr[0:0 1:0] · life 2 · rate 20 · spd 10-15 · rotSpd -100-100 · rot -360-360 · z 1 · locked · ts 0.6 · drag 4 · acc 0,-5,0 · spread 180,180 · col ff0b0f>7dff66>5980ff
  - x1 · `13886150128` solid white rounded 5-point star · LE 1 · B 3 · FC · size[0:0 0.199:0.469~0.125 1:0] · tr[0:0 1:0] · life 0.5-1 · rate 20 · spd 10-15 · rotSpd -100-100 · rot -360-360 · z 1 · locked · ts 0.6 · drag 3 · acc 0,-5,0 · spread 180,180 · col ff0b0f>7dff66>5980ff
  - x1 · `12713358298` soft-edged white disc · LE 1 · B 4 · FC · size[0:1.5 1:1.5] · tr[0:1 0.503:0.887 1:1] · life 2-3 · rate 30 · spd 0 · rotSpd -100-100 · rot -360-360 · z 1 · locked · drag 3 · spread 180,180 · col ff0004>1aff00>001aff
  - x1 · `12302665387` noisy speckle cloud (dense dust/sparkle clust… · LE -2 · B 0 · FC · size[0:2 1:2] · tr[0:1 0.503:0.887 1:1] · life 2-3 · rate 30 · spd 0 · rotSpd -40-40 · rot -360-360 · z -1 · locked · drag 3 · spread 180,180 · col 000000
