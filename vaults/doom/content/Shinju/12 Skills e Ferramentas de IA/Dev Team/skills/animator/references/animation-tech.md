# Animation technology: blending, locomotion, transitions, motion matching, IK

Primary sources are listed at the end. Each section explains how to apply the idea **in Roblox**: through the Animation Graph Editor, AnimationTrack weights or IKControl (see `roblox-animation-api.md`).

## Contents
1. Blending basics
2. Blend spaces
3. Additive and masked layers
4. Sync / phase matching
5. Locomotion system design
6. Transitions and state machines
7. Inertialization and dead blending
8. Motion matching
9. IK
10. Springs (procedural motion)
11. Roblox implementation map
12. Sources

## 1. Blending basics
- A **crossfade** goes from pose A to pose B over time: `pose = slerp(A, B, α)` per joint. α is usually smoothstepped.
- **Weights must be non-negative and sum to 1** (a convex combination). To normalise: `w_i = max(w_i, 0) / Σ max(w_j, 0)`.
- **In Roblox:**
  - Tracks at the same priority blend by weight, and are normalised if the weights sum to more than 1.
  - Higher priority **overrides per joint** while the summed weight is under 1.

## 2. Blend spaces
- **1D blend space** (e.g. idle 0 → walk 8 → run 16 studs/s): the two nearest samples get linear weights from the parameter.
- **2D blend space** (e.g. strafe: X = direction, Y = speed):
  - Samples are triangulated (Delaunay), and the result uses barycentric weights inside a triangle.
  - Avoid thin triangles, because the output jumps.
  - Alternatively, use chained 1D blends (bilinear) on a regular grid.
- **Input smoothing:** smooth the parameter, not the weights (e.g. a spring on speed). Too much smoothing makes the character feel floaty.
- **Unreal guidance:** "Weight Speed 2.0" means a sample's weight goes from 0 to 1 in 0.5 s. Don't combine it with input smoothing.
- **Roblox:** the **Blend1DNode** / **Blend2DNode** in the Animation Graph Editor. Give each input a Position. Polar mode suits direction plus speed.

## 3. Additive and masked layers
- **Additive:**
  - `delta = anim ⊖ reference pose` (per joint: `q_delta = q_ref⁻¹ · q_anim`; translation is a difference).
  - Applied as `pose = base ⊕ w·delta`.
  - Uses: lean, breathing, recoil, hit flinches, aim offsets. One clip adds to any base pose.
  - **Roblox:** SubtractNode builds the delta (A − w·B). AddNode applies it. OneShotNode supports BlendMode Add.
- **Masked / partial layers:** weights per joint, e.g. upper body only for attacking while running.
  - **Roblox:** use a MaskNode. Or simply **key only the upper-body joints** in the attack clip and play it at Action priority: the legs keep the walk.
