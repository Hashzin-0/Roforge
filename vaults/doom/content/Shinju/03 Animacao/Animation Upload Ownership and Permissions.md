---
tags: [roblox, animation, upload, permissions, assets]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/animation/editor
  - https://create.roblox.com/docs/projects/assets
  - https://create.roblox.com/docs/avatar/animation-packs
  - https://create.roblox.com/docs/projects/groups
---
# Animation Upload, Ownership, and Permissions

Saving a clip in Animation Editor preserves local work. Publishing creates a cloud asset and gives it an Animation ID for runtime use. These are separate steps. [Animation Editor](https://create.roblox.com/docs/animation/editor)

## Publish safely

1. Save and test the animation locally.
2. Choose **Publish to Roblox** from the Animation Editor menu.
3. Set a clear title and description.
4. Select the account or group that owns the experience. Roblox specifically says to select the group from **Creator** for a group-owned game. [Animation Editor](https://create.roblox.com/docs/animation/editor)
5. Submit and record the returned asset ID in the project's animation manifest.
6. Test the animation through its published ID in a place owned by the intended creator.

Assets are private by default. Confirm asset permissions when the animation must be used by another experience or team. For a group asset, confirm the uploader has the relevant group permissions. [Assets and permissions](https://create.roblox.com/docs/projects/assets) · [Groups](https://create.roblox.com/docs/projects/groups)

## Keep an animation manifest

Record clip name, rig type, owner, asset ID, priority, loop status, markers, and which place uses it. Do not put passwords, API keys, or session credentials into the manifest.

If using a default character replacement animation, follow the editor's special final-keyframe naming requirement: rename the final keyframe `End` (case-sensitive) before publishing. [Animation Editor](https://create.roblox.com/docs/animation/editor)

See [[Workflow - Author a Roblox Studio Animation]] and [[Workflow - Import a Blender Animation into Roblox Studio]].

**Back:** [[Animation Index]]
