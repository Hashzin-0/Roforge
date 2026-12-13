---
tags: [dev-team, role, modeling, characters, blender]
skill: 3d-characters
updated: 2026-10-20
---
# 3d-characters

Back to [[Dev Team]] · works with [[animator]] · [[vfx-audio-artist]] · [[performance-engineer]] · [[world-builder]]

**Owns how characters look:** it turns your reference pictures into detailed, game-ready Roblox characters (R6 or R15) built in Blender. That covers the breakdown, blockout, clothes and folds, ropes and props, hair, UVs, texturing, export, Studio import and welding.

Skill files:
- [[3d-characters Skill|SKILL]] (workflow, styles, rules, checklist)
- [[reference-analysis]] (reading references, the breakdown sheet, adapting anime to Roblox, palettes)
- [[blender-modeling]] (hotkeys, shells, **all fold methods**, sleeves, shoes, ropes, hats, muscles, faces)
- [[hair-modeling]] (poly strands, curve strands, spikes, flow rules)
- [[character-texturing]] (UVs, Blender texture paint, Substance cel shading, SurfaceAppearance)
- [[roblox-pipeline]] (official specs, export, import, welding, R15/skinning)
- [[3d-characters video-study|video-study]] (notes per video)
- Scripts: `rbx_char.py` (Blender helpers), `palette.py` (colours from a reference), `selftest_rbx_char.py`

## How to use it
Send Claude one or more reference images and say what they're for: the game, R6 or R15, and the style. You can also say "make this a 3D Roblox character". The skill then:
1. Writes a **breakdown sheet**: style, rig, palette in hex, every piece mapped to a limb, what gets modeled and what gets painted, the fold map, the hair plan and the triangle budget.
2. Builds the character in Blender through the Blender MCP. Start Blender with the MCP addon running first. If it isn't running, Claude can work headless and send you renders.
3. Checks it against the reference from the front, side, back and three-quarter views.
4. Exports it to FBX or GLB. You import it into Studio with *Insert Using Scene Position* and *Anchored*. Then each `<Limb>_<Piece>` gets welded to its limb.

## The four styles it knows
| Style | From | Look | Budget |
|---|---|---|---|
| A. Forsaken / hand-painted | m4amy | Blocky R6, puffy clothes, painted shading | 1.5–4k tris |
| B. Anime cel unit | Chefo 3D, PyroDev | TD/battlegrounds anime units, modeled folds, ropes, poly hair, Substance cel shading | 5–10k tris |
| C. TDS knife-cut | Mykaiju | Chunky faceted creases, flat colours | 1–5k tris |
| D. Detailed R15 | ScopedOrel | Muscles, faces, sculpt and paint passes | 10–20k tris (≤ 20k per MeshPart) |

