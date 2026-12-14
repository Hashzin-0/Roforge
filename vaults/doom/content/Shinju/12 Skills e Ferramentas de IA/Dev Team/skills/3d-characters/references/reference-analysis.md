# Reading references and planning the character

Every video starts here. Chefo: "Whatever you're making, always have a reference photo… take a
very close look and look at it thoughtfully before we start modeling. Please don't start
blindly." PyroDev gathers 2–3 images showing *different fold variations and different views*.
ScopedOrel pins several manga panels around the Blender scene.

## 1. What to ask for / collect
| Need | Why | If missing |
|---|---|---|
| Front full-body | Silhouette, piece list, proportions | Required — ask |
| Side or 3/4 view | Depth of clothes, hair volume, how bangs slope | Infer from other art; say it's inferred |
| Back view | Hair back, cape/robe, belt knot | Ask; otherwise design a plausible back and flag it |
| Close-ups | Ropes, knots, emblems, eyes, hair crown | Optional |
| Colour reference | Official palette (art often varies per image) | Pick the most common / official one, note the choice |
| In-game target | Which game/style, R6 or R15, budget | Ask once |

Different images often disagree on colour (PyroDev: "each picture has its own colour variation").
Decide once, write the hex values in the breakdown, stick to them.

## 2. Classify style and rig
- **R6** (6 parts, rigid): Forsaken-likes, most TD units, TIDEBREAK. Clothes are rigid shells welded
  to each limb. No elbows/knees → folds can't bend, so keep sleeves/pants as tubes that end before
  the joint seams would show, and avoid one mesh spanning two limbs (it would tear when limbs rotate).
- **R15** (15 parts): ScopedOrel's Sukuna. Elbows/knees bend; each part gets its own mesh; or a
  skinned mesh with an armature (see `roblox-pipeline.md`).
- **Custom rig** (bosses, creatures): skinned mesh, Avatar Setup / armature.

## 3. Read the silhouette
1. Squint / think in black shapes: what makes this character recognizable at 30 studs? Usually 3
   things: hair shape, one big clothing shape (coat, cape, robe flare), one prop (hat, rope, weapon).
   Those get the poly budget.
2. Note mass outside the body: flares, puffy sleeves, capes, spikes. Where does mass hang (gravity)?
3. Note the lines that continue across parts (a jacket opening that runs from collar to hem, a sash
   diagonal) — keep them continuous across separate R6 meshes.

## 4. Adapt anime proportions to Roblox
- **Heads:** Roblox heads are big and round-cubic; anime faces are small with narrow chins. Don't
  copy the face shape — fit hair *to the Roblox head* (PyroDev: tracing "won't work cuz of how thin
  the faces and how fat and chubby the Roblox faces"). Exaggerate signature forms (forehead bulge,
  Sasuke's back spikes).
- **Limbs:** never make clothing thinner than the limb it wraps ("we can't make it any thinner than
  this, it's going to look too weird"). Pants can be puffier on X so the side view isn't flat.
- **Long things** (hair past shoulders, long coats): Roblox shoulders/back are right there — shorten,
  push outward or split into pieces that ride different limbs. "Many times you have to kill the hair
  look to fit the outfit."
- **Skinny/realistic characters** need R15 or a custom body mesh inside the clothes — some games keep
  the R6 body visible inside, others hide it and use their own body mesh (PyroDev).

## 5. The breakdown sheet (write it before modeling)
```
Character: <name>   Style: B (anime cel unit)   Rig: R6   Budget: ~8k tris, 1x1024 texture
Palette (hex, sRGB): jacket #c23a2e / shadow #8a2320 / light #e2584a; shorts #3f58a8; skin #f2c8a0;
                     hair #1b1b22; rope #e8d9a8; buttons #f0d050
Pieces (Limb_Piece : method : tris):
  Torso_Vest      : shell 0.06, open front, 3 shelf folds at hem     : 400
  LeftArm_Sleeve  : shell, flare to cuff, 2 folds, mirrored texture  : 250 (x2)
  Torso_Sash      : cube wrap, bevel, crease                          : 300
  Torso_Rope      : rope segment 8 sides, array+curve, 2 loops+2 tails: 1500
  LeftLeg_Pants   : shell, rolled cuff ring                           : 300 (x2)
  Head_Hat        : 10-side cylinder brim + crown, band               : 300
  Head_Hair       : poly strands (triangles), 9 bang/side/back strands: 1300
Modeled vs painted: model folds > 0.05 stud deep, collar, cuffs, buttons; paint socks, straps, seams,
  X-scar, line art, fold shadows.
Fold map: vest hem 3 folds sloping down-out; sleeve elbow 2 inward; pants knee 2.
Hair plan: crown at back-top; 3 bangs (middle longest) + 2 side locks + 4 back spikes; bang gap centre-left.
Unknowns: back of vest (no ref) — plain with 1 fold; colour of sash differs (chose #2e5f9e).
```

## 6. Palette picking
- `python scripts/palette.py ref.png 8` for the whole image; crop to one part
  (`palette.py ref.png 3 x0 y0 x1 y1`) to get its **base / shadow / highlight** trio.
- Anime art already contains painted shading: base = most common, shadow = the darker hue-shifted
  one (usually toward red/purple/blue), highlight = lighter. Use base for flat-colour styles, all three
  for painted styles.
- Blender needs linear values: `rc.hex_rgb("#c23a2e")`. Roblox `Color3.fromHex("#c23a2e")` takes sRGB.

## 7. Plan the build order
torso outfit → sleeves/arms → pants/shoes → belt/sash/ropes → head accessories (hat, mask) →
hair (last, biggest time sink: 2–3 h for a spiky anime hair even for PyroDev) → UV → texture → export.
Bangs first within hair (they define the front view), then sides, then back.

## 8. Placing references in Blender
- `rc.ref_image(path, "FRONT")` / `"SIDE"` / `"BACK"`: image empties shown only in ortho views,
  50 % opacity. Scale so the character's height matches ≈ 5.2 studs (R6) — a reference drawn at a
  different scale makes every proportion wrong.
- ScopedOrel's trick for faces: put a semi-transparent reference over the model to compare features.
- Chefo and PyroDev also keep the reference open on a second monitor and flip back constantly.

## 9. Sanity questions before modeling
- What's visible at gameplay camera distance? (TD units are seen from above, small → silhouette and
  colour blocks matter more than micro folds.)
- How many on screen at once? (TD waves: keep it ≤ 5k tris and one texture.)
- Does it animate? (R6 rigid shells at shoulders/hips must not cross the joint.)
