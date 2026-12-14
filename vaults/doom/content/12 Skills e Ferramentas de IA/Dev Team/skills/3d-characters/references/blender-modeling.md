> [!tip] Updated guide: [[Blender to Roblox Pipeline Guide (2026)]]
# Blender modeling for Roblox characters

Everything here was seen in the 8 videos; the source is in brackets. Blender versions in the
videos: 4.x (PyroDev 4.2). Vanta has **Blender 5.2** — differences are flagged ⚠.

## 1. Hotkeys used constantly
| Key | Action | Used for |
|---|---|---|
| Tab / 1 2 3 | Edit mode / vertex, edge, face select | everything |
| Alt+Z | X-ray | selecting through the body (PyroDev) |
| C | circle select | m4amy's main select tool |
| Alt+click | select loop (Ctrl+Alt+click = ring) | sleeve rings, belt edges |
| Ctrl+R | loop cut (scroll for count) | fold rings, cuffs |
| K | knife (C = cut through, hold Ctrl = no vertex snap) | TDS wrinkles, collar opening |
| E / Alt+E | extrude / extrude menu → *Extrude Faces Along Normals* | thickness, sleeves |
| Alt+S | shrink/fatten ("inflate") along normals | shells, folds; **little** (m4amy: "not Sonic fanart") |
| S, S X/Y/Z, S 0 | scale, axis scale, scale to zero | pointy tips (S 0), flatten |
| G, GG | grab, edge/vertex slide | moving loops tight to make creases |
| Shift+Z (with G/S) | exclude Z axis | move on X+Y only |
| V | rip | split a sleeve off the arm (PyroDev) |
| I | inset | buttons, zipper pull |
| Ctrl+B / Ctrl+Shift+B | bevel edges / vertices | soft hems, zipper tab corners |
| F | fill | close holes, connect strands |
| M | merge (At Center / At Last) | joining strands |
| Alt+M / M → By Distance | merge by distance | after arrays, mirrors, conversions |
| J | connect vertex path | fix n-gons from knife cuts |
| Shift+E | edge crease (0–1) | SubD sharpness (ScopedOrel), PyroDev sash |
| Ctrl+E → Mark Sharp / right-click → Mark Sharp | hard edge with smooth shading | **every style** |
| Shift+N / Alt+N | recalc normals outside / flip | dark patches |
| O | proportional editing | drooping hems (Mykaiju) |
| / | local view (isolate) | hair strands (PyroDev) |
| Ctrl+A | apply transforms | before Alt+E and before export |
| Ctrl+1/2 | add SubD level 1/2 | style D, single soft pieces |
| F3 | search (e.g. *Bridge Edge Loops*) | pants/sock joins |
| Shift+D / P | duplicate / separate selection | new strands, new objects |

## 2. Scene and base setup
- Units: Scene → Units → Unit System **None**, Rotation Degrees (Roblox docs). 1 BU = 1 stud.
  `rc.setup_units()`.
