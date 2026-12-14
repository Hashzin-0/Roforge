---
tags: [animation, physics, momentum, reference, greatsword, heavy-weapons]
date: 2026-10-23
related: ["[[Greatsword-Light-Combo]]", "[[Sword-Animation-Principles]]", "[[Heavy-Attack-References]]", "[[Learnings]]"]
---

# Momentum and weight: how heavy weapons should move

**Read this before any heavy or colossal weapon animation.** It collects what the user's references (2026-10-23) teach about weight, and how each principle maps onto our Blender builder (`soulsanim.py`).

Related: [[Greatsword-Light-Combo|Greatsword light combo]], [[Sword-Animation-Principles|Sword animation principles]], [[Heavy-Attack-References|Heavy attack references]].

## Sources (user, 2026-10-23)

| Source | What it is | What to take from it |
|---|---|---|
| [Understanding Momentum](https://www.youtube.com/watch?v=SP2hy3Uf0Ls) (The Efficient Engineer, 19:36) | Physics lecture: linear and angular momentum, impulse, conservation | The principles below (the classical mechanics, not the formulas) |
| [Olympics hammer throw science](https://www.youtube.com/watch?v=piHZMUnI2fQ) (Stuff.co.nz) | A body swinging a heavy mass on long, straight arms | Counter-lean, rigid arms, legs and hips drive the turn, the mass leads |
| [Every Physics Law in 11 minutes](https://www.youtube.com/watch?v=uIU4uoeNxnI) (the user's link was at 10:29) | Quick tour of physics laws | **10:29 is relativity / particle physics: not useful.** The useful part is the start: Newton's three laws (~0:00–3:30) and conservation of energy (~5:00) |
| [Colossal Sword Attacks](https://www.youtube.com/watch?v=JOn-ti7_lNI&t=647s), 10:45–10:57 | ER colossal heavy attacks, back camera | The blade drags low behind on the right, then the whole body turns through it; long holds after each hit |
| The user's ER captures `12.13.mp4` / `12.18.mp4` + 6 screenshots | ER Greatsword 2H R1 chain (60 fps) | Frame data in [[Greatsword-Light-Combo|Greatsword light combo]] |
| The user's screenshot of our v4 in game + `12.29.mp4` | Our clip | **The hilt passed through our head**, and the fists were held tight to the chest (ER holds them out) |

## Principles → what to do in our animations

1. **Momentum = mass × speed. A heavy blade can't start or stop instantly.**
   - Starting it needs a *wind-up* (impulse = force × time): load the knees, coil hips and chest *before* the blade moves.
   - Stopping it needs a *long follow-through*: the blade keeps going after the hit, and the body is dragged along until the legs absorb it.
   - **Don't** fake weight with uniformly slow swings. ER's power phase is only ~8 frames at 60 fps; the weight shows in the load, the hold and the recovery.

2. **Angular momentum (L = I·ω). The blade's mass is far from the body, so its moment of inertia is huge.**
   - Turning starts from the ground: feet → knees → hips → chest → arms → blade (the kinematic chain). The hips lead the chest by 2–3 frames.
   - Pulling the blade in close (the re-gather before Light 3) makes it easier to turn. Throwing it out wide (the hit) carries the most energy.

3. **Newton's 3rd law: every push on the blade pushes the body the other way.**
   - When the blade swings left, the hips and the back foot brace right (the back heel lifts and pivots; the front leg blocks).
   - **The hammer thrower counter-leans**: the hips sit *back* against the mass's pull. They don't slide toward it.
   - In our keys: with the blade far out front-left, keep the pelvis back (`pel` forward ≤ 0.1). Take the depth from the knees (`pel` up −0.85…−0.9), not from the waist.

4. **The arms and hilt are a rigid frame (two-handed).**
   - The fists stay a fixed distance apart on the grip (our IK rig: `TH_Sword`).
   - The shoulders and hips turn the frame; the arms don't wave on their own.
   - **The hilt must orbit outside the body:** our hilt runs **2 studs behind the right fist** (left fist 0.85 + grip + pommel). Any blade aimed *at* the body puts the pommel inside it.

5. **Centre of mass follows the weapon, but the base is wide.**
   - Wide, low stance (gs rest: feet ±0.16 wider, hips 0.08 lower). Feet are planted before the hit (no sliding; the front heel lands first).
   - Steps happen in the wind-up or the recovery, never during the power phase.

6. **Energy is conserved: what goes into the swing has to go somewhere.**
   - The end of every hit shows where it went: the blade into the ground (dust), the body into a crouch, or the next swing (the combo).
   - A chain should **reuse** the energy: hit 2 starts from hit 1's end pose and turns that momentum around. It never resets to idle.

## Our rig's limits (R15 blocky character, 7.6-stud sword)

- **Arm reach 1.64 studs.** The fists can't reach hip height in front of the body like ER's long arms. Low poses are carried by the knees and the lean, with the fists in front of the chest.
- **2-stud hilt behind the right fist.**
  - Low follow-throughs only clear the body when the blade points **~60° left of forward and ~25° down**, with a moderate torso twist (hips ~24°, chest ~14° yaw; pitch ~12°/6°).
  - A deeper bend (pitch 22°/18°) or more twist (34°/26°) puts the pommel in the chest.
  - Found with `bg_probe7` (2026-10-23).
- **Left elbow pole** (`TH_POLES["L"]`): forward and down `(0.7, 0.9, −0.9)`. Back-pointing poles drove the left forearm through the chest when the fists were on the right.

## Checks to run on every two-handed attack

- `hand_miss` ≤ 0.1 through the swing (both fists on the grip).
- `_hilt_in_body(arm, 1.0)`: hilt points (pommel to guard) inside the torso or head must be **0**. Left fist / forearm *touching* the belly is allowed (weight 0.25 in the solver).
- `audit_weapon`: blade inside the body 0. The lowest point may be below 0 only where the reference really hits or stands in the ground.
- Back-camera render vs ER at the same moments: the blade must stay **visible** from behind. Low poses that hide it behind the body read badly.
