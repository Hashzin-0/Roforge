# Anatomy and poses

How a body actually moves, turned into numbers `PoseLib` understands. Every pose in `AnimationLibrary.luau` follows these rules. Use this file to author new moves and to diagnose "it looks off".

## Contents
1. The angle convention (PoseLib)
2. Rig facts: R15, R6, AnimationConstraint
3. Universal body mechanics
4. Gait: walk, run, crouch-walk
5. Move-by-move anatomy (idle, jump, fall, double jump, landings, roll, dash, slide, wall run, climb, hang, shimmy, mantle, vault, glide, wall jump)
6. Timing table
7. Diagnosing bad poses

## 1. The angle convention
All angles are degrees in **character space**. +X is the character's right, +Y is up, −Z is forward.

| Field | Meaning | + direction |
|---|---|---|
| `root = {p, y, r}` | whole body around the hips (R15) or torso centre (R6) | p+ leans back · y+ turns left · r+ raises the right side (leans left) |
| `rootPos = {x, y, z}` | studs from the rest pivot | |
| `waist`, `neck` | upper body, head | same as root (neck p+ = chin up) |
| `lShoulder`, `rShoulder` | arm swing | p+ swings the arm forward · roll: right arm + = out, left arm − = out · yaw sweeps an abducted arm (right arm: − = back) |
| `lElbow`, `rElbow` | bend | + = forearm folds forward |
| `lWrist`, `rWrist` | hand | p+ flexes forward |
| `lHip`, `rHip` | thigh swing | p+ forward · roll: right + = out, left − = out |
| `lKnee`, `rKnee` | bend | + = shin folds back |
| `lAnkle`, `rAnkle` | foot | + = toes up. Leave it out on a locked pose and the foot auto-levels with the floor |

Flags:
- `lock = true` lowers or raises the body so the **lowest sole touches the floor** (toe and heel both checked).
- `lift = n` floats the body n studs above that (run flight frames).
- `flat = false` stops the ankles auto-levelling.
- `rootPos6` overrides `rootPos` on R6 (its pivot is the torso centre, not the hips).

Rotation order is `CFrame.fromEulerAnglesYXZ(p, y, r)`: roll first, then pitch, then yaw around world-up. For arms raised overhead use pitch 150–175. For arms out sideways use roll ±70–90, and add yaw to sweep them forward or back.

Helpers:
- `Mirror(pose)` swaps left and right and negates yaw and roll. It builds the second half of every gait cycle, and WallRunL from WallRunR.
- `With(base, changes)` makes variations.
- `spin(pose, pitch, centerY, radius)` (in AnimationLibrary) rotates the body around its centre, not the hips, for flips and rolls. Without it the head swings through the floor.
- Large rotations need keys **≤ 180° apart**. CFrames interpolate the short way, so a full flip is 4–5 keys.

## 1b. R6-first authoring and the anime-RPG style
- **On R6:**
  - an arm points along `shoulder pitch + elbow/2`
  - a leg points along `hip pitch − knee/2`
  - **root** pitch swings the legs as well as the torso
  - **waist** pitch tips only the torso, because the legs are counter-rotated
  - So put big leans in the **waist** and keep the root small, or a 30° lean makes the back leg kick up to horizontal.
- **Arm angles add to the torso lean.** With a 30° lean, an arm at −48 trails just below horizontal. At −72 it points up behind the body, which no shoulder does.
- **R6 grounded poses:**
  - Locked deep bends copy the R15 hip height (capped so the splay is ≤ 60°; lower reads as crawling).
  - Each straight leg splays toward where the R15 foot would be.
  - Keep crouches **asymmetric**: front foot planted, back knee low. Symmetric squats read as "sitting on air".
- **Anime-RPG staging, on real joint limits:**
  - **Idle:** ready stance, feet wider than the hips, chest turned about 12° off the hips, lead hand loose in front, a 2.4 s breath.
  - **Jog:** athletic, upper arms from the shoulder, elbows about 65°.
  - **Sprint:** ninja run. Waist −20, neck +30, arms trailing back, long stride, heel kick at toe-off.
  - **Jump:** arms swing back on the push, then a V overhead with knees tucked at the apex.
  - **Double jump:** a tucked flip that opens into a star pose with split legs.
  - **Landings:** soft is a staggered stance; hard is the superhero three-point (chest about 30° forward, head up).
  - **Crouch:** ninja crouch.
  - **Dash:** streak pose, arms swept back, one knee driven.

