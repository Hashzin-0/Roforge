> [!tip] Updated guide: [[Animation Guide (2026)]]
# Animation craft for games: principles, workflow, timing, learning path

Written from the videos studied (transcripts read on 2026-10-19) and standard animation practice. Video links are at the end, graded from beginner to very advanced.

## Contents
1. The 12 principles, applied to games
2. Workflow: reference → blocking → splining → polish
3. Animation layers (non-destructive)
4. Timing tables (frames at 60 fps)
5. Attacks and combos
6. Weight: heavy vs light, strong vs weak
7. Cycles: idle, walk, run
8. Hit reactions, deaths, emotes
9. R6 specifics and Roblox pitfalls
10. Self-review checklist
11. Learning path: references graded

---

## 1. The 12 principles, applied to games
| Principle | How it works in a game |
|---|---|
| **Squash and stretch** | Usually rigid on R6 limbs. Fake it with scale (Eclipse can key scale, J) on props and VFX, or with body arcs: a crouch is the "squash", a full extension the "stretch". **Celeste trick:** with no frames for a crouch, an exaggerated stretch on takeoff *implies* the crouch. |
| **Anticipation** | Shows power and lets the move read. **Enemies need long, readable tells** (players must react). **Player moves need short tells** (responsiveness). Hide the anticipation in the first 1–3 frames, or move the "weight" into a longer *recovery*. |
| **Staging** | One clear silhouette per pose. Read it from the gameplay camera (third-person, over the shoulder), not a pretty side view. |
| **Straight-ahead vs pose-to-pose** | Pose-to-pose for gameplay (precise timing). Straight-ahead for chaotic secondary motion: hair, cloth, debris. Eclipse Bone Dynamics can simulate these. |
| **Follow-through and overlapping action** | Parts stop at different times. The arm *overshoots* the impact pose and settles back. Offset the arms 1–2 frames behind the torso, and the head behind the chest. |
| **Slow in / slow out** | Spacing. Keys bunch up near the extremes. **Exception:** strikes go *fast into* the contact frame (no ease-in), then ease out of the hold. |
| **Arcs** | Hands, feet, head and weapon tips move in arcs. Check them with **motion paths** and fix zig-zags. |
| **Secondary action** | Breathing, a head bob, a cape. Keep them on a separate layer (§3). |
| **Timing** | Frame count is everything. See §4. |
| **Exaggeration** | Roblox characters are blocky and read small on phones, so push poses about 20–30% further than "realistic". |
| **Solid drawing (solid posing)** | Weight over the support foot. Avoid twinning (left and right mirrored at the same time). Use line of action. |
| **Appeal** | Clear, confident shapes with a strong line of action. |

## 2. Workflow
1. **Reference:** film yourself, or study game, anime or sports clips.
   - In Eclipse, pin the clip in the **Eclipse Video** app with Sync to Eclipse on.
   - Rotoscoping is a good way to learn posing and timing. Don't ship someone else's work as your own.
2. **Blocking (stepped):** set every key to **Constant**. Key only the storytelling poses: anticipation, contact, extreme and settle.
   - Key **every track** on each blocking key.
   - Get the timing right while still in steps. It's cheap to change now.
3. **Blocking-plus:** add breakdowns. They decide the arcs and the "favouring" between poses.
4. **Splining:** switch to **Bezier**. Expect it to look floaty.
   - Fix that in the graph editor: sharpen the ease-in to impacts and add moving holds (a slight drift instead of a frozen hold).
5. **Polish:** overlap and offsets, arcs (motion paths), contact frames, IK foot plants, finger and face detail. Check it at game speed **from the game camera**.
6. **In-engine pass:** export, then test the clip in its real context. Check its blends with idle and run, priority, markers, and how it looks on a phone. Re-time from what you see in game.

**Simple-first rule** (from the Devgrams tips): small, clean animations improve you faster than ambitious messy ones. Master the basics, then expand.

## 3. Animation layers (Sir Wade's non-destructive workflow → Eclipse View → Animation Layers)
- **Keep the stepped blocking on the base layer.** Duplicate it and spline on the copy. If splining breaks a pose's energy, copy the curve back from the stepped layer.
- **Separate repeating motion:** put the hover bob, jitter, breathing or eye darts on their own layer. Mute it while working on the main action, and dial its **weight** (e.g. 50%) to taste.
- **Pose-variant layers on cycles:** add a layer that only changes the pose (angry shoulders up, fists; injured lean). One run cycle can then serve several moods or weapons.
- **Additive vs override:**
  - Additive stacks values, so duplicating a layer doubles the motion.
  - Override replaces the layers below it, so its weight blends between "below" and "this".
  - **Top layers win.**