- **Lean from acceleration** (Unreal's Game Animation Sample): lean = relative acceleration normalised to −1..1, scaled by speed. This drives the additive lean blend.

## 4. Sync / phase matching (walk ↔ run)
- Blending clips whose feet are out of phase makes the legs scissor.
  - **Fix:** use a leader/follower arrangement. The leader (the highest-weight clip) sets normalised time, and the followers match it.
- **Clip authoring rule:** every locomotion cycle starts on the **same foot contact** (e.g. left foot down at frame 0) and has a similar number of steps.
- **Sync markers** (FootL/FootR) handle clips of different lengths or step counts.
  - Starts and stops should lead the sync.
  - If the markers don't match, sync falls back to time-based.
- **Roblox:**
  - Blend nodes have `PhaseSync = Synced` (the default). Keep the cycles' foot phases aligned.
  - With manual tracks, set `track.TimePosition` from the leader's normalised time, and `AdjustSpeed(speed / authoredSpeed)`.

## 5. Locomotion system design
- **Code-driven vs data-driven displacement:**
  - **Code-driven** (Roblox Humanoid): the capsule moves by physics or controller. The animation must *match* the capsule's speed.
    - Fix foot sliding with **playback-rate matching**: `track:AdjustSpeed(rootSpeed / clipStrideSpeed)`, clamped to about 0.8–1.25. Outside that range, blend to the next clip.
  - **Data-driven** (root motion): the animation moves the character. It is heavier and more grounded, but less responsive.
  - **Hybrid:** the capsule leads, and the character is adjusted toward it with damping.
    - `adj = diff × (1 − e^(−ln2·dt/halflife))`.
    - Clamp the adjustment to about 0.5 × |velocity| × dt, so it doesn't show at stops.
- **Speeds from Holden's dataset:** run ≈ 4 m/s forward, 3 sideways, 2 back. Walk ≈ 1.75 / 1.5 / 1.25. Roblox 16 studs/s ≈ 4.5 m/s, which is a jog.
- **States you need:**
  - idle
  - start (0 → move; a lean-in on the first step)
  - loop
  - stop (plant the feet; a settle)
  - pivot (direction change over about 135°)
  - turn-in-place (when root-to-facing yaw goes over about 50–90°)
  - jump: takeoff, air loop, land, and land-heavy (by fall speed)
- **Distance matching:**
  - For stops, drive the stop clip's time by the **distance remaining** to the stop point, not by time. Starts are driven by distance travelled.
  - The foot then plants exactly where the character stops.
  - In Roblox, predict the stop distance from deceleration and set `TimePosition` each frame.
- **Stride warping:** `StrideScale = locomotionSpeed / clipSpeed`. Scale the foot IK targets along the motion direction, clamped to about 0.5–2.
- **Orientation warping:** rotate the lower body toward the movement direction and counter-rotate the spine to keep facing. One forward jog then covers 180° of strafing.
- **Foot sliding causes:**
  - clip speed ≠ capsule speed
  - turn rate higher than the animation allows
  - blending clips with mismatched phase
  - over-aggressive adjustment
- **Holden's caution:** a little sliding is better than a broken pose.

## 6. Transitions and state machines
- **A transition** is a rule (a boolean or expression) plus a duration and a curve.
  - When several rules are true, priority decides.
  - Allow **one transition per frame** to avoid ping-ponging.
- **Automatic exit:** fire at `clipLength − crossfadeDuration`.
- **Interrupts:** when a new state wins mid-blend, interrupt from the current blended pose.
- **Typical durations** (practice, not hard rules):
  - Locomotion blends 0.15–0.25 s.
  - Attack entry 0.05–0.1 s. Hit reactions 0–0.05 s.
  - Death or ragdoll handoff 0 s.
  - Inertialization should stay under 0.4 s.
- **Gameplay windows inside clips** use markers:
  - `CancelOpen`: the earliest frame another move can interrupt.
  - `Hit`/`Active`: when the hitbox is live.
  - `Recover`: when locomotion may blend back.
- **Roblox:**
  - Graph Editor StateMachineNode transitions: From/To/Expression, WaitFor, When, Priority, Duration (default 0.15), Curve.
  - Or a hand-written Luau state machine over AnimationTracks.

## 7. Inertialization and dead blending
- **The problem:** a crossfade evaluates both clips during the blend (twice the cost), and can look swimmy.
- **Inertialization** (David Bollo, GDC 2018, *Gears of War 4*): switch to the target clip instantly. Record the **offset** between the old and new pose (plus its velocity), then decay that offset to 0 with a polynomial or a critical spring.
  - On transition: `off_x = (src_x + off_x) − dst_x` and `off_v = (src_v + off_v) − dst_v`.
  - Each frame: decay the offset with a critically damped spring. `out = in + off_x`.
- **Dead blending** (Daniel Holden, 2023; UE 5.3 node):
  - Extrapolate the source pose from its velocity at the switch.
  - Then crossfade from the extrapolation to the destination: `α = smoothstep(t/T)`, `out = lerp(ext, in, α)`.
  - Decay the extrapolated velocity: `v *= e^(−ln2·dt/halflife)`.
  - Per-joint half-life: `clamp(0.3 × |diff| / |vel|, 0.1, 1.0)`.
  - It is robust to very different poses and needs only the current pose plus its velocity.
- **Roblox:** there is no built-in inertializer. You can approximate one on custom rigs:
  1. Read each joint's `Transform` before the switch.
  2. Play the new track with fade 0.
  3. Add a decaying offset into `Transform` in `PreSimulation` (guarded by `EvaluationThrottled`).
  - For most games, short crossfades (0.1 s) are enough.

## 8. Motion matching
- **Idea** (Simon Clavet, GDC 2016 *For Honor*; Kristjan Zadziuk, GDC 2016):
  - Store long unstructured mocap. Every few frames, search the whole database for the frame whose **features** best match the current pose plus the desired future trajectory.
  - Jump there with a small blend or inertialization. No hand-built state machine.
- **Feature vector** (Holden's reference implementation, 27 numbers, all in root space):
  - left/right foot positions (6) and velocities (6)
  - hip velocity (3)
  - future trajectory positions at **+20/+40/+60 frames** (≈0.33/0.67/1.0 s at 60 fps), XZ only (6)
  - future facing directions at the same offsets (6)
- **Normalisation:** per feature group, `(x − mean) / (std / weight)`.
- **Cost** = squared distance plus a transition cost.
  - Skip the 20 frames around the current one and near clip ends.
  - Search acceleration: AABB levels of 16 and 64 frames (Holden), or a KD-tree.
- **Trajectory:** comes from a critically damped spring controller on the stick input, which gives an exact predicted future path.
- **Learned Motion Matching** (Holden et al., SIGGRAPH 2020): three small networks (decompressor, stepper, projector) replace the database, so memory stays flat.
- **Unreal 5 Pose Search:**
  - A Schema defines the channels (Trajectory, Pose, Heading...). A Database holds the clips; Chooser tables pick databases by state.
  - Continuing-pose bias makes the current clip "sticky".
  - Root motion is required.
- **For Roblox:** full motion matching is rarely worth it (it needs mocap, root motion and CPU).
  - A **mini motion matcher is feasible** for NPCs or hero characters: a few hundred frames of locomotion with a 12–18 number feature vector, brute-force searched every 6–10 frames in a parallel Actor.
  - Most Roblox games should use a **blend space plus a state machine**.

## 9. IK
- **Two-bone analytic IK** (Holden "Simple Two Joint IK"; law of cosines). Hip a, knee b, heel c, target t:
  - Lengths: `lab = |b−a|`, `lcb = |b−c|`, `lat = clamp(|t−a|, ε, lab+lcb−ε)`.
  - Desired hip angle: `acos((lcb² − lab² − lat²) / (−2·lab·lat))`.
  - Desired knee angle: `acos((lat² − lab² − lcb²) / (−2·lab·lcb))`.
  - Rotate by (desired − current) around the bend axis, then swing a→c onto a→t.
  - **Pole vector:** use `axis = cross(c − a, kneeForward)` so the knee doesn't flip near full extension.
- **FABRIK** (Aristidou & Lasenby 2011): for any chain length.
  1. Backward pass: put the end effector on the target and pull each joint toward its child at bone length.
  2. Forward pass: pin the root and push back out.
  3. Repeat until the error is below tolerance or the iteration cap is hit.
  - Cheap and stable. Good for tails, tentacles and spines.
- **CCD:** rotate each joint from the tip to the root so it points the effector at the target, and repeat. Simple, but it curls unnaturally without joint limits.
- **Foot IK on terrain:**
  1. Raycast down from each foot's animated position.
  2. Target = hit point + foot height. Align the foot to the hit normal.
  3. Lower the pelvis by the larger drop: `pelvisOffset = min(dropL, dropR)`, smoothed with a spring.
  4. Fade the IK weight to 0 while airborne or moving fast.
- **Look-at IK:** head and neck chain with limits of about ±70° yaw and ±40° pitch. Ease the weight in and out.
- **Hand IK:**
  - Two-handed weapons: the off-hand targets an attachment on the weapon.
  - Interactions: a hand reaching for a door handle.
- **Roblox:**
  - `IKControl` covers Type Position/Rotation/Transform/LookAt, a Pole, `SmoothTime` (spring), `Weight`, and Hinge/BallSocket limits.
  - **Eclipse** offers per-limb IK/FK switches for authoring (bake planted feet into keys).

## 10. Springs (procedural motion)
Source: Holden, "Spring-It-On".
- **Framerate-independent damper:** `x = lerp(x, goal, 1 − e^(−ln2·dt/halflife))`. Never use `lerp(x, g, k·dt)`, which goes unstable when k·dt > 1.
- **Critically damped spring:** `damping = 4·ln2 / halflife`, `stiffness = (2π·freq)²`, damping ratio = `d / (2√s)`. A ratio under 1 overshoots.
- **Uses:**
  - Camera follow.
  - Look-at weight.
  - Procedural secondary motion (capes, ears, antenna, weapon sway): a spring on a bone's offset driven by root acceleration.
  - Smoothing locomotion speed.
  - Stick → velocity controller, for predicted trajectories.
- **Roblox:**
  - `IKControl.SmoothTime` is a critical spring.
  - For your own, write a Spring module and run it in `PreRender` (client).

## 11. Roblox implementation map
| Need | Simplest working option | Advanced option |
|---|---|---|
| Idle / walk / run | Default Animate with your IDs | Blend1DNode by speed + PhaseSync, or weights driven by `AdjustWeight` |
| Strafe / lock-on | Four directional clips with weights from the move direction (dot products) | Blend2DNode (Polar) |
| Attack while moving | Upper-body-only keys at Action priority | MaskNode + OneShotNode (BlendMode Over) |
| Hit flinch on any pose | Short additive-looking clip keyed on the torso only, Action2 | SubtractNode/AddNode additive |
| States | Luau state machine with markers | Graph StateMachineNode with expressions |
| Snappy transitions | Fade 0.05–0.15 s | Custom inertialization via `Transform` |
| Feet on slopes and stairs | Ignore it (most Roblox games do) | IKControl Position on the feet + pelvis offset |
| Head tracking | IKControl LookAt | Spring-smoothed weight + limits |
| Capes and hair | Eclipse Bone Dynamics baked in | Runtime spring chain |

## 12. Sources
- Unreal docs (dev.epicgames.com): Blend Spaces, Sync Groups, State Machines, Transition Rules, Distance Matching, Pose Warping, FABRIK, Game Animation Sample, Motion Matching (B→A)
- theorangeduck.com (Daniel Holden):
  - simple-two-joint (B)
  - spring-roll-call (I)
  - code-vs-data-driven-displacement (I)
  - dead-blending (A)
  - dead-blending-node-unreal-engine (A)
  - animation-blend-spaces-without-triangulation (A)
  - learned-motion-matching (A)
- github.com/orangeduck/Motion-Matching, especially `database.h` (A)
- GDC Vault:
  - Bollo, "Inertialization" (2018) gdcvault.com/play/1025165 (I)
  - Clavet, "Motion Matching and The Road to Next-Gen Animation" (2016) gdcvault.com/play/1023280 (A)
  - Zadziuk, "Motion Matching: The Future of Games Animation…Today" (2016) gdcvault.com/play/1023478 (A)
  - Mach & Zhuravlov, "Motion Matching in The Last of Us Part II" (2021) gdcvault.com/play/1027378 (A)
- Aristidou & Lasenby, "FABRIK" (Graphical Models 2011): andreasaristidou.com/FABRIK.html (A)
