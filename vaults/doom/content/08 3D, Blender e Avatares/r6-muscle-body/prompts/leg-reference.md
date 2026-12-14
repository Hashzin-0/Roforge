# ChatGPT prompts: R6 leg sculpt reference + height maps

Same flow as the arm: prompt 1 (attach the style image if you have one), then prompt 2 in the same chat. Only the RIGHT leg is generated; the left is mirrored.
4 panels: PREP_NAMES=front,back,outer,inner. R6 leg block = 1 x 2 x 1 studs.
Lesson from arm v1 (2026-11-29): ChatGPT drew torso shapes (abs) on the arm, so the prompt bans them and names every landmark per view.

## Prompt 1: clay reference

Create a reference sheet for a 3D sculpt: ONE stylized anime muscular RIGHT LEG ONLY, shaped like a Roblox R6 leg block: a rounded rectangular box exactly 1 unit wide, 2 units tall and 1 unit deep (square cross-section). No foot, no toes, no hips or torso: flat cut faces at the top and bottom. Grey clay material, sculpting-viewport look, soft studio light, orthographic camera.

Four views side by side on a flat dark grey background, with clear gaps between them. Every view is the same height and scale, sits on the same baseline and is exactly half as wide as it is tall: FRONT view, BACK view, OUTER side view (away from the other leg), INNER side view (facing the other leg).

This is a LEG: no abs, no pecs, no six-pack or torso shapes anywhere. Muscle heights must be exact, measured from the top of the block:
- FRONT: the quadriceps fill 0-50%: rectus femoris as one long central belly, vastus lateralis on the outer half, and the teardrop vastus medialis bulging on the inner side just above the knee at 40-50%. A calm kneecap at 50-58%. Below it, a long narrow shin ridge (tibialis anterior) on the outer half from 60% to 90%, with the flat shin bone beside it on the inner half.
- BACK: the lower curve of the glute at the very top, 0-12%. Hamstrings as two long bellies from 10% to 48%, splitting into a soft diamond-shaped hollow behind the knee at 48-58%. A big two-headed calf (gastrocnemius) from 58% to 82%, with the inner head lower and fuller, then tapering into a flat Achilles band down to the ankle.
- OUTER: a long, smooth sweep of the vastus lateralis and IT band from the top to the knee, the outer calf head below, and a lean shin ridge down the front edge.
- INNER: the adductors fill the top 0-30% and blend into the teardrop vastus medialis above the knee, then the inner calf head bulges at 60-80%, calm and rounded.
- 92-100% on every view: a slim, calm ankle band.

The muscles must read as ONE continuous sculpted leg, not shapes stacked on a box. Raise them from and carve them into the box like a high relief, with soft rounded muscle bellies and gentle grooves, nothing sharp or pinched. The outline must stay a rounded box (bulges no more than about 8% of the width). Symmetrical lighting. No text, no labels, no watermark.

## Prompt 2: height maps (same chat)

Now convert exactly these four views into grayscale HEIGHT MAPS (displacement maps) for 3D: pure white = most raised, 50% grey = the flat box surface, black = the deepest grooves. Keep the exact same layout, size, proportions, landmark heights and alignment as the reference. No lighting, no shadows, no shading, no ambient occlusion, no outlines: only height. The background outside the leg is pure black, with clear black gaps between the four views. Broad, smooth gradients over the muscle bellies (wide rounded crests, not pointed peaks), soft darker lines in the creases. Still a leg: no abs or torso shapes.
