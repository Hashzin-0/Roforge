---
title: IK-generated gaits
date: 2026-10-12
tags: [decision, animation]
---

# Decision: generate gaits with leg IK

**Problem.** Roblox characters walk at 16 studs/s with legs only 1.75 studs long (hip to ankle). Hand-keyed walk cycles, including Roblox's defaults, cannot cover that ground, so feet slide. The first version slid at the full body speed.

**Decision.** Generate walk, sprint and crouch walk from foot placement: pin the planted foot, swing the other on a retraction curve, solve hips and knees with two-bone IK, scale everything to the measured leg length. Play loops at actual speed / design speed.

**Also decided.**
- 16 studs/s is a jog, not a walk, so the "Walk" clip is a heavy souls jog with a short flight phase. A true slow walk needs a lower WalkSpeed (a game design choice, see [[Next-Steps|Next steps]]).
- Starts and pivots are upper-body layers, because Roblox moves the character at full speed instantly.
- Animations are original, in the style of souls games; FromSoftware's animations are their copyrighted work and were not copied.

Related: [[Movement-Animations|Movement animations]], [[Movement-Test-Results|Movement test results]]
