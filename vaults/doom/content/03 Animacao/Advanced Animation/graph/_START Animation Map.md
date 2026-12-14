---
title: Animation map (start here)
date: 2026-10-17
tags: [graph, animation, guide]
---

# Animation map: "I want to change X, where do I go?"

Hand-written guide to the code graph (Graphify rebuild, 2026-10-17). All lines are in `SoulslikeAnim/soulsanim.py` unless another file is named. Graphify keeps this page when it rebuilds; refresh the line numbers after big edits.

## Change a clip

| I want to change… | Function (line) | Settings |
|---|---|---|
| Idle stance | [[idle_pose()]] 272, [[make_idle()]] 547 | — |
| Walk / run / sprint cycle | [[gait_pose()]] 504, [[gait_foot()]] 474, [[make_gait()]] 523 | `GAITS` 453 |
| Starts, stops, pivots | [[make_walk_start()]] 692, [[make_sprint_start()]] 700, [[make_sprint_stop()]] 728, [[make_pivot()]] 709 | — |
| Strafes (lock-on) | [[make_strafe()]] 1433, [[strafe_pose()]] | — |
| Crouch | [[crouch_pose()]] 281, [[make_crouch_idle()]], [[make_crouch_change()]] | — |
| Jumps and landings | [[make_jump_start()]] 917, [[make_land()]] 931, [[make_run_jump_start()]] 988, [[make_hard_land()]] | (the copies at 608/626/661 are overridden, see below) |
| Quickstep sides + diagonals (v3) | [[quickstep3_pose_fn()]] 1271, [[make_quickstep3()]] 1392 | `QS3_FWD_DIAG_DEG` 1263, `QS3_NAMES`, `QS3_DIST`, `QS3_TRAIL_OUT` |
| Quickstep forward / back (v2) | [[quickstep2_pose_fn()]] 1126, [[qs2_speed_shape()]] | — |
| Light combo 1–3 | [[light1_keys()]] 1866, [[light2_keys()]] 1921, [[light3_keys()]] 1971 | `L1_STEP` `L2_STEP` `L3_STEP` `L1_FRONT` 1855 |
| Running / jump attack | [[run_attack_keys()]] 2021, [[jump_attack_keys()]] 2068 | `ATTACKS` 2104 |
| Hit reactions and death | [[make_hit_flinch()]] 1770, [[make_hit_stagger()]] 1780, [[make_death()]] 1796 | — |

## The shared machinery (touch with care: every clip uses it)

- Pose → bones: [[apply()]] 332. Ankle gap fix: [[_follow_shins()]] 400 (`P["ankle"]`).
- Foot on the ground: [[foot_contact()]] 313 (flat / toe / heel; toe mode keeps the toe point fixed). `ANKLE_H` 27.
- Lunges without foot slide: [[_with_steps()]] 2145 (planted feet keyed back by root travel, auto lift).
- Attack clip build + sword aim: [[build_attack()]] 2229, [[aim_grip()]] 1654, [[build_weapon_clips()]] 1718.
- Left/right copy: [[mirror()]] 297. Rig: [[build_rig()]] 86.

## Check before you publish

| Check | Where |
|---|---|
| IK reach, sole height, planted-foot slip per clip | [[validate()]] 821 |
| Sword under the floor / inside the body | [[audit_weapon()]] 2286 |
| Attack markers from blade-tip speed, attack foot slip | `attack_check.py`: [[markers()]] 10, [[feet()]] 33 |
| Quickstep slip | `qs_check.py`: [[check()]] 9 |
| Comparison frames for the Elden Ring sheet | `qs_render.py`: [[render_frames()]] 21, [[sheet()]] 59; reference video frames: `video_frames.py` `frames()` 8 |

## Publish

[[export()]] 854 → `to_rbxmx.py` → `split_rbxmx.py` → upload. Steps: [[Publishing-Animations|Publishing the animations]]. Lessons: [[Learnings|Learnings]].

## Groups in this graph

[[_COMMUNITY_Clip Poses (Idle, Jumps, Attacks, Hits)]] · [[_COMMUNITY_Gait and Quickstep Foot Paths]] · [[_COMMUNITY_Attack Builder and Foot-Slide Fix]] · [[_COMMUNITY_Pose Apply and Ankle Fix]] · [[_COMMUNITY_Landing Overlays]] · [[_COMMUNITY_Running Jump]] · [[_COMMUNITY_Strafe, Mirror and Roblox Space]] · [[_COMMUNITY_Weapon Clip Variants]] · [[_COMMUNITY_Weapon Audit and Export]] · [[_COMMUNITY_Roblox Converter (rbxmx)]] · [[_COMMUNITY_Rig Building]] · [[_COMMUNITY_Check Tools, Sword Model and VFX]] · [[_COMMUNITY_Sounds and Frame Renders]] · [[_COMMUNITY_Shader Node Helper]] · [[_COMMUNITY_Published Ids]]

## Found in the rebuild

- `make_jump_start`, `make_land` and `make_run_jump_start` are defined twice (lines 608/626/661 and 917/931/988). Python uses the later ones, so the first copies are dead code. Edit the later ones.
- The backup `soulsanim_before_combo_v2.py` is left out of the graph on purpose (`SoulslikeAnim/.graphifyignore`), so every function appears once.
