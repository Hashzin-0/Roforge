---
title: Combat
date: 2026-10-14
tags: [system, combat]
---

# Combat

Melee attacks, hit detection ("hitboxes"), damage, poise, hit reactions and enemy health bars. The first weapon is the [[Weapons-Longsword|longsword]].

## Controls

- **LMB (gamepad R1): light attack**, a 3-hit chain (user choice: 3 hits).
- The attack fires when you **release** the button, because **holding LMB will be the heavy attack** (not built yet; a hold currently also gives a light attack).
- Clicking during a swing **buffers** the next hit. It starts when that swing's combo window opens. After the window closes, the chain starts over at hit 1.
- Every attack starts from the Elden Ring low hold (the shoulder carry was removed on 2026-10-14).
- A swing turns toward the locked target, or the way you steer. While locked on it keeps tracking the target during the wind-up (260°/s).
- The body steps in with each cut (the lunge), but never into a target closer than about 2.4 studs in front (Elden Ring stops at the enemy).

## Attack types (2026-10-14)

- **Standing or walking:** the 3-hit light chain below. Walking into an attack stops the body; only the attack's own step moves it. Before, the stop-slide made the character skate with still legs.
- **Sprinting:** `RunAttack`, the running light attack (Elden Ring straight-sword style). The sword swings up from the low trail, over the shoulder, then down diagonally. Its 5-stud lunge keeps your momentum.
  - Numbers: 120 damage, 26 poise damage, 16 stamina, hit window 0.19–0.32 s.
  - Sprinting means WalkSpeed ≥ 21 and moving faster than 15.
- **In the air:** `JumpAttack`. The sword goes over the head, then a vertical chop on the way down, landing in a crouch.
  - Numbers: 135 damage, 30 poise damage, 16 stamina.
  - The clip waits at 0.36 s (the chop) until the feet touch down, for up to 1.6 s of air time.
  - Landing early skips ahead to the chop.
  - The server adds the air time to its hit window.

## Longsword light chain

| Hit | Cut | Damage | Poise dmg | Stamina | Hit window (s) | Combo window (s) | Lunge |
|---|---|---|---|---|---|---|---|
| Light1 | diagonal, right shoulder → lower left, right foot steps in | 110 | 20 | 14 | 0.215–0.34 | 0.32–0.74 | 1.6 |
| Light2 | flat backhand, left → right | 110 | 20 | 14 | 0.155–0.28 | 0.26–0.68 | 1.0 |
| Light3 | overhead diagonal finisher, big right-foot lunge | 150 | 32 | 16 | 0.26–0.40 | – | 2.4 |

Timing follows [[Sword-Animation-Principles|Sword animation principles]]: wind-up, a 3-frame hold, the cut in about 3 frames, a held end pose, then ease back.

## Hit detection (client, `CombatController`)

The hurtboxes are the targets' **real body parts**: every BasePart of a `LockOnTarget` model except the HumanoidRootPart and accessories. So a hit lands exactly where the blade touches the body. While the attack's hit window is open, on every frame:

1. **Sweep:**
   - The blade is sampled at 10 points from the crossguard (0.7) to the tip (3.22) along the Grip part's +Y.
   - The grip's last and current CFrames are interpolated in **3 sub-steps** that follow the arc of the swing.
   - Each point is **sphere-cast** (radius = half the blade width, 0.09) between consecutive sub-steps. Even a very fast cut can't pass through a target between frames.
2. **Blade line:** a ray along the blade, guard to tip.
3. **Blade box:** an overlap test of the blade's box. This catches a blade that is already inside a body; the hit point is the blade point nearest the part, and it only counts if that point is really inside the part.

Each target can be hit **once per swing**. On a hit the swing nearly freezes for 0.07 s (hit-stop). Debug view: set the player attribute `ShowHitboxes = true` to draw the swept paths (green) and hits (red).

## Server checks (`CombatService`, never trusts the client)

- **Attack start (`AttackStart`):**
  - the attack exists in `CombatConfig`;
  - the weapon matches the one held;
  - a chain hit only follows the previous hit inside its combo window (±0.35 s for lag);
  - anything else only starts after the last attack's cancel time;
  - stamina is spent here.
- **Hit report (`Hit`):**
  - the report belongs to the current attack, and the time is inside its hit window (±0.35 s);
  - the target is a living `LockOnTarget`, not the attacker, and not already hit by this swing;
  - the hit point is within 9 studs of the attacker and on the reported part;
  - the target has no i-frames.
- **Then:**
  - **damage** is applied;
  - **poise** drops (dummy poise 50, refills 3 s after the last hit); running out means a stagger instead of a flinch;
  - the target turns to face the attacker and plays `HitFlinch` (stunned 0.35 s) or `HitStagger` (0.8 s);
  - on death it plays `Death` and holds the last pose;
  - all clients get `HitFX`: blood, a flash and the flesh-hit sound.

## Enemy health bar (`EnemyHealthBars`, client)

Elden Ring style (user references: [[Animation-References|Animation references]]):
- a thin red bar with a dark frame and a faint gold edge, floating above the enemy's head;
- **health only**, no stamina or mana;
- it keeps the same size on screen at any distance (up to 140 studs);
- **when it shows:** when you lock on or when the enemy loses health; it fades out 5 s after the last hit unless you're locked on;
- lost health shows as a pale yellow chunk, which waits 0.55 s, then drains over 0.45 s;
- hits within 1.6 s of each other **add up into one damage number** beside the bar (it pops on each hit and fades 2.2 s after the last);
- the bar disappears when the enemy dies, after the last chunk drains.

## Dummies

Dummy1 and Dummy2 stand still; Dummy3 walks a circle. They have 500 health and poise 50, and respawn 3 s after death.

## Tests (2026-10-14, playtest)

