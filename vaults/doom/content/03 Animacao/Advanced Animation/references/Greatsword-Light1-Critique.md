---
tags: [greatsword, attack, animation, critique, elden-ring-reference]
status: critique of Light1 v10.1 (2026-10-24); waiting for the user's choice (ER-fast vs the long charge)
date: 2026-10-24
weapon: Greatsword
clips: [Greatsword_Light1]
related: ["[[Greatsword-Light-Combo]]", "[[Sword-Animation-Principles]]", "[[Momentum-and-Weight]]"]
---

# Greatsword Light 1 v10.1 vs Elden Ring 2H R1-1: critique (2026-10-24)

## Sources

| Capture | What it is | Speed |
|---|---|---|
| `Videos\Radeon ReLive\unknown\unknown_2026.10.24-15.03.mp4` | ER, YouTube moveset video (20:54), chapter "Light attacks (3-hit combo)", back camera. R1-1 at capture f104–212, R1-2 f204–300, then a long low hold. | **0.25×**: each video frame repeats for 4 capture frames, and the timing matches the 1× capture `12.13.mp4` (load → halfway in ~5 frames) |
| `unknown_2026.10.24-15.04.mp4` | Ours in Studio, `./slowanim 4`, Light1 v10.1 (start f81), far high camera. The video ends at f412 (1.37 s), just before the rest. | **0.25×** |

Both are at quarter speed, so **real seconds = capture frames / 240**. ER 0 s = f112 (first motion); ours 0 s = f81.

![[gs_light1_v10_critique_phases.webp]]
*Same phases, ER on top, ours below (real seconds).*

![[gs_light1_v10_critique_paths.webp]]
*Motion trails, colour = time (red early → violet late). Left: ER, 0–0.23 s. Right: ours, 0–1.04 s.*

## Timing (real seconds)

| Phase | ER R1-1 | Ours (v10.1) |
|---|---|---|
| Start pose | The 2H idle **is** the loaded pose: blade upright beside the right side of the head | Shoulder carry (blade flat behind the neck) |
| Unrack | none | 0.00–0.03: the blade **pops** to vertical in 2 real frames |
| Load | 0.00–0.03: the blade tips back ~10–15°; that's all | 0.08–0.33: the blade is **lowered down the right side** to the ground, then the charge |
| Hold | ≤0.02 | **0.37–0.70 frozen** (motion energy 0 for 0.33 s) |
| Power phase | 0.03–0.12 (~0.09 s) | 0.82–0.92 (~0.10 s) ✅ same speed |
| Contact | ~0.10–0.12 | ~0.92 (**8× later**) |
| Follow-through | 0.12–0.22: the blade keeps going left and down, the body is carried round ~90° | 0.92–0.98: stops almost at once |
| Settle | 0.22–0.38, alive (small drift and bob) | 0.98–1.19, **frozen 0.98–1.17** |
| Next | R1-2 starts at **0.38** | recovery 1.19–1.5 |

## Poses at the key frames (ER, from the back camera; studs on a 5-stud body)

| Key | ER | Ours |
|---|---|---|
| Stance (−0.03) | Feet ~1.6× shoulder width, square; knees soft; pelvis −0.1. Chest turned ~15° right. Fists together at right shoulder/jaw height, ~0.5 in front. Blade vertical, tilted back ~15° and out right ~10°. Head on the target. | Shoulder carry; at 0.06 the upright pose is **almost exactly ER's stance** ✅ |
| Load (0.02) | Blade tipped back ~25°; shoulders ~10° more to the right; weight on the right leg. | Blade lowered out right (0.16 horizontal, 0.26 pointing down-right) |
| Charge | none | 0.33–0.77: deep squat, body turned ~90° right, **blade vertical with the tip on the floor by the right foot**, head down |
| Mid (0.08) | Blade at 45° going down-left, passing just right of / over the head, **in view**. Hips ~30° left, chest ~20° behind them (hips lead). Left foot steps forward-left ~0.5–0.7 and plants. Pelvis −0.4. | 0.87: blade **flat**, pointing right at hip height |
| Contact (0.12) | Blade front-left, ~30° below horizontal, tip at knee height out past the left foot. Spine pitched ~25°. Shoulders ~80° left (world). Pelvis −0.6. Right leg straightening back. | 0.92: blade pointing **straight away from the camera**, hidden by the body |
| Follow (0.20) | Body turned ~90° left (right side in profile). Blade low front-left, almost flat, tip ~0.2 above the ground. Wide lunge: left knee bent over the left foot, right leg long back-right. Head up. Pelvis −0.8. | 0.98–1.12: squat, turned only ~30–45° left, blade hidden, the left fist sticking out on the left |
| Settle (0.32) | Same, with a slow drift. | Frozen |

