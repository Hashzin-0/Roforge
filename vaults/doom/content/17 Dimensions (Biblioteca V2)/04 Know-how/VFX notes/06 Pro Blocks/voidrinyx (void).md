---
tags: [pro-block, map/void]
map: void
source: vfx test ReplicatedStorage.void.voidrinyx
---
# voidrinyx (Void)

Pro block from `ReplicatedStorage.void.voidrinyx` in the vfx test place. (extents 83.79,68,41.895; 57 emitters, 0 beams, 0 trails)

Map catalog: [[Void Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## What it looks like
- dark rocks with blue outline (Highlight) + black curled tendrils (dark SpecialMesh/texture) around blue cube.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Neon #000000 t0 x8, Part ForceField #5100ff t0 x7, Part ForceField #5d00ff t-1 x1, Part ForceField #000000 t0 x1; invisible anchors: 46
- MeshParts: `94414934458202` x1, `112499217258299` x1, `118908197138528` x1, `92859680957067` x1, `80666198426083` x1, `134647088339649` x1
- Other: Texture `13710881045` solid white square t0 x8; SpecialMesh FileMesh `140383336554833` tex `15414495037` scale 7.407,7.407,7.407 x1; PointLight #4800ff B3 R27 x1; SpecialMesh FileMesh `97119168227027` tex `None` scale -0.526,-0.526,-0.526 x1; SpecialMesh FileMesh `79538502406172` tex `None` scale -0.47,-0.47,-0.47 x1; SpecialMesh FileMesh `101302553334797` tex `None` scale -0.627,-0.627,-0.627 x1; SpecialMesh FileMesh `113292918404248` tex `None` scale -0.741,-0.741,-0.741 x1; SpecialMesh FileMesh `75711462286440` tex `None` scale -0.544,-0.544,-0.544 x1
- Emitters (top recipes):
  - x5 · `18542385559` soft fuzzy ring · LE -2 · B 0.3 · VPerp · size[0:4.063 1:0] · tr[0:1 0.652:0 1:1] · life 0.6-1 · rate 30 · spd -0.01 · rotSpd 100-600 · rot -360-360 · locked · spread 1,1 · col 1500ff
  - x5 · `112099679770009` soft blurry ring · LE 1 · B 45 · VPerp · size[0:0.875 1:3.5~0.375] · tr[0:1 0.436:0.142 1:1] · life 0.6-1 · rate 20 · spd -0.01 · rotSpd 100-1000 · rot -360-360 · z 0.001 · locked · spread 1,1 · col 1500ff>5d00ff
  - x5 · `10034873151` flipbook 8x8 small blobs · LE -3 · B 1 · FC · flip Grid8x8/Loop/1 · size[0:2.313~0.938 1:5.75~1.188] · tr[0:1 0.18:0.433 1:1] · life 0.3-0.4 · rate 25 · spd -15--5 · rot -360-360 · z 0.4 · locked · acc 0,-45,0 · spread 45,45 · col 3c00ff
  - x5 · `116952126710178` thin arc sliver right side · LE 1 · B 300 · VPerp · size[0:0.875 1:3.938~1.063] · tr[0:1 0.349:0 0.642:0.156 1:1] · life 0.6-1 · rate 4 · spd -0.01 · rotSpd 700-1500 · rot -360-360 · z 0.001 · locked · spread 1,1 · col 1500ff>5d00ff
  - x5 · `73401626133942` flipbook 8x8 small dim wisps · LE 0.7 · B 45 · FC · flip Grid8x8/OneShot/1 · size[0:0 1:5.75~1.188] · tr[0:1 0.172:0 … 1:1] · life 0.7 · rate 35 · spd -30--5 · rot -360-360 · z 0.41 · locked · acc 0,-45,0 · spread 8,8 · col 2b00ff
  - x2 · `16879797476` tiny dot top · LE 1 · B 1000 · FC · flip Grid8x8/OneShot/1 · size[0:0 0.25:1.985~1.272 1:0] · tr[0:0 0.224:0 … 1:0] · life 0.5 · rate 25 · spd 24.431 · rotSpd -360-360 · rot 90 · acc 0,-81.437,0 · spread 360,360 · col 0400ff · Sphere/Surface/Outward
  - x2 · `16879797476` tiny dot top · LE 1 · B 1000 · FC · flip Grid8x8/OneShot/1 · size[0:0 0.246:2.545~1.476 1:0] · tr[0:0 0.224:0 … 1:0] · life 0.5 · rate 25 · spd 24.431 · rotSpd -360-360 · rot 90 · acc 0,-81.437,0 · spread 360,360 · col 0400ff · Sphere/Surface/Outward
  - x1 · `14159634300` bright soft orb · LE 1 · B 3 · FC · size[0:0.453~0.227 1:0] · tr[0:1 0.305:0.596~0.222 … 1:1] · life 1-1.3 · rate 50 · spd 0.018 · rot -360-360 · z 3 · acc 0,40.8,0 · col 1900ff
  - x1 · `127719409149211` faint dotted cloud · LE -1 · B 0 · FC · size[0:16.001 1:0] · tr[0:1 0.315:0.102~0.102 1:1] · life 0.3-0.5 · rate 150 · spd 0 · rot -360-360 · z 0.99 · locked · col 5500ff
  - x1 · `11381560992` flipbook 8x8 small curly wisps · LE -5 · B 3 · FC · flip Grid8x8/OneShot/1 · size[0:0 1:10.705~2.417] · tr[0:1 0.158:0 0.657:0 1:1] · life 1 · rate 50 · spd 0 · rot -360-360 · z -1.01 · locked · col 5500ff
  - x1 · `102697831417964` chromatic starburst flare (rainbow rays) · LE -1 · B 15 · FC · size[0:2.083 0.337:4.938~0.805 … 1:0] · tr[0:1 0.158:0 0.727:0 1:1] · life 0.4-0.7 · rate 150 · spd 0 · rot -360-360 · z -1 · locked · squash[0:0 0.484:0~0.488 1:0] · col 5500ff>000000>0011ff
  - x1 · `18542385559` soft fuzzy ring · LE -15 · B 4 · FC · size[0:1.389~1.157 0.119:3.24~1.308 … 1:0] · tr[0:1 0.158:0 0.727:0 1:1] · life 0.5-1 · rate 50 · spd 0 · rot -360-360 · z -2 · locked · squash[0:0.1~0.45 1:0.1~0.075] · col 5500ff>000000>0011ff
  - x1 · `128610518728265` small shard burst spark · LE -15 · B 15 · FC · size[0:0 0.097:1.957~0.204 … 1:0] · tr[0:0 1:0] · life 0.4-1.3 · rate 100 · spd 0.018 · rot -360-360 · z -2 · locked · squash[0:0.45~0.675 1:0.45~0.375] · col 3600ac
  - x1 · `12656890347` flipbook 8x8 small ring swirls · LE 1 · B 25 · FC · flip Grid8x8/OneShot/1 · size[0:2.392~1.945 0.052:4.144~1.223 … 1:0] · tr[0:1 0.305:0.596~0.222 … 1:1] · life 0.4-0.6 · rate 50 · spd 0.018 · rot -360-360 · z 3 · locked · col 3c00ff
  - …21 more distinct recipes
