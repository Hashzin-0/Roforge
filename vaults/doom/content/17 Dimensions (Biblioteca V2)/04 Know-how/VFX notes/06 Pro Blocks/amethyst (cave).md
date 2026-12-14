---
tags: [pro-block, map/cave]
map: cave
source: vfx test ReplicatedStorage.cave.amethyst
---
# amethyst (Cave)

Pro block from `ReplicatedStorage.cave.amethyst` in the vfx test place. (extents 4,4,4; 10 emitters, 0 beams, 0 trails)

Map catalog: [[Cave Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Neon #7559d1 t0 x2, MeshPart Foil #181523 t0 x1; invisible anchors: 2
- MeshParts: `13490279224` x2, `15106252612` x1
- Other: PointLight #6149ff B2 R8 x1
- Emitters (top recipes):
  - x1 · `None` ? · LE 1 · B 25 · FC · size[0:0.1 1:0] · tr[0:1 0.498:0 1:1] · life 2-3 · rate 10 · spd 0.001 · spread 180,180 · col 7559d1
  - x1 · `14590086212` 4-point star flare, long thin rays · LE 1 · B 25 · FC · size[0:0.3~0.3 1:0] · tr[0:1 0.498:0 1:1] · life 2-3 · rate 10 · spd 0.001 · spread 180,180 · col 7559d1
  - x1 · `14163269969` dark fuzzy ring · LE 1 · B 1 · VPerp · size[0:4.095 0.07:4.116 … 1:7.621] · tr[0:1 0.502:0.569~0.431 1:1] · life 2-3 · rate 10 · spd 0.001 · rotSpd -15-15 · rot -180-180 · spread 180,180 · col 7559d1
  - x1 · `17729696629` furry glowing ring (spiky edge halo) · LE 1 · B 1 · VPerp · size[0:4.095 0.07:4.116 … 1:7.621] · tr[0:1 0.499:0.956~0.044 1:1] · life 2 · rate 15 · spd 0.001 · rotSpd -15-15 · rot -180-180 · spread 180,180 · col af98ff
  - x1 · `15824417274` dark smoky ring · LE 1 · B 1 · VPerp · size[0:4.095 0.07:4.116 … 1:7.621] · tr[0:1 0.501:0.887~0.112 1:1] · life 2 · rate 15 · spd 0.001 · rotSpd -15-15 · rot -180-180 · spread 180,180 · col 6149ff
  - x1 · `11037547494` on black: small star cluster points · LE 1 · B 1 · VPerp · size[0:2.625 1:6] · tr[0:1 0.497:0.794~0.206 1:1] · life 2 · rate 15 · spd 0.001 · rotSpd -15-15 · rot -180-180 · spread 180,180 · col 6149ff
  - x1 · `2065086791` bright soft white disc (big) · LE 1 · B 0.1 · VPerp · size[0:4.095 0.07:4.116 … 1:7.621] · tr[0:1 0.497:0.944~0.056 1:1] · life 2 · rate 15 · spd 0.001 · rotSpd -15-15 · rot -180-180 · spread 180,180 · col 6149ff
  - x1 · `16878181512` small bright dot glow · LE 1 · B 25 · FC · size[0:1 1:0] · tr[0:1 0.501:0.806~0.194 1:1] · life 1-2 · rate 25 · spd 0.001 · rot 90 · col 7559d1
  - x1 · `116288310246844` four corner dots (pixel markers) · LE 1 · B 25 · FC · size[0:0.5 1:0.5] · tr[0:1 0.501:0.806~0.194 1:1] · life 1-2 · rate 25 · spd 0.001 · rot 90 · col 7559d1
  - x1 · `11037493954` on black: horizontal soft ellipse glow · LE 1 · B 25 · VPar · size[0:1 1:1] · tr[0:1 0.501:0.806~0.194 1:1] · life 1-2 · rate 25 · spd 0.001 · rot 90 · col 7559d1
