---
tags: [roblox, animation, posing, timing, keyframes]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/animation/editor
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/animation/create-an-animation
  - https://docs.blender.org/manual/en/5.2/animation/keyframes/introduction.html
---
> [!tip] Updated guide: [[Animation Guide (2026)]]
# Posing, Anticipation, and Timing

An animation reads through a small number of strong poses and the timing between them. In Roblox Animation Editor, the animator places poses on timeline positions and the editor interpolates between them; default timeline timing is 30 frames per second. [Animation Editor](https://create.roblox.com/docs/animation/editor)

## Attack pose recipe

Use this as a first timing pass for a readable melee swing. At 30 fps, the ranges below are approximate; use animation markers after the timing is clear.

| Phase | Starting range | Pose job |
| --- | ---: | --- |
| Anticipation | 4–7 frames | Shift weight and wind the weapon away from the target. |
| Strike | 3–5 frames | Move quickly through the attack line. |
| Contact / hold | 1–2 frames | Make the hit pose readable and place the VFX/audio marker. |
| Follow-through | 3–6 frames | Carry the torso and weapon past contact. |
| Recovery | 5–9 frames | Return to a usable guard or idle pose. |

These are animation starting values, not Roblox requirements. A heavy hammer can lengthen anticipation and follow-through; a quick knife can shorten the windup. Adjust until the attack reads clearly at the player's actual camera distance.

## Pose and easing pass

1. Place the start pose, anticipation pose, contact pose, and recovery pose first.
2. Check the silhouette of each pose from front, side, and gameplay camera.
3. Keep the strike motion fast and the recovery deliberate; use a brief hold only if it improves contact readability.
4. Use linear easing for constant motion, `CubicV2` for a smoother ease, and `Constant` when the motion should snap. Compare settings by scrubbing and playback; these easing options are supported in Animation Editor. [Animation Editor easing](https://create.roblox.com/docs/animation/editor)
5. Duplicate the first pose as the final keys for a seamless loop. Roblox notes that a looping animation does not interpolate automatically from its final key to its first. [Animation Editor](https://create.roblox.com/docs/animation/editor)

Blender's keyframes store values at times and interpolation fills the frames between them. When timing in Blender, inspect the animation curves as well as the pose sequence. [Blender keyframes](https://docs.blender.org/manual/en/5.2/animation/keyframes/introduction.html)

See [[Workflow - Prepare a Roblox Character Animation Rig]] and [[Animation Index]].

**Back:** [[Animation Index]]
