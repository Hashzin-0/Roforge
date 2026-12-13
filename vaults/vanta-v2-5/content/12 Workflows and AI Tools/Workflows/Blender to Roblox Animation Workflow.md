---
tags: [workflow, roblox, blender, animation, fbx, import]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/art/blender
  - https://create.roblox.com/docs/avatar/animation-packs
  - https://create.roblox.com/docs/animation/editor
  - https://create.roblox.com/docs/art/characters/creating/export-character
  - https://create.roblox.com/docs/resources/beyond-the-dark/custom-characters
---
# Blender to Roblox Animation Workflow

## Goal

Transfer an animation for a matching rig from Blender into the Roblox Animation Editor and record a repeatable visual validation before the clip is used in a game.

## Tools

- Blender scene with the intended rig and animation
- Roblox Studio Animation Editor and a compatible target rig
- FBX export and import preview
- [[Workflow - Prepare a Roblox Character Animation Rig]] and [[Workflow - Import a Blender Animation into Roblox Studio]]
- Roblox's [Blender workflow](https://create.roblox.com/docs/art/blender), [animation pack import guide](https://create.roblox.com/docs/avatar/animation-packs), and [Animation Editor reference](https://create.roblox.com/docs/animation/editor)

## Steps

1. **Confirm the target rig.** Identify the Studio rig that will receive the clip. Compare Blender and Studio neutral pose, joint/bone names, scale, and facing direction. **Done when:** the target rig is named and mismatches are recorded before keyframing.
2. **Prepare and animate in Blender.** Set an intentional frame range and key the joints needed for the motion. Roblox's documented custom-character Blender workflow uses a scene rate of at least 30 fps; treat this as that workflow's recommendation, not a universal requirement for all imported clips. [Custom characters](https://create.roblox.com/docs/resources/beyond-the-dark/custom-characters) **Done when:** the action has a readable start, contact/transition poses as needed, and a deliberate end pose on the intended rig.
3. **Export the animation FBX.** Export the intended rig/action and use the animation import workflow. Character mesh export options are not automatically correct for every standalone clip; keep the rig and animation data needed by the target. **Done when:** the file exists at a known local path and the export choice is recorded.
4. **Import to the matching Studio rig.** In the Animation Editor, choose the selected rig and use `⋯ > Import > From File`; select the target FBX and use the imported rig as the root pose source when prompted. [Animation packs](https://create.roblox.com/docs/avatar/animation-packs) **Done when:** the timeline displays the imported keyframes on the intended rig.
5. **Review the full motion.** Scrub the entire timeline and inspect root movement, limb direction, contact frames, joint twist, and end pose. Compare the same moments in Blender. **Done when:** every mismatch is corrected or entered as a known limitation, and the final pose is intentional.
6. **Save and handle ownership.** Save the local working file. Before any later publish, confirm the animation creator and experience/group ownership rules for the target. Do not publish during a research-only pass. **Done when:** the local source and target owner are documented, and any upload is separately authorized.

## Quality checks

- The Studio target matches the Blender rig and neutral pose.
- The animation covers the full intended timeline without a broken root or end pose.
- Export settings come from the correct asset workflow; full-character settings are not assumed to fit a standalone clip.
- A Studio preview is the final import check; Blender appearance alone does not verify the imported animation.

## Pitfalls

- Using a different rig or bone naming scheme for export and import.
- Copying a full-character FBX recipe to a standalone animation without checking the file contents.
- Checking only the first frame and missing a twist, foot slide, or bad final pose.
- Treating file export as proof of Studio import or publish success.

## Lessons from tests


**Back:** [[Workflow Index]]
