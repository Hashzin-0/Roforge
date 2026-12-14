---
tags: [pro-block, map/void]
map: void
source: vfx test ReplicatedStorage.void.desolate
---
# desolate (Void)

Pro block from `ReplicatedStorage.void.desolate` in the vfx test place. (extents 167.486,147.756,167.486; 47 emitters, 16 beams, 0 trails)

Map catalog: [[Void Texture Catalog]] · All pro blocks: [[Pro Block Index]] · Techniques: [[Pro Techniques]]

## Full recipe (every emitter and beam group)
Format: `xN · texture · description · LE · B (Brightness) · orientation · size[curve] · tr[transparency curve] · life · rate · spd · rotSpd · z (ZOffset) · locked · col · shape`. Copy whole recipes, never mix a texture with invented settings ([[Particle Craft#Every texture keeps its own settings]]).

- Visible parts: Part Neon #000000 t0 x5, Part Neon #bd87ff t0 x1, Part Glass #000000 t0.99 x1; invisible anchors: 14
- Other: SpecialMesh FileMesh `99351633122950` tex `None` scale -1.924,-1.924,-1.924 x1; SpecialMesh FileMesh `99351633122950` tex `None` scale -1.697,-1.697,-1.697 x1; Texture `13710881045` solid white square t0 x1; SpecialMesh FileMesh `99351633122950` tex `None` scale 1.52,1.52,1.52 x1; SpecialMesh FileMesh `99351633122950` tex `None` scale -1.598,-1.598,-1.598 x1
- Emitters (top recipes):
  - x2 · `13695135137` thin crescent bright arc · LE 0 · B 15 · VPerp · size[0:13.507~7.927 1:11.851~8.669] · tr[0:1 0.425:0.569~0.045 1:1] · life 2 · rate 20 · spd -2.263 · rotSpd 100-150 · rot -360-360 · z 2 · locked · drag 3 · spread 2,2 · col 0b0a0f>08000f
  - x2 · `15270167019` flipbook 4x4 crescent moons · LE -1 · B 15 · VPerp · flip Grid4x4/OneShot/1 · size[0:39.702~14.712 1:48.902~4.3] · tr[0:1 0.424:0.625~0.231 1:1] · life 2 · rate 25 · spd -2.263 · rotSpd 40-50 · rot -360-360 · z -0.05 · locked · drag 3 · col 8a14ff>431d8f
  - x2 · `77775297425294` smoky crescent ring rubble · LE -2 · B 3 · VPerp · size[0:44.04~8.676 1:56.583~12.807] · tr[0:1 0.337:0.8~0.081 1:1] · life 1-2 · rate 25 · spd -2.263 · rotSpd 40-50 · rot -360-360 · z -0.04 · locked · drag 3 · col 8a14ff>8127ff>000000
  - x2 · `18450708444` faint thin arcs · LE -2 · B 0.1 · VPerp · size[0:90.532 1:90.532] · tr[0:1 0.304:0.112~0.081 0.744:0.069~0.05 1:1] · life 1-2 · rate 25 · spd -2.263 · rotSpd 40-50 · rot -360-360 · z -0.1 · locked · drag 3 · spread 3,3 · col 8a14ff>8127ff>000000
  - x2 · `15232756680` broken spiky ring · LE -2 · B 15 · VPerp · size[0:82.332~22.105 1:72.684~17.767] · tr[0:1 0.443:0.969~0.013 1:1] · life 1.5-2 · rate 20 · spd -2.263 · rotSpd 10-30 · rot -360-360 · z 1.02 · locked · drag 3 · spread 1,1 · col 5252ff>6a14e1>3b1963
  - x2 · `15232756680` broken spiky ring · LE 0.3 · B 15 · VPerp · size[0:22.633~5.812 1:29.805~4.372] · tr[0:1 0.479:0 1:1] · life 1.5-2 · rate 20 · spd -2.263 · rotSpd 70-140 · rot -360-360 · z 1.02 · locked · drag 3 · spread 1,1 · col 5252ff>6a14e1>3b1963
  - x2 · `13580369388` crescent swoosh arcs (lower-left) · LE 1 · B 35 · VPerp · size[0:27.015~4.622 1:36~5.005] · tr[0:1 0.51:0.856~0.006 1:1] · life 1.5-2 · rate 20 · spd -2.263 · rotSpd 70-140 · rot -360-360 · z 1 · locked · drag 3 · spread 1,1 · col 7817ff>3e3eff
  - x1 · `13580336752` thin swoosh ring arc · LE -2 · B 45 · FC · size[0:15.467 1:18.476~1.959] · tr[0:1 0.414:0.294~0.231 0.68:0.188~0.157 1:1] · life 2 · rate 25 · spd 0 · rotSpd -140--100 · rot -360-360 · z 0.009 · locked · col 6b30ff>090418>9a6bff
  - x1 · `15694390666` thin top arc bright · LE -0.6 · B 3 · FC · size[0:23.601~6.125 1:18.876~3.762] · tr[0:1 0.307:0.325~0.069 0.698:0.463~0.035 1:1] · life 2 · rate 45 · spd 0 · rotSpd -90--50 · rot -360-360 · z 0.007 · locked · col 6600ff
  - x1 · `18450708444` faint thin arcs · LE -25 · B 0 · FC · size[0:12.892 1:11.528~3.543] · tr[0:1 0.418:0.2~0.1 0.832:0.194~0.194 1:1] · life 2 · rate 30 · spd 0 · rotSpd -100--80 · rot -360-360 · z 0.2 · locked · col 5b3aff>000000>8a14ff
  - x1 · `13580369388` crescent swoosh arcs (lower-left) · LE 1 · B 3 · FC · size[0:10.865 1:36.544] · tr[0:1 0.443:0.806 1:1] · life 1 · rate 25 · spd 0 · rot 150 · z 0.21 · locked · col 6600ff>954eff
  - x1 · `73947304495769` flipbook 8x8 dot/ring sprites · LE 0 · B 0.4 · FC · flip Grid8x8/OneShot/1 · size[0:38.957 1:63.885~20.51] · tr[0:0.7 1:0.438] · life 2 · rate 25 · spd 0.001 · rot -360-360 · z -0.2 · locked · spread 360,360 · col 000000>40038b>342ab9
  - x1 · `14261754295` flipbook 8x8 small ring outlines · LE -0.5 · B 3 · FC · flip Grid8x8/OneShot/1 · size[0:38.957 1:62.905~27.506] · tr[0:0 1:0] · life 1.2-1.5 · rate 5 · spd 0.001 · rot -360-360 · z -0.4 · locked · spread 360,360 · col 000000>7d0cda>130a5b
  - x1 · `117540403634999` bold 4-point star outline glow · LE -2 · B 5 · FC · size[0:32.481 1:93.646~10.901] · tr[0:1 0.328:0.387~0.162 1:1] · life 0.4-0.6 · rate 75 · spd -16.975 · rot -2-2 · z -0.409 · locked · squash[0:-0.6 1:-0.6] · drag 9 · col 2f0068>250034
  - …26 more distinct recipes
- Beams:
  - x8 · `76597795513833` twisted smoke wisps sheet (flowing tendrils) · LE 1 · B 3 · 3D · Stretch · len 5 · w 5.658/56.583 · curve -16.975/-39.608 · seg 30 · tspd 3 · tr[0:0.106 0.628:0.512 1:1] · col 3422ff · z 1.3
  - x8 · `3517446796` vertical grainy light line (beam) · LE 1 · B 6 · 3D · Stretch · len 5 · w 5.658/56.583 · curve -16.975/-39.608 · seg 30 · tspd 6 · tr[0:0.106 0.772:0.356 1:1] · col 3422ff · z 1.3
