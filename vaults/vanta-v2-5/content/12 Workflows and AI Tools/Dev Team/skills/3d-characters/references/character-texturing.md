> [!tip] Updated guide: [[Blender to Roblox Pipeline Guide (2026)]]
# UVs and texturing

## 1. UV unwrap (before any painting)
- m4amy forgot and had to stop mid-paint: **UV → Unwrap** first. Chefo has a whole UV chapter
  (16:05) before texturing; ScopedOrel's Substance view shows one atlas with many islands.
- Mark seams where nobody looks: inside of sleeves, under arms, back centre, under the hair, along
  the inner leg. Then U → Unwrap (or Smart UV Project for hard-surface props).
- Pack all of one character into **one texture set** (one MeshPart material each, same image) where
  possible — fewer textures = less memory. Roblox: one UV set per mesh, UVs inside 0–1, overlaps allowed.
- **Shared/overlapping UVs on purpose:** rope segments (PyroDev: texture one, all repeat), mirrored
  sleeve halves, identical buttons. Saves texture space; only when the two sides look the same.
- Texel density: give the face/chest/front more UV space than the soles and insides.
- Sizes (Roblox docs): humanoid character / full-body clothing ≈ **1024²** (max recommended);
  jackets/pants 512²; hair, shoes 256²; tiny props 64–128². Marketplace textures max 2048²;
  engine accepts uploads up to 4096².

