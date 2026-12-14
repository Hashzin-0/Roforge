# Video study notes (2026-10-20)

Studied by Claude with **audio muted** (Vanta's rule): narrated videos via their caption track (full
transcripts read), music-only videos via sampled frames. Total ≈ 11 h of footage.

| # | Video | Channel | Length | How studied | Style |
|---|---|---|---|---|---|
| V1 | [How i make roblox character models!](https://www.youtube.com/watch?v=3oL5NLigSc4) | m4amy | 8 min | transcript | A Forsaken hand-painted |
| V2 | [How To 3D model Any Roblox Character (Monkey D. Luffy) Part 1](https://www.youtube.com/watch?v=WnyVAbAkmqk) | Chefo 3D | 34 min | 14 frames | B anime unit, Substance |
| V3 | [Anime Character Modeling Tutorial Part 1](https://www.youtube.com/watch?v=eGcDXeACMls) | PyroDev | 55 min | transcript | B anime unit (TD) |
| V4 | [Anime Hair Modeling Tutorial](https://www.youtube.com/watch?v=UYzURb4ox7w) | PyroDev | 2 h 41 min | transcript | B hair (Sasuke) |
| V5 | [How to model stylized cloth wrinkles for Roblox](https://www.youtube.com/watch?v=wyz3rwil0Qg) | Mykaiju | 26 min | transcript + frames | C TDS knife-cut |
| V6 | [How to model 3D Characters in Roblox (Gyro Zeppeli)](https://www.youtube.com/watch?v=IJTOfRQ1C5g) | Chefo 3D | 36 min | captions + 10 frames | B, curve hair |
| V7 | [R15 sukuna 3d modeling tutorial Part 1/3](https://www.youtube.com/watch?v=t1RTsx4dl94) | ScopedOrel | 33 min | narration + frames | D SubD R15 |
| V8 | [Full roblox character 3d modeling time lapse](https://www.youtube.com/watch?v=v7dfu_STasQ) | ScopedOrel | 5 h 4 min | ~20 frames | D Blender→ZBrush→Substance |

## V1 — m4amy "How i make roblox character models!" (8:13, 139K views, Mar 2026) — transcript read
Forsaken-style R6 clothing on blocky R6 base, Blender only, hand-painted texture.
- Model one arm; Mirror modifier; Set Origin → Origin to 3D Cursor so the mirror works.
- Alt+S = Shrink/Fatten ("inflate") along normals — use a little, NOT outward balloon ("not Sonic fanart"); never inflate inwards. Different from S scale.
- Face select bottom face, extrude for short sleeves; circle select (C) used most of the time.
- Retro sleeve: 3 loop cuts near cuff, inflate alternate rings → folds. Admits bad topology (teaching shortcut).
- Fold edges: edge-select bottom edges of each fold → right-click Mark Sharp. Wrinkle = same but push inwards a bit, mark inner seams sharp.
- Modifier stack: Weighted Normal with "Keep Sharp" on; Auto Smooth maxed. Mark the edge before the sleeve sharp too.
- Texture: base colour grey; UV → Unwrap (forgot it first — do UV before painting). Texture Paint in Blender with free stylized brush pack (omarfaruqtawsif gumroad).
- Paint flow: block out shading shapes all around the whole model once (don't go deep) → colour-pick a lighter chip from the model and blend to make it seamless → mix brushes with different textures so it looks less beginner → make it lighter right before the folds (rim/bounce trick) → big soft brush, black, very low strength for broad triangle-ish shade areas (mimics 2D shading).
- Paint based on what the geometry suggests. Works for UGC too if you skip the baked lights. UV seams cause occasional errors.

## V2 — Chefo 3D "How To 3D model Any Roblox Character (Monkey D. Luffy) Part1" (34 min, no narration, music) — frames sampled
Chapters: 0:00 intro, 1:05 jacket, 5:10 buttons, 6:10 sleeves, 11:25 pants, 16:05 UV, 18:35 texturing. Tools: Blender + Substance Painter. Reference R6 model (bought/free from CGTrader).
- Start: front-ortho view, R6 parts as separate cubes (head cube + torso cube). Each clothing piece starts from a cube around the matching R6 limb.
- Jacket/vest: cube scaled just outside torso, loop cuts, mirror modifier (clipping on), pulled verts out at hem for a flared open vest; distinct colours per object while modelling (viewport random/object colours) to read pieces.
- Sleeves: cube around arm, extruded flare toward the cuff, bevelled hem.
- Buttons: 8-sided cylinder, Inset face (I) + extrude to make a rim, few tris (~64).
- Pants: cube per leg, loop cuts, rolled cuff = thick ring with loop cuts ("tube"), sash cloth hanging from waist = plane extruded with folds.
- Low poly everywhere: ~1-3k tris whole outfit. Mesh > Clean Up menu used (Limited Dissolve / Delete Loose / Merge by distance).
- UV Editing workspace: unwrap per piece.
- Substance Painter: base Fill layer (flat red) → second Fill layer darker red with black mask, paint shadow shapes by hand with stylized brush (sharp-edged anime fold shapes) → third fill lighter for highlights. Paint 2D-anime cel shadow shapes into folds, under collar, at sleeve hem. Buttons get stylized flat material with a highlight.
- Shorts: blue fill, lighter fill layer painted in big vertical strokes for highlights (paint light shapes, not just shadow).
- Skin details (X scar on chest) painted in layers: base shape, darker inner, lighter edge.

## V3 — PyroDev "Anime Character Modeling Tutorial Part 1 | Blender & Roblox" (55 min) — full transcript read
Anime unit for tower-defense games (TD games now want DEPTH: "just flat painting on folds doesn't do it anymore", but optimization matters).
- References first: 2–3 images, different fold variations and views (front, back, close-up of rope). Colour varies between refs — decide later.
- Base: open-sourced clean R6 rig mesh (re-meshed R6, normal shading, no stray faces). One arm + one leg modelled; Mirror modifier (Blender 4.2). Turn off Merge on legs mirror.
- Shade Smooth everything + Mark Sharp edges to control flat-shaded look (auto smooth). Alt+Z X-ray.
- Sleeve: select edge loop on arm, Mark Sharp, V (rip) and drag up → separated sleeve, scale up. Loop cut for wristband; Alt-click face ring; Ctrl+A apply scale before Alt+E "Extrude Faces Along Normals" for small thickness (hold Shift for fine control).
- Shirt: cut in half at loop, mirror with Merge+Clipping. Knife tool (K) to cut the neck opening around head, delete faces, F to fill. G Shift+Z = move on every axis except Z. Inside of body goes inside; some games weld to R6 so R6 body is visible inside, others need own body mesh.
- Avoid Subsurf "for optimization purposes".
- Zipper pull: plane → Ctrl+Shift+B vertex bevel → I inset → delete face → Solidify modifier; rotate so it sticks out. Small 3D accents give depth.
- Pants: V separate at ankle loop, scale; Bridge Edge Loops (F3 search) to fill. Can't go thinner than R6 leg. Puff pants by scaling loops on X so side view isn't flat.
- Sandal: loop cut + Ctrl+B bevel, extrude toe, Mark Sharp at sandal edges, Alt+E along normals for sole thickness; add a centre cut to round the toe. Socks/straps mostly TEXTURED not modelled. Delete hidden inside faces.
- FOLD TECHNIQUE (core): add loop cuts, GG edge-slide them close, Alt+M merge by distance where needed, Mark Sharp the bottom edges, select the upper loop and S scale/drag down → overlapping "shelf" fold. Angle folds sloping downward from the stress points. Shift+E edge crease (to 1) also used. Alternate: move inner loop in → inward fold (more depth). Asymmetry: shift one side's folds higher so it isn't mirrored-looking.
- Mirror texture trick: when the reference has no anatomy-driven asymmetry, cut the sleeve and mirror so painting one side paints both (shared UV) — not for muscular arms (elbow/bicep differ).
- Robe/sash: cube wrapped round waist, delete inside faces, Ctrl+Alt-select edge rings, Ctrl+B bevel, Ctrl+1 subsurf for that piece only, Shift+E crease.
- ROPE (procedural): cylinder with 8 sides (6 for extra optimization), delete caps, loop cut in centre scaled up, twist the end loops ~20° → one rope segment. Curve > Path; Ctrl+A segment; Array modifier (relative offset tuned so ends touch, then merge-by-distance after apply) + Curve modifier on the path. Edit the path to wrap around body; duplicate for second loop and hanging strands. All segments share one UV → texture one segment, it repeats (great for black line art). Could do high→low poly bake if not anime-shaded.
- Make the rope look like it's affected by the mesh: tuck strands under, rotate, make tie look tight.
- Final fold pass on robe: loop + Ctrl+B, merge at centre, Mark Sharp bottom, scale up and drag down. "One way smooth, one way sharp".
- Hair is Part 2 (often flat-shaded); texturing later. Expect ~45 min modelling for a complex outfit.

## V4 — PyroDev "Anime Hair Modeling Tutorial | Blender & Roblox" (2h41m, Sasuke hair) — full transcript read
- Hair is the hardest thing to model (2D reference → 3D, must read from every angle). Don't start with hair as a beginner. Takes 2–3 h for model alone; pricing of commissions is mostly the hair.
- Two base strand shapes only: TUBE (5-vert ring → puffy strands) and TRIANGLE (3-vert → most anime strands). Extrude them, attach to top, then fix the top.
- Overall shape rules: never too flat/tall — nice and ROUND; side bangs never go straight back — they slope then rotate to the back. Centre line of each strand controls flow (the "spine").
- No Subdivision Surface during blockout — more optimized and more control over verts. Subdivide manually at the end only where needed.
- Very rough, choppy blockout first; it "looks ugly until 90% done". Use Matcap viewport shading to read forms. Snapping (incremental/vertex) on.
- Start with the BANGS → get the front view solid; back is easier. Plan the hairline early — moving it later ruins the shape.
- Don't trace the reference 1:1: Roblox heads are fat/chubby vs anime thin faces — adapt proportions, exaggerate (forehead bulge).
- Crown: all bangs join at a single connection point at the crown; hair grows out of the crown and gravity pulls it.
- Workflow verbs: E extrude, S scale (scale to 0 for tips), GG slide, M merge At Center / At Last, Alt+M merge by distance, F fill, V rip, magnet/snap to vertex, / local view to isolate, Alt+N flip normals if shading dark.
- Change views constantly; fix as you go rather than at the end.
- Strand thickness: give strands depth (extrude back faces, merge) so side view isn't paper-flat. Middle strand thickest. Taper big → small, never small→big→small along one strand.
- Back of head: use LARGER strands — many small strands look messy. Pattern: one centre strand, one side strand, repeat. Bottom strands smaller. Transition: pointing up → straightening → bending down.
- Avoid many strands starting from the exact same spot.
- Everything connected (one continuous surface), not loose floating curves — industry standard for anime/stylized hair; curves can't connect cleanly.
- Mirror during blockout, keep a backup collection, apply Mirror, merge by distance, then manually move strands so it doesn't look mirrored (one side longer, swirl a big strand).
- Fill inside faces only where players can see when looking up under the hair (forehead area, sides); back of head = extrude bottom ring and scale to 0 to cap.
- Roblox limitation: long hair clips into shoulders/back of shirt — shorten or adapt; sometimes "kill the hair look" to fit outfit.
- Final 30 min: stare at reference vs model, tiny adjustments → game-changer. Send WIP to someone: if they guess the character, you're on track. Sculpt mode Move brush for final tweaks.
- Bang separation gap matters for structure/readability.
- Poly: hair ~1.1–1.3k tris (under 2k); whole character ~9k (ropes most). Shade Auto Smooth after.
- Dark hair: in Roblox just make it black Neon material = flat-shaded look (only works for very dark hair; usually texture anime-shade like clothes).
- Check in Flat shading mode that silhouette reads from side/back/front.

## V5 — Mykaiju "How to model stylized cloth wrinkles for Roblox" (26 min) — full transcript + frames
Style inspired by Tower Defense Simulator (TDS) units: chunky geometric "knife-cut" wrinkles; style trades topology for design.
- Start: Roblox character in Blender; removed Roblox custom split normals (so duplicated limbs shade normally). Duplicate limb → Mirror → Alt+S inflate a bit bigger than the limb = sleeve/shoulder shell. Tower-unit convention: torso+legs = clothing colour, arms+head = skin.
- Add a few horizontal loop cuts around the shell first (reduces n-gon chaos later).
- K knife: from one vertex cut a diamond/crease shape (a "V" at the bottom, cut in the middle too). Best "magic number": a wrinkle spanning 4 vertices.
- Select the inner edges between cuts (Edge mode 2) → Alt+S inflate OUT. Alt-select the bottom cut line → right-click / Ctrl+E → Mark Sharp.
- Object Data → Normals → Auto Smooth: at 30° everything faceted; crank to max (180) so ONLY marked-sharp edges are hard → full manual control.
- Proportional editing (O) to droop the hem; don't let cloth go inside the torso. Sleeve cuff: cut, scale ring up, pull up.
- Inward creases (tight areas like armpit / inner elbow): cut, Mark Sharp the inner line, inflate INWARD; deselect the outer edge so it doesn't move.
- Connect wrinkles by knife-cutting along an edge into the next one; accept a few tris/n-gons, fix the worst by joining verts (J).
- Dress/skirt wrinkles: vertical loop cuts only, select alternating vertical edges in a checker pattern (manual or Checker Deselect) → scale out & pull down = pleats; add horizontal cuts; Mark Sharp all concave crease edges; small bevel, GG slide + merge by distance. Inner side of leg stays flat to avoid clipping. Add extra angled knife wrinkles to "break the mould".
- Knife: hold Ctrl to stop snapping to verts; zoom in to reduce snap threshold.
- Roblox export: single planes invisible from below → enable DoubleSided on MeshPart or give thickness; thinness is part of the charm.
- Issues seen: normals/lighting off around sharp edges → use Weighted Normal modifier; tiny/very thin triangles can disappear in Roblox (too small to calculate) → avoid micro triangles.
- Tri cost grows quickly with many knife cuts (Godzilla tail example).

## V6 — Chefo 3D "How to model 3D Characters in Roblox (Gyro Zeppeli)" (36 min) — captions (sparse, music) + 10 frames
Chapters: 0:21 outfit, 11:43 hat, 15:48 hair, 35:35 outro. Blender only. R6 reference model (blocky, bevelled R6 parts).
- Turns off some settings Chefo "always" uses first (start in front ortho with blocky R6: 6 objects ~1.3k tris).
- Always have a reference; study it before modelling ("don't start blindly, you'll delete your meshes and give up").
- Outfit: chunky stylized shells around R6 parts, each piece a separate object with its own viewport colour (pink/blue/yellow/green) to read overlaps. Layered horizontal "shelf" folds on torso & arm (stacked bands), belt as separate loop with buckle loop (box), buttons as low-sided cylinders with bevel (many, colour-varied), collar as separate flap object, rolled arm cuffs as stacked rings.
- Reuse: sleeves' shape ≈ hand straps → duplicate and adapt ("cut corners without losing quality").
- Hat: wide-brim from low-segment cylinder (8–10 sides) with a crown, goggles = two short cylinders with inset lens + strap.
- LONG HAIR via CURVES (each strand visible): Add Circle with 3 vertices (= triangle) → apply transforms → convert to curve; add a Path curve; Path → Geometry → Bevel → Object = the triangle → triangular strand. Scale the triangle profile to thin all strands at once. Mirror modifier on the curve (mirror object = head). Delete path points you don't need (fewer points = easier control). Curve shortcuts: select 2 points, S then 0 to make a pointy tip; Alt+S on curve points scales radius (taper).
- Before hair: look at how hair lays on the back, how it connects to head, how each strand interacts with the last.
- Place strands close, leave small gaps (fill later). Asymmetry: make individual strands different on each side → illusion of non-symmetry.
- Lower each curve's resolution to 4–6 (5 typical) before converting.
- Convert curves → mesh (Object > Convert > Mesh), remove mirror temporarily, join strands, merge close verts, dissolve unneeded edges, align edge loops with neighbours, fill the gaps.
- Hide top of hair under the hat so it doesn't poke out. Next part: texturing + Roblox import.

## V7 — ScopedOrel "R15 sukuna 3d modeling tutorial [PART 1/3 POLY MODELING]" (33 min) — narration captions + frames
Detailed/realistic-anime R15 muscular character, SubD workflow (parts 2–3 sculpting + texturing).
- Download several reference images (manga panels), place them as Reference image empties around/behind the model in the viewport; at the end a semi-transparent ref image placed over the model to compare the face.
- Import an R15 Roblox rig (model must be R15) — sculpt each R15 part separately (head, upper torso, lower torso, upper/lower arm, hand, upper/lower leg, foot), keep the part's bounds/joint positions.
- Muscular characters: start with TORSO. Mirror + Subdivision Surface. Shape muscles with polygons in order: pecs → obliques → abs; after shaping each muscle region, EXTRUDE it (so it pops out). Apply modifiers, then add another Subsurf level for more depth. Edge Crease (Shift+E) to sharpen muscle separations.
- Torso mouth (Sukuna's stomach mouth): shape outline with polys, extrude inward, loop cut inside to make room for teeth; Edge crease to sharpen lips. Gums, teeth = cubes with Subsurf + Mirror, extrude ends to make sharp fangs; tongue = cube + Subsurf extruded forward.
- Back muscles same process (shape → extrude).
- Upper arm, lower arm: shape muscles with polys → extrude. Hand: just Subsurf. Duplicate & mirror whole arm.
- Pants: shape lower torso, loop cut → separate as belt → Solidify, loop cut in middle. Belt tie: cube + Subsurf + Mirror, vertical+horizontal loop cuts with Edge crease = fold effect. Ripped cloth: duplicate belt, extrude top, vertical loop cuts, extrude little tips one by one, crease between tips. Upper leg: Subsurf, remove loops to round, vertical loop scaled for wide pants; apply Subsurf, add new one; scale horizontal loops down + crease → folds. Feet: Subsurf only. Add knees.
- Head: delete half → Mirror + Subsurf. Nose: shape polys → extrude, crease + sharp. Eyes: shape → extrude inward → loop cut scaled up for eyeball space; crease eye corners for sharp anime eyes. Eye bridge & eyebrows: shape → extrude. Chin: extrude lower head. Mouth: shape → extrude inside → loop for teeth; lips: loop cut → extrude → crease. Reuse gums/teeth from torso mouth.
- Eyeballs: cubes + Mirror + Subsurf, pupils via VERTEX PAINT (no texture needed).
- Mask/face markings: trace off reference by moving polys/verts and extruding; delete the half that would clip into head; duplicate eyes onto mask.
- Hair: curves + Mirror modifier following the reference (spiky manga hair, many thin tapered spikes). Vertex paint for quick colour preview.
- High-detail style is heavier; R15 lets you have elbows/knees bend.

## V8 — ScopedOrel "Full roblox character 3d modeling time lapse/tutorial [modeling, sculpting, texturing]" (5h04m, music only) — ~20 frames sampled
Kokushibo-style demon samurai (6 eyes, mask, horned hair, kimono, ropes, tassels). Pipeline Blender → ZBrush → Substance Painter (→ Roblox Studio).
- 0:00–3:30h BLENDER: reference images as big image planes around the scene. Every part gets a flat-colour viewport material (navy robe, gold trim, red rope, white mask) so the blockout already reads like the final palette. Face/mask with eye sockets as separate pieces; trim bands as separate offset strips; tassels = cylinder cord + cone tassel; knotted chest cords modelled as tubes (curve-based); big twisted ropes via the array+curve rope method; hair as many tapered spikes, layered (white strands with red under-layer). Shoulder armour pieces from cubes, knife-cut + bevel for edges.
- ~3:30h ZBRUSH: imported for sculpt detail on hair/armour/rope (twist detail on rope), polypaint check.
- ~4:00–5:00h SUBSTANCE PAINTER: UV atlas in 2D view (many islands, whole character on few texture sets). Hand-painted stylized brush strokes over fills: dark fold shadows on robe, painted highlights on gold trim, eye irises painted with glow/rim (orange iris, red veins, dark socket), hair painted white→grey shadow strokes + red tips; mask cracks painted. Paint unpainted base first, then shadows, then highlights, then accents.
- Final: very detailed TD/battlegrounds-quality unit; the level of detail is mostly in TEXTURE, geometry stays moderate.

## V9 — Vorp_al "Making Goku and Vegeta in Roblox! (Dragon Ball Z)" (4:43, music only) — ~35 frames + Higgsfield scene analysis
Vanta's quality target (2026-10-20): the Goku outfit at the end of this video. Higgsfield's video analysis was
tried at Vanta's request; it returned ad-style scene labels and only covered 0:00–2:27, so frames carried the notes.
- **Blender (0:00–1:10, Goku):** R6 parts exploded apart to work on each. Every clothing piece is a soft,
  rounded **SubD-style** shell (pillowy, no hard boxes): torso shirt with a deep V-neck and a raised rolled
  rim along the V (edge loops highlighted at 1:04), stacked shoulder/sleeve folds, a sash band with a
  **front knot + two hanging tails**, rounded pants pieces with cuffs. Mirror modifier with clipping.
- **UV (≈1:08):** UV Editing workspace, every piece unwrapped into one atlas; sash tails laid out as long strips.
- **Vegeta (1:16–2:00 model, 2:10–4:30 paint)** shows the paint method in detail:
  1. Fill layers per colour (white armour, yellow shoulder tips, blue suit) with masks.
  2. A **"Stylized lighting"** layer on top (soft gradient light/shadow over the flats).
  3. **Thin tapered dark ink strokes** (calligraphy-type brush) on seams, fold lines, armour panel lines,
     muscle hatching; short broken strokes, not continuous outlines.
  4. Deeper shadow colour and lighter highlight strokes; light rims along armour edges.
- **Final (4:36):** the painted texture is plugged into Base Color in Blender and shown on the R6 body;
  arms and head stay plain (it's an outfit).
- Takeaways for the skill: soft forms > boxy forms for this look; knot + tails, crossing lapels and a gi
  skirt below the sash are what make Goku read; most of the "detail" is the painted texture (lighting band,
  crease shading, ink lines, rims), not geometry.

## V10 — Vorp_al "Making Goku Outfit from Dragon Ball for Roblox! (Blender)" (9:25, music only) — 3×3 / 2×2 contact sheets
Likely the source of Vanta's target image. Studied via an in-page canvas contact sheet (seek → drawImage →
grid → one screenshot) because single screenshots kept timing out.
- **Blender (0:05–1:45):** Vanta's same Goku reference image as a big background plane. R6 parts exploded.
  Torso gi = bulky rounded shell wider than the R6 torso, flaring toward the hem, V-neck cut. Arm piece =
  cube around the arm with a taller rounded shoulder cap, the sleeve edge loop scaled out into a band.
  Pants traced over the reference in front view (wireframe overlay), boot band at the bottom.
  Hair: NURBS path, Bevel Round (depth ≈0.41, resolution 1), Fill Caps, taper → rounded cone spikes.
- **UV (~1:50):** hand-unwrapped big clean islands (front panel, side strips, sleeves).
- **Substance Painter (2:10–7:30):** fill layers (orange gi, blue V/sash/bands, skin arms). Then pointed
  dark-orange fold wedges painted by hand (Y and V shapes) at stress points, thin dark ink lines in the
  folds, dark-blue wedges on blue parts. Arms get painted muscles (deltoid, biceps, forearm lines).
- **Final (7:40):** status bar ≈ 10.9k tris for the whole outfit — the detail is in the paint, not the mesh.

## V11 — PyroDev "Handpainting Anime Character Texture Tutorial | Roblox, Blender, & Substance Painter" (1:33:33) — full transcript read
Final part of the PyroDev series (V3 outfit, V4 hair): textures **this exact Sasuke rope outfit**.
- **UV:** two texture sets (main: shirt/pants/zip; secondary: ropes). Apply SubD, dissolve extra loops,
  mark seams at hidden places (sleeve underside, back seam), unwrap, *select overlap* to check, pack.
  Scale islands by importance (shirt biggest, arms small). Rope: keep the array so ONE segment's UV is
  shared, cut the inner face once, merge by distance after applying array + curve; give unique ropes
  (knot, ends) their own islands.
- **Substance:** bake only Position (for gradients). Per part: a fill colour-picked from the reference with
  roughness cranked up; a Shadow fill (black mask, Basic Hard brush, lazy mouse; select faces to fill,
  Shift-click straight lines, erase tool to sharpen corners); a **gradient** = darker fill + black mask +
  3D Linear generator flipped (dark bottom, light top, gentle); **line art** = black layer tracing every
  shape's outline (~0.1 brush, thicker on separations between pieces; too thick = cartoony, too thin =
  invisible); leave gaps in some lines for variation.
- Fold placement: folds at the armpit, pants have a long line coming down with folds branching off it,
  drop shadows from upper pieces onto lower ones (shirt on pants, pants on socks), wristband shadow on its
  bottom half + corners and a highlight line across, sock drop shadow, sandal strap drawn on the skin.
- Rope: thick black lines at every segment crease (0.2 brush) — shared by all segments through the array;
  duplicate + blur + levels for soft shadow; hand-drawn round shadow per segment; thin highlight layer
  (soft light); drop shadows where ropes overlap; rope-end cuts textured, not modeled.
- Export only Base Color. In Blender: crank roughness, flat-shade preview without cavity. Export FBX at
  scale 0.01 with his R6 rig. In Roblox: TextureID, DoubleSided, Material **Fabric** (kills the TD-lighting
  gloss); SurfaceAppearance needs a white roughness PNG; dark hair = Neon black.
- Time: ~1 h outfit model + 2 h hair + ~1 h texture per unit; TD commissions dominate; ropes not rigged.

Also searched (2026-10-20): Vorp_al "Making Rengoku's Outfit" (1:40), Ace "Roblox 3D Clothing Workflow",
PyroDev "How to Make Roblox Anime Clothing" Part 1, Mykaiju wrinkles Part 2 (weighted normals) — queued for
the next study pass. "Roblox Studio Sasuke (Remake)" was VFX/abilities only, not modeling.