## Blade-tip path

- **ER:** one descending diagonal, ~45° on screen, from 1.5–2 studs above the head on the right to the ground left of the left foot. Gravity helps the cut; the wind-up adds almost nothing to the path.
- **Ours: two arcs.**
  1. The wind-up is a big **downward fan on the right side** (upright → ground, ~120°). From behind it reads as a first swing, a fake attack.
  2. The real cut is a **flat, low fan** at hip/knee height from the right side to straight ahead, mostly behind or inside the silhouette. The tip never rises above the shoulder in the power phase.

## Flaws

### Major

1. **Wrong wind-up direction.** ER stays high and only tips back. Ours drops the blade down the right side to the ground, so the cut must come up and out of the floor. That kills the downward, gravity-driven weight that the ER cut has.
2. **Frozen charge, blade pointing at the floor.** 0.33 s with zero motion (0.37–0.70), tip planted by the right foot. It breaks two of the user's rules ([[Sword-Animation-Principles|Sword animation principles]] heavy rules 4 and 5): "never point the blade straight down at the floor during the wind-up" and "no freezing". It reads as leaning on the sword.
3. **Timing of a charged heavy, not a light.** Contact at 0.92 s vs ER's 0.12 s. The swing itself (0.10 s) is right; everything before it is too long.
4. **Wrong cut: horizontal and low instead of a diagonal down.** ER: high right → low front-left. Ours: low right → low front.
5. **Blade invisible at contact and after.** For ~0.27 s (0.92–1.19) our blade points along the camera axis and hides behind the body. ER keeps it ~45° off the camera axis, long and out to the left of the silhouette, at contact, follow and settle.
6. **Squat instead of lunge; not enough turn after the hit.** ER: wide lunge (left knee bent over the left foot, right leg long behind), head up, body carried ~90° left so we see its right side. Ours: a deep squat with the head down, turned only ~30–45° left.
7. **The follow-through is shorter than the swing.** In ER the blade's momentum carries the body round for ~0.10 s after contact (longer than the 0.09 s swing). Ours stops dead within ~0.06 s, then freezes.

### Minor

1. **Unrack pop:** shoulder carry → vertical in 0.03 s (2 frames at 60 fps). It's also wasted motion: up first, then down the right side.
2. **Head drops** in the charge and follow; ER's head stays level on the target through the whole cut.
3. **The left fist sticks out to the left** with no blade visible (follow/settle), so it reads as an empty punch.
4. **Frozen settle** 0.98–1.17; ER's settle drifts and bobs.
5. **No step visible in the power phase** (camera too far to be sure). ER's left foot steps forward-left during the swing (0.05–0.08).
6. **Blade flashes pale** at 0.85–0.92 (the flat catches the sun, or a trail). ER's blade stays dark; only motion blur shows the speed. Check it isn't an effect.
7. **The hips-lead key (0.78) can't be seen**: after the frozen charge everything starts together.
8. **Capture:** ours was filmed from a far, high camera, ER from a close back camera. Next time film ours with the game camera at ER's distance, still at `./slowanim 4`.

### What already works

- The power phase speed (~0.10 s) matches ER's (~0.09 s).
- The upright pose at 0.06 s is almost ER's stance: build the new load from it.
- The body sinks and turns into the cut; the recovery up the right side is clean; hands stay in front of the chest; no clipping at this distance.

## ER R1-2 (for the chain)

