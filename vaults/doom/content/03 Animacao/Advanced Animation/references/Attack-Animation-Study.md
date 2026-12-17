# Attack animation study: how other games and animators do it (2026-10-20)

The user sent 6 videos and Mixamo to learn from. The frames were grabbed at 1080p where available. **Read this before building or changing any attack**, together with [[Sword-Animation-Principles|Sword animation principles]] and [[Heavy-Attack-References|Heavy attack references]].

## 1. Heavy Axe Swing: combo (Richard Oud, iAnimate demo; rig by Kiel Figgins)
https://www.youtube.com/watch?v=V3y59lpob34 · 8 s · ![[study-heavy-axe-combo.webp]]

A 3-hit combo, taught as "weight, timing and spacing while still pushing the poses".
- **Hit 1, horizontal:** a wide, low stance; the axe trails behind the hands and the body leads.
- **Hit 2, overhead slam (4.0–5.6 s):** the axe is lifted high and the body crouches under it. The slam buries the head in the ground and **stays there**. The weapon's weight pulls the shoulders down after the hit, and the body is dragged forward and down.
- **Hit 3:** the axe is levered out of the ground into a rising swing, back to a shoulder carry.
- **Lessons:**
  - Weight comes from the **contrast**: a slow, big anticipation, a very fast cut (2–3 frames), then a **long, heavy settle**.
  - The weapon overshoots and pulls the body with it.
  - Recovery is slow and costs effort (lifting the weapon back up).
  - Push the poses: the silhouette is readable at every key.

## 2. Heavy sword attack with live-action reference (jonnymation, Maya)
https://www.youtube.com/watch?v=gRhzl6qBKiw · 11 s · ![[study-heavy-sword-videoref.webp]]

The animator filmed themselves doing the move (inset, top-left) and matched the animation to it.
- **Wind-up:** a slow lift with the sword raised up and back over the right shoulder; the torso twists away and the weight goes onto the back leg.
- **Cut:** a very fast diagonal down with a step in (blurred over about 2 frames).
- **After the cut:** the torso hunches over the follow-through, low left. The sword's momentum then carries it back up into a return swing, and it recovers to the shoulder rest.
- **Lessons:**
  - Use **real reference** (the user can film themselves, or use mocap and Mixamo; see below).
  - Momentum carries one swing into the next: the follow-through becomes the next wind-up.
  - The body hunches over a heavy follow-through instead of staying upright.

## 3. Ghost of Tsushima Legends: water stance heavy combo (katana)
https://www.youtube.com/watch?v=yB076WJpkds · 9 s · ![[study-ghost-of-tsushima-heavy.webp]]

The combo: heavy, heavy, heavy, light, a held charged light, then a special.
- The heavies **flow**: each slash ends exactly in the next one's wind-up. There are spins, with full-body rotation and the blade trailing behind.
- Low crouched stances (5.6 s); a step with every slash.
- Big white **arc trails** sell the speed of each cut.
- **Lessons:**
  - In a chain, design the end pose of hit N **as** the anticipation of hit N+1 (our H1 → H2 already does this).
  - A spin is a valid way to wind up a heavy; the blade trails the hips.
  - Trails do a lot of the work at speed.

## 4. Skinner heavy attack (Roblox, blocky rig, a giant flesh-blade arm)
https://www.youtube.com/watch?v=zlufeE0hVtU · 8 s · ![[study-roblox-skinner-heavy.webp]]

- A Roblox heavy on a blocky rig: big **torso twist**, the arm thrust straight out, quick snaps between held poses, legs nearly static.
- **Lessons for our Roblox R15 blocks:**
  - Limbs are rigid boxes, so rotation of the torso and pelvis carries most of the readable motion. **Exaggerate the hip and chest yaw** compared with a realistic rig.
  - **Hold** strong poses so they read.
  - Keep silhouettes clear from the default third-person camera, which is behind and above.