## 2. Rig facts
- **R15 (classic proportions):**
  - Root pivot at hip height, HRP −1.
  - Hips ±0.5.
  - Thigh 0.92, shin 1.01, ankle-to-sole 0.26.
  - Rest sole HRP −3.19. HipHeight 2.19.
  - 15 joints, so elbows, knees and ankles exist: bend them, never leave them straight.
- **R6:**
  - Root pivot is the torso centre.
  - Legs and arms are single 2-stud blocks with no elbow or knee.
  - PoseLib maps a bent R15 limb to the **average direction** of its two segments (thigh − knee/2, upper arm + elbow/2).
  - A grounded R6 pose with a deep bend copies the R15 hip height and **splays** each straight leg until its foot reaches the floor: forward if the thigh points forward. That is why an R6 crouch looks like a squat with knees out front instead of floating.
  - R6 Motor6D C0s are rotated (RootJoint and Neck `(-1,0,0, 0,0,1, 0,1,0)`, right limbs `(0,0,1, 0,1,0, -1,0,0)`, left limbs `(0,0,-1, 0,1,0, 1,0,0)`). Transforms are conjugated `Q⁻¹·M·Q` so you can still author in character space.
- **AnimationConstraint rigs** are the newer avatar joints: an `AnimationConstraint` plus a `BallSocketConstraint` per joint, instead of Motor6D. KeyframeSequences play the same way, and `AnimationConstraint.Transform` exists. For procedural edits use `Attachment0.CFrame` where you would use `C0`. Check with `character:GetDescendants()` before assuming Motor6D.
- **Proportions differ per avatar** (slim bodies, Rthro). Ground lock uses the default proportions, so tune `rootPos` by eye on unusual bodies, or use IKControl foot planting at runtime (see the `animator` skill).

## 3. Universal body mechanics
1. **Centre of mass over the base of support.** When it leaves the support (running, jumping, leaning into a dash), something must catch it: a leg, a hand, momentum.
2. **Hips lead, chest counters.**
   - The pelvis turns about 6–8° toward the leading leg and drops 3–5° on the swing-leg side.
   - The chest turns the opposite way (−10 to −14°).
   - The neck cancels the sum, so the head faces forward.
3. **Arms oppose legs.** Left arm forward with right leg forward. Elbows: walk 20–30°, run 70–90°, sprint pump up to 100°.
4. **The head is stabilised.** Whatever the spine does, neck pitch roughly cancels it so the eyes stay level: run lean −12 → neck +14.
5. **Lean into acceleration and turns.** Sprint leans 10–14° forward. Turning leans toward the inside of the turn (procedural layer: `TurnLean`).
6. **Squash on contact, stretch in flight.** Knees bend through contact (walk 6→22°, run 18→46°). Legs extend at push-off with the toes pointing (ankle −25 to −40°).
7. **Contrapposto at rest.** Weight on one straight leg, that hip high, the other knee relaxed (12°) with its heel lifted, shoulders tilted the opposite way.
8. **Arcs, not lines.** Hands, feet and head travel in curves. Check motion paths in Eclipse.
9. **Overlap.** Hands and head settle a frame or two after the body stops. Add this in Eclipse polish (offset keys by 1–2 frames).
10. **Joint limits** (stay inside them):

| Joint | Range |
|---|---|
| Knee | 0–150° (never negative) |
| Elbow | 0–150° |
| Hip | −30 (back) to +120 (front) |
| Shoulder | −60 (back) to +180 |
| Ankle | −50 to +25 |
| Neck pitch | ±45 |
| Neck yaw | ±70 |
| Spine pitch | about ±30 per segment |

## 4. Gait
Roblox scale is about 1 stud = 0.28 m (a 5-stud character is about 1.4 m tall, so speeds feel faster than the numbers suggest). WalkSpeed 16 is already a brisk jog.