## Key lessons
1. **Reference first, adapt, don't trace.** Roblox heads are fat and limbs are bricks. Exaggerate whatever makes the character recognizable.
2. **Smooth shading + Mark Sharp** drives every style. In Blender 4.1+ (you have 5.2), Shade Smooth respects sharp edges, so the Auto Smooth toggle isn't needed.
3. **Model the big folds and paint the small ones.** There are four fold methods: shelf folds (PyroDev), inflate rings (m4amy), knife-cut wrinkles (Mykaiju) and SubD + crease (ScopedOrel).
4. **Procedural rope:** model one twisted 8-sided segment, then add an Array + Curve modifier. Texture one segment and every segment shares it.
5. **Hair is the hardest part, so do it last.** Do the bangs first. Everything flows from the crown, strands taper big to small, and the back uses big strands. Break the symmetry at the end. Budget about 1–2k tris.
6. **UV unwrap before painting.** For cel shading, stack a base fill, a hand-painted shadow mask and a highlight mask.
7. **Budgets:** no mesh over 20k tris (Roblox's hard cap). A full anime unit is about 9k. Use a 1024² texture for a humanoid character.

## Tested
- `rbx_char.py` was tested headless in **Blender 5.2.2**. It built an R6 character with a jacket, folds, sleeves, shorts, buttons, a rope belt and spiky hair (3,788 tris), then exported it to FBX and GLB. The preview below is from that run.
- Found during testing: objects made through `bpy.data` keep a stale `matrix_world` until the view layer updates. The helper now handles this.
- **Not tested yet:**
  - The Studio weld snippet in [[roblox-pipeline]]. Studio wasn't open.
  - A full character built from a real reference of yours.

![[selftest-preview.webp|300]]

## Methods to approve 🟡
- 🟡 Style default for TD units: **B (anime cel)** with modeled shelf folds and Substance cel shading.
- 🟡 Every piece is a separate MeshPart named `<Limb>_<Piece>` and welded to its R6 limb. The alternative is skinning.
- 🟡 Blockout colours come from the reference palette (`palette.py`) from the start.

## Test run 1: Goku (2026-10-20)
Built from 5 reference images on your **Starter Blocky Rig** in Blender 5.2 via the Blender MCP. This was a skill test; Goku isn't original IP, so it's for practice and showcase only.

![[goku-v1.webp|500]]

- **Breakdown:**
  - Style B (anime unit), R6, flat colours.
  - Palette taken from the references with `palette.py`: gi `#F86A1E`, undershirt/wristbands `#22389A`, sash `#3346A8`, boots `#1E3488`, trim `#F2B21C`, ties `#C8201E`, hair `#0B0909`, skin `#F5CFB4`.
  - Classic intact gi chosen (3 of the 5 references). The torn Ultra Instinct version wasn't built.
- **Built:**
  - Undershirt, gi with a clean V-neck (diagonal knife cuts), and the chest emblem disc.
  - Sash with wrap folds.
  - Gi shoulders over blue sleeves, arm muscle shells, wristbands.
  - Baggy pants with diagonal drape folds and a bunch fold above the boot.
  - Boots with an upturned toe, yellow sole and stripe, red rope ankle ties.
  - 26 hair spikes plus a scalp cap.
  - A shrink-wrapped anime face: angry brows, eyes, pupils and mouth.
- **Rigging:** every piece copies its limb's bone weights. Pose-tested: a raised and bent arm and a kicked leg both deform cleanly. The head pieces follow the head bone.
- **Budget:** 10,966 tris across 30 pieces. That's down from 19,994 after trimming wasted loop cuts and the oversized ankle ropes. Every piece is far under the 20k per-MeshPart cap.
- **Scripts:** goku_build · `goku_hair.py` · `goku_rig.py`. Rerun them to rebuild.
- **Changes to your rig:** the body meshes now use a `Goku_Skin` material. The rig's own `Starter Blocky Rig` material, with the smiley face, still exists and can be put back in the material slot.
- **Not done yet:**
  - No cel-shading texture (needs UVs, then Substance or Blender paint).
  - No kanji on the emblem.
  - Hair has no grey highlight strands.
  - The gi has no lapel overlap and no back folds.
  - Not exported or imported into Studio.

### v2: matching your quality target (2026-10-20)
Your target was Vorp_al's Roblox Goku from "Making Goku and Vegeta in Roblox!".
- **How the video was studied:**
  - Higgsfield video analysis, as you chose. It came back thin: ad-style scene labels, and it only covered 0:00–2:27.
  - About 35 muted frames, which carried most of the notes.
  - Gemini was tried first, but it needs a Google sign-in to read YouTube links.

![[goku-v2-painted.webp|500]]

- **Added:**
  - Crossing lapels (left over right).
  - A sash knot with two tails, and a gi skirt below the sash.
  - Soft SubD shapes, with rounded shoulder lumps.
  - A kanji 悟 emblem.
  - A painted texture: one 2048² atlas with top-down light, fold strokes, ink lines in creases and light rims, baked in Blender.
- **Budget:** 29,854 tris across 36 pieces. The largest piece is 5.3k, which is fine for a hero or showcase character. For tower-defense units it would need slimming down.
- **Checks:** still bound to the rig, and a pose test shows no stray vertices. The textures are packed into the .blend.
- **Scripts:** run `goku_build`, `goku_hair`, `goku_rig` and `goku_paint` in one call.
- **Blender file:** `Dev Team/skills/3d-characters/examples/goku/goku_v2.blend`, saved 2026-10-20 with the textures packed in.
- **Still different from the target:**
  - The fold strokes are procedural, not deliberately hand-placed.
  - The head and hair are included here; the target is an outfit only.
  - No gold boot stripes like the target.

### v3: closer to the target (2026-10-20)
v2 was "not nearly as good as the other one". I studied Vorp_al's full Goku video ("Making Goku Outfit from Dragon Ball for Roblox!", 9:25, muted), using in-page contact sheets of frames.

![[goku-v3-projection-paint.webp|500]]

- **What made the difference:** projection painting.
  - Front, back and side views were rendered at a fixed scale.
  - About 100 strokes were placed by hand on those views:
    - fold wedges under the arms and radiating from the sash
    - lapel ink and the collar fold
    - shoulder-hump shadows and light strokes
    - arm muscles
    - pants folds bunching above the boots
    - boot folds
  - The strokes were projected onto the model and baked into the atlas.
  - The procedural streaks from v2 were dropped.
- **Shape:** rounded orange shoulder humps with the blue sleeve band showing underneath, and a softer gi.
- **Budget:** 19,830 tris, down from 29,854. Vorp_al's own outfit is about 11k. The detail is in the paint.
- **Checks:** pose test clean, textures packed.
- **Saved:** `goku_v3.blend` in the examples folder.
  - `goku_v2.blend` was also overwritten with v3 by a Ctrl+S-style save.
  - The v2 look can be rebuilt from `goku_v2-painted.png` and the v2 notes, but the old file is gone.

### Test run 2: Sasuke (2026-10-20)
Built on your second rig, next to Goku: body, clothes and accessories only.

![[sasuke-v1.webp|500]]

- **Research:**
  - PyroDev's full 1h33 texturing tutorial, transcript read. It textures this exact outfit and adds black line art, gradients, drop shadows and rope crease lines.
  - A YouTube search for more Roblox character videos. The extra videos are queued in [[3d-characters video-study|video-study]].
- **Built:**
  - Grey zip shirt with a narrow V and a tall open collar, plus the zipper and its pull.
  - Navy robe band, and a flared robe skirt open at the front.
  - Purple rope: 2 wraps, a knot, a big loop, and 2 frayed tails.
  - Sword across the back.
  - Short sleeves, black bracers, and skin shells for painted muscles.
  - Black baggy pants, olive shin wraps with cross-straps, and sandals.
- **New in the skill:**
  - `char_kit.py`: shared building helpers. Hems get dark outlines automatically, and contact lines are drawn where pieces meet.
  - Rope groove ink.
  - "No-mask" parts, so painted strokes don't land on the rope.
  - Headless baking.
- **Budget:** about 17k tris, 34 pieces.
- **Saved:** `examples/goku/goku_and_sasuke.blend`. Scripts are in `examples/sasuke/`.
- **Crash:** Blender crashed during a bake run through the live connection. It was recovered from the autosave (`recovered_2026-10-20_1913.blend`). Bakes now run in a background Blender.
- **Your edits:** you removed Goku's hair and face and Sasuke's sword in Blender afterwards. The saved `goku_and_sasuke.blend` still has them, so your session's changes are yours to save.

### Methods to approve from this test 🟡
- 🟡 Black hem outlines from the Solidify rim plus contact-line ink, as the default line-art method.
- 🟡 Headless background baking as the default for every bake.
- 🟡 Projection painting (`goku_views.py` + `goku_strokes.py` + `goku_paint.py`) as the default texture method.
- 🟡 The procedural painted bake (`goku_paint.py`) as the default texture when there's no hand-painting pass.
- 🟡 Clothes are bound to the bendy rig by copying weights from the nearest limb vertex. The alternative is rigid bone-parenting.
- 🟡 The face is thin shrink-wrapped shapes instead of a face texture.
- 🟡 Built flat-colour first, with cel shading as a later texture pass.

## Discoveries
Add new findings here: approvals, tool quirks, Studio import results.
- **Your Starter Blocky Rig faces +Y**, with Left Arm at −X. That's the opposite of the skill's helper default, so check the facing before modeling.
- **Apply Solidify before binding.** If Solidify's *Even Thickness* comes after the Armature modifier, it flings vertices away once the rig is posed.
- **The rig is in FK mode.** Pose-test with the FK bones, not the IK controls.