## 5. Deepwoken-type combat system: heavy attacks (Roblox Studio showcase)
https://www.youtube.com/watch?v=BTZ3uCExi1k · 171 s · ![[study-deepwoken-heavy.webp]]

Heavies across many weapons (greatswords, fists, spears and more).
- **Telegraph:** at the start of a heavy wind-up the character flashes or glows **red** (85.6–87.8 s), so players can read "heavy / unblockable, dodge or parry this".
- **Swing:** a big white crescent **slash mesh** (smear), a short hold at the top of the wind-up, camera shake on the hit.
- **Lessons:**
  - Roblox players expect a **readable telegraph** for heavies. Recommended for us: a subtle dark-red rim or glint on the blade at the ChargeHold, not neon.
  - Smear meshes and trails make blocky swings feel fast and heavy.

## 6. T.C. sword animation free pack (MoCap Online, motion capture)
https://www.youtube.com/watch?v=dIg4gYjR0BY · 52 s · ![[study-mocap-sword-combo.webp]]

Real motion-captured one-handed sword moves.
- **Guard:** the elbow is bent and the blade angled up and forward.
- **Cuts:** small, economical moves driven by the hips, with short shuffle steps. The free hand counterbalances.
- **The wrist:** it keeps the blade **in line with the forearm**; the wrist cocks to change the angle, it never spins the sword.
- **Lesson:** this is the ground truth for our "the sword sits badly in the hand" rule: the grip deviation stays small in real motion.

## 7. Mixamo: "sword attack" (29 results, free; download needs an Adobe login)
https://www.mixamo.com/#/?page=1&query=sword+attack&type=Motion%2CMotionPack · ![[study-mixamo-sword-attacks.webp]]

The thumbnails were decoded frame by frame (8 frames per motion):

| Motion (Mixamo id) | What it shows |
|---|---|
| One Hand Sword Combo (128120901, 45 fr) | slashes with small steps; upright torso; the wrist cocks the blade back over the shoulder between cuts |
| Stable Sword Outward / Inward Slash (104990902 / 104990901) | feet planted; the inward slash loads the arm across the chest, the outward slash loads it on the sword side |
| Sword And Shield Slash (122800901) | a big step in, the sword raised high, a diagonal down, the body **drops into a deep crouch** at the end |
| Sword And Shield Attack (122960901) | a leaping overhead strike: raised high, airborne, lands in a deep crouch with the blade forward and low |
| Great Sword Attack / Slash (122640901 / 122350901) | two-handed, wide stance, slow lift and fast cut |
| Two Hand Sword Combo (128140901) | flowing two-handed chain |

Other results: Great Sword High Spin, Jump and Slide attacks; Great Sword and Sword & Shield packs (Pro / Lite).