| Gait | Authored speed | Cycle | Stride per step | Lean | Notes |
|---|---|---|---|---|---|
| Walk/jog | 16 | 0.64 s | 5.1 studs | 4° | no flight phase, knees 6–70° |
| Run/sprint | 26 | 0.50 s | 6.5 studs | 12° | flight phase (`lift 0.35`), knee drive to 105° |
| Crouch-walk | 8 | 0.80 s | 3.2 studs | 16°+12° | hips stay low, short steps |

Keys per half cycle (right leg leads, then mirror):
- **Contact:** heel strike. Front ankle +8 to +12 (toes up), back leg toe-off (ankle −22 to −35). The pelvis is turned toward the front leg.
- **Down:** loading. Front knee bends most, so the body is lowest. Swing knee lifts (40–95°). The pelvis drops on the swing side.
- **Passing:** the support leg is under the body and the body is highest. The swing foot passes the support ankle with the knee high (70–105°).
- **Up / flight:** push-off. The support heel lifts, the swing leg reaches forward. A run adds `lift` here.

Footstep markers go on each contact for dust and sound.

**No foot slide:**
- playback speed = real speed ÷ authored speed
- When blending walk and run, use one frequency: `freq = speed / lerp(16·0.64, 26·0.5, runWeight)`, walk speed `freq·0.64`, run speed `freq·0.5`.
- Start a newly blended gait at the other gait's normalised time.

## 5. Move-by-move anatomy

**Idle (3.2 s loop):** contrapposto, left leg straight, pelvis tilted (root roll −2, shifted −0.06). Right knee 12°, heel up 8°. Arms hang slightly out (roll ±7) with soft elbows (10–14°). The breath at 1.6 s raises the chest 3° and the shoulders 2°. Keep idles subtle: a big idle reads as fidgety.

**Jump (0.35 s):**
- Take-off: the push leg extends behind (hip −22, ankle −40). The other knee drives up (hip 50, knee 75). The opposite arm drives up (shoulder 75) while the same-side arm goes back.
- Rising: both legs tuck a little.
- It ends exactly on the fall pose so the loop takes over seamlessly.

**Fall (0.9 s loop):** arms out for balance (roll ±70–78, slight forward). Legs cycle lazily (one knee 45, the other 22), toes pointed. Head slightly down, looking for the floor.

**Double jump (0.45 s):** a front flip around the body's centre. Tuck: hips 95, knees 125, hands at the shins (shoulder 70, elbow 95). Keys at −30/−140/−250/−345° root pitch, then open to the fall pose. A tighter tuck spins faster visually.

**Landings:**
- **Soft (0.32 s):** absorb through the knees (70→88°) with hips back (root −10 to −12), arms forward-out for balance, then settle to a relaxed stand.
- **Hard (0.65 s):** a three-point superhero landing.
  - One knee deep (hip 88, knee 125).
  - The other knee near the floor (hip 18, knee 120).
  - The same-side hand planted (shoulder 52, elbow 8, wrist −50).
  - The free arm thrown back-out (roll −60).
  - The head up (neck 34). Lock movement for about 0.45 s.
- **Roll (0.6 s):** dive (arms reaching, root −40), then tuck. Rotate 360° around the centre (`spin`, centre 1.7 studs above the floor, radius 1.2), and come up into a run contact.

**Dash (0.3 s):** hard forward lean (root −28, waist −12), head up (+28). Arms swept straight back (shoulder −65 to −75, roll ±25). Legs split in a gliding lunge (front hip 38 knee 70, back hip −42 knee 45, toes pointed). The recovery key brings the arms in and the knees soft.

**Slide (loop):** feet first, leaning back.
- Root pitch +55, yawed 15° to the side, rolled −8 toward the trailing hand.
- Pelvis 0.75 studs off the floor (rootPos −1.45).
- Lead leg near-straight and horizontal (hip 35 on a pelvis pitched back 55 = 90° world), toes up (+25).
- Other knee up (hip 65, knee 130, roll out −20) with its foot flat near the lead knee.
- Trailing hand skims the floor (shoulder −35, roll −30). The front arm balances forward (shoulder 60).
- Chest curls forward (waist −28) so the eyes look ahead (neck −20).

