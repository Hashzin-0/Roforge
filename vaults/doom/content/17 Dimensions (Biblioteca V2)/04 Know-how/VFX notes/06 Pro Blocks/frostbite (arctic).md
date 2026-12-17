---
tags: [pro-block, map/arctic]
map: arctic
source: vfx test ReplicatedStorage.arctic.frostbite
---
# frostbite (Arctic)

Pro block from `ReplicatedStorage.arctic.frostbite` in the vfx test place. (extents 3.743,3.743,3.743; 54 emitters, 72 beams, 0 trails)

Map catalog: [[Arctic Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: MeshPart Neon #282c46 t0 x1; invisible anchors: 7
- MeshParts: `13490279224` x1
- Emitters (top recipes):
  - x1 · `111844315706303` chromatic crystal starburst (prismatic sparkl… · LE 1 · B 0.02 · VPerp · size[0:0 1:1.386] · tr[0:1 0.511:0 1:1] · life 1 · rate 10 · spd 0.001 · rot -360-360 · z 3 · locked · ts 0.4 · spread 360,360 · col 84a0ec
  - x1 · `139851738398320` faint dust · LE 1 · B 10 · VPerp · size[0:0 1:2.057] · tr[0:1 0.511:0 1:1] · life 1 · rate 10 · spd 0.001 · rot -360-360 · z 3 · locked · ts 0.6 · spread 360,360 · col 84a0ec
  - x1 · `16924962354` flipbook 8x8 tiny snowflakes · LE 1 · B 10 · FC · flip Grid8x8/Loop/15 · size[0:1.141 1:1.141] · tr[0:0 0.499:0 1:1] · life 1 · rate 1 · spd 0.001 · z 3 · locked · ts 0.6 · spread 360,360 · col 84a0ec
  - x1 · `16924949577` detailed white snowflake (ornate) · LE 1 · B 0.07 · FC · size[0:1.141 1:1.141] · tr[0:1 0.499:0 1:1] · life 1 · rate 5 · spd 0.001 · z 3 · locked · ts 0.6 · spread 360,360 · col 84a0ec
  - x1 · `107364625846718` sharp 6/8-point sparkle star · LE 1 · B 0.39 · FC · size[0:1.141 1:1.141] · tr[0:1 0.499:0 1:1] · life 1 · rate 5 · spd 0.001 · z 3 · locked · ts 0.6 · spread 360,360 · col 84a0ec
  - x1 · `128042515206891` faint dusty ring · LE 1 · B 0.52 · FC · size[0:0 1:3.438] · tr[0:1 0.499:0 1:1] · life 1 · rate 5 · spd 0.001 · rot -360-360 · z 3 · locked · ts 0.4 · col 84a0ec
  - x1 · `91111188886329` on black: tiny point glow (additive star) · LE 1 · B 2.725 · FC · size[0:0.624 1:0.624] · tr[0:0 1:1] · life 1 · rate 5 · spd 0.001 · z 3 · locked · spread 360,360 · col 84a0ec
  - x1 · `115839941063445` faint specks · LE 1 · B 10 · FC · size[0:1.248 1:1.248] · tr[0:1 0.499:0 1:1] · life 1 · rate 5 · spd 0.936 · rot -360-360 · z 3 · locked · ts 0.4 · col 84a0ec · Sphere/Volume/Outward
  - x1 · `103784996634483` on black: scattered soft sparkle dots cluster · LE 1 · B 0.65 · FC · size[0:1.248 1:1.248] · tr[0:1 0.499:0 1:1] · life 1 · rate 5 · spd 0.936 · rot -360-360 · z 3 · locked · ts 0.4 · col 84a0ec · Sphere/Volume/Outward
  - x1 · `11446801985` flipbook 8x8 tiny faint specks · LE 1 · B 10 · FC · flip Grid8x8/OneShot/20 · size[0:0.624 1:0.624] · tr[0:1 0.499:0 1:1] · life 1 · rate 5 · spd 0.936 · rot -360-360 · z 3 · locked · ts 0.4 · col 84a0ec · Sphere/Volume/Outward
  - x1 · `137030586714000` four soft blurred dots (bokeh) · LE 1 · B 10 · FC · flip Grid2x2/OneShot/20 · size[0:0.187 1:0.187] · tr[0:1 0.499:0 1:1] · life 1 · rate 8 · spd 0.936 · rot -360-360 · z 2.9 · locked · ts 0.4 · spread 360,360 · col 84a0ec
  - x1 · `78719212883680` faint sparse sparks · LE 1 · B 10 · FC · flip Grid4x4/OneShot/4/rand · size[0:0.624 1:0.624] · tr[0:1 0.499:0 1:1] · life 1 · rate 8 · spd 0.187 · rot -360-360 · z 2.9 · locked · ts 0.4 · spread 360,360 · col 84a0ec
  - x1 · `139851738398320` faint dust · LE 1 · B 0.13 · FC · size[0:2.495 1:2.495] · tr[0:1 0.499:0 1:1] · life 1 · rate 8 · spd 0.187 · rot -360-360 · z 2.9 · locked · ts 0.4 · spread 360,360 · col 84a0ec · Sphere/Volume/Outward
  - x1 · `129150823942505` flipbook 4x4 dust/sparkle clusters · LE 1 · B 0.39 · VPerp · flip Grid4x4/OneShot/20 · size[0:0.624 1:0.624] · tr[0:1 0.499:0 1:1] · life 1 · rate 5 · spd 0.001 · rot -360-360 · z 3 · locked · ts 0.4 · col 84a0ec
  - …40 more distinct recipes
- Beams:
  - x8 · `104644609237111` on black: glittery sparkle strands vertical (… · LE 1 · B 0.26 · 3D · Stretch · len 0.1 · w 0/4.367 · curve -1.248/0 · seg 100 · tspd 0.1 · tr[0:1 0.8:0 1:1] · col 0a0d16
  - x8 · `94076359420491` vertical dark smoky/noise strip (beam) · LE 1 · B 1.69 · 3D · Stretch · len 0.1 · w 0/5.615 · curve -1.248/0 · seg 100 · tspd 0.07 · tr[0:1 0.8:0 1:1] · col 0a0d16
  - x8 · `104644609237111` on black: glittery sparkle strands vertical (… · LE 1 · B 0.26 · 3D · Stretch · len 0.1 · w 0/4.367 · curve 1.248/0 · seg 100 · tspd 0.1 · tr[0:1 0.8:0 1:1] · col 0a0d16
  - x8 · `94076359420491` vertical dark smoky/noise strip (beam) · LE 1 · B 1.69 · 3D · Stretch · len 0.1 · w 0/5.615 · curve 1.248/0 · seg 100 · tspd 0.07 · tr[0:1 0.8:0 1:1] · col 0a0d16
  - x4 · `97362881081212` on black: faint vertical wispy strand (beam) · LE 1 · B 10 · face · Stretch · len 1 · w 0.624/0.624 · curve 0/0 · seg 10 · tspd -0.3 · tr[0:1 0.503:0 1:1] · col 7d99ff
  - x4 · `128459532356137` on black: vertical sparkle-dot column strip (… · LE 1 · B 10 · face · Stretch · len 5 · w 0.25/0.25 · curve 0/0 · seg 10 · tspd -0.7 · tr[0:1 0.503:0 1:1] · col 7d99ff
  - x4 · `100711747748543` chromatic twisted ribbons (rainbow-edged stra… · LE 1 · B 10 · face · Stretch · len 0.1 · w 0.125/0.125 · curve 0/0 · seg 10 · tspd -0.2 · tr[0:1 0.503:0 1:1] · col 7d99ff
  - x4 · `16288356764` vertical soft light bar (column gradient, bea… · LE 0 · B 0.13 · face · Stretch · len 0.1 · w 0.312/0.312 · curve 0/0 · seg 10 · tspd -0.2 · tr[0:1 0.503:0 1:1] · col 7d99ff · z -0.001
  - …6 more distinct recipes