- **Habits:**
  - Lock the layers you aren't editing.
  - Colour-code layer keys.
  - Check which layer is active before keying.
  - Merge only after saving a backup.
- Eclipse's blend modes aren't documented. Test on a copy first.

## 4. Timing table (60 fps; divide by 2 for 30 fps; × 0.4 ≈ frames at 24 fps)
| Action | Frames @60 | Notes |
|---|---|---|
| Blink | 6–10 | Close fast (2–3 frames), open slower |
| Head turn | 12–24 | Lead with the eyes, then the head, then the chest |
| Light attack startup (player) | 4–8 | Must feel instant; the hit lands within about 0.1–0.15 s (Smash-style) |
| Heavy attack startup (player) | 12–24 | A longer windup costs responsiveness; pay it back in damage |
| Strike / active | **4–8** | "Keep that swing short: 4 to 8 frames" |
| Hit-stop (freeze) | 3–6 on both attacker and victim | "Literally every combat game uses this trick". Do it in code: `track:AdjustSpeed(0)` for 0.05–0.1 s |
| Recovery | 10–30 | The player's punish window. Longer recovery = more risk, and it sells power |
| Enemy telegraph | ≥ player reaction time (about 15–20 frames / 0.25–0.33 s) + input time + difficulty buffer | Sekiro-style: each attack visually distinct |
| Hit react (light flinch) | 10–20 | Snap away on frame 1–2, ease back |
| Knockdown | 40–90 | Fall, bounce, settle; get-up is a separate clip |
| Dodge / roll | 20–36 | Include i-frames in design data, not in the animation |
| Walk cycle | 60 per 2 steps (1 s) | Slow walk 72, brisk 48 |
| Run cycle | 32–40 per 2 steps | Sprint 28–32 |
| Idle breathing | 120–240 loop | Subtle; offset the arms 2–4 frames |

## 5. Attacks and combos
- **Three phases:** anticipation → hit (instant, precise) → recovery (the window to react).
- **Player vs enemy:** player anticipation is short; enemy anticipation is long and readable. Telegraph = reaction time + ability trigger time + a difficulty buffer.
- **Hit-stop:** freeze both characters for a few frames on contact. It sells impact more than any pose.
- **Juice to layer on the hit frame:**
  - weapon trail (active frames only)
  - impact flash, sparks, damage number
  - camera shake and FOV kick
  - sound (transient + body + tail)
  - target hit-react
  - The `vfx-audio-artist` skill covers the effects.
- **Combo escalation:**
  - Each later hit gets a slightly longer anticipation, so it is slower but stronger.
  - The finisher has the biggest windup, the biggest hit-stop and the longest recovery.
- **Making a combo string (M1 chain):**
  - Each hit **ends in a pose the next hit can start from**.
  - Put a `CancelOpen` marker around 60% of the recovery.
  - Return to idle only if no input arrives before the `End` marker.
- **Markers drive the code:** `Hit` (enable the hitbox, server-validated), `CancelOpen`, `Recover`, `End`, `Trail` on/off, `Sfx`.
  - Code listens with `GetMarkerReachedSignal`.
  - **Never hard-code `task.wait(0.2)` for hit timing.** (A tutorial warns that forgotten events cause stuck players: give every combo state a timeout.)
- **Upper-body-only attacks:** key only the Torso, arms and head (R6), or UpperTorso and up (R15). Play at Action priority so the legs keep running.
- **Weight shift:**
  - The torso **leans into** the swing, then leans out.
  - The arm drags behind the torso (overlap), overshoots past the impact, then settles.
  - Check the weapon tip's arc with motion paths.

## 6. Weight (Sir Wade's formula)
1. **Show how heavy the object is.** Before it moves there must be a **delay or struggle**: pull, strain, elbows shaking. A heavy object needs time to accelerate from rest.
   - Without that beat, a boulder reads as Styrofoam.
