---
tags: [workflow, roblox, blender, animation, import]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/avatar/animation-packs
  - https://create.roblox.com/docs/art/characters/creating/export-character
  - https://create.roblox.com/docs/animation/editor
---
# Workflow - Import a Blender Animation into Roblox Studio

## Goal

Bring an animation from Blender into the matching Roblox rig, then verify its poses and timing in Animation Editor.

## Tools

- Blender with the final character rig
- Roblox Studio Animation Editor
- Matching rig in Studio
- FBX export file

## Steps

1. Confirm Blender and Studio are using the same rig, rest pose, proportions, and forward direction. **Done when:** the neutral pose matches before any animation is imported.
2. Set Blender to 30 fps or higher for the documented external animation workflow. **Done when:** the scene frame rate is recorded in the handoff.
3. Export the animation as FBX with the required armature and baked animation. **Done when:** the output file contains the intended rig/action and no unrelated actions.
4. In Studio, select the matching rig and open Animation Editor. **Done when:** the correct rig name is active in the editor.
5. Choose `⋯ > Import > From File`, select the FBX, and set Imported Rig as the root pose source when prompted. **Done when:** keyframes appear on the timeline.
6. Scrub every contact and extreme pose; compare direction, root, and limb bend against Blender. **Done when:** no twist, scale change, or unintended root offset remains.
7. Save locally and publish under the intended account or group only after the permission check. **Done when:** the animation asset ID is recorded and works in the intended experience.

## Quality checks

- The import rig exactly matches the Blender source rig.
- Root position, facing, and character scale remain stable.
- The action begins and ends at intended poses.
- Contact markers and any VFX/sound cues still align after import.
- Animation owner matches the target experience owner.

## Pitfalls

- Exporting a different rest pose causes joints to twist even when keyframes look right in Blender.
- A full character FBX and a standalone animation FBX may use different export settings; validate the selected action.
- Selecting the wrong root pose source can offset every joint.
- Local saved animation data is not the same as a published cloud animation asset.
- Publishing under the wrong account/group can block use in the target experience.

## Lessons from tests


**Back:** [[Workflow Index]]