From R1-1's settle: the blade swings back up across the front to the right (0.38–0.48), cocks high right (0.51–0.56), passes the head (0.58), and is thrown down-left (0.61–0.63) into the ground with dust (0.65–0.71), then a long low drag hold. Same as `12.13.mp4` (see [[Greatsword-Light-Combo|Greatsword light combo]] v4).

## Questions for the user

1. **Rebuild Light 1 to match this ER video** (fast, from the upright stance, contact ~0.3 s, total ~1.1 s), or keep the long low-right charge from the earlier photo brief (v6)? Recommended: match ER, and reuse the long charge for a charged heavy.
2. Keep the shoulder carry as the rest (with an eased 0.12 s unrack to the upright stance), or make the upright stance the two-handed idle like ER? Recommended: keep the carry for now (the idle change touches every locomotion clip).

## Review of v11 (2026-10-24, the animator's GIFs)

Source: `media/greatsword_light1_v11_slow4x.gif` (67 frames = 60 fps, 1.1 s), `greatsword_light1_v11_vs_er.jpg`. The user wants a **1:1 copy** of ER R1-1.

**Better than v10.1:** contact at ~0.29 s, no low-right charge, the blade ends low front-left and visible from behind, the left foot steps.

**Major**
1. **Not the ER stance.** 0.10–0.23: the blade is dead vertical and centred on the head (from behind it grows out of the skull). ER: beside the right of the head, tilted back ~15° and out right ~10°, fists at the right shoulder/jaw. Ours also stands narrow and upright; ER has wide feet and soft knees.
2. **The load goes forward, not back.** At 0.25 the blade tips forward/right before the cut; ER tips it **back** (0.00–0.03). No visible 2-frame hold.
3. **The swing is a snap.** Upright (0.23) → low left (0.27–0.28) in 2–3 frames (~0.04 s); ER takes ~0.09 s (5–6 frames). There's no frame with the blade crossing the body at 45° (ER 0.08 s, "mid"). The tip path starts top-centre instead of high right.
4. **No follow-through.** The pose at 0.30 is the pose at 0.57: the body never keeps turning. ER carries it from ~50° to ~90° left (right side in profile), the blade sliding further left/down, 0.12–0.22.
5. **Frozen low hold** 0.42–0.55 (frame-difference 9–14 vs 50–250 elsewhere). ER is alive and goes into R1-2 at 0.38.
6. **Body shape at contact:** turned only ~45–60° left, hunched with the head forward-down; the right leg bends like a kneel. ER: straight back pitched ~25°, head up, right leg long behind, heel up.
7. **The recovery isn't ER.** 0.62–0.72 points the blade straight forward at chest height (from behind it vanishes and reads as a stab), then loops up to vertical on the right, then onto the shoulder. ER returns to its upright stance.

