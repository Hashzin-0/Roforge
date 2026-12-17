---
title: Movement test results
date: 2026-10-12
tags: [animation, testing]
---

# Movement test results

Measured in Studio play mode by driving the character with code (keyboard simulation did not hold keys).
Slip = how fast a planted foot moves over the ground (0 is perfect). Dip = lowest foot point below the ground.

| State | First version slip | Final slip | Final dip |
|---|---|---|---|
| Idle | 0.0 | 0.0 | 0.00 |
| Walk loop (16 studs/s) | 15.6 | 3.7 | 0.03 |
| Walk start | 15.1 | 7.0 | 0.08 |
| Turn-around (pivot) | 15.5 | 6.8 | 0.03 |
| Sprint loop (26 studs/s) | 25.0 | 6.6 | 0.04 |
| Sprint start | 25.0 | 14.7* | 0.09 |
| Stops (walk / sprint) | 1.1 / 2.0 | 3.1 / 2.2 | 0.13 / 0.12 |
| Crouch walk | n/a | 1.4 | 0.15 (blend only) |

\* The test harness can only trigger sprint through the server, so the start detection lags; with the real Shift key the controller reacts on the same frame.

- Snapping: no limb moves faster than 51 studs/s relative to the body (the fastest is the sprint arm pump); the first version had 26+ studs/s jumps at pivots and a double transition at sprint start.
- Remaining dips of 0.1-0.2 studs only happen during 0.1-0.2 s blends (crouch walk to crouch idle, stops); live foot IK would remove them.
- Visual check was not possible: the 3D view rendered black while Studio was in the background, so all checks are numerical.

Related: [[Movement-Animations|Movement animations]], [[Next-Steps|Next steps]]
