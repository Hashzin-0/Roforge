# Heavy attack references (2026-10-20)

This page collects everything the heavy attacks (`Heavy1`/`Heavy2` and their charged versions) were built from. The build history is in [[Combat|Combat]] under "Heavy".

## Elden Ring, straight sword video (1WO0ynl4EpI, 1080p/60)

**Correction (2026-10-20, user):** H1 is a **lunging thrust** (stab), not a sweep. Close-ups: [[er-heavy1-thrust-102s.webp]] (chambered at the hip at 102.40–102.52 s, the arm fully extended at 102.68–103.10 s) and [[er-heavy2-over-the-top-106s.webp]].

Chapters: Heavy attack (2-hit) at 1:40, charge attack (2-hit) at 2:10; two-handed heavy at 10:48, charged at 11:20; running heavy at 3:20; jump heavy at 5:38.

- **H1, side view** (102.1–103.8 s): from the low hold, the body crouches with the sword low on the right. Then a deep lunge with the back leg stretched and a sweep across. The hit is at about 102.65 s, about 0.5 s after the press. Recovered at about 103.8 s.
- **H1, back view** (116.86–117.34 s): the sword opens out low to the RIGHT side, not straight back. Deep lunge at the hit (117.22 s).
- **H2, side view** (105.9–106.6 s): the body turns, crouches and coils with the blade trailing low behind. Then a big rising arc over the top (trail visible at 106.5 s) with a stomp that kicks up sparks. The hit is about 0.65 s after the start.
- **H2, back view** (120.45–121.35 s): crouch and coil, then the swing at 121.20 s.
- **Charged H1** (131.75–133.4 s): the same move with a longer, deeper crouch (about +0.4 s), then the lunge.
- **Charged H2** (136.0–137.9 s): a crouched coil of about 1 s, then the rising slash.

Frame grabs: [[heavy_vs_er.webp]] (v1); [[heavy_v2_vs_er.webp]], [[heavy_v3_vs_er.webp]], [[heavy_v4_vs_er.webp]], [[heavy_v5_vs_er.webp]] (Elden Ring rows against ours from the side, front and back); [[heavy2_v6.webp]] (the current H2).

## The user's references

- [[heavy-ref-sketch-poses.webp]]: a sketch sheet of exaggerated heavy-weapon poses (deep lunges, a crouched wind-up, the knee lifted overhead). Use it for commitment and lower-body force.
- [[heavy-ref-sheet-v1.webp]]: a back-view breakdown (idle → wind-up → release → impact → recovery), charge-sound shape, foot movement and VFX principles.
- [[heavy-ref-sheet-v2-onehanded.webp]]: the step back during the charge and the step in during the attack, the sword raised up and back for the wind-up, then a diagonal down. It shows a two-handed grip, but the user chose to **stay one-handed** (2026-10-20).
- The user's key rule: *"the feet should create the impression of force through weight transfer and a real push-off, not just move backward for appearance."*

## Bugs the user screenshotted (what to avoid)

- [[heavy-bug-blade-at-floor.webp]]: a low drawn-back wind-up with the blade pointing straight at the floor.
- [[heavy-bug-blade-sideways.webp]]: the blade sticking out sideways from a twisted wrist.
- [[heavy2-bug-arm-across.webp]]: the sword arm wrapped across the body to the left hip.

All three came from the grip turning in the palm (up to 190°). They're fixed by `solve_wrist` and `edge_free` in soulsanim. Rule: keep the Grip bone's rotation under about 60°.

## Other games

[[Attack-Animation-Study|Attack animation study]]: an axe combo, video reference, Ghost of Tsushima, Roblox Skinner and Deepwoken heavies, mocap, Mixamo.

## Sounds the heavies use

These are our own synthesized sounds (`sounds/make_sounds.py`); none come from soundsnap. The ids are in `CombatConfig.Sounds` (Heavy*, Charge, Feet).

## Gallery

Current Heavy 2 (v6), side and back: ![[heavy2_v6.webp]]
Elden Ring vs ours, v5 (side, front, back, charged): ![[heavy_v5_vs_er.webp]]
The user's sketch poses: ![[heavy-ref-sketch-poses.webp]]
The user's reference sheet (one-handed version chosen): ![[heavy-ref-sheet-v2-onehanded.webp]]
