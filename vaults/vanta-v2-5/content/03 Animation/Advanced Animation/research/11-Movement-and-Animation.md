---
title: Movement and animation
date: 2026-10-15
tags: [research, animation, movement]
---
> [!tip] Updated guide: [[Animation Guide (2026)]]

# Movement and animation

## Facts

- **[Official]** Animation events ([Animation events](https://create.roblox.com/docs/en-us/animation/events), [KeyframeMarker](https://create.roblox.com/docs/reference/engine/classes/KeyframeMarker)):
  - `KeyframeMarker`s are parented to a Keyframe (or added with `Keyframe:AddMarker()`), and detected with `AnimationTrack:GetMarkerReachedSignal(name)`. They can carry an optional `Value` string.
  - Markers with the **same name on one keyframe fire once each**.
- **[Official]** `IKControl` ([Inverse kinematics](https://create.roblox.com/docs/animation/inverse-kinematics)):
  - lives under the Humanoid or AnimationController, with Type / EndEffector / Target / ChainRoot;
  - overrides the animation between ChainRoot and EndEffector, blended with `Weight`;
  - constraints keep knees bending naturally;
  - feet on slopes and rocks is a stated use case.
  - **[Community]** One DevForum report of flipping or jitter after a Studio update ([thread](https://devforum.roblox.com/t/broken-ik-controls/3807266)).
- **[Official]** **Commitment:** in Elden Ring an attack plays to its end before a dodge is possible ([combat guide](https://www.bandainamcoent.com/news/elden-ring-introduction-part-4-combat-guide)). Animation quality and timing therefore *are* the gameplay.
- **[Measured]** Our earlier 1080p measurements of the one-handed R1 (in [[Elden-Ring-Attack-References|Elden Ring attack references]]): wind-up about 0.2 s, a short hold, the cut about 0.1 s, the hit at about 0.36–0.42 s. More measured moves are in [[01-Combat-Timing-and-Frame-Data|01]].

## Our game now

- The animations are generated in Blender (`soulsanim.py`):
  - IK-built gaits with the stance foot pinned to WalkSpeed;
  - upper-body overlays for starts and pivots;
  - Movement and Action priorities;
  - Grip poses for the weapon;
  - KeyframeMarkers on attacks (2026-10-15).
- Walking blends gaits, landings use in-stride clips, and the dodge is a LinearVelocity whose profile matches its animation.
- **Not published:** the clips are registered at runtime with `AnimationClipProvider:RegisterAnimationClip`, which **only works in Studio**. Live, other players see default animations ([[Publishing-Animations|Publishing]]).

## What to do

- [ ] **Publish all clips** (highest priority for real multiplayer): then other players see the attacks, and trails follow moving swords. See [[13-Roblox-Blender-Pipeline|13]] for the ownership rules.
- [ ] **Live foot IK** with `IKControl` (already on the old Next-steps list): feet on slopes and stairs. Gate it behind a quality setting and test it against the reported jitter.
- [ ] Root-motion-like lunges stay as they are: LinearVelocity profiles keyed to the same step data as the clip (`step` in ATTACKS and CombatConfig). This works and doesn't skate (measured).
- [ ] Every new clip: markers, a blade audit, an IK-miss check, foot slide, and an Elden Ring comparison (the pipeline skill).

Related: [[01-Combat-Timing-and-Frame-Data|01]], [[Movement-Animations|Movement animations]], [[Blender-Animation-Pipeline|Blender pipeline]]
