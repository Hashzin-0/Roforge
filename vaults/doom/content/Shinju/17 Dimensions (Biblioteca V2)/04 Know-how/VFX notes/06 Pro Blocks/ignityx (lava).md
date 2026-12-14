---
tags: [pro-block, map/lava]
map: lava
source: vfx test ReplicatedStorage.lava.ignityx
---
# ignityx (Lava)

Pro block from `ReplicatedStorage.lava.ignityx` in the vfx test place. (extents 39.846,52.534,38.767; 50 emitters, 35 beams, 0 trails)

Map catalog: [[Lava Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Screenshot (Play mode, fully loaded)
![[lava_ignityx.jpg]]

## What it looks like
- dark obsidian rock MeshParts with Highlight (dark fill, ORANGE OUTLINE) = toon lava rims; inside a cube wireframe of CURVED beams (edges bowed inward); small cube core. Highlight-outline technique.
- cube of curved (inward-bowed) glowing beam edges filled with flipbook fire; dark obsidian rocks with orange Highlight outlines floating inside; dark smoke rim.

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Slate #1a0047 t0 x23, MeshPart Basalt #2c0053 t0 x8, Part Slate #ff0000 t0 x1, Part Neon #3d1105 t0 x1; invisible anchors: 41
- MeshParts: `105956214912023` x1, `112300117299005` x1, `131853466576435` x1, `93108486537049` x1, `122150693795426` x1, `132753487231599` x1
- Other: Texture `13710881045` solid white square t0 x12; Highlight fill #fc0800 t0.96 out #c22000 t0 Occluded x1; SpecialMesh FileMesh `126169459444169` tex `None` scale -5.832,-4.361,-4.597 x1; SpecialMesh FileMesh `126169459444169` tex `None` scale -6.445,-4.819,-5.079 x1; SpecialMesh FileMesh `126169459444169` tex `None` scale -8.956,-6.697,-7.058 x1; SpecialMesh FileMesh `126169459444169` tex `None` scale -9.896,-7.4,-7.799 x1; SpecialMesh FileMesh `126169459444169` tex `None` scale -5.916,-4.424,-4.663 x1; SpecialMesh FileMesh `126169459444169` tex `None` scale -6.538,-4.889,-5.152 x1
- Emitters (top recipes):
  - x5 · `11458438415` flipbook 8x8 faint marks · LE -3 · B 15 · FC · flip Grid8x8/OneShot/4-6/rand · size[0:0 1:9] · tr[0:1 0.256:0.131~0.131 1:1] · life 1-2 · rate 3 · spd 10 · rot -360-360 · z 0.5 · drag 5 · acc 0,5,0 · spread 3,3 · col ff5100
  - x1 · `17510992903` flipbook 8x8 small sparks/embers · LE 0 · B 100 · FC · flip Grid8x8/OneShot/1 · size[0:1.922~0.769 1:1.922~0.769] · tr[0:1 0.474:0 1:1] · life 1 · rate 25 · spd 1.153 · rot -360-360 · z 0.2 · drag 6 · col ff4000 · Sphere/Surface/Outward
  - x1 · `11448304274` bright dot glow top-left · LE 1 · B 15 · FC · size[0:0 0.283:0.25~0.15 1:0] · tr[0:1 0.229:0.237 1:0] · life 0.8-1.2 · rate 25 · spd 11.531-15.375 · rotSpd -50-50 · rot -360-360 · z 3 · drag 1 · acc 0,23.062,0 · spread 180,180 · col ff2600 · Sphere/Surface/Outward
  - x1 · `16512020778` flipbook 8x8 small ember bits · LE -0.3 · B 5 · VPar · flip Grid8x8/Loop/4-6/rand · size[0:1.441~0.691 1:2.813~1.369] · tr[0:1 0.113:0.256~0.188 … 1:1] · life 2 · rate 10 · spd 4-6 · rot 90 · z -0.002 · squash[0:0.3 1:0.3] · drag 9 · acc 0,-5,0 · spread 10,10 · col ff6a00>ff6000>ff4100
  - x1 · `73401626133942` flipbook 8x8 small dim wisps · LE -15 · B 34 · VPar · flip Grid8x8/Loop/4-6/rand · size[0:4.25~0.691 1:2.813~1.369] · tr[0:1 0.172:0.873~0.053 … 1:1] · life 3 · rate 2 · spd 4-6 · rot 90 · z 0.2 · squash[0:0.5 1:0.5] · drag 9 · acc 0,-5,0 · spread 10,10 · col ff0000>ff6000>ff4100
  - x1 · `16512020778` flipbook 8x8 small ember bits · LE -0.3 · B 5 · VPar · flip Grid8x8/Loop/4-6/rand · size[0:1.441~0.691 1:2.813~1.369] · tr[0:1 0.06:0.087~0.087 … 1:1] · life 1 · rate 20 · spd 4-6 · rot 90 · z -0.002 · squash[0:0.3 1:0.3] · drag 9 · acc 0,-5,0 · spread 15,15 · col ff6a00>ff6000>ff4100
  - x1 · `73401626133942` flipbook 8x8 small dim wisps · LE -15 · B 34 · VPar · flip Grid8x8/Loop/4-6/rand · size[0:4.25~0.691 1:2.813~1.369] · tr[0:1 0.172:0.873~0.053 … 1:1] · life 3 · rate 2 · spd 4-6 · rot 90 · z 0.2 · squash[0:0.5 1:0.5] · drag 9 · acc 0,-5,0 · spread 15,15 · col ff0000>ff6000>ff4100
  - x1 · `16512020778` flipbook 8x8 small ember bits · LE -0.3 · B 7 · VPar · flip Grid8x8/Loop/4-6/rand · size[0:2.625~0.691 1:2.188~1.369] · tr[0:1 0.113:0.256~0.188 … 1:1] · life 2 · rate 15 · spd 4-6 · rot 90 · z -0.002 · squash[0:0.3 1:0.3] · drag 9 · acc 0,-7,0 · spread 15,15 · col ff2600>ff6000>ff4100
  - x1 · `73401626133942` flipbook 8x8 small dim wisps · LE -15 · B 34 · VPar · flip Grid8x8/Loop/4-6/rand · size[0:4.25~0.691 1:2.813~1.369] · tr[0:1 0.172:0.873~0.053 … 1:1] · life 3 · rate 2 · spd 4-6 · rot 90 · z 0.2 · squash[0:0.5 1:0.5] · drag 9 · acc 0,-7,0 · spread 15,15 · col ff0000>ff6000>ff4100
  - x1 · `16512020778` flipbook 8x8 small ember bits · LE -0.3 · B 5 · VPar · flip Grid8x8/Loop/4-6/rand · size[0:1.441~0.691 1:2.813~1.369] · tr[0:1 0.113:0.256~0.188 … 1:1] · life 2 · rate 10 · spd 4-6 · rot 90 · z -0.002 · squash[0:0.3 1:0.3] · drag 9 · acc 0,-8,0 · spread 15,15 · col ff6a00>ff6000>ff4100
  - x1 · `73401626133942` flipbook 8x8 small dim wisps · LE -15 · B 34 · VPar · flip Grid8x8/Loop/4-6/rand · size[0:4.25~0.691 1:2.813~1.369] · tr[0:1 0.172:0.873~0.053 … 1:1] · life 3 · rate 2 · spd 4-6 · rot 90 · z 0.2 · squash[0:0.5 1:0.5] · drag 9 · acc 0,-8,0 · spread 15,15 · col ff0000>ff6000>ff4100
  - x1 · `16512020778` flipbook 8x8 small ember bits · LE -0.3 · B 5 · VPar · flip Grid8x8/Loop/4-6/rand · size[0:2.188~0.691 1:2.813~1.369] · tr[0:1 0.113:0.256~0.188 … 1:1] · life 2 · rate 10 · spd 4-6 · rot 90 · z -0.002 · squash[0:0.3 1:0.3] · drag 9 · acc 0,-5,0 · spread 25,25 · col ff6a00>ff6000>ff4100
  - x1 · `73401626133942` flipbook 8x8 small dim wisps · LE -15 · B 34 · VPar · flip Grid8x8/Loop/4-6/rand · size[0:4.25~0.691 1:2.813~1.369] · tr[0:1 0.172:0.873~0.053 … 1:1] · life 3 · rate 2 · spd 4-6 · rot 90 · z 0.2 · squash[0:0.5 1:0.5] · drag 9 · acc 0,-5,0 · spread 25,25 · col ff0000>ff6000>ff4100
  - x1 · `100300862060592` invisible · LE -2 · B 40 · VPerp · flip Grid4x4/OneShot/1 · size[0:1.922 1:1.922] · tr[0:1 0.449:0 1:1] · life 0.8-1.2 · rate 200 · spd 1.153 · drag 6 · col ff4000 · Sphere/Surface/Outward
  - …32 more distinct recipes
- Beams:
  - x12 · `79859337113979` thick zigzag lightning bolt (bold) · LE 1 · B 15 · face · Stretch · len 0.3 · w 1/1 · curve 2/-2 · seg 10 · tspd 1 · tr[0:1 0.333:0 0.633:0 1:1] · col ff1500
  - x7 · `14545014898` wispy energy beam strip (soft flame streak ve… · LE 1 · B 250 · face · Stretch · len 1 · w 0.1/0 · curve 0/0 · seg 10 · tspd 1 · tr[0:0 1:0] · col ff0800
  - x6 · `14545014898` wispy energy beam strip (soft flame streak ve… · LE 1 · B 250 · face · Stretch · len 1 · w 0.1/0.1 · curve 0/0 · seg 10 · tspd 1 · tr[0:0 1:0] · col ff0800
  - x4 · `16616702945` thin crackly lightning strand vertical · LE 1 · B 45 · face · Stretch · len 0.5 · w 5/5 · curve -15/15 · seg 60 · tspd 1 · tr[0:1 0.17:0 … 1:1] · col ff2600>ff0000>ff3300
  - x4 · `446111271` lightning bolt beam strip (jagged vertical) · LE 0 · B 45 · face · Stretch · len 0.4 · w 15/15 · curve -15/15 · seg 60 · tspd 1 · tr[0:1 0.46:0.789 1:1] · col ff2600>ff0000>ff3300
  - x2 · `14545014898` wispy energy beam strip (soft flame streak ve… · LE 1 · B 250 · face · Stretch · len 1 · w 0/0.1 · curve 0/0 · seg 10 · tspd 1 · tr[0:0 1:0] · col ff0800