- **Base body:** the R6/R15 blocky rig. PyroDev uses an open-source cleaned R6 mesh ("pieced over
  the normal R6 … normal shading, no weird faces"); Chefo a free R6 model from CGTrader; Mykaiju
  imports the Roblox character and **removes Roblox's custom split normals** so duplicated limbs
  shade normally. `rc.blocky_base("R6")` builds an equivalent clean bevelled base with loop cuts.
- Build one arm and one leg; Mirror modifier for the other side (Merge off on legs so they
  don't fuse; Merge + Clipping on torso pieces cut at the centre line).
- Shade Smooth everything, then add sharp edges deliberately.
  ⚠ Blender 4.1+ removed the Auto Smooth checkbox: Shade Smooth + Mark Sharp already gives hard
  edges. "Shade Auto Smooth" now adds a *Smooth by Angle* modifier — set its angle to 180° to copy
  Mykaiju's "crank auto smooth to max" so only marked edges are hard.
- Viewport: Solid, **Random/Object colour** or flat materials per piece (Chefo, ScopedOrel);
  **MatCap** for reading hair forms (PyroDev); Face Orientation overlay for flipped normals.
- Snapping: vertex snap on for joining strands; incremental snap for blockout (Chefo/PyroDev
  toggle snapping + proportional editing at the start — "settings I always use").

## 3. Clothing shells (all styles)
**Method:** duplicate the limb → Alt+S out a little → delete what the garment doesn't cover →
add thickness or keep the open edge hidden. `rc.shell(limb, 0.06, "Torso_Jacket", keep=lambda co: co.z > 2.4)`.
- Shell offsets: tight shirt 0.03–0.05, jacket 0.06–0.1, puffy coat 0.12+.
- Separate garments = separate objects (vest over shirt, sash over vest). Overlap layers by
  0.01–0.03 so nothing z-fights; push lower layers in where they're covered.
- Open jacket (Luffy vest, Chefo): mirror with clipping, pull the hem verts outward/down for flare,
  delete the front centre faces to open it.
- Collar opening around the head (PyroDev): cut the shirt at the centre loop, mirror (Merge +
  Clipping), **knife** the neckline around the head, delete faces, F to fill edges, keep the back
  straight up. Popped collar = separate flap object (Chefo Gyro).
- Tucked-in shirts: don't model what's under the belt.
- Inside the body: delete faces fully inside other meshes, but keep each garment closed or
  solidified — Roblox requires volume (no zero-thickness meshes).

## 4. Fold and wrinkle methods
Pick by style; mix within one model. Folds go at stress/gather points and slope **downward
from** the stress point (PyroDev: "generally you're going to have folds from here going downwards").

### 4a. Shelf fold (PyroDev, Chefo) — anime units
1. Add loop cuts where the fold goes; GG-slide two loops close together.
2. Mark Sharp the **bottom** edge loop.
3. Select the **upper** loop → S (scale out) and drag down so it overhangs the lower loop.
4. Merge by distance anything that collapsed. Repeat on the back side.
5. Variants: move the **inner** loop *in* instead → recessed fold (more depth); scale out on X only
   for side bulk; shift one side's folds higher so it isn't mirrored.
Script: `rc.loop_cuts(ob, [z]); rc.shelf_fold(ob, z, out=0.05, drop=0.04)`.

### 4b. Inflate fold rings (m4amy) — Forsaken style
1. Three loop cuts near the cuff (or anywhere).
2. Select alternate rings → Alt+S a little (never inward through the body).
3. Edge-select the bottom edges of each fold → Mark Sharp. For a wrinkle, push inward slightly
   instead and mark the inner seam sharp.
4. Mark the edge just before the sleeve end sharp too.
5. Modifier stack: Weighted Normal (**Keep Sharp** on) so shading stays crisp.
m4amy admits the topology is "really bad" — fine for this style.

### 4c. Knife-cut wrinkles (Mykaiju, TDS style)
1. Shell the limb, add a few horizontal loop cuts first (limits n-gon chaos).
2. K knife a diamond/"V" crease across ~4 vertices ("the magic number"); cut the middle too.
3. Edge mode: select the edges inside the cut → Alt+S to inflate them **out**.
4. Alt-select the bottom cut line → Mark Sharp. Max smoothing angle so only marked edges crease.
5. Inward creases (armpit, inner elbow): Mark Sharp the inner line, Alt+S **inward**, and deselect
   the outer edge first so it doesn't move.
6. Connect wrinkles by knife-cutting along an edge into the next one. Fix the worst n-gons with J;
   accept a few triangles.
7. Proportional editing (O) to droop the hem; don't let cloth sink into the torso.
8. Knife tips: hold Ctrl to stop vertex snapping; zoom in to shrink the snap radius.
⚠ Tiny/skinny triangles can render invisible in Roblox — avoid micro cuts. Tri count rises fast.

### 4d. Pleats / dress folds (Mykaiju)
Vertical loop cuts only → select alternating vertical edges (manually or Select → Checker
Deselect) → scale out and pull down → add a few horizontal cuts → Mark Sharp every concave crease
edge → tiny bevel, GG + merge. Keep the inner leg side flat to avoid clipping between legs. Add a
few angled knife wrinkles "to break the mould".

### 4e. SubD + crease folds (ScopedOrel, style D)
Cube + Mirror + Subdivision Surface; vertical and horizontal loop cuts, Shift+E crease on the fold
lines → soft cloth with crisp folds (belt tie, pants). Apply SubD before export.

### 4f. Sash/robe overlap fold (PyroDev)
Loop + Ctrl+B, merge at centre, Mark Sharp the bottom, scale the upper part up and drag down.
"One way smooth, one way sharp" — try both and keep what matches the reference.

## 5. Sleeves, cuffs, straps
- **Short sleeve** (m4amy): face-select the arm's top faces, extrude, Alt+S. Or `rc.shell(arm, keep=z>…)`.
- **Ripped-off sleeve** (PyroDev): select the arm loop where the sleeve ends, Mark Sharp, **V** to rip,
  drag up, scale up. Option: fill faces for a closed loose sleeve.
- **Flared sleeve** (Chefo): cube around arm, extrude toward the cuff and scale out, bevel the hem.
- **Wristband**: loop cuts at the wrist, Alt-click the face ring, Ctrl+A, **Alt+E → Extrude Faces
  Along Normals** a little (hold Shift for fine control).
- **Rolled cuff** (Chefo pants/arms): a thick ring (stacked rings with loop cuts) around the limb end.
- **Reuse**: Chefo duplicated the sleeve to make the hand straps ("cut corners without losing quality").
- **Texture mirroring trick** (PyroDev): if the sleeve has no left/right anatomy differences, cut it
  in half and mirror so painting one half paints both (shared UV). Not for muscular arms.

## 6. Pants, socks, shoes
- **Pants** (PyroDev): at the ankle loop, V to separate, drag up, S to scale out; select both edge
  loops → F3 *Bridge Edge Loops* to close. Scale loops on X so the side view has a rounded, puffy
  shape. Knee folds via 4a.
- **Socks/straps:** mostly textured; add depth only where the reference shows a lip (Alt+E the sock
  ring a little, Mark Sharp, delete hidden inner faces).
- **Sandals/shoes** (PyroDev): flatten the bottom of the foot, loop cut + Ctrl+B for the sole edge,
  extrude the toe forward a little, Mark Sharp the sole line, Alt+E the bottom along normals for
  sole thickness, add a centre cut to round the toe, slope the top. Heel: lift and curve slightly.
  Thin straps over the foot read badly on Roblox feet — texture them instead.

## 7. Belts, sashes, ropes, ties
- **Belt** (ScopedOrel): loop-cut the lower torso, separate the band, Solidify, loop cut in the middle.
  Buckle loop = small box (Chefo).
- **Sash/robe wrap** (PyroDev): cube wrapped round the waist, delete inside faces, Ctrl+Alt select
  edge rings → Ctrl+B, Ctrl+1 SubD for this piece only, Shift+E creases; the right side over the left.
  Use Shift+E edge crease to keep thickness at edges.
- **Procedural rope** (PyroDev; ScopedOrel's ropes too):
  1. Cylinder 8 sides (6 if optimizing), delete caps, scale thin.
  2. Loop cut in the middle, scale it up → one bulging segment.
  3. Rotate the end loops ±20° → twist.
  4. Add a Curve → Path; Ctrl+A the segment; rotate it to lie along the path direction.
  5. **Array** modifier (relative offset so segments touch, or *Fit Curve*) + **Curve** modifier.
  6. Edit the path to wrap the body; duplicate for second loops and hanging tails.
  7. Apply, then merge by distance (find the value that welds segments).
  All segments share one UV → **texture one segment**, it repeats (great for line art).
  Tuck strands under each other, rotate tails so they fall out of the knot — "makes it look tight".
  Script: `rope, path = rc.rope(points, radius=0.07, closed=True)`.
- **Belt/obi tie** (ScopedOrel): cube + SubD + Mirror, vertical and horizontal loop cuts with crease.
- **Ripped cloth edge** (ScopedOrel): duplicate the belt, extrude its top, add vertical loop cuts,
  extrude small tips one by one, crease between tips.

## 8. Small accents
- **Buttons** (Chefo): 8-sided cylinder, I inset + extrude for the rim (≈ 40–64 tris).
  `rc.button((x, y, z))` faces −Y.
- **Zipper pull** (PyroDev): plane → Ctrl+Shift+B vertex bevel → I inset → delete the inner face →
  Solidify → rotate on Y so it sticks out. The zip line itself is texture.
- **Tassels** (ScopedOrel): cord cylinder + cone tassel with loop cuts.
- **Goggles** (Chefo Gyro): two short cylinders, inset lens, strap = thin band around the hat.
- **Emblems/metal pieces**: plane traced from the reference, inset, Solidify, bevel.

## 9. Hats, masks, armour
- **Brimmed hat** (Chefo): 8–10-sided cylinder brim (scaled flat, slight droop via proportional
  editing) + crown cylinder + band ring. Hide hair tops under the hat.
- **Mask** (ScopedOrel): trace it off the reference by moving polygons and extruding; add loops
  for eye holes; delete the half of the face it covers so it doesn't clip; duplicate the eyes into it.
- **Shoulder armour** (ScopedOrel Kokushibo): cubes → knife cut plates → bevel → Solidify; layered
  plates overlap downward.

## 10. Muscles, faces, eyes, teeth (style D, ScopedOrel)
- Start with the **torso** for muscular characters. Mirror + Subdivision Surface.
- Outline each muscle with polygons in order **pecs → obliques → abs**, then **extrude** each group
  so it pops. Apply modifiers, add another SubD level for depth. Shift+E crease the separations.
- Back muscles: same — shape, then extrude.
- Upper/lower arm: shape the muscle masses with polys → extrude. Hands/feet: just SubD.
- Duplicate and mirror the finished arm; scale to fit.
- **Head:** delete half, Mirror + SubD. Nose: shape → extrude → crease + sharp. Eyes: shape the
  opening → extrude inward → loop cut scaled up to make room for the eyeball; crease the eye
  corners for sharp anime eyes. Brow ridge/eyebrows: shape → extrude. Chin: extrude the lower head.
- **Mouth:** shape → extrude inward → loop cut inside for teeth room. Lips: loop cut → extrude → crease.
- **Teeth/fangs:** cubes + SubD + Mirror, extrude the ends to points. **Tongue:** cube + SubD, extrude
  forward. **Gums** under the teeth. Reuse teeth between mouths.
- **Eyeballs:** cubes + Mirror + SubD; pupils via **vertex paint** (no texture needed).
- Roblox faces are often just a decal; model a face only when the style needs it (D, masks, demons).
- Sculpt pass (ZBrush or Blender Sculpt): rope twist detail, hair spikes, armour wear — keep the
  game mesh low and bake if using PBR, or just use the sculpt to guide painting.

## 11. Optimization while modeling
- No SubD on stylized pieces (PyroDev); SubD then apply only in style D.
- Mesh → Clean Up (Limited Dissolve, Delete Loose, Merge by Distance) before UV (Chefo).
- Delete faces nobody sees: inside sleeves, sock insides, under hair, the head under a mask.
- Low-sided cylinders: ropes 6–8, buttons 8, hat brims 8–10.
- Triangles are fine where they don't break the flow; n-gons are not (Roblox spec says quads where possible).
- Check `rc.report()` often. PyroDev full character ≈ 9k (most of it rope).

## 12. Before export
- Apply Mirror (then break symmetry), apply Solidify/Array/Curve/SubD, Ctrl+A all transforms.
- Shift+N recalc normals; Face Orientation overlay all blue.
- Merge by distance; delete loose; no zero-area faces.
- Origins: per piece at the limb centre it will weld to (Set Origin → Origin to 3D Cursor with the
  cursor on the limb centre — m4amy does this before mirroring).
- Rename `<Limb>_<Piece>` (e.g. `LeftArm_Sleeve`, `Head_Hair`). Join pieces on the same limb with
  the same material if you want fewer MeshParts.
