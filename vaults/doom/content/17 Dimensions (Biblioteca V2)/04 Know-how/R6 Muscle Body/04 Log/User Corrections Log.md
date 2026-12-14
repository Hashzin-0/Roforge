---
tags: [log, corrections]
---
# User corrections log (never repeat these)

## Style
- Hard cel + ink lines rejected; soft painted gradient, light from above, won ([[Paint Style]]).
- Studio-lit renders "look realistic, no colour pop". Always unlit, in Blender AND Roblox.
- Folds invisible / too faint / thin slashes → long tapered strokes with a soft lower shadow.

## Body / clothing
- Legs looked detached → `TRACE_SUPER_MTOP=16 TRACE_TOP_EXTEND=0.07`.
- Luffy's scar: jagged X, then 2.5× bigger, then thinner.
- Shorts looked connected (skirt) → split the legs below −0.45.
- Zoro:
  - the haramaki clipped through the coat → fitted, front only;
  - the sash was messed up → narrow, tilted, knot + tails;
  - hands darker than the chest → `SKIN_HAND_LIFT`;
  - the scar must be stitched;
  - skin strip under the sash; green dots on the back.
- Gojo:
  - waist skin ring → overlap the seams;
  - skin under the collar and at the waist in Studio → collar shelf, jacket drop, close-up checks;
  - "looks kinda like a skirt" → no skirt;
  - leg tops bare when animating → lidded trousers;
  - collar over the mouth: KEEP IT.

## Head
- Never rebuild hair: export the real catalog hair from Studio.
- Search hair by the CHARACTER'S NAME + version, never generic terms.
- The user can pick the hair themselves (catalog link / ID).
- The hair floated / clipped / stuck out → drop, back, scale offsets.
- Light-green hair in our style; black temple holes → double-sided.
- "For the face you don't need Roblox" → the user's own art; later: **faces come from ChatGPT/Gemini, always send a prompt.**
- "No weird shape over the head" → face painted INTO the head texture.
- Faces come out wide → 90° span + compact face prompt.
- Texture the head a little, not one flat shape → painted head.

## Workflow
- Easy export; same look in Studio; save time and usage → [[One-Command Build]], one review sheet, flat lighting.
- A checker that always checks for anything that clips → [[Leak and Clip Checker]].
- ALWAYS rig → [[Rigging and StarterCharacter]].
- Don't delete anything important; checkpoint before changing scripts.

- **2026-12-01 Cloth texturing:**
  - Clothes looked flat.
  - The user wants 3 tones and form-reading folds, like the anime references and the Claude-made T-shirt Gojo.
  - **Use logic:** jackets hide muscles, tight shirts show them.
  - Hard cel was not it.

## Female rig and Mirko (2026-12-02)
- Girls use their own rig: same muscles, hourglass torso. Test the rig first, character after.
- A suit painted from torso to legs "looks painted on": build raised cloth.
- "Make sure nothing is clipping": test every swing before showing it.

## Kars (2026-12-02)
- "Make the hair by yourself": when the catalog hair can't be loaded (paid UGC the account doesn't own), Claude MODELS the hair in Blender, copying the look of the catalog hair the user points at. This lifts "never rebuild hair" for that case. See [[Head - Hair]] and [[Kars]].
- Images only from Codex (CLAUDE.md), faces included: the face template is now run through `codex-ui-image`, not ChatGPT/Gemini.