**Wall run (loop 0.44 s):** the body tilts **away** from the wall (root roll +22 for a wall on the right) while the feet push into it (hip roll +18 toward the wall). Run-cycle legs at a shorter amplitude. The wall-side hand reaches out to touch the wall (shoulder roll 70–80). The outer arm pumps. The neck counter-tilts (−12) so the head is level with the horizon. WallRunL is the mirror.

**Wall climb (loop 0.6 s):** facing the wall. One hand reaches high (shoulder 165, elbow 20) while the other pulls at chest height (shoulder 95, elbow 95). The opposite knee steps high (hip 78, knee 105) while the other leg pushes (hip 18, knee 30). Head up (+24). Mirror at half-cycle. A `Grab` marker on each reach.

**Ledge hang (2 s loop):** both arms overhead (shoulder 170, roll ±14, elbow 14), wrists flexed over the edge (+25). Body almost vertical (root +6), legs relaxed and slightly apart, toes pointed (−35), head looking up (+22). A slow sway between keys.

**Shimmy (0.5 s):** the travelling hand reaches out (roll 34). The trailing hand follows (roll −22 on the other half). The pelvis rolls ±5 and the legs swing toward the travel.

**Mantle (0.5 s):**
1. Hang.
2. Pull-up: elbows 120, one knee up (hip 70, knee 95).
3. Press-over: torso pitched over the edge (root −42, waist −18). Arms straight down (shoulder 35, elbow 25, wrist −60), knee onto the ledge (hip 105, knee 125).
4. Rise into a crouch (locked).

**Vault (0.45 s, speed vault):** the right hand plants on the obstacle (shoulder 75–95, elbow 0–5, wrist −60 to −70). The body leans left (root roll +35, yaw −20) so both legs swing over to the right (hip roll +40). The left arm is thrown out for balance (roll −80). Land in a run contact.

**Glide (1.2 s loop):** body near horizontal (root −55), back arched (waist +12), head up (+38). Arms spread and swept back (roll ±86, yaw ±15) with nearly straight elbows, a slow "wing" breath (roll 86→78). Legs together and trailing, toes pointed (−45).

**Wall jump (0.35 s):** arms throw up and back (shoulder 120, roll ±35). The push leg extends off the wall (hip −30, ankle −40). The other knee is up (hip 60, knee 95). Then the fall pose.

## 6. Timing table (seconds; at 60 fps × 60 = frames)
| Move | Total | Anticipation | Action | Recovery |
|---|---|---|---|---|
| Jump | 0.35 | 0 (instant) | 0.15 | 0.2 into fall |
| Double jump | 0.45 | – | 0.3 flip | 0.15 open |
| Soft land | 0.32 | – | 0.1 absorb | 0.22 |
| Hard land | 0.65 | – | 0.35 hold | 0.3 |
| Roll | 0.6 | 0.12 dive | 0.34 rotate | 0.14 |
| Dash | 0.3 | – | 0.18 | 0.12 |
| Mantle | 0.5 (0.32 quick) | 0.15 pull | 0.15 press | 0.2 rise |
| Vault | 0.3–0.55 (speed-scaled) | 0.2 plant | 0.25 swing | – |
| Wall jump | 0.35 | – | 0.35 | → fall |

Blend times:
- action one-shots 0.03–0.08
- locomotion 0.15
- air and fall 0.2
- glide 0.25

## 7. Diagnosing bad poses
| Symptom | Cause | Fix |
|---|---|---|
| Feet sink or float in a crouch | not ground-locked | `lock = true` |
| Feet slide while walking | playback speed not matched | scale by `speed / authoredSpeed`, shared frequency |
| Walk/run blend "stutters" | gaits out of phase | sync TimePosition on start, same frequency |
| Head through the floor in a roll | rotating around the hips | `spin()` around the body centre |
| Flip rotates backwards | keys more than 180° apart | add keys |
| Robot walk | no pelvis yaw or roll, no chest counter, straight knees | add hip yaw ±6, drop ±3, chest ∓10, knees ≥ 6 |
| Floaty jump | no anticipation, no knee drive, slow fall pose | push leg extend, knee drive, fall arms out |
| R6 crouch looks like bowing | single-piece leg | PoseLib's R6 splay (automatic on locked deep poses) |
| Arm twists instead of swinging | roll applied after the arm is raised | raise with pitch, then sweep with yaw |
