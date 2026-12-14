---
tags: [workflow, roblox, animation, studio, markers]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/animation/editor
  - https://create.roblox.com/docs/animation/events
  - https://create.roblox.com/docs/animation/using
  - https://create.roblox.com/docs/reference/engine/classes/Animation
  - https://create.roblox.com/docs/projects/assets
---
# Workflow - Author a Roblox Studio Animation

## Goal

Create a readable, timed animation in Studio, add event markers where needed, and publish it under the correct owner.

## Tools

- Roblox Studio Rig Generator or verified custom rig
- Animation Editor (timeline defaults to 30 frames per second)
- Animation flow sheet: start, contact, follow-through, recovery, loop
- Optional sound/VFX cue list

## Steps

1. Choose the rig type and verify the actual rig model. **Done when:** the rig hierarchy and Humanoid type match the intended animation set.
2. Open Animation Editor and create a named clip. **Done when:** the selected rig is active and the timeline is ready.
3. Add the start pose, main poses, contact, and recovery at deliberate times. **Done when:** the motion reads at the target camera distance.
4. Adjust easing and preview the full clip. **Done when:** there are no unintended snaps, holds, or limb pops.
5. Add markers for impact, footstep, release, or other timed effects. **Done when:** marker names and positions match the cue list.
6. If the animation loops, duplicate its first keyframes at the end and preview the seam. **Done when:** the return to the first pose has no visible jump.
7. Set the intended priority, save locally, then publish to Roblox. **Done when:** the published ID and owner are documented.
8. Load the published ID in the target experience and test interruption/blending. **Done when:** the clip plays on the intended rig and marker cues occur once at the expected time.
9. Verify runtime ownership and replication. **Done when:** the `Animator` was created on the server and replicated; character animations initiated by the owning player's client or non-player animations started on the server replicate as intended. [Animation playback](https://create.roblox.com/docs/animation/using)

## Quality checks

- Poses work at gameplay scale and from expected camera angles.
- Loop seams, priority, and marker names are deliberate.
- Group-owned games use a group-owned animation asset.
- Gameplay hit or reward decisions remain server-authoritative.
- Timeline frame spacing, priority, and published asset ID are recorded for the clip.

## Pitfalls

- Local animation saves do not automatically publish an asset ID.
- A looping clip does not interpolate from its last pose to the first.
- Higher priority can override other tracks on overlapping joints.
- Marker-driven cosmetic effects do not replace validated gameplay checks.

## Lessons from tests


**Back:** [[Workflow Index]]