**How to use Mixamo for us:** the user can log in and download a motion as FBX (In Place, 60 fps). Blender can import it, retarget it to our R15 rig, and use it as **timing and pose reference** (not raw: Mixamo bodies aren't blocky, and the weapons differ). Good picks:
- for a light combo: One Hand Sword Combo;
- for a heavy finisher: Sword And Shield Slash and Sword And Shield Attack;
- for a jump heavy: Great Sword Jump Attack.

## Distilled rules (apply these to every new attack)

1. **Spacing contrast = weight.** Slow anticipation (the longest part), a hold of 2–4 frames, a cut of 2–4 frames, then a **heavy settle** that's longer than the cut. Heavier weapons settle longer.
2. **The weapon has inertia.** It overshoots past the target and **pulls the body** (the shoulders drop, the torso hunches, a foot may step to catch the weight), then is levered back up.
3. **The legs start it, the hips lead, the sword arrives last.** This is already in our heavies (step back, push-off).
4. **Chains:** the end pose of each hit is the next hit's wind-up. A spin is a valid heavy wind-up.
5. **Wrist:** the blade stays in line with the forearm; change the angle with the wrist cock and the forearm roll (our `solve_wrist`).
6. **Blocky rig:** exaggerate the hip and chest yaw and hold readable poses. Check from the default camera, which is behind and above.
7. **Readability in Roblox:** a short telegraph on heavies (dark-red glint at the ChargeHold), a smear or trail on the cut, camera shake and hit-stop on impact.
8. **Use real reference:** Elden Ring frames, Mixamo or mocap for timing; the user can film themselves for specific moves.

## Ideas for our game (not built yet; ask the user first)

- A heavy telegraph glint (dark red, subtle) at ChargeHold.
- A **settle-drag** on H2's follow-through: the sword's weight pulls the shoulders down for 3–4 frames.
- A spin variant for the charged H2.
- Retarget Mixamo "Sword And Shield Slash" as a heavy reference for a future finisher.

Related: [[Heavy-Attack-References|Heavy attack references]], [[Sword-Animation-Principles|Sword animation principles]], [[Animation-References|Animation references]], [[Elden-Ring-Attack-References|Elden Ring attack references]], [[Combat|Combat]]

## 8. The user's Mixamo downloads, measured (2026-10-20)

Files: `Documents\mixamo\` (6 single FBX files plus the Pro Sword and Shield Pack zip; the attack clips are extracted to `mixamo\pack\`). They have no skin, 30 fps.

Analyser: `SoulslikeAnim\mixamo_study.py`. Run it in background Blender:
`blender-launcher -b --python mixamo_study.py -- <out> <fbx...>`. It measures timing from the right-hand speed, foot steps and lifts, the pelvis drop and travel, hip and shoulder yaw, and the wrist bend, and renders a box-mannequin sheet. All 16 results are in `SoulslikeAnim\mixamo_study_all.json`.

Sheet: ![[study-mixamo-downloads.webp]]

| Clip | cut → impact | settle after | pelvis drop (stature) | shoulders vs hips, cock → impact | front-foot step |
|---|---|---|---|---|---|
| Standing Melee Attack Downward | 0.50 → 0.83 s | 0.24 s | ~0 | +20 → +35° | none (planted) |
| Standing Melee Attack Horizontal | 0.70 → 0.97 s | 0.20 s | −0.06 | −19 → +48° | small steps |
| Standing Melee Attack Backhand | 0.77 → 1.03 s | 1.5 s | ~0 | −22 → +22° | right foot 1.1 stature, lands 0.2 s **after** the impact |
| S&S attack (3), a lunge | 0.50 → 0.77 s | 0.8 s | −0.17 at the impact, −0.22 min | +34 → +11° | both feet step ~1.8 |
| S&S attack, a leap | 0.37 → 1.17 s | | −0.44 (crouched landing) | | 2.3 stature leap |
| S&S slash (4), a spin | 1.07 → 1.30 s | | −0.32 (ends in a crouch) | +48 → +32° | spin, 349° hip yaw |
| S&S slash (5) | 0.40 → 0.60 s | 0.6 s | | +3 → +58° | |

Measured lessons:
- **Shoulders swing 40–70° past the hips** between the cock and the impact. The hips lead, the shoulders whip through.
- **Heavy hits lower the pelvis:** 0.17–0.32 of stature at or after the impact, and a leap lands 0.44 low. Our R15 is about 5 studs tall, so a drop of 0.15–0.25 stature is 0.75–1.25 studs below idle.
- **The front foot lands at the impact or up to 0.2 s after it** (Backhand). The step carries the hit through rather than arriving first.
- **Wrist bend at impact is 14–58°.** Our grip limit of about 60° matches real motion.
- **The cut (speed above 25% of peak up to the impact) takes 0.13–0.33 s.** Ours is 0.12–0.14 s, in line with Elden Ring's fast cuts.

Applied to our heavies (v7): see [[Combat|Combat]] "Heavy v7"; comparison sheet ![[heavy_v7_vs_mixamo.webp]]