**Minor**
1. The GIFs use a blocky stand-in body; hands, wrists and clipping can't be judged on them. Render on the real rigr15 body.
2. Left hand off the handle for 2–3 frames mid-swing, and wrist bends at the start, the lift and the rack (the animator's own list).
3. Head tilts left/down in the low pose.
4. Pommel hangs long below the fists in the stance (side view, hip height); ER's fists sit near the pommel end.
5. Real-speed GIF at 60 fps plays slow in most viewers; judge from the 4× GIF.

**What stops a true 1:1 copy:** our rest is the shoulder carry (ER's idle is the upright 2H stance), and our arms are shorter (1.26 studs) for a 5.5-stud blade. **Decided (user, 2026-10-24): keep the shoulder carry as the rest** with the eased unrack; 1:1 applies from the stance (0.12 s) to the settle.

## Prompt for the animator session (v12, fixes v11)

```text
TASK: Greatsword Light 1 v12 = a 1:1 copy of ER 2H R1-1. Read SoulslikeNotes/references/Greatsword-Light1-Critique.md,
section "Review of v11", first. Work on the REAL rigr15 Man body (not the blocky stand-in) for every render and check.
Reference: unknown_2026.10.24-15.03.mp4 (0.25x; real s = capture frames/240; 0 s = f112), frames 104-212.

FIX, in order:
1. Stance = ER idle: blade beside the right of the head (not over it), tilted back 15 deg, out right 10 deg; fists
   at right shoulder/jaw height; feet 1.6x shoulder width, knees soft, pelvis -0.1. DECIDED (user, 2026-10-24): the
   rest stays the shoulder carry; keep the eased 0.12 s unrack into this stance and recover back onto the shoulder.
2. Load BACK: 0.12->0.17 tip the blade back to ~25 deg, coil right 10 deg; 2-frame hold 0.17-0.20.
3. Swing 0.20->0.29 over 5-6 frames, not 2: hips lead at 0.21, a "mid" key at 0.25 with the blade crossing in front
   of the body at 45 deg (visible from behind, to the right of the head), contact 0.29 front-left at knee height.
   Tip path from behind: starts high RIGHT, one straight diagonal to the ground left of the left foot.
4. Follow-through 0.29->0.40: keep turning to ~90 deg left (right side in profile from behind), blade slides further
   left and down to 0.1-0.3 above the ground; back straight pitched 25 deg, head UP, right leg long behind, heel up.
5. No frozen frames: 0.40-0.55 settle drifts/sinks; Light 2 window opens at ~0.38-0.42 (ER R1-2 starts at 0.38).
6. Recovery back onto the shoulder carry without the forward stab pose (v11 0.62-0.72)
   and without the vertical loop on the right.
7. Left hand on the handle every frame 0.12-lift; wrist bend <=58 deg at the start, lift and rack; Grip <60 deg.

ACCEPT: the side-by-side sheet (ER 104/116/124/132/140/160/188 over ours, back + side, red tip path, real body)
matches per phase; contact 0.28-0.31; power phase 0.08-0.10; follow >= power; frame-difference never ~0 between 0.12
and 0.9; anim-critic run. Show the sheet + a 4x GIF (30 fps) and WAIT for the user's OK before importing.
Notes: add a v12 section to Greatsword-Light-Combo.md and update Next-Steps. Report FIXED/IMPROVED/TESTED/FOUND/NEXT.
```

## Prompt for the animator session (v11, done)

Paste this into the animator session. It assumes option 1 above (ER-fast).

```text
TASK: Rebuild Greatsword Light 1 (v11) to match the Elden Ring 2H R1-1, fixing the critique in
SoulslikeNotes/references/Greatsword-Light1-Critique.md (read it first: timing, pose and path tables, flaw list).
Use skill soulslike-anim-pipeline. Code: SoulslikeAnim/soulsanim.py, gs_light1_keys (now v10 + user hand fix).
Rig: the Man body (rig_man.json, SoulslikeAnims_man.blend). Back up first: soulsanim_before_l1v11.py,
ServerStorage.Backups.Greatsword_Light1_v10_1 and CombatConfig_preL1v11.

REFERENCE (both captures are 0.25x: real s = capture frames / 240)
- ER: Videos/Radeon ReLive/unknown/unknown_2026.10.24-15.03.mp4, R1-1 = f104-212 (0 s = f112). Back camera.
- Ours v10.1: unknown_2026.10.24-15.04.mp4 (0 s = f81).
- ER R1-1: idle IS the loaded pose (blade upright beside the right of the head). Load = a tiny tip back
  (0.00-0.03 s). Power 0.03-0.12 s: ONE descending diagonal, high right -> low front-left. Contact ~0.12.
  Follow-through 0.12-0.22: the blade keeps going left/down and drags the body ~90 deg left. Settle 0.22-0.38,
  alive. R1-2 starts at 0.38.

TARGET KEYS (seconds; adjust +-0.02 after the comparison)
0.00 rest      one-handed shoulder carry (unchanged).
0.12 stance    eased unrack (>=6 frames, NO pop) to ER's 2H stance: blade vertical, tilted back ~15 deg and
               out right ~10 deg, beside the right of the head; fists together at right shoulder/jaw height,
               in front of the chest (hand_comfort rules); left hand joins on the way up. Feet ~1.6x
               shoulder width, square; pelvis -0.1; head on the target.
0.18 load      blade tipped back to ~25 deg; hips -15, chest -20 (coil right, small); 60% weight on the
               right leg.
0.20 hold      2-frame hold (ease in/out).
0.23 hips lead hips start turning left while the chest stays coiled; left foot lifts (low step, <=0.1).
0.27 mid       blade at 45 deg going down-left, passing just right of / over the head, IN VIEW from the
               back camera. Hips ~+30, chest ~20 behind. Left foot plants forward-left 0.5-0.7 studs,
               heel first. Pelvis -0.4.
0.31 contact   blade front-left, ~30 deg below horizontal, tip at knee height outside the left foot.
               Spine pitch ~25 deg. Shoulders ~80 deg left (world). Pelvis -0.6. Right leg straightening.
0.41 follow    body ~85-90 deg left (right side to the back camera). Blade low front-left, almost flat,
               tip 0.1-0.3 above the ground, clearly visible. Wide LUNGE, not a squat: left knee over the
               left foot, right leg long back-right, right heel up. Head UP. Pelvis -0.7..-0.8.
0.55 settle    still moving (slow drift/sink + bob): no frame without motion. Light 2 starts from here
               (combo window ~0.42-0.9).
0.80 lift / 1.00 shoulder / 1.10 rest   recovery up the right side as in v10 (one-handed), no overhead loop.
Total ~1.1 s. Stops (zero velocity): hold, follow, settle only.

DELETE: the lowering down the right side, the low-right charge, the blade pointing at the floor, both
frozen holds (0.37-0.70 and 0.98-1.17 in v10.1).

RIG LESSONS (don't relearn them)
- Two-handed grips are chest-relative, across the chest; the torso turn (80-90 deg) makes the arc, not
  the arms (1.26-stud arms). Root-relative grips (gworld) only for the low holds.
- A 5.5-stud blade at chest height can point only ~30 deg down before the tip hits the floor: the low
  contact needs the pelvis low and the spine pitched.
- TWO_HAND -1.28, GRIP_SLIDE 0. Grip under 60 deg vs the hand, wrist bend <=58 deg.
- SoulslikeAnim/user_poses.json re-applies the user's left-arm fix at 0.067/0.133 s on every export of
  Greatsword/Light1. The new key times change that span: check that the fix still fits, or ask the user.

ACCEPTANCE (measure; don't eyeball)
1. Back-camera red tip path (qs_render.render_frames path=...): one diagonal, upper right -> lower left, ~35-50 deg on
   screen; the tip starts >=1.5 studs above the head; the lowest point 0.0-0.3 above the ground, left of the left foot.
2. Contact at 0.29-0.33 s; power phase 0.08-0.11 s; follow-through at least as long as the power phase.
3. No frozen frames: every frame from 0.12 to 1.0 s moves (tip or pelvis >=0.01 studs/frame).
4. From the back camera the blade is never more than 50% foreshortened from contact to settle.
5. The blade never points within 30 deg of straight down during the wind-up.
6. audit_weapon, validate, attack_check.markers/feet (planted feet don't slide), qs_check, hand_comfort,
   mesh_clip <=1 point per frame, left hand on the grip from 0.12 to the lift.
7. Run the anim-critic agent on the comparison sheet before showing the user.

DELIVER: a side-by-side sheet (ER frames 104/116/132/140/160/188 over ours at the same phases, ours
with the red tip path, from the back camera) saved to SoulslikeNotes/references/media/. Show it to the
user and WAIT for their OK before importing (rule 7). After the OK: export -> to_rbxmx -> import, set
markers and CombatConfig (window ~0.27-0.35, length 1.1, combo ~0.42-0.9, cancel ~0.8; use the measured
markers), playtest, capture a back-camera video at ./slowanim 4, and update the notes (Greatsword-Light-Combo
v11 section, Next-Steps). Report as FIXED / IMPROVED / TESTED / FOUND / NEXT, no progress narration.
Then Light 2 must be rebuilt to start from the new settle (ER R1-2 timings are in the critique note).
```