- **Chain:** three clicks gave Light1 → Light2 (starts at Light1's combo window, 0.33 s) → Light3. All three hit: 110 + 110 + 150 = 370 damage. The same on a second round. A click after the window closed restarted the chain at Light1.
- **Distance:** started 3.2, 4.5 and 2.6 studs away, every hit of the combo landed and the attacker ended 2.5–2.9 studs from the dummy (the lunge no longer pushes into it).
- **Out of reach:** from 11 studs only the last hit connects, after two lunges brought the attacker to 6 studs. Hits only land within reach.
- **Health bar:** it showed on the locked dummy (fill 56 %, damage number 220); bars on dummies that weren't hit or locked stayed hidden.
- **Stamina:** 14 + 14 + 16 per chain.
- No errors in the output.

## Bug fixes (2026-10-14)

- **Crouch (C) and dodge (Ctrl) stopped working.** The cause: `LocomotionController` loads every clip of the weapon set, and the new attack and hit-reaction clips had no entry in `AnimLibrary.Priority`. Assigning `nil` to `track.Priority` threw an error, which stopped the whole setup before the crouch and dodge handlers were connected. Fix: unknown clips get `Action` priority.
- **Walking or sprinting into an attack** slid the character with frozen legs. Fixed by stopping the slide while an attack holds the body, and by adding the running attack for sprinting.

Tests (playtest):
- crouch on and off;
- backstep 8 studs, 18 stamina;
- walk into an attack: moved 2.0 studs (just the step);
- jump attack: chop at touchdown, 135 damage on Dummy1;
- sprint attack started 7.2 studs from the dummy: 120 damage, ended 2.7 studs away;
- no errors.

## Elden Ring remake (2026-10-14, imported after the user said "make it smoother, then import")

User requests:
- **Attacking from a crouch stands you up.** Done in the game; `CombatController` sets `RequestCrouch = false`.
- **The jump attack keeps the jump's momentum.** Done in the game: the horizontal velocity at the press, plus a small forward push, carries on until touchdown, with gravity untouched. Test: a walking jump attack travelled 10 studs and chopped at touchdown.
- **Remake the animations like Elden Ring.**
  - The user chose: everything in one go, keep 3 hits, a low hold for walking and for jumps and landings, and review the comparisons before import.
  - Built in Blender, **not imported yet**:
    - **Walk:** the sword is held low like the user's photo. It's a `natural` hold: the sword sits in the fist exactly as welded, straight through the grip, with no twist. The aimed version "didn't sit good in the hand". Start/stop blend from and to the shoulder carry.
    - **Jumps and landings:** a low hold (`jumplow`), raised further for heavy landings (`landdeep`) so the blade stays off the floor.
    - **Light 1–3:** Elden Ring 1H R1 timing (wind-up about 0.22 s, cut at 0.34 s) and a deep lunge. The front knee is bent, the back leg is extended with the heel up, and the torso is pitched forward.
    - Hit windows now: L1 0.30–0.44, L2 0.20–0.33. The game's CombatConfig must be updated at import.
- **Bug found while doing this:** `foot_contact(forward, side, ...)` takes *forward first*. Every attack foot I had written passed (side, forward), so the feet crossed and the IK couldn't reach. All attack feet are fixed and the IK miss is now ≈0. Light 2 and light 3 still show 0.13 — tune them before import.
- Comparison sheets (Elden Ring left, ours right):

  ![](../references/media/compare-er-vs-ours-walk.webp)
  ![](../references/media/compare-er-vs-ours-light1.webp)
  ![](../references/media/compare-er-vs-ours-light3.webp)
  ![](../references/media/compare-er-vs-ours-runattack.webp)
  ![](../references/media/compare-er-vs-ours-jumpattack.webp)

## Smoothness pass (2026-10-14)

- **Feet never skate.** `build_attack` runs `_with_steps`. Each attack has a `step` = (start, time, distance) that is the same as the game's `CombatConfig` lunge.
  - While the body lunges, a planted foot is keyed to move back by exactly that amount, keyed densely, so it stays put in the world.
  - The stepping foot swings through an arc.
  - Any foot that would slide on the ground between keys gets a lifted step. When both feet must move (the recoveries), one steps first, then the other.
- **Light 1:** the lunge (1.6 studs) happens in the 0.05 s between the hold and the cut, while the front foot is in the air. Then it plants and the body stops. The back leg is extended, heel up. Recovery is two steps.
- **Light 2:** no lunge; it stays in light 1's stance.
- **Light 3:** the back foot gathers under the body during the wind-up, then a 1.3-stud lunge.
- **Running attack:** strides keyed against its 4.7-stud, 0.3-s lunge.
- **Measured planted-foot slide (Blender):**

  | Clip | Slide, before → now (studs) |
  |---|---|
  | Light1 | 1.3 / 1.7 → 0.47 / 0.34 |
  | Light2 | 0.2 |
  | Light3 | 0.24 / 0.02 |
  | RunAttack | 0.64 / 0.42 (its back stride is slightly out of reach, IK miss 0.29) |
  | JumpAttack | 0.16 |

- **Blends:** attacks fade in over 0.1 s instead of 0.06 s.
- **Jump attack:** the carried momentum stops about 2.4 studs short of an enemy, so you don't fly through it.
- **Game timings now (CombatConfig):**

  | Attack | Hit window | Combo window | Cancel | Step |
  |---|---|---|---|---|
  | Light1 | 0.30–0.44 | 0.42–0.95 | 0.72 | at 0.29, 1.6 / 0.05 s |
  | Light2 | 0.20–0.33 | 0.31–0.85 | 0.60 | none |
  | Light3 | 0.26–0.40 | – | 0.80 | at 0.24, 1.3 / 0.06 s |
  | RunAttack | 0.19–0.32 | – | 0.62 | 4.7 / 0.30 s |

- **Playtest:** the full chain hit three times from 3.5 studs (110 + 110 + 150), and you ended 2.9 studs away. The walking jump attack from 11 and 14 studs hit for 135 and landed about 3 studs away. Crouch → attack stood up. The walk shows the low hold. No errors.

## Weight pass + sprint and running attack remake (2026-10-14 evening)

User asked for:
- slower, weightier timing, so the sword feels heavy and is harder to use;
- a light-attack wind-up and slash that are less fast;
- a remade sprint;
- a running attack that starts from the hip (their 2:49–2:50 screenshots);
- when sprinting while locked on, the running attack goes the way you're running (Elden Ring).

Analysis was done at **1080p / 60 fps** (YouTube quality forced to hd1080 and frames cropped around the character). See [[Elden-Ring-Attack-References|Elden Ring attack references]].

- **Light combo timing** (explicit key times in `soulsanim.ATTACKS`; `tscale` is no longer used):

  | Hit | Wind-up peak | Moving hold | Cut | Hit window | Length | Combo window | Cancel | Stamina |
  |---|---|---|---|---|---|---|---|---|
  | Light1 | 0.34 | 0.45 | 0.45–0.64 | 0.49–0.66 | 1.62 | 0.70–1.30 | 1.0 | 16 |
  | Light2 | 0.24 | 0.34 | 0.34–0.52 | 0.38–0.55 | 1.45 | 0.58–1.15 | 0.9 | 16 |
  | Light3 | 0.32 | 0.44 | 0.44–0.65 | 0.49–0.68 | 1.73 | – | 1.2 | 20 |

  - Elden Ring's R1 for comparison: wind-up 0.2 s, hold 0.15 s, cut 0.1 s, hit at about 0.42 s.
  - Lunges now span exactly the hold → strike keys (L1 at 0.45 for 0.10 s, 1.6 studs; L3 at 0.44 for 0.11 s, 1.3 studs), so the planted foot doesn't slide.
- **Smoother slash:** the blade no longer stops at every key. Its timing is a monotone cubic through the keys (`_key_param`), so it flows through the hit at full speed. It settles only at the `stops` keys: the cocked hold, the end of the cut and the held end pose.
- **Sprint:** the sword hand rides low at the right hip, with the blade forward and down. It's a `natural` hold, so the sword sits straight in the fist, and the arm barely swings. Sprint start and stop blend via the low jump hold, and the sprint landing via the deep-landing hold, so the blade never touches the floor.
- **Running attack**, rebuilt from the 1080p frames:
  - The left foot pushes off, the body drops and twists right, and the sword is drawn back past the right hip, low.
  - Then a rising forehand sweep across the front, ending with the arm stretched forward-left at shoulder height, the right foot in a deep lunge and the left arm thrown back.
  - The body glides 4.5 studs in 0.28 s.
  - Hit window 0.33–0.50, length 1.45 s, cancel 1.0, 120 damage.
- **Lock-on direction:** `RunAttack.keepRunDirection`. CombatController faces the run velocity, and LocomotionController skips lock-on facing while the running attack holds the body.
- **Tests (playtest):**
  - Mashing every 0.25 s chained L1 (hit) → L2 at 0.70 → L3 at 1.28. A new L1 only started at 2.62.
  - Sprinting sideways while locked on and attacking: the body stayed at 0° from the run direction for the whole attack, and the lock held.
  - Running attacks started 6.4, 7.7 and 9.8 studs from a dummy all hit.
  - No errors. No clip puts the blade in the floor or through the body (except the old minor arm grazes at the end of quicksteps and at walk start).
- **Comparisons** (Elden Ring top, ours bottom):

  ![](../references/media/runattack_vs_er.webp)
  ![](../references/media/sprint_vs_er.webp)
  ![](../references/media/light1_vs_er.webp)

- **Pipeline gotcha:** `device_commit_files` reused an old upload when a staging folder name had been used before (`anim_f1`). Always stage into a new, unique folder name, and check the file in Blender before building.

## Elden Ring timing, backhand running attack, new idle (2026-10-14, 19:06 request)

User: "0.55 s is too much, make it like Elden Ring"; the running attack must "start from the right hand going to the left hip, then swing"; smoother animations; an Elden Ring idle; Elden Ring-like sounds.

- **Light combo = Elden Ring R1 timing**:

  | Hit | Key times (s) | Hit window | Length | Combo window | Cancel | Lunge (at, time, studs) |
  |---|---|---|---|---|---|---|
  | L1 | 0, .18, .28, .36, .44, .70, 1.0, 1.3 | .31–.46 | 1.3 | .50–1.05 | .80 | .28, .08, 1.6 |
  | L2 | 0, .14, .22, .30, .38, .62, .92, 1.2 | .25–.40 | 1.2 | .44–.95 | .72 | – |
  | L3 | 0, .22, .32, .41, .50, .78, 1.12, 1.45 | .36–.52 | 1.45 | – | .98 | .32, .09, 1.3 |

  - Stamina is still 16 / 16 / 20.
  - Playtest (clicking every 0.25 s): hits landed at 0.39 s, L2 started at 0.52 s and L3 at 0.97 s.
- **New idle:** the sword is held low in the right hand like Elden Ring. Every attack starts from it and recovers straight back to it; there's no more raising to the shoulder. See [[Weapons-Longsword|Weapons: longsword]].
- **Running attack, backhand:**
  - Out of the sprint, the right hand brings the sword **across the body to the left hip**, with the blade back and past the left hip, clear of the body. A search over arm and blade angles found a pose that doesn't cut through the body.
  - The body drops and winds left, then a **backhand sweep** from the left hip out across the front to the right, ending with the arm stretched out forward-right and the left arm back.
  - Glide 4.5 studs in 0.28 s; hit window .34–.50; length 1.4.
  - Tests: it hit from 6.4 and 7.7 studs. Locked on and sprinting diagonally, it stayed 0° from the run direction.
- **Smoothness:** the blade flows through keys (monotone cubic) and settles only at `stops`. Body keys use Bezier.
- **Sounds:** all licensed Pro Sound Effects (verified creator).
  - Swing: "Sword Swishes 7" (9119750384), an airy metal swish.
  - Hit: two layers played together. The first wet chop of "Knife Slicing Flesh … Chops 1" (9125619589; playback region 0–0.16 s, pitched to 0.85), plus "Sword Hit 4" (9119746751; region 0–0.55 s, quieter) for the metal edge.
  - `makeSound` now accepts a list of layers and a `region`.
  - Elden Ring's own sounds can't be used (they're copyrighted); these were picked from their descriptions to be close.
- Comparisons:

  ![](../references/media/runattack2_vs_er.webp)
  ![](../references/media/idle_vs_er.webp)

## Jump attack remake, landing bug, quickstep sword, own sounds, hit-2 step (2026-10-14, 19:32 request)

- **Jump attack:**
  - In the air the sword is raised behind the right shoulder and **held** (`landHold` 0.22).
  - It's released when falling with the ground (or an enemy) within 3.2 studs, so the **diagonal "/" cut** (high right → low left) finishes as the feet land.
  - Window 0.22–0.44; `maxAirTime` 1.3.
  - Tests: hits from 2, 3, 3.5, 4 and 5 studs standing or walking, and from 8 walking.
- **Freeze bug (landing on an enemy):**
  - *What happened:* landing on a dummy's head set `landed`, then the collision launched the player 25–30 studs up. Back in the air, the clip was paused at the hold again and never resumed, because `landed` was already set. The track stayed paused and the attack never ended.
  - *Fixes:*
    - Once landed, the clip always plays out.
    - A safety net ends any air attack after `maxAirTime + length + 0.5` s.
    - Dropping onto an enemy is a plunge hit.
- **No more standing on or flinging enemies:**
  - New `ServerScriptService.CollisionGroups`: `PlayerCharacters` and `Enemies` (every `LockOnTarget` model) don't collide.
  - `CombatController` keeps the player's root at least 2.6 studs from an enemy's root, pushing only the player, so you can't walk through enemies or land on them. Test: walking into a dummy stopped at 2.15 studs.
  - The dummies also get density 3 and can't fall down or ragdoll.
- **Quickstep sword:** the old schedule flipped from the low idle to a swept-back hold. Now the quicksteps keep the same low grip (`dstep`: forearm lifted a little). Blade above the floor, no body hits.
- **Light 2 steps in 1.2 studs:** the back foot steps through, like Elden Ring's second hit. Combo travel: L1 1.9 → L2 +1.3 → L3 +1.6 studs.
- **Our own sounds:**
  - Made with `SoulslikeAnim/sounds/make_sounds.py` (numpy/scipy synthesis):
    - **Swing:** an airy fwoosh whose band sweeps up to about 3.6 kHz as the blade passes, a low body and a thin metal shing.
    - **Hit:** a crack, a wet tearing slice sweeping down, a meaty thud, a squelch and a faint metal ring.
    - **Heavy hit** (staggers): deeper.
  - Uploaded as audio 102327442236608 / 100226393467909 / 140535036597386; they loaded in a playtest.

## Sound and VFX rebuild (2026-10-15)

The swing and hit sounds, the blade trail, the blood and the impact were all rebuilt. They are now synced to KeyframeMarkers (SwingStart / Impact / SwingEnd) and to confirmed hits. Your own hits play instantly; other players get them from the server once. Full notes: [[Combat-FX|Combat sound and VFX]]. Damage, combos and timing are unchanged.

## Combo v2: leg-driven light chain (2026-10-15)

**User request:** the wind-up used only the arms while the legs stood still. "The force starts with the legs and drives through the body", and there should always be a solid planted leg. Use real-world physics in the Elden Ring / Bloodborne style.

**References:**
- The user's gameplay recording (`unknown_2026.10.15-17.45.mp4`).
- [Biomechanics of a Baseball Swing](https://www.youtube.com/watch?v=1PmQE5blofk) (user link). Its sequence:
  1. The back knee loads.
  2. The back leg pushes down and toward the target.
  3. The momentum shifts forward.
  4. The lower half turns first while the upper half stays coiled.
  5. The upper half catches up with more angular speed.
  6. Follow-through.
- Elden Ring straight-sword R1 at 1080p (24.40–24.82 s).

**The user picked "back-leg drive" (recommended) for Light 1:**
- **Wind-up:** the right foot steps back about 0.5 and the weight sinks onto it (knee bent). Hips coil −30°, shoulders −54° in total.
- **Stride:** the left foot strides and plants solid. The right leg pushes; its heel comes up and it pivots on the toe, dragged 0.8 by the lunge because it can't reach.
- **Hip–shoulder separation:** the hips turn first (−14° at 0.28 s while the shoulders hold −52°). At the hit the hips are at +22° and the shoulders +30°; at the follow-through the shoulders swing past (+54°).
- **Front leg blocks:** it straightens a little after the hit (hips rise 0.05), turning the forward momentum into rotation.
- **Lunge:** now (0.24, 0.12, 1.3), starting as the stride starts. It was (0.28, 0.08, 1.6). `soulsanim.L1_STEP` = `CombatConfig.Light1.step`.

**The feet now chain through the combo:**
- Light 1 ends with the left foot front and the right back.
- Light 2: the weight goes onto the front left leg, and the back right foot (already back) swings through and plants in front at the hit. The left becomes the pushing back leg, on its toe.
- Light 3: the back left foot plants flat and takes the weight, the front right foot is pulled back and gathered (knee up), then it stomps forward into the lunge while the left leg drives, dragged on its toe.
- Each attack recovers with a two-step back to idle.

**Code (`soulsanim.py`):**
- `_with_steps(..., drag=)`: a pushing back foot named in `ATTACKS[...]["drag"]` slides on its toe during the lunge instead of getting a lifted arc (both feet lifting at once read as a hop).
- New helper `_root_at(step, t)`.
- Backup of the old builder: `SoulslikeAnim/soulsanim_before_combo_v2.py`. Old clips: `ServerStorage.Backups.LightCombo_v1`.

**Checks** (`SoulslikeAnim/attack_check.py`):
- The markers are unchanged (the blade timing is the same): L1 0.25 / 0.333 / 0.433, L2 0.20 / 0.283 / 0.383, L3 0.30 / 0.383 / 0.433. The existing swing sounds still line up.
- Peak blade-tip speed rose with the body drive: L1 292→308, L2 189→210 studs/s.
- Feet: IK miss ≤ 0.024 after the fixes (the first try overstretched the braced front leg by 0.15, fixed with a shorter stride). Thigh ≤ 30°/frame, soles ≥ −0.032.
- Planted-foot slip at most 18 studs/s for one frame (L2 lift-off).
- Blade ≥ 0.30 above the floor, 0 samples in the body.

**Game test** (published clips 118272800023251 / 120318940926462 / 103207032448264):
- The full chain on Dummy1 did 110 + 110 + 150.
- All 9 markers fired.
- No errors.

**Comparison:** ![](../references/media/light1-v2_vs_eldenring.webp)

### v2.1 (same day): user feedback "Light 3's legs are basically the same as Light 2's but worse", "feet feel like sliding"

- **Light 3 has new footwork, a step-together-STOMP rhythm:**
  1. **Wind-up:** the back left foot takes a closing step up behind the right foot, and the body rises tall with the sword high.
  2. The right knee lifts, with all the weight on the left leg.
  3. **The hit:** the right foot stomps a long step forward and the body drops into a deep stance, so the chop has the falling body weight behind it.
  4. The left foot stays where it planted. Only its heel lifts, at the same toe point.
  - Lunge 1.3 → 1.0 (`L3_STEP`, `CombatConfig.Light3.step`).
  - The drop was eased (hips −0.58) because the first try put the blade 0.15 under the floor.
- **No more toe drags** (the `drag` option was removed):
  - **L1:** the right foot pushes while it can reach, leaves the floor at the hit (the push is spent), and replants a step further on by the follow-through. The lunge now starts right after the load: (0.18, 0.18, 1.3), so the planted feet don't slide while the body waits.
  - **L2:** the left foot stays exactly where L1 planted it (the heel lifts in place). The right foot first lifts nearly straight up, then swings through; before, it moved forward while the toe was still down.
- **Planted-foot slip peak** (one frame, studs/s):

  | | v2 | v2.1 | v1 |
  |---|---|---|---|
  | L1 | 11.6 | **5.8** | 12.7 |
  | L2 | 17.7 | **8.8** | 8.4 |
  | L3 | 8.4 | **5.0** | 6.5 |

- **Other checks:** IK miss ≤ 0.024, blade ≥ 0.24, markers unchanged.
- **Game:**
  - chain 110 + 110 + 150 on Dummy1, impacts at 0.33 / 1.03 / 1.67 s, no errors;
  - published 97693985922307 / 95970375100434 / 87470535355843;
  - v2 clips in `Backups.LightCombo_v2`.

## Next

- Heavy attack (hold LMB), RMB guard, and a rolling/quickstep attack (Elden Ring: rolling attack = thrust). Their sounds (SwingHeavy, SwingCharged, HitBlock) and hooks already exist; see [[Combat-FX|Combat sound and VFX]].
- Fix the planted-foot slide during lunges.

Related: [[Weapons-Longsword|Weapons: longsword]], [[Lock-On|Lock-on]], [[Quickstep-Dodge|Quickstep dodge]]

## Enemy health bars v2: boss-bar look (2026-10-20)

The user sent a screenshot of a boss-style bar ("HOLLOW KNIGHT", name above, ornate frame) and asked for the overhead enemy bars to look like it, "but not this long".

Changed in `StarterPlayerScripts.EnemyHealthBars`; the behaviour is unchanged (show on hit or lock-on, yellow drain chunk, stacked damage number, fade):
- **Name:** the enemy's name sits above the bar in letter-spaced capitals (Garamond 13, warm white), e.g. "D U M M Y 2". Set a `DisplayName` attribute on the enemy model to override `model.Name`.
- **Frame:** a dark rim (20,17,14) with a thin bronze edge behind the bar.
- **Ornaments:** gold diamond caps with dark centres at both ends, and a small gold diamond on the top edge.
- **Size:** 150 × 8 px (was 118 × 7). A boss bar is about 2× wider.
- **Layout:** the billboard is 44 px tall to fit the name, and the damage number moved right of the end cap.

Backup: `ServerStorage.Backups.EnemyHealthBars_v1` (disabled).

**Tested:** a playtest with the 3 dummies damaged by 37 and then 60 HP. No script errors; the bars build with the name label. Studio's screen capture doesn't draw BillboardGuis, so I checked the look with a 2.2× copy of the bar in a ScreenGui. It matches the reference: spaced name, dark rim, diamond caps, top diamond, red fill with the dark empty part.

### v3, same day: 1:1 with the reference, smaller

User: v2 was "too big" and should look "1 to 1" with the reference. I measured the reference at 4× zoom and rebuilt the visuals:

- **Name:** bold Garamond, 11 px, gold-cream (232,214,168) with a soft dark stroke. The letters are tracked with thin spaces (U+2009), not full spaces.
- **Divider:** two 1 px gold hairlines under the name (each half the bar's width) that fade outwards, with a 3 px outlined diamond in the middle.
- **Frame:** a dark border (26,22,18) with a 1 px bronze stroke (120,100,66).
- **Bar:** the empty part is dark grey (40,39,38) as in the reference, not black. The fill is a red gradient, (172,36,34) at the top to (96,18,14) at the bottom. The yellow drain chunk is unchanged.
- **End caps:** antique-gold diamonds (150,126,84) with a dark edge and a pale centre.
- **Size:** 104 × 5 px bar inside a 108 × 9 frame (v2 was 150 × 8). The billboard is 224 × 36. The damage number is 14 px.

**Checked:** a 2.35× copy (the reference bar's size) sits next to the real 1× bar in a playtest and matches the reference layout. No errors.

Backup of v2: `ServerStorage.Backups.EnemyHealthBars_v2`.

**Distance scaling (2026-10-20):** the user asked for the bar to look smaller when you're far away. Before, it kept the same screen size at any distance. A `UIScale` on the bar's CanvasGroup is now set every frame:
- `scale = clamp(FULL_SIZE_DISTANCE / distance, MIN_SCALE, 1)`, with `FULL_SIZE_DISTANCE = 14` studs and `MIN_SCALE = 0.4`;
- the group is centred (AnchorPoint 0.5) so it shrinks in place.

Tested: dummies 45–47 studs away showed scale 0.40; no errors. Backup before this change: `ServerStorage.Backups.EnemyHealthBars_v3`.


## Heavy attacks (2026-10-20)

- **Input:** hold LMB 0.3 s (`heavyHold`) to start `Heavy1`. Holding during its combo window chains `Heavy2` (`heavyChain`). If the button is still held when the clip reaches `chargeAt` (the `ChargeHold` marker), the clip pauses for up to `charge` = 0.8 s. A pause of `chargeMin` = 0.4 s or more makes the swing charged: ×1.5 damage and poise, the `Charged` swing sound and the `heavy` trail. The lunge waits for the release.
- **Server:** it measures the charge itself, as the delay of SwingFX past `window[1]` (capped at `charge`, 0.1 s tolerance). The hit window and the combo/cancel timing subtract that charge time. Other players get the `"charged"` phase for the sound and trail.
- **Clips** (`soulsanim.heavy1_keys/heavy2_keys`, Elden Ring straight-sword R2 at 1:40):
  - **H1:** crouch with the sword drawn low behind the right hip, then a deep right-foot lunge (1.8 studs) and a horizontal sweep from right to left. Hit at 0.42 s, 1.55 s long.
  - **H2:** a closing step with the sword cocked behind the head, then an overhead chop with a left-foot stomp (1.2 studs). Hit at 0.47 s, 1.65 s long.
- **Numbers:** H1 170 damage / 40 poise / 26 SP; H2 185 / 45 / 28.
- **Checks:** blade never inside the body (audit 0); IK miss 0.013 / 0; worst planted-foot slip 5.7 and 3.7 studs/s for one frame (the heel lifting).
- **Tested** on Dummy1: H1 170; H1→H2 170 + 185; charged H1 255; H1 then charged H2 170 + 277; the light chain still gives 110/110/150. No errors and no refusals.
- **Debug hooks:** `DebugAttack` = `Heavy|x`, `HeavyHold|x`, `Release|x`.
- **Backups:** `ServerStorage.Backups.*_preHeavy`.
- **Note:** Dummy3 can't be reached from the front (attacks at it miss); test on Dummy1 or Dummy2.

### Heavy v2 (2026-10-20, from the user's video)

The user reported four problems: the sword froze mid-charge, the heavies took too long, the sounds were wrong, and holding didn't chain into the second hit.

- **No freeze:** holding at `chargeAt` crossfades into `Heavy1Charged` / `Heavy2Charged`. Each is the same move with a 0.5 s build inserted (`soulsanim._charged`): the body sinks and coils further and keeps moving. Releasing early plays the rest of the build at 3× speed. A build of 0.42 s or more counts as charged (×1.5). The switch happens 2 frames before `chargeAt`, because SwingStart comes right after it.
- **Auto-chain:** while LMB is held, the next heavy starts when the combo window opens, and it charges too. `heavyHold` is now 0.22 s.
- **Shorter clips:**
  - H1 hits at 0.30 s and lasts 1.15 s (cancel at 0.80);
  - H2 hits at 0.40 s and lasts 1.30 s (cancel at 0.90);
  - the H1 → H2 combo window opens at 0.55 s, after the follow-through.
- **Poses** (Elden Ring side and back views, sheet [[heavy_v2_vs_er.webp]]):
  - H1: the sword opens out low on the right, then a deeper lunge with a 46° lean;
  - H2: a crouch and coil with the blade trailing low behind on the left (Running-attack hold), then a rising slash up to the high right with a left-foot stomp.
- **Sounds** (`make_sounds.py --heavy`): per-clip swings, darkened with a deep "whoom" layer (`heavy_color`):
  - Heavy1 108571083218072;
  - Heavy2 74219674136722;
  - Heavy1Charged 75937667041832;
  - Heavy2Charged 138645015071663;
  - ChargeUp 127027864482952 (`Sounds.Charge`, played through `FX.charge`).
- **Tested:**
  - holding through: charged H1 255, then charged H2 277;
  - taps: 170 / 170 + 185;
  - early release: 170, not charged;
  - the light chain is unchanged;
  - no errors in the log.
- **Not published yet:** waiting on the user's OK.

### Heavy v3 (2026-10-20, user brief + sketch sheet: "force through weight transfer and a real push-off")

- **Body mechanics** (`soulsanim.heavy1_keys/heavy2_keys`), 9 keys each:
  1. the rear foot lifts and steps **back**, replanted, never slid;
  2. the load: knees bent deep, weight on the rear leg, hips and shoulders coiled (ChargeHold);
  3. the drive: the rear heel rises while its toe stays put in the world, the front foot is mid-stride, and the hips turn before the shoulders;
  4. the impact: front foot planted, rear leg extended on its toe (62°);
  5. carry-through: the pelvis keeps turning over the planted feet;
  6. the spent rear foot replants closer;
  7. recover.
  - H2 first steps the right foot up as the support, then steps the left back to load, then a rising slash with a right-foot stomp.
- **Timing:** H1 hits at 0.383 s and lasts 1.25 s; H2 hits at 0.417 s and lasts 1.35 s. Lunges are 0.8 studs (H1_STEP / H2_STEP). The charged versions add a 0.5 s build.
- **Checks:** IK miss 0 / 0.035 (v3 first pass was 0.93: a 3-stud stance overstretched the rear leg; fixed with less pelvis travel and a higher toe pitch). Worst foot slip 3.8–5.7 studs/s for one frame. The blade never goes inside the body, except one frame that grazes the left hand in H2.
- **Sounds:**
  - ChargeUp v2 (121659128372725): body rumble 30–110 Hz, grip creaks, dull gear ticks, cloth tension, boot grit at the push-off; spectral centroid 900 Hz, no shimmer;
  - heavy swings v3: Heavy1 70526455232946, Heavy2 123494683848594, Heavy1Charged 74165110464401, Heavy2Charged 120866344527676.
- **Sheet:** [[heavy_v3_vs_er.webp]].
- **Tested:**
  - tap 170;
  - tap, tap 170 + 185;
  - hold through 255 + 277;
  - early release 170;
  - lights 110/110/150;
  - no errors.

### Heavy v4 (2026-10-20: "the sword sits badly in the hand", step back for more force, footsteps, metallic charge)

- **The grip:** the sword used to turn up to 190° in the palm; now at most 64° (H1) and 82° (H2). Two changes did it:
  - `edge_free`: the blade is double-edged, so `aim_grip` takes whichever flat is nearer the hand's own;
  - `solve_wrist`: `_solve_arm` searches the upper-arm twist (−80..80°), wrist flex (−50..50°) and elbow (+0/+20°) per key, so the forearm already points the blade where the key wants it.
- **Legs:** the rear foot steps back 0.75 studs (was 0.4) and the pelvis travels back over it (−0.48), then forward with the push. The root glide is down to 0.5 studs, so the legs carry the body. H2's left foot also steps back to −0.95.
- **Footsteps:** new clip markers StepBack (the rear foot lands) and Plant (the front foot stomps), played through `FX.foot`; Plant also kicks up dust. Sounds: FootStep 131508031094862 (vol 0.7), FootPlant 84799284236918.
- **Charge v3 (metallic, Elden Ring-like):** the blade hums under tension (inharmonic partials at 410 Hz × 1/2.76/5.4/8.93, slow beating), a metal scrape rises, plus the body rumble and grip creak. Id 99273434473422.
- **Swings v4:** Heavy1 119993010768416, Heavy2 97059010634069, Heavy1Charged 94521122008774, Heavy2Charged 127089874398058.
- **Bug fixed:** marker handlers inside `loadWeapon` read a global `current`, because the local is declared later in the script, so the "fading track" guard never worked. They now go through `onSwingEnd` / `onFoot`, which are forward-declared.
- **Tested** (sounds in order):
  - tap, tap: 170 + 185, with step, swing, PLANT for each hit;
  - hold through: 255 + 277, with charge, step, charged swing, PLANT for each;
  - early release: 170;
  - lights unchanged;
  - no errors.
- **Sheet:** [[heavy_v4_vs_er.webp]].

### Heavy v5 (2026-10-20: the sword "awkward / pointing at the floor"; the user chose to stay one-handed)

- **H1:** the step back now raises the sword up and back over the right shoulder, in line with the forearm (aR 80 → 132, like Light1's wind-up). After the push-off it comes over the top in a diagonal arc down through the front and finishes low in front-left. This follows the user's reference sheet, kept one-handed.
- **Grip in the palm:** H1 max 36° (was 64°). H2 max 33° except a 3–4 frame blur at the hit (up to 94°), where the arm interpolates between solved keys. H2's follow-through arm was raised (aR 140/36 → 150/10).
- **Edge-free blend:** `aim_grip` flips each hold's flat to the same side before blending, so a natural-hold key no longer cancels against an aimed key.
- **Swings v5:** Heavy1 121470985227249, Heavy2 94777979621417, Heavy1Charged 105336808482323, Heavy2Charged 120168833603138.
- **Tested:** the same sequences as v4. Sounds in order: step, swing, plant. Damage 170/185, charged 255/277, lights unchanged, no errors.
- **Sheet:** [[heavy_v5_vs_er.webp]].

### Heavy 2 v6 (2026-10-20: "on the second heavy the sword and arm move weirdly")

- **Cause:** the wind-up wrapped the sword arm across the body to the left hip (RunAttack's hold), and between keys the grip twisted up to 94° in the palm.
- **New H2:** the front foot steps back, the weight sinks onto the rear right leg, and the sword is drawn back low on the right (the arm stays on its own side). Then the push-off, the left foot strides in, and a rising diagonal from low right to high left as the body unwinds left. Sheet: [[heavy2_v6.webp]].
- **Per-frame wrist solve** in `build_attack` (`solve_wrist` specs):
  - every frame searches a forearm roll (±30° around the previous frame, up to ±90°) and a wrist flex (±20° around the previous, up to ±50°); a sideways wrist bend (±30°) is tried when the grip is still over 45°;
  - natural (idle / recovery) holds pull the forearm back to its keyed roll.
- **Result:** max grip turn H1 37°, H2 56° (only in the recovery; was 94°). Blade above the floor; nothing inside the body.
- **Swings v6:** Heavy1 122706889307937, Heavy2 131806596458480, Heavy1Charged 128358600124258, Heavy2Charged 75415836991404.
- **Tested:** the same sequences as before. Damage 170/185, charged 255/277, step/swing/plant sounds in order, lights unchanged, no errors.

### Heavy v7 (2026-10-20: the user's Mixamo downloads, analysed in [[Attack-Animation-Study|Attack animation study]] §8)

- **Hip-shoulder whip:** at the impact the shoulders are ahead of the hips by 28° (H1, was 14°) and 30° (H2, was 18°); in the follow-through by 48° (both, was 36°). Mixamo swings 40–70°.
- **Weapon inertia:** the blade overshoots in the follow-through (H1 further left and lower, H2 higher left), then settles back a little in the hold.
- **Weight drag:** H1's pelvis keeps sinking after the hit (−0.88, was −0.76); H2 rises with the slash, then sinks in the hold (−0.56). H2's rear foot steps in closer as the body sinks.
- **Checks:** grip max 42° / 58°; IK miss 0 / 0.024 (an intermediate pass of this version hit 0.145); blade above the floor; nothing inside the body; worst slip one frame.
- **Swings v7:** Heavy1 86764018528006, Heavy2 88205264491523, Heavy1Charged 111849874484917, Heavy2Charged 137096065340181.
- **Tested:** the same sequences as before. Damage 170/185, charged 255/277, sounds in order, lights unchanged, no errors.
- **Sheet:** ![[heavy_v7_vs_mixamo.webp]]

### Heavy v8 (2026-10-20, user: "in Elden Ring the heavy attack stabs; here you just slash unnaturally")

- **The Elden Ring frames at 1080p** ([[er-heavy1-thrust-102s.webp]], [[er-heavy2-over-the-top-106s.webp]]) show ER's 1H R2 #1 is a lunging **thrust**: chambered at the right hip pointing forward (102.40–102.52 s), then a deep lunge with the arm fully out (102.68–103.10 s). #2 is a big arc over the top (106.5 s).
- **H1 = a lunging thrust.** The step back draws the hand to the right hip, blade level and pointing at the enemy (the charge builds here). The rear leg drives, the front foot plants as the arm punches out at chest height, and the sword shoulder turns forward (shoulders 48° left of straight ahead).
  - The arm opens 40° so it still reaches straight at the enemy.
  - New `world_blade=True`: blade directions in the root frame (`WORLD_BLADE` in `_hold_dirs`), so the thrust points at the target whatever the coiled chest is doing.
  - Hand reach at full extension: 3.2 studs in front plus the blade. It hits the dummy from 5 and from 7 studs.
- **H2 = an overhead chop out of the thrust.** The sword rises up and back over the right shoulder (in line with the forearm), drive, then over the top and down through the front with a stomp. The weapon's weight drags the body down after the hit (pelvis −0.86).
- **Charged versions:** the same moves with the 0.5 s build (a deeper chamber or a higher, deeper coil).
- **Checks:** grip max 17–20° (thrust) and 24° (chop); IK miss 0; blade above the floor; nothing inside the body.
- **Sounds:**
  - the thrust swing uses `vmax=110` (a thrust's tip moves about 5× slower than a slash);
  - Heavy1 106323010362126, Heavy2 116753672469946;
  - charged v8 versions are generated (`sounds/SwingHeavy*ChargedA.wav`) but **not uploaded yet**: the Roblox upload was rate-limited, so the config still has v7's charged ids.
- **Tested:** tap, tap 170 + 185; thrust from 7 studs 170; hold through 255 + 277; early release 170; lights unchanged; no errors.
- **Sheet:** ![[heavy_v8_thrust_vs_er.webp]]

### Heavy v9 (2026-10-20, the user's ER back-view screenshots: [[er-heavy-back-user-8.webp]], [[er-heavy-back-user-9.webp]], [[er-heavy-back-user-10.webp]], [[er-heavy-back-user-11.webp]])

- **H1 footwork:** NO step back. "When heavy attacking the player should be stepping in front." The body sinks onto the front (left) leg with the sword chambered at the right hip. The left leg drives (heel up, toe planted) and the **right foot lunges far forward** (root lunge 0.9 studs, the foot planting 1.3 in front) as the arm punches out: a fencing lunge. H1 no longer has a StepBack marker or sound.
- **H2:** "the left foot goes behind, he brings the sword to the left hip, just like our running attack". The left foot steps back behind, the sword is wound up at the left hip, blade trailing back (RunAttack's holds and arm angles). Then the left leg drives, the right foot steps in again (0.6) and a backhand sweep goes from the left hip across to forward-right at shoulder height.
- **Faster second charge:** Heavy2 has `charge = 0.3`, `chargeMin = 0.25` (per attack; the controller and the server read `data.charge or weapon.charge`); Heavy2Charged is 1.55 s (H1C 1.75). H2's timing now matches H1 (hit at 0.40, 1.25 s, cancel 0.88).
- **The charge sound is removed** ("it's bad"): `Sounds.Charge` is commented out.
- **The per-frame wrist search** now also scans the full forearm-roll range when a frame is still over 45°. H2 max 41° (was 96° at the sweep).
- **Checks:** IK miss 0/0; blade above the floor; nothing inside the body.
- **Tested** (local clips): tap, tap 170 + 185; thrust from 7 studs 170; hold through 255 + 277; early release 170; lights unchanged; no charge sound; no errors.
- **PUBLISHED:** Heavy1 98812062803923, Heavy2 88867809862722, Heavy1Charged 82221263194580, Heavy2Charged 86794580647344.
- **Pending:** the v9 swing sounds (`sounds/SwingHeavy*A.wav`); audio uploads are still rate-limited, so the config uses v8's thrust and chop sounds.
- **Sheet:** ![[heavy_v9_vs_er.webp]]

### Heavy v10 (2026-10-20; user screenshots [[heavy2-v9-bug-hand-in-body.webp]], [[heavy2-v9-bug-arm-across.webp]], reference [[runattack-ingame-user-ref.webp]])

- **H1:** a longer lunge, "like the sprint quick attack". Root lunge 1.3 (was 0.9); the right foot plants 1.5 in front; the pelvis goes lower and further forward (−0.88 / −0.92). The thrust reaches the dummy from 8 studs.
- **H2 = RunAttack's crouch and wind-up:** the same pelvis, hips and chest numbers and arm angles; the left leg trails behind. Then the body **rises** (pelvis −0.52 → −0.42), the **left foot steps through in front**, and the backhand sweeps out to forward-right (RunAttack's strike and follow numbers).
  - Searched cock direction: (0.95, −0.20, −0.25). RunAttack's own cock hit the torso in this pose.
  - The left arm swings out to the side (aL out 86–88°) to clear the blade.
- **Hand or blade in the body: fixed.** New `_arm_in_body()` counts right-hand and forearm samples inside the torso or head, plus blade samples (the same 13 as `audit_weapon`) inside any body part. Every wrist and arm search adds 40 per point. Result: 0 hand-in-body frames, 0 blade-in-body samples.
- **Charge a little slower:** weapon charge 0.65 s (chargeMin 0.55); Heavy2 charge 0.4 s (chargeMin 0.33). Charged clips: H1C 1.9 s, H2C 1.65 s.
- **Checks:** grip H1 ≤16° (charged 27°), H2 ≤62°; IK miss 0 / 0.026; blade above the floor.
- **Tested** (local clips): tap, tap 170 + 185; thrust from 8 studs 170; hold through 255 + 277; early release 170; lights unchanged; no errors.
- **PUBLISHED v10:** Heavy1 115210358549951, Heavy2 103011809037082, Heavy1Charged 128809062827183, Heavy2Charged 117812059272293.
- **Swing sounds** (v10 wavs ready): audio uploads still rate-limited.
- **Sheet:** ![[heavy_v10_vs_runattack.webp]]

### Heavy v11 (2026-10-20; user refs [[user-heavy-v11-ref1.webp]], [[user-heavy-v11-ref2.webp]], [[user-heavy-v11-ref3.webp]])
User: "H1: step back way longer, right leg way back when charging, and in front a little longer when swinging. H2: left leg way back, hips + torso rotate more while charging, then the left leg lands well in front of the right."
- **H1:** the right foot lifts and steps back to `H1_BACK_R = -1.30` (was -0.35) in the charge, pelvis shifts back (-0.40) and lower; it then lunges to `front_r = 1.75` (was 1.50); pelvis further forward/lower at impact. StepBack marker 0.24.
- **H2:** the left foot lifts and plants far back at -1.15 (stance ~2.9 studs); hips yaw 44 (was 26), chest 50 (was 36), neck counters -56. Lunge `H2_STEP` 1.4 (was 0.6, CombatConfig Heavy2 step distance 1.4); the left foot lands 1.2 ahead of the right foot (was 0.55). StepBack marker 0.24.
- Checks: grip H1 ≤22°, H2 ≤62°; IK miss 0; arm/blade in body 0; tip ≥0.32.
- Tests (local clips): tap 170+185; thrust from 8 studs 170; hold through 255+245 (dummy hit 500 cap); early release 170; full combo travels 2.7 studs; no script errors.
- Published: Heavy1 74313089323824, Heavy2 77762308069905, Heavy1Charged 93675902703277, Heavy2Charged 77381397636856.
- Sheet: ![[heavy_v11_steps.webp]]

### Heavy v12 (2026-10-20): shorter charge
User: "animation seems good, make the heavy charge a little shorter". `HEAVY_CHARGE` 0.65 → 0.55, `HEAVY2_CHARGE` 0.4 → 0.33; CombatConfig charge 0.55 / chargeMin 0.47, Heavy2 charge 0.33 / chargeMin 0.28. Hold-through: charged H1 hits at 0.94 s, H2 at 1.90 s (255 + 245, dummy capped); tap 170 + 185. Republished Heavy1Charged 73899891112371, Heavy2Charged 96886538849968 (Heavy1/Heavy2 unchanged from v11). Settled range for "feels right": 0.55 / 0.33 s.

### Charged-hit camera shake (2026-10-20)
User: "camera shake when charged hits, little, not too much". `CombatFX` hit shake now takes `info.charged` (set by CombatController `report` from `current.charged`): `Config.FX.shake.charged = 0.3` studs for `chargedTime = 0.22` s (normal heavy 0.14 / 0.13 s, light 0.07). The shake decay uses the active shake's own duration (`shakeTime`). Attacker's camera only.

### Running heavy (2026-10-20)
User: "make a charged heavy attack for sprint, similar to Elden Ring". ER straight sword running R2 (1080p, 202–204 s) = a leaping overhead strike: ![[runheavy_vs_er.webp]]
- `soulsanim.run_heavy_keys` / `RH_STEP = (0.26, 0.20, 3.5)`: out of the sprint the right foot plants (heel), the body brakes into a deep crouch with the sword raised over the right shoulder (ChargeHold 0.26), then a 3.5-stud leap with the sword at the top and an overhead chop landing in a deep crouch (impact 0.46). `RunHeavyCharged` = `_charged_spec(…, 2, HEAVY_CHARGE)` (0.55 s build, ChargeGlint marker).
- Checks: grip ≤23°, IK miss 0, arm/blade in body 0, tip ≥0.28 (the first build put the chop 2 studs into the floor: blade keys raised to z 0.42–0.60).
- CombatConfig `RunHeavy`: damage 180, poise 42, stamina 28, swing "Heavy2" sound, window 0.38–0.56, length 1.4, cancel 0.98, chargeAt 0.26, keepRunDirection, step 3.5 / 0.20 s. CombatController `requestHeavy`: held while sprinting (same test as RunAttack) → RunHeavy.
- Tests: sprint + tap 180 (hit 0.47 s); sprint + hold 270 charged (hit 1.03 s); early release 180; no errors.
- Published RunHeavy 125769526429926, RunHeavyCharged 70607067262744.
- Not done: a slash-VFX arc for RunHeavy in `CombatConfig.FX.Arcs` (VFX session's job); its own swing sound.

### Running heavy v2 (2026-10-20): slide, back-view legs, VFX fix
User: "slip a couple of studs like the sprint quick attack; the sprint-heavy VFX bugs and there's VFX on the ground; legs as similar as possible; use back-camera references, not side". Refs: [[er-runheavy-back-user-19.webp]] … [[er-runheavy-back-user-24.webp]]. Sheet (back view): ![[runheavy_v2_back_vs_er.webp]] In game: ![[runheavy_v2_smear_ingame.webp]]
- **Slide:** CombatConfig `RunHeavy.slide = { speed = 24, time = 0.26 }`. CombatController `startAttack` adds a `SprintSlide` LinearVelocity (plane) whose speed decays linearly from min(run speed, 24) to 0 over 0.26 s, updated each Heartbeat and destroyed when the time is up, the attack changes or the player dies. Measured: 2.9–3.0 studs at sprint speed 24. The hop-lunge `step` (2.6 studs / 0.18 s) follows on release.
- **Feet keyed to the slide:** `soulsanim` specs take `slide=(v0, T)`; `_with_steps` adds the slide to the root travel and keys every frame along the decelerating curve (sparse keys eased away from it: 0.24-stud skate at frame 1). `attack_check.feet` measures slip with it.
- **Animation (ER back view):** no braking - two running strides while the sword rises up the right side, the last stride lands wide and low with the sword over the head, tip back-left (ChargeHold 0.26); a hop off the left leg with the right foot kicked up behind; the right foot lands far forward as the blade comes down diagonally to low left, hips/shoulders turned left, torso less pitched than v1. Markers from the tip speed: SwingStart 0.30, Impact 0.40, Plant 0.44, SwingEnd 0.517; window 0.36–0.54.
- **VFX bug:** `CombatFX.swing` keyed the smear arc by the swing SOUND (`swing = "Heavy2"`), so RunHeavy drew Heavy2's sideways arc over an overhead chop. Now the arc is looked up by `attack.clip` first. Added `Config.FX.Arcs.RunHeavy/RunHeavyCharged` with the new `SoulslikeAnim/arc_fit.py` (plane + circle fit of the tip path; reproduces the stored RunAttack arc). After the attack: 0 FX parts/beams/emitters left.
- Checks: grip ≤45°, IK miss 0.09, arm/blade in body 0, tip ≥0.31; slip 12.9 st/s at the hop's toe pivot (one frame).
- Tests: sprint + tap 180, sprint + hold 270 (charged), no errors. Published RunHeavy 71500056971549, RunHeavyCharged 79231738902454.

### Running heavy v3 (2026-10-20): grounded skid slash
User brief: "stiff, floaty, weightless" — no lifted feet in the wind-up, deep knees, a wide skidding base, heavy LowerTorso/UpperTorso twist away from the target (back towards the camera) with the chest leaning into the momentum, the blade pulled back diagonally behind the right shoulder, a held anticipation, an explosive cut, a low braced follow-through. Sheet: ![[runheavy_v3_back_vs_er.webp]]

| Key (s) | Pelvis [x, fwd, h] | Hips (pelR) | Chest | Sword arm aR | Feet |
|---|---|---|---|---|---|
| 0.10 plant | 0, 0.05, -0.72 | 10, -30, -4 | 10, -24, -4 | 112, 40, 0, 96 | L flat 0.95 fwd / 0.72 out, toes out 22°; R on the ball -0.65 / -0.72 |
| 0.26 cocked (ChargeHold) | 0, 0, -0.95 | 14, -44, -6 | 14, -38, -6 (back to camera, leaning in) | 118, 46, 0, 106 | same, skidding |
| 0.31 tension | 0, 0.04, -0.98 | 16, -48, -6 | 16, -42, -6 | 120, 48, 0, 108 | same |
| 0.355 whip | halfway | | | blade out right | |
| 0.40 impact | 0, 0.15, -0.78 | 18, 24, 0 | 12, 30, 2 | 80, -18, 0, 36 | L 1.05 / R toe -0.80 |
| 0.47 follow | 0.02, 0.24, -1.00 | 26, 34, 2 | 22, 44, 3 | 60, -24, 0, 24 | |
| 0.62 braced (stop) | 0.02, 0.22, -0.92 | 22, 30, 2 | 18, 38, 2 | 56, -6, 0, 18 | both flat |

- **Skid (spec `skid=True`):** the feet ride the root through the slide and the lunge (boots dragging) instead of being pinned and stepping; `build_attack` skips `_with_steps` for it.
- **Lunge:** `RH_STEP = (0.30, 0.07, 2.0)` — an explosive 2-stud skid into the cut. CombatConfig step {0.30, 2.0, 0.07}, window 0.31–0.50.
- **Easing:** anticipation holds 0.26→0.31 (plus the charge); the cut 0.31→0.40 peaks at 74°/frame of blade turn. A first version did the cut in 2–3 frames (100°+/frame): the game's hit sweep (`CFrame:Lerp` between frames) then went the short way round and missed. **Keep the blade under ~75° per frame.**
- **Reach:** the cut first ran at knee height 3.5–6 studs out and missed enemies right in front (gap 2.6). Raised to torso height with the elbow bent: hits from 2.5 to 5 studs.
- Checks: grip ≤54°, IK 0, tip ≥0.27; arm-in-body 1 frame in the recovery.
- Tests (dummies at 5000 HP): sprint tap 180 at gap 2.5 and 5.1; sprint hold 270 at gap 2.6 (twice); no errors. Published RunHeavy 131399806622109, RunHeavyCharged 138100422447343; arcs re-fitted.

### Running heavy v4 (2026-10-21): faster cut, longer dash, no "sitting"
User brief: 2–3 frame swing, bigger dash, fix the squat ("looks like sitting"), right leg back / left leg in front in the charge, blade diagonally behind the right shoulder, torso twist, low friction feet. Sheet: ![[runheavy_v4_back_vs_er.webp]]

| Key (s) | Pelvis height | Hips (pitch, yaw) | Chest (pitch, yaw) | Sword arm | Left foot | Right foot |
|---|---|---|---|---|---|---|
| 0.10 plant | -0.50 (was -0.72) | 18, -30 | 10, -24 | 112, 40, 96 | 1.00 fwd, flat, toes out 18° | -0.85 back, on the ball |
| 0.26 cocked | -0.60 (was -0.95) | 22, -46 | 12, -40 | 118, 46, 106 | same (skid) | same |
| 0.31 tension | -0.62 | 24, -50 | 14, -44 | 120, 48, 108 | | |
| 0.335 whip | halfway | | | | | |
| 0.36 impact | -0.68 | 22, +24 | 12, +30 | 80, -6, 36 | 1.05 | -0.90 toe |
| 0.44 follow / 0.62 braced | -0.76 / -0.72 | 28, +34 | 22, +44 | 60, -8, 24 | | flat |

- Blade cock (-0.78, -0.60, -0.04) in the chest frame: diagonal back past the right shoulder once the chest leans forward.
- Cut: tension 0.31 → impact 0.36 = 3 frames (blade turns 141°, 95°, 44°). Dash `RH_STEP = (0.30, 0.09, 3.6)` (was 2.0 / 0.07); total travel from a sprint ~8 studs.
- **Hit sweep for fast cuts (CombatController):** when the blade turns 60–200° in a frame, the sub-steps rotate it about the attack's swing axis (`Config.FX.Arcs[clip].n`, in the swing's direction) instead of `CFrame:Lerp` (shortest path), with a sub-step every 15°, and also test the solid blade at each sub-step.
- **No robloxstudio MCP this session:** clips imported with the new `SoulslikeAnim/import_rbxmx.luau` (serve the folder with `python -m http.server 8765 --bind 127.0.0.1`, run it through Roblox_Studio execute_luau in Edit). `InsertService:LoadLocalAsset` is not allowed from there. Built in background Blender (`blender-launcher -b`).
- Tests (local clips): sprint tap 180 from 3–8 studs (moves up to 8 studs), sprint hold 270; light combo 110/110/150, heavies 170+185 and 255+277; no script errors. **Misses when already pressed against the target (centre gap 2.5)** — the cut passes 3+ studs out.
- **Published 2026-10-21** (by hand in Studio: Explorer → Save to Roblox; the upload tool was missing). RunHeavy 110822304668848, RunHeavyCharged 74639195012739.

### Jump heavy v1 (2026-10-21)
User brief (back camera): apex coil — hips + chest turned right, blade pulled back behind the right shoulder (flat/diagonal, not overhead), left leg leads, right knee folds back; the core uncoils first into a wide diagonal down across the front-left in 3–4 frames; land in deep knees, left foot in front / right behind, torso over the left thigh, arm low on the left; hold, then recover. ER reference (straight sword jump R2, 1080p 339.7–341.2 s): ![[er-jump-heavy-339s.webp]] Sheet: ![[jumpheavy_v1_vs_er.webp]]

| Key (s) | Pose | Hips (pitch, yaw) | Chest (pitch, yaw) | Sword arm | Legs |
|---|---|---|---|---|---|
| 0.12 | apex coil | 8, -22 | 2, -40 | 112, 52, 0, 100; blade (-0.82, -0.50, 0.20) | L leads (fwd 0.55, up 0.70), R folded back (fwd -0.55, up 0.95, 70° pitch) |
| 0.24 | held (landHold) | 10, -26 | 2, -44 | 116, 54, 0, 104 | same |
| 0.27 | release (core first) | 16, +8 | 10, 0 | 100, 20, 0, 40; blade out right | legs reaching down |
| 0.30 | the cut across the front | | | blade (0.25, 1, 0.20) | |
| 0.34 | landing impact | 24, +22; pelvis -0.90 | 22, +30 | 70, -10, 0, 14; blade low left | L flat 0.70 fwd, R toe -0.70 |
| 0.42 / 0.70 | follow / heavy hold | 28, +28; pelvis -1.02 / -0.96 | 26, +38 | 56, -14 → 54, -6 | |
| 1.00 / 1.30 | up / rest | | | | |

- Release 0.24 → 0.30 = 4 frames; blade turn ≤84°/frame (the arc-aware hit sweep handles it). Markers SwingStart 0.25 (after landHold), Impact 0.30, Plant 0.34, SwingEnd 0.40; window 0.25–0.42.
- CombatConfig `JumpHeavy`: damage 175, poise 42, stamina 26, swing sound "Heavy2", length 1.3, cancel 0.9, landHold 0.24, air, maxAirTime 1.3; `FX.Arcs.JumpHeavy` fitted (arc_fit). CombatController `requestHeavy`: held in the air → JumpHeavy (was nothing). Not chargeable (ER's isn't).
- Checks: grip ≤49°, IK 0, tip ≥0.12, arm-in-body 1 frame (recovery).
- Tests (local clip, dummies 9000 HP): standing jump + hold 175 (×2), walking jump + hold 175; jump light still 135; no errors.
- **Published 2026-10-21** (by hand in Studio: Explorer → Save to Roblox; the upload tool was missing). JumpHeavy 75272903452623.

### Parry + guard v1 (2026-10-21, RMB)
User brief: RMB tap = parry (startup / active / recovery), hold = guard (50% chip, no posture), clean state transitions, anti-spam, server sync. Answers: Sekiro deflect only (no stagger/riposte), sword deflect animation, an attacking test dummy, guard costs stamina. Research + numbers: [[Parry-and-Guard|Parry and guard]]. Sheet: ![[parry_guard_v1_vs_sekiro.webp]]
- **Config:** `CombatConfig.Defense` (startup 2 frames, active 0.20 s, spam −0.05/press in 0.5 s floor 0.067, recovery 0.30, holdToGuard 0.18, guard 50% + 14 SP, break stun 0.9, guard walk 8, arc ±100°, latency 0.12).
- **Server:** `ServerScriptService.DefenseService` (ModuleScript: Press/Release from `SoulsCombat.Defend`, `Resolve(player, raw, attackerRoot)` → parry/guard/break/hit/iframes, `Apply` = resolve + `Stats.Damage` + `SoulsCombat.Defended` to all clients). StatsService: `SetGuarding` (slow walk, no sprint). CombatService refuses attacks while `Blocking`.
- **Client:** `StarterPlayerScripts.DefenseController` (RMB / L1; Parry snap → Guard loop after 0.18 s; release; whiff lock `DefendLockUntil`; Defended → ParryHit / GuardHit / HitStagger / HitFlinch + FX.hit block sparks; Studio hook `DebugDefend`). CombatController: no attacks while guarding or in the whiff lock.
- **Animations (soulsanim `DEFENSE`):** Parry 0.55 s (blade up, tilted left, in front, 3 frames), ParryHit 0.55 s, Guard 1.6 s loop upper-body only (blade across the chest, a slow breath), GuardHit 0.35 s upper-body. `build_attack` now honours spec `loop` / `upper_only`. Grip ≤37°, IK 0, no clipping.
- **Sparring dummy:** `ServerScriptService.SparringDummy` clones Dummy1 12 studs to the side with a longsword; every 2.6 s it swings Light 1 at 0.8× at the nearest player within 8 studs (wind-up sound → hit 0.43 s later), 30 damage through `Defense.Apply`; a deflected swing bounces back. Attributes Enabled / Damage / Every. Bug found: the Impact marker fired twice per swing → one hit per swing guard.
- **Tests:** no defense = hit 30; tap 0.12 s and 0.05 s before the hit = parry (0 dmg); tap 0.4 s early = hit; 5 spam taps then a timed tap = still parry (window 0.067 + latency allowance); hold = guard (chip 15, SP −14, walk 8); low SP = break; from behind = hit; no attacks while guarding or right after a tap; normal attacks 110 after; no errors.
- **v2 animations (2026-10-21, user screenshots):** (1) holding RMB passed through the overhead deflect pose before the guard -> the deflect is now low (hand at the right chest, blade an up-left diagonal in front of the face, `PARRY_BLADE` (0.62, 0.38, 0.68)), so the hold slides straight up into the guard (in game the hand rises monotonically to the guard height, no overshoot); the edge always faces forward (`_edge_fwd`), no roll flip. (2) the parry snapped in 3 frames -> startup: rest -> load at 0.07 s (elbow tucks, torso turns a little right, blade rises low in front) -> deflect at 0.15 s (eased in, a `stop`) -> settle 0.30 -> recover 0.62. Server window unchanged (opens at press, so the deflect pose sits inside it). Controller blends: Parry 0.05, Guard 0.2. Sheet: ![[parry_guard_v2_vs_sekiro.webp]]. Backup `soulsanim_before_parry2.py`.
- **Published 2026-10-21** (by hand in Studio: Explorer → Save to Roblox; the upload tool was missing). Parry 73051165239960, ParryHit 113651218326820, Guard 86436046519538, GuardHit 112718512487734 (v2 animations). Checked: each id loads with its clip's length.
- **v1.1 (2026-10-21, user: "spamming RMB still parries, I don't want that"):** the spam floor (0.067 s, plus the 0.12 s latency allowance) still caught hits when mashing. Now `spamPenalty = 0.1` over `spamWindow = 0.6` and no floor: the 2nd press in 0.6 s gets a 0.1 s window, the 3rd+ gets none (it only guards). Tests: timed tap = parry; mashing every 0.1 s through the hit = guard (never parry); 3 mashes then a timed tap = hit; a deliberate 2nd press 0.35 s later, timed = parry; fresh timed tap after = parry.