2. **Show how strong the character is.** A stronger character overcomes the weight faster, with **wider spacing** (fewer frames between poses A and B) and a bigger effect (the object flies further).
   - Weak: slow, small. Normal: medium. Strong: a short struggle, then an explosive release.
- **Drag sells weight:** the object (or fist) lags behind the body. Force ripples from the core: hips → spine → shoulder → elbow → hand.
- **Limited frames?** Use sound, camera shake, dust VFX and squash (scale) to add weight.
- **Big things move slower** but carry momentum (kaiju, bosses). Small things move fast.

## 7. Cycles
- **Idle:**
  - Weight on one leg, with a slight breathing rise in the torso.
  - Arms offset 2–4 frames. Head counter-motion.
  - Loop 2–4 s.
  - Make 2–3 variants and use Animate weights or a RandomSequenceNode.
- **Walk** (2 steps; see the Eclipse recipe in eclipse-animator.md):
  - Poses: **contact → down → passing → up → contact (mirrored)**.
  - Arms swing opposite to the legs.
  - Torso: a slight twist against the hips; it rises on passing.
  - Offset the head and arms 1–2 frames behind.
  - Close the loop by pasting frame 0 at the end.
- **Run:** more lean, arms pumping and bent at about 90°. A **flight phase** with no foot down. The down pose is deeper, and the up pose is higher and floats.
- **Matching game speed:** author the cycle at the character's real WalkSpeed so the feet don't slide.
  - Measure stride length (studs per cycle) ÷ cycle time = authored speed.
  - At runtime: `AdjustSpeed(actualSpeed / authoredSpeed)`.
- **Loops:** check the seam. In the Roblox editor, loops don't interpolate from the last key to the first, so duplicate key 0 at the end.

## 8. Hit reactions, deaths, emotes
- **Hit reacts:**
  - Key only the torso, head and arms, at **Action2** priority, so they work over any locomotion or attack.
  - Make 2–4 directional variants (front, back, left, right). Pick by hit direction with a dot product.
- **Death:**
  - A short authored fall, then a ragdoll (AnimationConstraint `IsKinematic=false`, or BallSocket swaps).
  - Or bake a ragdoll in Eclipse (Rig → Physics → Ragdoll → Simulate → Bake).
- **Emotes:** loops of 2–6 s. Use the **Idle** or **Action** priority, depending on whether movement should cancel them.

## 9. R6 specifics and Roblox pitfalls
- **R6 rig:** 6 parts (Head, Torso, Left/Right Arm, Left/Right Leg), joined by Motor6Ds under the Torso and HumanoidRootPart (RootJoint).
  - **No elbows or knees**, so bends are sold through shoulder and hip rotation, torso lean and timing.
  - Exaggerate.
  - **Arcs matter more** because the limbs are rigid.
- **R15 and the Avatar Joint Upgrade:** R15 characters now use AnimationConstraints. Scripts that look for Motor6D break; see roblox-animation-api.md §7.
- **Part names must match** the animation's pose names. Renaming a limb breaks playback.
- **Priority:**
  - A custom walk at Core competes with the default Animate script. Replace the Animate script's IDs, or play at Movement.
  - Attacks go at Action, hit reacts at Action2, cutscenes at Action4.
- **Looping:** set it at export, or with `track.Looped`.
- **Ownership:**
  - Publish under the experience owner (group games: Creator = group).
  - Never invent IDs: use the ID that export returns.
  - Load the track once per Animator, then cache it.
- **Who plays what:**
  - The local player's own character animations are played **on the client** and replicate.
  - NPC animations play **on the server**, or on the client for cosmetic-only NPCs.
- **Hip height:** keyframing the HumanoidRootPart up or down fights the Humanoid. Move the **RootJoint/Torso** instead.

## 10. Self-review checklist (before exporting)
- [ ] Every pose reads as a silhouette from the gameplay camera.
- [ ] Arcs are clean (motion paths). No twinning.
- [ ] Timing matches the table, and attacks feel instant in game.
- [ ] Overlap: arms and head trail the torso; there's overshoot and settle.
- [ ] Contacts: feet don't slide or float (IK plants); the weapon actually reaches the target on the `Hit` marker.
- [ ] Markers are present and correctly named; loops are seamless.
- [ ] Only the needed joints are keyed (for layering); priority is set.
- [ ] Tested in game: blends with idle and run, on mobile, at 30 fps.

## 11. Learning path (videos studied or found, 2026-10-19)

