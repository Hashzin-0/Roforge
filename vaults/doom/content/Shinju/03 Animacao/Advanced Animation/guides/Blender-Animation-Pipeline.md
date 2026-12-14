---
title: Blender animation pipeline
date: 2026-10-13
tags: [guide, animation, blender, pipeline]
---

# Blender animation pipeline

All 22 movement clips are now authored in Blender and replace the code-built ones of the same name.

## Files (Documents\SoulslikeAnim)

| File | What it is |
|---|---|
| `SoulslikeAnims.blend` | Blender file: rig `R15`, mesh from the user's R15 OBJ, one action per clip |
| `soulsanim.py` | rig builder, pose helpers, every clip, checks and export |
| `rig.json` | joint pivots measured from the in-game avatar (blocky R15, AnimationConstraint joints) |
| `r15 dummy for blender.obj` + `Rig1_diff.png` | the user's R15 dummy mesh, Studio OBJ export |
| `clips.json` | baked export (per joint: position + quaternion per frame) |
| `BlenderClips.rbxmx` | Folder of KeyframeSequences, imported into `ReplicatedStorage.SoulsMovement.BlenderClips` |

## Rig

- One bone per body part. Each bone head is the Roblox joint pivot, so Blender rotations match Roblox joints 1:1 (checked: a frozen Land frame matched Blender to 0.01 studs on every part).
- Legs: IK targets `IK_LeftFoot` / `IK_RightFoot` and knee poles `Pole_*Knee`. Arms, spine and head are FK.
- Axes: Roblox (x, y, z) = Blender (-x, z, y). Character faces -Y, its left is +X. 1 metre = 1 stud.

## Rebuild after editing

In Blender's Python console:

```python
import sys; sys.path.insert(0, r"project folder: SoulslikeAnim")
import soulsanim, importlib; importlib.reload(soulsanim)
soulsanim.build_all()          # or build_all(only={"Land"})
soulsanim.validate()           # IK reach miss, feet below ground, planted-foot slip
soulsanim.export(r"project folder: SoulslikeAnim\clips.json")
```

Then convert `clips.json` to `BlenderClips.rbxmx` (to_rbxmx script, run by Claude) and import it under `ReplicatedStorage.SoulsMovement`. If you hand-edit keys in Blender, skip `build_all` (it rebuilds the actions from code) and only export.

## Weapon clips (sword holding poses)

Each weapon gets its own copy of every movement clip with the arms changed to hold it. In Blender, these are the actions `<Weapon>_<Clip>`, e.g. `Longsword_Walk`.

```python
soulsanim.build_weapon_clips("Longsword")   # needs the base clips; adds the Grip bone and a sword preview
soulsanim.export(r"project folder: SoulslikeAnim\clips_longsword.json", prefix="Longsword_", grip=True)
```

Then Claude converts the JSON with `to_rbxmx.py clips_longsword.json Longsword.rbxmx rig.json Longsword` and imports the result under `ReplicatedStorage.SoulsMovement.WeaponClips`.

How it works:
- The weapon is on a **Grip bone** (child of RightHand). In the game it is a Motor6D called `WeaponGrip` (RightHand → the weapon's `Grip` part) with C0 = `HAND_GRIP`.
- Each clip has a `Grip` pose under `RightHand`, which moves the sword in the hand.
- **Holds** (`WEAPON_HOLDS`): a right-arm pose plus where the blade points. The blade direction is set **relative to the chest**, not the hand, so the sword leans with the body but doesn't flop with every arm swing.
- `HOLD_SCHEDULE` picks the hold for each clip over time and blends between holds. The blade is aimed again on every frame (`aim_grip`).
- The arms keep a share (`k`) of the clip's own right-arm swing, so the motion stays alive. The left arm gets `GUARD_ARM` added (a little forward and bent).
- Run the checks with the `audit` helper (blade below the floor, blade inside the body). The result for 2026-10-13 is in [[Weapons-Longsword|Weapons: longsword]].

## Clips

Idle, Walk (combat jog, 16), Sprint (26), CrouchIdle, CrouchWalk (4), CrouchEnter, CrouchExit, WalkStart, SprintStart, WalkStop, SprintStop, PivotLeft, PivotRight, JumpStart, JumpAir, LandPrep, Fall, Land, HardLand, RunJumpStart, RunJumpAir, RunLand.

WalkStart, SprintStart and the pivots drive the upper body only (leg pose weight 0), so the gait underneath keeps the feet planted.

## Checks (Blender `validate`, 2026-10-13)

Every clip: IK reach miss 0 (except the stretched rear leg in RunJumpStart, 0.19), planted-foot slip 0.01 studs/s for Walk and Sprint, feet never below the floor on the ground (SprintStop heel dig -0.03).

Code map: [[soulsanim.py|soulsanim.py in the code graph]] shows every function in the builder and what it calls; start from the [[_START Animation Map|animation map]] (rebuilt 2026-10-17).

Related: [[Jump-and-Landing|Jump and landing]], [[Learnings|Learnings]]

## Attack checks to run every time (added 2026-10-20)

- **Grip angle:** the Grip bone's `rotation_quaternion.angle` per frame, kept under about 60°. For heavy-style attacks, use `solve_wrist=True` and `edge_free=True` in `S.ATTACKS`.
- **IK reach:** the `attack_check.feet` ikMiss stays under 0.1. A stance over about 2.7 studs, a low pelvis travelling forward, or a flat rear foot overstretches the rear leg; fix it with a higher toe pitch (around 60°) or less pelvis travel.
- **Floor:** the blade tip stays above z = 0 on every frame; the lunge lean tips chest-relative blades down.
- **Comparison sheet:** side, front and back views, against the references in [[Heavy-Attack-References|Heavy attack references]] and [[Elden-Ring-Attack-References|Elden Ring attack references]].

## Blade-tip motion path + skills (2026-10-23)

- `qs_render.tip_path(action, weapon, f0, f1, step)` builds a red tube curve "TipPath" through the blade tip (renders in Workbench and shows in the live viewport; Blender's own motion paths are an overlay and don't render). `render_frames(..., path=(weapon, f0, f1))` draws it on every comparison frame and removes it after. Backup: `qs_render_before_path.py`.
- Skills: `soulslike-anim-pipeline` updated for the Man body (rig, grip, 2H checks, background Blender, tip path). New `er-reference-analysis`: frames → timing table → pose table → tip path → momentum check → Obsidian note, before any keying.
- Agent `anim-critic` (`Documents\.claude\agents\anim-critic.md`, 2026-10-23): read-only critic (Read/Glob/Grep). Gets the ER-vs-ours sheet + spec + check numbers, returns a ranked REMAKE/FIX/MINOR list with frame numbers and fixes. Runs after every comparison sheet, before the user sees it; it never approves.
