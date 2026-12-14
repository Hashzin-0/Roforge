# Module 5: Models, Animation and VFX

**Done when:** one asset looks right in game, at player distance.

- **One first, then batch.**
- **Models:** reference sheet → measure it with code → editable Blender model → check it in Studio.
- **VFX:** 3–5 strong layers (flash, shape, specks, light, sound), not 20 weak ones.

**2026:**
- Meshes: 20k triangles max.
- Animation Graphs are out of beta.
- Particles support custom flipbook grids.
- Unified Lighting replaced `Lighting.Technology`.

## Prompts

### P12 · Model from a reference sheet
```
GOAL     Make ONE Roblox-ready model from an approved reference sheet.
INPUTS   Model: [MODEL]
         Game style: [STYLE]
         Size in studs (W x H x L) or ASK: [SIZE]
         Blank sheet or references: [SHEET_AND_REFS]
         Animation needs or NONE: [ANIMATION]
STEPS    1. Check the tools first: Blender, Python with Pillow and numpy, and the
            image tool. Render a test cube and confirm it isn't blank, using code.
         2. Write the brief: role, pose, feature counts, colours (hex), size,
            pivot, facing, and what must NOT appear.
         3. Fill the sheet (the ONLY image you generate). Same pose and features
            in every view, flat orthographic front/side/back. STOP for my approval.
         4. Cut the views out with code. Measure ground line, centre and pixels
            per stud for each view.
         5. Build it in Blender from a script with named parts and materials.
            Save the .blend.
         6. Review picture: sheet view | render | difference, for each side.
            Fix the biggest mismatch. Max 2 rounds, then show me.
         7. Export check: back-face culling, normals, open edges, floating parts,
            pivot, scale. Export FBX or GLB and import it into Studio.
PROOF    The approved sheet, the last review picture, the export check
         picture, and one Studio screenshot.
NEVER    Generate extra images or open more than about 5 without asking.
         Buy credits. Call it finished without looking at it.
REPORT   What matches, what's still off, the commands that worked
         (save them as WORKFLOW.md).
```

### P13 · Study a creature or character reference
```
GOAL     Write a build spec from a model I like.
INPUTS   Media: [SOURCE]
         Details to keep: [DETAILS]
STEPS    1. Shape, proportions, main parts, colour areas, surface details.
         2. Studs, trims, faces: only where visible.
         3. Movement, described apart from the still look.
         4. Mark every estimate, and every hidden or unknown part.
PROOF    Source frames or image names for each feature.
NEVER    Invent triangle counts or rigs you can't see.
REPORT   The build spec, saved in the vault.
```

### P14 · Fix holes in a mesh
```
GOAL     Find and fix why parts of my model turn see-through.
INPUTS   Model file: [MODEL]
         Views that show the problem: [VIEWS]
STEPS    1. Check the cause before fixing it: flipped normals, missing faces,
            single-sided thin parts, or a material setting.
         2. Fix it in the source file.
         3. Render the same views again. Re-import into Studio if connected.
PROOF    Before/after from the exact views that showed the holes.
NEVER    Guess the cause without checking.
REPORT   The cause, the fix, and a one-line prevention rule for the vault.
```

### P15 · Fix an animation
```
GOAL     Fix the weak part of an animation and keep the good parts.
INPUTS   Animation: [ANIMATION]
         Reference or NONE: [REFERENCE]
         Keep: [KEEP]
         Change: [CHANGE]
STEPS    1. Watch it in motion. Check the start, middle, end and loop seam.
         2. Fix only the named problem, with the project's own tools.
         3. Check priority and looping (a common silent bug).
         4. Test it in game on the real character.
PROOF    A short review clip, or a frame strip from the motion.
NEVER    Judge timing from one still frame.
REPORT   What changed, and what to check by eye.
```

### P16 · Build a layered hit effect
```
GOAL     Make one impact effect that hits hard and stays readable.
INPUTS   Effect (e.g. sword slash, fire punch): [EFFECT]
         Colours: [COLOURS]
         Reference clip or NONE: [REFERENCE]
STEPS    1. If there's a reference, write its beat timeline (time -> what appears).
         2. Plan 3-5 layers: flash, main shape, specks, light pop, sound.
         3. Build with ParticleEmitters, Beams or Trails using drawn-style
            textures. Set LightInfluence on purpose.
         4. Fire it 10 times. Check it cleans itself up (no leftover instances).
         5. Fire 5 at once and check it still reads, and the frame rate holds.
PROOF    Capture frames at the hit moment and list every emitter's key values.
NEVER    Use default placeholder textures. Make it fill the whole screen.
REPORT   The layer list with values, and anything to tune.
```