### Beginner
- Alan Becker, "12 Principles of Animation (Official Full Series)", 16M views: youtube.com/watch?v=uDqjIdI4bF4
- Alan Becker, "Animating Walk Cycles": youtube.com/watch?v=2y6aVz0Acx0
- Nisky, "Eclipse Animator – Beginner's Guide (2026)" ✅ studied: youtube.com/watch?v=3pL2B30uU4c
- just7 / Eclipse team, "Eclipse | Official Tutorial" ✅ studied: youtube.com/watch?v=kBKwmw2hcSk
- Spectre, "Roblox Walk Cycle Animation Tutorial: Eclipse Animator (2026)" ✅ studied: youtube.com/watch?v=jgnj9Ul52jo
- LilleBill0, "How To Make a Walk Cycle With Eclipse Animator" ✅ studied: youtube.com/watch?v=qzcQTBjgZ74
- Nisky, "Roblox ANIMATION Guide #1 – Moon Animator (2026)": youtube.com/watch?v=267aFypaeWU
- distovi, "How to Animate Combos in Roblox Studio in 3 minutes": youtube.com/watch?v=7cMjUAtkB8k

### Intermediate
- New Frame Plus, "ANTICIPATION – The 12 Principles of Animation in Games" ✅ studied: youtube.com/watch?v=28s1Hv3Zqlo
- Inner Chaos Games, "How To Improve Attack Animations" ✅ studied: youtube.com/watch?v=aipti2jj6ek
- Devgrams & Draco, "Make Your Roblox Animations Feel REAL (2026)" ✅ studied: youtube.com/watch?v=AH30avEEC9A
- Dovy, "Eclipse animator is literally Moon Animator 2 but better" ✅ studied: youtube.com/watch?v=qjAIG9ZUsPY
- Dan Root, "How to Animate a Basic Walk Cycle": youtube.com/watch?v=GKe4jc25Dj8
- owenferny, "The COMPLETE Guide to Walk Cycle Animation" (44 min): youtube.com/watch?v=tpZfDPEz68M
- Chester Sampson, "The Ultimate Animation Workflow for Beginners": youtube.com/watch?v=v71G6TCw_0M
- RavikZ, R6 walk / run in Eclipse (music only; watch the frames): youtube.com/watch?v=t4_1yLF0uSE, youtube.com/watch?v=OxbRzJNgoIM
- bizfr, "How to make a SMOOTH M1 COMBO animation in BLENDER": youtube.com/watch?v=uoXd04yPN8s

### Advanced
- Sir Wade Neistadt, "The Secret Animation Workflow You Should Be Using" (animation layers) ✅ studied: youtube.com/watch?v=7dAzk2oeQoA
- Sir Wade Neistadt, "Animating HEAVY Weight" ✅ studied: youtube.com/watch?v=ZYKAMCZq2UI
- Sir Wade Neistadt, "Why Your Stepped Animation Sucks in Spline": youtube.com/watch?v=KSRZg7PwgyU
- Sir Wade Neistadt, "20 Things Every Animator Should Know": youtube.com/watch?v=qM0PHHsXzpE
- Pierrick Picaut, "How I Make My Animations POP With Impact Frames": youtube.com/watch?v=15DjGNJFpRQ
- Jonathan Cooper, *Game Anim: Video Game Animation Explained* (book; gameanim.com); free AZRI rig and tutorials: gameanim.com/book/tutorials/
- GDC 2024, "Animating Spider-Man 2": gameanim.com/2024/07/10/animating-spider-man-2/
- Eric Luhta, "Minecraft Legends – Building A Unique Animation Style" (blocky characters, very relevant): gameanim.com/2024/09/25/minecraft-legends-building-a-unique-animation-style-true-to-minecraft/

### Very advanced (systems; see animation-tech.md)
- Bollo, "Inertialization" (GDC 2018); Clavet, "Motion Matching" (GDC 2016); Mach & Zhuravlov, "Motion Matching in TLOU2" (GDC 2021)
- Daniel Holden's articles (theorangeduck.com): Spring-It-On, Dead Blending, Code vs Data Driven Displacement, Learned Motion Matching
- Unreal 5: Motion Matching / Pose Search, Distance Matching, Pose Warping docs
- Conference channels: GDC (Animation Summit), Animation Exchange, CEDEC (fighting games)
