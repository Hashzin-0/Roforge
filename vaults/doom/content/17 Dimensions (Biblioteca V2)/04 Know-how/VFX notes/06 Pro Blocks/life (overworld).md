---
tags: [pro-block, map/overworld]
map: overworld
source: vfx test ReplicatedStorage.overworld.life
---
# life (Overworld)

Pro block from `ReplicatedStorage.overworld.life` in the vfx test place. (extents 15.1,15.1,15.1; 35 emitters, 6 beams, 0 trails)

Map catalog: [[Overworld Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Plastic #111111 t0 x1, MeshPart Neon #3eff34 t0 x1, Part Neon #0c2a03 t0 x1; invisible anchors: 2
- MeshParts: `16563767062` x1
- Emitters (top recipes):
  - x1 · `15753665886` blurry torn wisp shapes · LE 1 · B 2 · VPerp · size[0:0 1:10.067] · tr[0:1 0.497:0.969~0.031 1:1] · life 3-5 · rate 25 · spd 0.01 · rotSpd -2-2 · rot -180-180 · spread 180,180 · col 18ff0c
  - x1 · `13958135782` soft smoky swirl cloud · LE 1 · B 2 · VPerp · size[0:0 1:10.067] · tr[0:1 0.497:0.969~0.031 1:1] · life 3-5 · rate 15 · spd 0.01 · rotSpd -2-2 · rot -180-180 · spread 180,180 · col 18ff0c
  - x1 · `12386386944` soft 4-point star glow (bright) · LE 1 · B 5 · FC · size[0:0 0.501:0.157~0.157 1:0] · tr[0:1 0.499:0 1:1] · life 2-3 · rate 15 · spd 4.194 · rotSpd 100 · rot -180-180 · spread 180,180 · col 82ff79
  - x1 · `13366434456` wispy smoke plume curl · LE 1 · B 1 · FC · size[0:4.194 1:4.194] · tr[0:1 0.501:0.831~0.169 1:1] · life 2-3 · rate 15 · spd 1.678-2.517 · rotSpd -2-2 · rot -180-180 · spread 180,180 · col 82ff79
  - x1 · `11037547494` on black: small star cluster points · LE 1 · B 0.1 · VPerp · size[0:0 1:10.067] · tr[0:1 0.496:0.45~0.094 1:1] · life 3-5 · rate 15 · spd 0.01 · rotSpd -2-2 · rot -180-180 · spread 180,180 · col 18ff0c
  - x1 · `16878183760` bright hot orb with halo · LE 1 · B 5 · FC · size[0:0.786~0.786 1:0.217] · tr[0:1 0.499:0.769~0.194 1:1] · life 3-5 · rate 5 · spd 0.087 · rotSpd -20-20 · rot -360-360 · col 5aff4e · Sphere/Volume/Outward
  - x1 · `14735002879` single tiny dot off-center (maybe spark) · LE 1 · B 5 · FC · size[0:1.626~1.138 1:0.217] · tr[0:1 0.499:0.769~0.194 1:1] · life 3-5 · rate 10 · spd 0.087 · rotSpd -20-20 · rot -360-360 · col 11ff00 · Sphere/Volume/Outward
  - x1 · `12800350652` flipbook 2x2 butterfly/petal shapes (moth win… · LE 1 · B 5 · FC · flip Grid2x2/PingPong/8-15/rand · size[0:0.734 1:0] · tr[0:1 0.503:0.231~0.194 1:1] · life 0.7-1.25 · rate 10 · spd 0.042 · rot -50-50 · col a0ff9b · Sphere/Volume/Outward
  - x1 · `12800350652` flipbook 2x2 butterfly/petal shapes (moth win… · LE 1 · B 5 · FC · flip Grid2x2/PingPong/8-15/rand · size[0:0.734 1:0] · tr[0:1 0.503:0.231~0.194 1:1] · life 0.7-1.25 · rate 10 · spd 0.042 · rot -50-50 · col 4dff00 · Sphere/Volume/Outward
  - x1 · `12800350652` flipbook 2x2 butterfly/petal shapes (moth win… · LE 1 · B 5 · FC · flip Grid2x2/PingPong/8-15/rand · size[0:0.734 1:0] · tr[0:1 0.503:0.231~0.194 1:1] · life 0.7-1.25 · rate 10 · spd 0.042 · rot -50-50 · col 87ff63 · Sphere/Volume/Outward
  - x1 · `8315483629` comet swirl streak (curved glowing tail) · LE 1 · B 1 · FC · size[0:4.194 1:2.307] · tr[0:1 0.502:0.919~0.081 1:1] · life 3-5 · rate 15 · spd 0.01 · rotSpd -2-2 · rot -180-180 · spread 180,180 · col 5eff4c · Sphere/Volume/Outward
  - x1 · `11037514440` soft fire glow blob · LE 1 · B 1 · FC · size[0:9.228 1:9.228] · tr[0:1 0.499:0.969~0.031 1:1] · life 3-5 · rate 15 · spd 0.01 · rotSpd -2-2 · rot -180-180 · spread 180,180 · col 5eff4c · Sphere/Volume/Outward
  - x1 · `13455668887` flipbook 4x4 big cloud puff bursts dissipating · LE 1 · B 1 · VPerp · flip Grid4x4/OneShot/3-10 · size[0:0.671 1:0.671] · tr[0:1 0.498:0.481~0.225 1:1] · life 3-5 · rate 6 · spd 0.001 · rotSpd -2-2 · rot -180-180 · col 82ff79
  - x1 · `75202463` bright soft orb glow · LE 1 · B 5 · VPerp · size[0:0 0.051:0.21~0.21 … 1:0] · tr[0:1 0.499:0 1:1] · life 5-6 · rate 15 · spd 0.008 · rotSpd -2-2 · col 82ff79
  - …21 more distinct recipes
- Beams:
  - x1 · `11829306338` thin smooth curved line (S wave beam) · LE 1 · B 1 · 3D · Stretch · len 1 · w 4.194/4.194 · curve -7.83/7.83 · seg 25 · tspd 0.3 · tr[0:0 1:0] · col 5fcf53
  - x1 · `11829306338` thin smooth curved line (S wave beam) · LE 1 · B 1 · 3D · Stretch · len 1 · w 4.194/4.194 · curve 7.83/-7.83 · seg 25 · tspd 0.3 · tr[0:0 1:0] · col 5fcf53
  - x1 · `13712010449` flame/energy streak beam strip, multiple flic… · LE 1 · B 1 · 3D · Stretch · len 1 · w 0.839/0.839 · curve 7.83/-7.83 · seg 25 · tspd 1 · tr[0:0 1:0] · col 5fcf53
  - x1 · `13712010449` flame/energy streak beam strip, multiple flic… · LE 1 · B 1 · 3D · Stretch · len 1 · w 0.839/0.839 · curve -7.83/7.83 · seg 25 · tspd 1 · tr[0:0 1:0] · col 5fcf53
  - x1 · `15811402156` soft vertical light streak (beam) · LE 1 · B 1 · 3D · Stretch · len 1 · w 0.419/0.419 · curve 7.83/-7.83 · seg 25 · tspd 1 · tr[0:0 1:0] · col 5fcf53
  - x1 · `15811402156` soft vertical light streak (beam) · LE 1 · B 1 · 3D · Stretch · len 1 · w 0.419/0.419 · curve -7.83/7.83 · seg 25 · tspd 1 · tr[0:0 1:0] · col 5fcf53