## 2. Style A — Blender Texture Paint (m4amy, Forsaken-like)
1. Material base colour grey (or the garment's base), UV unwrapped, image texture created (1024²).
2. Texture Paint workspace with **stylized brushes** (m4amy uses a free stylized brush pack —
   textured, painterly tips).
3. **Block the shading first** all around the whole model, quickly ("lock it out"): where the dark
   shapes go. Go round once; don't go deep anywhere.
4. Colour-pick a **lighter** chip from the model and blend edges so it looks seamless in places.
5. **Mix brushes with different textures** — "really good if you want it to look less beginner".
6. **Lighter right before a fold** (a highlight line on the top edge of each fold) — "a really fun trick".
7. Big soft brush, black, **very low strength** for broad triangular shade zones (mimics how 2D
   artists shade with big triangles).
8. Paint what the geometry suggests: under each fold, under the collar, inside the cuff.
9. For UGC/accessories, skip the baked lights (lighting is the engine's job there).
Expect UV seam artefacts; fix in 2D or with a clone brush.

## 3. Styles B/D — Substance Painter cel shading (Chefo, ScopedOrel)
Layer stack per material (bottom → top):
1. **Base fill layer** — flat colour (e.g. Luffy red).
2. **Shadow fill layer** — darker, hue-shifted colour, **black mask**; paint the mask white with a
   sharp stylized brush where the anime shadows go: under folds, under the collar, inside sleeves,
   under the belt, the underside of every overhang. Shapes are hard-edged and pointy (anime cel),
   following the fold geometry.
3. **Highlight fill layer** — lighter colour, black mask; paint big strokes on the lit side (upper
   front, fold tops). Chefo paints shorts highlights as long vertical strokes.
4. **Detail layers** — line art (seams, zipper, straps), patterns (Kokushibo's diamond kimono),
   scars (Luffy's X: base shape → darker inner → lighter edge), emblems.
5. **Accents** — glowing eyes (orange iris, red veins, dark socket ring), metal glints on buttons.
Order that works: fill everything with base colours first (ScopedOrel's model was white until each
part got its fill), then shadows, then highlights, then accents.
Export: Roblox doesn't use Substance's lighting — bake the cel shading into the **albedo/colour** map
(it's a painted look, not PBR). Use the "Document channels + Normal + AO" or a simple
BaseColor-only preset at 1024².

## 4. Anime shading rules (for painting)
- Light from **top-front** (slightly left), consistent across all pieces.
- Two tones + highlight: base, one shadow (≈ 20–30 % darker, hue-shifted toward red/purple for warm
  colours, toward blue for cool), one highlight. Optional 2nd shadow for deep crevices.
- Shadows have **hard edges** and pointy ends; they hug the geometry: below overhangs, inside folds,
  under the chin/hair, on the side away from light.
- Highlights are few and placed on the top edge of folds, the top of shoulders, hair strand ridges.
- Hair: dark band under each strand overlap and at roots, highlight strokes along strand flow.
- PyroDev's TD variant: "not so hardcore anime" — soft gradients and soft shadows also work.
- Paint the whole model once roughly before detailing any part (m4amy).

## 5. No-texture styles
- **Flat colour per piece** (style C, Chefo's blockout): one material/Color per MeshPart. In Roblox,
  set `MeshPart.Color` with `Color3.fromHex(hex)` and pick a Material (SmoothPlastic for anime,
  Plastic default). Mykaiju's TDS-style test used textured Roblox materials in Studio.
- **Vertex colours** (ScopedOrel's pupils and quick previews; Vanta-approved procedural method):
  `rc.vertex_color(ob, rgb)` or Vertex Paint mode. Roblox imports vertex colours from FBX.
- **Neon black** for very dark hair (PyroDev).

## 6. SurfaceAppearance (when the model needs PBR or alpha)
- Add `SurfaceAppearance` under the MeshPart; set ColorMap (and Normal/Roughness/Metalness/Emissive
  if used). Normal maps must be **OpenGL tangent space**.
- **AlphaMode** (Roblox docs): `Overlay` (default; transparent pixels show `MeshPart.Color` — use for
  **custom skin tone**: leave skin transparent so the player's skin colour shows), `Transparency`
  (cut-out, lace, hair cards), `TintMask`, `Opaque` (beta).
- Emissive mask + EmissiveStrength/EmissiveTint for glowing eyes, runes, demon marks.
- SurfaceAppearance can't be changed by scripts at runtime — pick the look in Studio.
- Skin shading for custom skin tone: black at low opacity for shadows, leave partial transparency in
  shading areas, 100 % opacity for eyes/brows.

## 7. Checklist
- [ ] UVs unwrapped, seams hidden, one texture set, size per budget.
- [ ] Shading direction consistent on every piece.
- [ ] Shadows hue-shifted, hard-edged, under every overhang; highlights sparse.
- [ ] Seams checked from all angles; no stretched texels on the face/chest.
- [ ] Exported colour map PNG ≤ 1024² (2048² only for hero/Marketplace).

## 8. Procedural "hand-painted" bake (no Substance needed) — tested on Goku, 2026-10-20
When Claude has to texture without a human painting in Substance, bake a painterly shader into one atlas
(`examples/goku/goku_paint.py`). Matches Vorp_al's look (fills + stylized lighting + fold strokes + ink).
1. **One atlas:** select every outfit piece (skip face shapes/decals), multi-object Edit Mode, Smart UV
   Project (60°, margin 0.003) — needs a `temp_override` with the VIEW_3D window/area/region.
2. **Painted copies of the materials** (`<Mat>_Paint`) so the rig's own body keeps its material.
3. **Shader per material → Emission → bake EMIT** (Cycles, 32 samples, 2048², margin 8):
   - tones from the palette hex: base, shadow (×0.6 value, hue nudged to red for warm / purple for cool),
     light (×1.12), ink (×0.26);
   - **light from straight above** (`(0.18, 0.32, 0.93)`): shadow only where the remapped dot < 0.22–0.3,
     light band > 0.84. A front light put whole backs/sides in shadow — wrong look;
   - **fold strokes on cloth:** Wave (Bands, X, scale 0.75, distortion 3) → soft streak (≤60 % shadow) +
     thin ink core, both multiplied by a big Noise mask (scale 1.4) so folds cluster like painted ones.
     Scale 2.2 / distortion 7 looked like tree bark;
   - crease shading: AO 0.25 distance → constant ramp to shadow; ink: local AO 0.08 → ink;
   - light rims: Geometry Pointiness ramp → light colour.
   - **No noise jitter on the light value** — faces near the threshold turn into camo blotches.
4. Rewire each `_Paint` material to Principled with the baked image as Base Color, `image.pack()`.
5. Decals with their own small image (kanji emblem: Pillow + `C:/Windows/Fonts/YuGothB.ttc`, planar UVs).
Bake time ≈ 1–2 min for ~30k tris — longer than the Blender MCP request timeout: the call "times out"
but Blender keeps baking; wait for the PNG's modified time to change, then `look`.
Limits: procedural strokes don't follow real fold geometry like an artist would; for a hero model,
open the atlas in Substance/Blender Texture Paint and add a few deliberate strokes on top.

## 9. Projection painting (best result so far) — Goku v3, 2026-10-20
Procedural streaks (§8) never looked hand-painted. What matched Vorp_al's look: **paint strokes by hand
on front/back/side views, project them onto the model, bake** — the same idea as Substance's projection
painting, done with code (`examples/goku/goku_views.py`, `goku_strokes.py`, `goku_paint.py`).
1. `goku_views.py` renders front / back / side orthographic templates at a fixed scale
   (1000×1250 px, 200 px per stud, flat Workbench colours). The mapping is written in its docstring.
2. Look at the template (overlay a stud grid), then write strokes in view pixels in `goku_strokes.py`:
   each stroke = kind (shadow / ink / light), start, end, start width, end width, bend. Tapered
   polygons along a quadratic curve = anime fold wedges and calligraphy ink lines. Mirror helper paints
   both halves. Output: `paint_<view>.png` masks (R shadow, G ink, B highlight) + a preview composite —
   check the preview before baking.
3. Where to put strokes (from the Vorp_al videos): underarm wedges pulling toward the sash; wedges
   radiating up from the sash; lapel-edge ink + the shadow the lapel casts; collar fold on the
   undershirt; shadow along the lower rim of shoulder humps + 2 short fold lines + a light stroke on top;
   biceps/deltoid split + forearm line on bare arms; long vertical folds on skirt/pants and cloth
   bunching above the boots; crotch shadow; sash wrap lines and shadow under the knot; boot folds + toe
   light. Pointed ends, thick start, slight curve.
4. `goku_paint.py`: per material a soft base (Generated-z gradient, darker undersides, light tops, short
   AO crease shade, Pointiness rims) + the masks sampled from world Position with the view mapping,
   weighted by the normal (front faces take the front mask, etc.), then bake EMIT to the 2048² atlas.
   Shadow tone = value ×0.56, hue nudged red (warm) / purple (cool); masks at full strength.
5. Projection ignores UV seams, so Smart UV Project is fine for the atlas.
Count: ~70 front strokes, ~20 back, ~7 side was enough for a full outfit.
