---
title: Next steps
date: 2026-10-12
updated: 2026-10-20
tags: [todo, animation]
---

# Next steps

## Waiting on the user (try in game, give notes)

1. **Combo v2.1 (2026-10-15):** play the new Light 3 (step-together-stomp) and the no-slide feet. Options: a bigger wind-up step back, a foot-plant thud sound on the stride, the same back-leg loading on RunAttack/JumpAttack.
2. **Quickstep v3 + round 2 (2026-10-15):** try the side and diagonal steps (Ctrl + A/D, W+A, W+D, S+A, S+D), the fixed A/D legs and the 65° forward diagonals. Options: a stronger lean on the back diagonals, a longer hold of the wide stance, a sound on the trailing step-in (0.6 s). Ankle-gap fix on Forward/Back/idle: user said "not now"; leave them unless asked.
3. **Sounds and sword v2 (2026-10-15):** listen to the v2 sounds (wind-up, heavier swing, thud) and the new swing/hit sounds (only checked by measurement); look at the new sword.
4. **Research roadmap (2026-10-15):** approve or change [[16-Roadmap|research/16-Roadmap]]. P0 = publish the clips, unreliable FX remotes, a Future lighting check. P1 = heavy/charged attack, guard, enemy stance + riposte, first enemy, player poise.
5. **Sound pass v5 (2026-10-17):** steel-on-steel hits, a smooth steel swing (no whip) and everything louder (see [[Combat-FX|Combat-FX]]). The user likes them; volume trimmed to −5.5 dB on swings and −3.5 dB on hits. Still to do: a reverb on the combat SoundGroup, armor and stone.
6. **Enemy bar v3 (2026-10-20):** the user checks the 1:1 boss-bar look at the smaller size (104 px). Option: the same design at full size as a boss bar at the top of the screen.
7. **Blood v2 (2026-10-20):** check the new gush, drops, drip and ground splats in game. Options: more or less blood (`Config.FX.blood`), and how long the splats stay (6 s).
8. **Slash v4 + impact v4 (2026-10-20):** v2 and v3 were rejected; v4 uses Blender-rendered smear and impact flipbooks. Try the combo and give notes on the crescent (size, life, how bright) and the impact (see [[VFX Systems|VFX hub]]). Send the sword-swing references you mentioned.
9. **Save/publish the place in Studio** after each round.

## Next to build

0. **(Partly done 2026-10-23: Man rig + greatsword grip + 38 movement clips; still: re-author the 3 greatsword light attacks for the Man arm reach, verify the handle in Studio, publish)** Blender rig rebuild for the R15 mesh body (`rig_man.json`) + per-weapon grip (greatsword handle through the fist, no tilt) + re-export all greatsword clips. See [[Character-Rig|Character rig]].
1. **Greatsword Light 1 v12 (2026-10-24)**: built in Blender as an ER R1-1 1:1 pass (v11 = ER-fast rebuild, v12 = the v11 review fixes). Waiting on the user's OK on `greatsword_light1_v12_vs_er.jpg` + the 4x GIF; then import (turn off the v10 entry in `SoulslikeAnim/user_poses.json`), CombatConfig (window ~0.24-0.31, length 1.1, combo ~0.38-0.9), playtest at `./slowanim 4`. Then rebuild L2 from the new settle, L3, publish. Open: left fist at mid, wrists at the unrack/rise/rack. [[Greatsword-Light-Combo|Notes]]
1. **Heavy attacks v11: PUBLISHED 2026-10-20** (big step back in the charge, longer lunges; H2 wider wind-up and the left foot strides well in front). Still to do: upload `sounds/SwingHeavy1A/2A/1ChargedA/2ChargedA.wav` (audio uploads are rate-limited all day) and swap the ids in `CombatConfig.Sounds.Swings`.
2. **RMB guard.** Hook HitBlock in (target attribute `Blocking`).
3. **Publish the remaining clips** (see [[Publishing-Animations|Publishing the animations]]); until then other players see default animations and the trail follows a still sword.

## Later

- Live foot IK (IKControl with ground raycasts): removes the last short blend dips and keeps feet on slopes and stairs.
- Dodge: hook i-frames into damage once enemies exist; optional mist/afterimage like Bloodborne's quickstep.
- Jump feel and stop slide: test with real keys and a gamepad; tune `RUN_JUMP_*` and `LAND_SKID_*` in LocomotionController if needed.
- Greatsword: sheathed carry, draw, slash (references GS_Slash / GS_Sprint_Sheathed / GS_Walk_Arrogant) once weapons exist.
- Optional, as its own session: move the game's scripts to Rojo + Git (see Handoff).
- User roadmap (2026-10-13): build the map first, then surface-specific footsteps. Armor is planned (the chain-mail sound layer is in place).

Related: [[Roadmap|Roadmap]], [[Movement-Test-Results|Movement test results]]

- **Heavy1 thrust v3 (VFX Forge, 2026-10-20):** waiting on the user's look in game. Options: dust under the lunge foot, a thrust whoosh layer, stronger/weaker camera kick. Port the other effects (slash, glint, hits) to Forge templates one at a time.

- **Parry/guard sparks (2026-10-21):** waiting on the user's look in game. Options: a separate parry "clang" sound layer (brighter, ringing), a slow-mo hit-stop of ~0.06 s on a deflect, sparks on enemy guards when enemies can block.

- **Dev command `./slowanim` (2026-10-23):** `StarterPlayerScripts.SlowAnimCommand` (Studio or the creator only).
  - Type `./slowanim` in chat to play every animation at half speed; type it again for normal speed. `./slowanim 4` = 4× slower.
  - It works on every Animator in the workspace, including dummies.
  - Visual only: hit windows, steps and stamina still run in real time.
  - Other scripts' own AdjustSpeed calls (hit-stop, holds) are kept and scaled.
