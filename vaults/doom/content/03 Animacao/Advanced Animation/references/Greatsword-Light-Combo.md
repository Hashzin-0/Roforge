---
tags: [greatsword, attack, animation, batch-2, elden-ring-reference]
status: Light1 v6 (2026-10-23) in Studio from local clips; L2/L3 still v5; not published
date: 2026-10-22
weapon: Greatsword
clips: [Greatsword_Light1, Greatsword_Light2, Greatsword_Light3]
related: ["[[Greatsword-References]]", "[[Sword-Animation-Principles]]", "[[Combat]]", "[[Elden-Ring-Attack-References]]"]
---

# Greatsword light combo (batch 2)

## Light 1 v6 (2026-10-23): the user's photo brief (long wind-up, wide legs, step-through, the ground stops the sword)

**The user's spec** (16 photos):
1. The left fist lower on the grip (the fists overlapped).
2. A much longer wind-up, like ER.
3. Centre of gravity low, legs far apart like the longsword's Heavy 1 but wider; the whole clip 2× the longsword Light 1 (1.3 → **2.6 s**).
4. During the wind-up the legs go wide and **turn right** (photos 5, 7–9). The charge ends with the blade trailing low behind on the right (photo 10). Then the swing goes around to the left (photo 11); the right foot steps through in front (photos 12–13); hips, ankles and hands all travel left with the sword (momentum); and it **stops when the sword hits the ground** (photo 14): the ground stops it, not the player.
5. Photo 15 (ours): the body rotation is too small. **≥30°**, also at the start of the charge.

**ER timing** (colossal video 10:45.9–10:46.6, the move in photos 10–14; 1080p):

| Phase | Time | Length |
|---|---|---|
| Blade low behind on the right (charge end) | 645.90–646.02 | |
| Lifts and swings out | 646.08–646.14 | |
| Flat sweep around at chest height, right foot stepping in | 646.20–646.38 | |
| Down front-left into the ground (dust) | 646.44–646.56 | |
| **Power phase** | | **~0.5 s** |
| **Wind-up** before it (blade dragged back from the previous strike to the charge end) | 645.2–645.9 | **~0.7 s** |

**Built** (`gs_light1_keys` v6; keys in seconds)

| Key (s) | Phase | Body | Blade |
|---|---|---|---|
| 0.12 | grab | | |
| 0.45 | lower | feet step wide and turn right: left +0.25 out, yaw −30; right +0.4 out, 0.95 back, yaw −55; pelvis −0.70 | blade back-right, horizontal |
| 0.95 | charge | pelvis −0.92; hips −38 yaw, chest −32 → **shoulders 70° right** | blade trailing low behind on the right |
| 1.08 | hold (stop) | the hips lead | |
| 1.22 | rise | | out right |
| 1.35 | sweep | right foot in the air, stepping through | flat, out wide on the right |
| 1.45 | front | right heel lands in front; body moving left: pelvis +0.18 | flat at chest height, front-left |
| 1.53 | ground | | |
| 1.58 | bite (stop) | | a 3-frame stop: the ground stops it |
| 2.0 | settle | pelvis −0.94…−0.98; hips +30–32, chest +18–20 | |
| 2.25 / 2.45 / 2.6 | recovery to the shoulder | | |

- Lunge 0.8 studs over 1.25–1.50.
- `TWO_HAND` = **−1.05** (= `greatsword.LEFT_HAND`; the fists touch, no overlap). −1.2 left the left fist off the grip in the low-left poses (arm reach).
- CombatConfig L1: window 1.30–1.56, length 2.6, cancel 2.0, combo 1.65–2.3, step at 1.25 / 0.8 / 0.25. L2 now starts from L1's settle (`l1[10]`).
- **Checks:**
  - Hilt clear through the wind-up and swing; ≤1 (left fist touching) in the low hold; ~5–7 for ~8 frames in the recovery.
  - Blade inside the body: 18 samples in the **right upper arm at frames 10–18** (the grab, coming off the shoulder): still to fix.
  - Left fist off the grip (>0.1) in the low hold after the hit (frames ~86–131).
  - Tip speed peak 182 studs/s at 1.42 s.
- **Playtest:** L1 2.60 s; L2 chains at 1.9 s; the body moved 1.31 studs; no errors.
- Sheet: ![[greatsword_light1_v6_vs_er.webp]]
- **Open:**
  - The sweep frame (1.35 s) hides the blade toward the camera from the back.
  - L2/L3 were not rebuilt for the slower, wider L1.


## v5 (2026-10-23): hilt clearance, hands held out, counter-balance

User feedback:
- a screenshot of our v4 with the **hilt through the head**;
- 6 ER screenshots (fists held out from the body, low on the right hip in the low poses);
- momentum videos (principles in [[Momentum-and-Weight|Momentum and weight]]);
- the "rigid two-handed frame / zero clipping / core-driven torque" brief.

**Diagnosis** (measured, `bg_dbg5` / `bg_probe7`)

- v4 had hilt / left-arm points inside the body almost everywhere:
  - 7 per frame in the low poses;
  - up to 18 in the recoveries.
- The old checks missed it: they only tested the blade (from 0.75 studs up) and the right forearm.
- Causes:
  1. the hilt is 2 studs behind the right fist, so a blade aimed at the body puts the pommel in it;
  2. the left elbow pole pointed back, driving the left forearm through the chest;
  3. the deep forward bend + 60° twist in the low poses put the chest where the hilt goes.

**Fixes** (`soulsanim.py`)

- `_hilt_in_body(arm, margin)`: samples the hilt (pommel to guard) plus the left fist / forearm against the torso and head. The two-handed grip solver (`_solve_th_grips`) minimises it:
  - hilt weight 2;
  - left arm ×0.25, since touching the belly is fine.
- The grip solver also turns the blade ±15/30° about the vertical when that clears the pommel (cost 0.05/°). Results go in `S.SOLVED`.
- `TH_POLES["L"]` = (0.7, 0.9, −0.9), forward and down (`TH_VER` 3).
- Low poses (L1 follow/settle, L2 drag/settle): blade world (0.78, 0.45, −0.42), fists in front of the chest (−0.5, 1.3, 3.8). The body is less twisted and bent; the depth comes from the knees:
  - pelvis (0.16, 0.06, −0.88);
  - hips [12, 24, 4], chest [6, 14, −12].
  - This is the counter-lean: the hips stay back.
- `GS_LIFT` (the recovery): blade raised out to the right front, left fist released earlier (`two` 0.3).
- Wind-up grips moved out to the right of the head: L1 load (−1.3, 0.75, 4.45); L2 high-right (−1.3, 0.8, 4.4).

**Results** (`hilt_in_body` at margin 1.0, per frame)

| Clip | Swings | Low holds | Recovery |
|---|---|---|---|
| L1 | 0 | ≤1 (left fist touching) | ≤7 for ~8 frames (the blade swinging up past the belly) |
| L2 | 0–2 | ≤1 | same as L1 |
| L3 | 0–3 | planted hold ≤3 | |

- **Fists on the grip:** ≤0.1 through the cuts. Misses appear only in L1/L2 during the 6 frames after the hit, in L3's gather (cost 10.6), and in the recoveries (the left fist is letting go).
- **Blade in the body:** 0 on all three.
- **Lowest blade point:** 0.11 / −0.16 / −1.58 (the planted L3 tip).
- **Playtest:** L1 1.22 s, then L2 at 0.52 s (1.40 s), then L3 at 1.12 s (2.07 s). No errors.
- Sheet: ![[greatsword_light_combo_v5_vs_er.webp]]

**Joint data, v5** (degrees [pitch, yaw, roll]; yaw + = left; pelvis offset studs [left, forward, up]; grip = right-fist point in chest space at idle [left, forward, up]; blade = direction, *w* = world frame)

| Clip | Key (s) | Pelvis | Hips | UpperTorso | Grip | Blade |
|---|---|---|---|---|---|---|
| L1 | 0.07 grab | −0.04, −0.06, −0.32 | 5, −14, −3 | 6, −10, −6 | −0.8, 0.8, 3.9 | −0.35, −0.6, 0.72 |
| L1 | 0.13 load | −0.12, −0.14, −0.50 | 2, −22, −4 | 0, −20, −8 | −1.3, 0.75, 4.45 | −0.5, −0.62, 0.6 |
| L1 | 0.16 hold | " | 3, −14, −4 | 0, −26, −8 | " | " |
| L1 | 0.21 mid | 0.04, 0.06, −0.52 | 10, 6, 0 | 12, −4, −6 | −0.9, 1.4, 4.2 | −0.35, 0.45, 0.82 |
| L1 | 0.25 hit | 0.18, 0.18, −0.66 | 18, 26, 4 | 18, 14, −10 | −0.6, 1.45, 3.2 | 0.5, 0.82, −0.2 *w* |
| L1 | 0.31 follow | 0.16, 0.06, −0.88 | 12, 24, 4 | 6, 14, −12 | −0.5, 1.3, 3.8 | 0.78, 0.45, −0.42 *w* |
| L1 | 0.56 settle | 0.14, 0.06, −0.84 | 11, 22, 4 | 5, 12, −10 | " | " |
| L2 | 0.07 swing back | +0.08, +0.1, −0.62 (on L1 settle) | 10, 10, 2 | 8, 0, −4 | −0.6, 1.6, 3.1 | −0.85, 0.5, 0.1 *w* |
| L2 | 0.13 out right | −0.12, 0, −0.54 | 2, −22, −4 | −2, −28, 6 | −1.3, 1.1, 3.8 | −0.95, 0.1, 0.25 |
| L2 | 0.18 high right | −0.16, −0.08, −0.52 | 0, −26, −4 | −4, −32, 6 | −1.3, 0.8, 4.4 | −0.6, −0.3, 0.72 |
| L2 | 0.23 mid | 0.06, 0.1, −0.6 | 12, 4, 0 | 12, −6, −6 | −0.8, 1.4, 4.2 | 0, 0.8, 0.55 |
| L2 | 0.27 hit | 0.2, 0.2, −0.7 | 20, 28, 4 | 18, 14, −10 | −0.6, 1.45, 3.3 | 0.55, 0.8, −0.2 *w* |
| L2 | 0.33 drag | 0.16, 0.08, −0.9 | 12, 26, 4 | 6, 14, −12 | −0.5, 1.3, 3.8 | 0.78, 0.45, −0.42 *w* |
| L3 | 0.26 gather | 0.06, 0.1, −0.52 | 8, 8, 0 | 10, 4, −4 | −0.4, 1.45, 3.5 | 0.6, 0.45, −0.65 *w* |
| L3 | 0.40 heave left | 0.16, 0.08, −0.48 | 6, 26, 4 | 2, 22, 6 | 0.15, 1.3, 3.9 | 0.85, 0.15, 0.5 |
| L3 | 0.46 over top | 0, 0.05, −0.36 | 0, 8, 0 | −8, 2, 0 | −0.35, 1.2, 4.8 | 0.1, 0.15, 0.98 |
| L3 | 0.51 down right | −0.08, 0.12, −0.46 | 10, −12, −2 | 10, −18, −6 | −1.3, 1.1, 4.1 | −0.85, 0.2, 0.48 |
| L3 | 0.55 slam | −0.04, 0.22, −0.72 | 22, −16, −6 | 20, −20, −14 | −0.9, 1.5, 3.3 | −0.65, 0.6, −0.45 *w* |
| L3 | 0.61 planted | −0.02, 0.26, −0.84 | 26, −18, −8 | 22, −22, −16 | −1.0, 1.45, 3.2 | −0.8, 0.35, −0.5 *w* |

- **Shoulders, elbows and wrists** are not keyed: two-arm IK to the sword frame. The right elbow pole is out and up; the left is forward and down.
- **Legs:** `foot_contact` keys plus the lunge (L1 0.9 studs over 0.13–0.25 s, L2 0.4 studs over 0.18–0.27 s).
- **Easing:** a monotone cubic through the keys. Stops (ease in/out): L1 keys 3, 6, 7 (the hold, follow, settle); L2 3, 6, 7; L3 1, 6, 7.
- The grip solver may move each grip ≤0.45 and turn the blade ≤30°. The tables are the authored seeds.


## v4 (2026-10-23): audit of the user's captures, rebuild, longsword FX off

**Sources** (the user's Radeon captures, 60 fps; frames pulled with `video_frames.py` in background Blender):

| Capture | What it shows |
|---|---|
| `12.13.mp4` | **The main reference.** Full screen, the ER Greatsword showcase 2H R1 chain, continuous, back camera, twice. |
| `12.01.mp4` | The same chain in a YouTube window, at lower resolution. |
| `12.18.mp4` | ER "2 hand normal attack" against a shield soldier, high camera. It confirms the same chain and the hit 3 blade **standing in the ground** in front. |
| `12.00_1.mp4` | Our v3 in game, side camera. |

**ER chain, frame by frame** (12.13.mp4, 60 fps):

| Hit | Frames | What happens |
|---|---|---|
| R1-1 | 34–64 | Idle with the blade upright behind the head. At f36 the blade tips back over the right shoulder (a tiny load). By f40 it's already halfway down the diagonal, high front-right to low front-left. f44–48: low left, deep crouch. Held to f64. **Power phase ~8 frames.** |
| R1-2 | 64–112 | Swung back across the front (f64) → out right at chest height (f68) → high right (f72) → thrown down the diagonal (f76) → low left (f80). Then a **ground drag with dust**, held to f112. |
| R1-3 | 112–212 | A slow **re-gather** (f116–144): the body rises and the blade is drawn to the front, tip down. Then heaved up left (f148) → over the top (f152) → down right (f156) → slam (f160). The blade then **stands in the ground** front-right, held ~0.8 s (f164–212). The capture then repeats R1-3 once more, then recovers. |

**Flaw report: v3 vs ER, and where each flaw came from**

1. **R1-1 path was wrong (keyframe poses).** v3 swept the blade around the head and out to the left at head height. That came from the colossal-video reading; ER drops it straight down the diagonal. → Rebuilt: load (blade tipped back over the shoulder) → mid high front-right → hit front-left → low left.
2. **Timing too even and slow (timing).** The hit came at 0.38 s; ER's power phase is ~8 frames after a tiny load. → v4 hit at 0.25 s, with a 0.13–0.16 s load + hold.
3. **R1-3 had no re-gather (keyframe poses).** v3 went straight from the drag into the heave. → v4 adds a 0.26 s gather: tip down in front, body rising, right foot stepping up square.
4. **Blades diving into the ground on a deep lean (rig / space).** Chest-relative holds get the lean added. → Low keys use `world=True` (from v3).
5. **Borrowed longsword cosmetics (gameplay FX).** The wind-up sound + glint, swing sound, white trail and slash smear (with *longsword* arcs) played on the greatsword. That's why it "looked and felt weird".
   - New per-attack flag `noFX = true` on the greatsword Light 1–3: `CombatFX.FX.swing` returns early; the `CombatController` wind-up (own and other players') is skipped.
   - Backups: `*_preNoFX`.
   - Hit sounds and blood still play.
6. **Not fixable here (rig limitation).** Our sword is 7.6 studs on a 5.2-stud character, longer relative to the body than in ER. Standing it in the ground like ER buries ~1.7 studs of the tip, and from the back camera the planted blade hides in front of the body.

**v4 keys (seconds)**

| Clip | Keys | Notes |
|---|---|---|
| Light1, 1.22 s | 0.07 grab → 0.13 load (pelvis −0.50, hips −22, chest −20) → 0.16 hold → 0.21 mid (left foot striding) → 0.25 hit → 0.31 follow → 0.56 settle → 0.86 lift → 1.06 shoulder → 1.22 rest | Follow pose: pelvis (0.28, 0.26, −0.78), hips [22, 34, 6], chest [20, 26, −16]. Lunge 0.9 over 0.13–0.25. |
| Light2, 1.40 s | 0.07 swing back → 0.13 out right → 0.18 high right (stop) → 0.23 mid → 0.27 hit → 0.33 drag → 0.72 settle → 1.0 / 1.22 / 1.40 recovery | Lunge 0.4 over 0.18–0.27. |
| Light3, 2.06 s | 0.26 gather (stop) → 0.40 heave left → 0.46 over the top → 0.51 right → 0.55 hit → 0.61 planted → 1.35 hold → 1.66 wrench out → 1.88 shoulder → 2.06 rest | |

**Checks**

- Blade inside the body: 0 on all three.
- Lowest blade point: 0.02 / −0.02 / −1.72 (the planted tip).
- Fists on the grip: ≤0.16 studs in every swing.
- Peak tip speed: 359 / 345 / 276 studs/s.
- **Measured markers:** L1 0.117 / 0.2 / 0.283, L2 0.133 / 0.233 / 0.3, L3 0.367 / 0.533 / 0.583. The clips carry my pre-build estimates; that only matters once the greatsword gets its own swing sounds.

**In Studio** (local clips, not published)

- CombatConfig v4: L1 window 0.18–0.31, length 1.22, combo 0.42–0.85; L2 0.19–0.33, 1.4, combo 0.45–0.95; L3 0.47–0.61, 2.06.
- Tested: 3 clicks → L1 (1.22 s), then L2 at 0.50 s, then L3 at 1.10 s. No trail switched on, no errors.
- Sheet: ![[greatsword_light_combo_v4_vs_er.webp]]


## v3 (2026-10-23): the user's brief "mass and body coupling", ER Greatsword showcase

> [!important] Reference
> The user's pick is [Elden Ring Weapon Moveset Showcase: Greatsword](https://www.youtube.com/watch?v=9eJG7zxJwX4): 2H R1 at **37.9–41.5 s**, back camera, on-screen labels ("1H R1", "2H R1", ...). It's the source of the user's 3 photos. The other link, [ix8Md6GVx9Q](https://www.youtube.com/watch?v=ix8Md6GVx9Q), is a PvP-style showcase: "Two Handed Light Attack" at 51–55 s, with side/front cameras and a shield target. It's less useful.

**Frame analysis (1080p):**

| Hit | Time (s) | What the blade and body do |
|---|---|---|
| 1 | 38.39 → 38.53 → 38.88 | From the shoulder straight down the diagonal to the low left in ~0.1 s; the character drops into a crouch with the blade low left. |
| 2 | 38.96 → 39.16 → 39.44 | (Cut at 38.92.) The blade is swung back out to the right at chest height, rises high on the right, then is thrown back down to the low left in ~0.1 s and **drags in the ground**, with the deepest lean (photo 1). |
| 3 | 40.17 → 40.30 → 40.35 → 40.39 → 40.49 → 40.77 | From low left, heaved up on the left, **over the top**, down on the right, and slammed into the ground front-right, then left planted while the character crouches over it (photos 2–3). Recovery ~41.5. |

- **Speed:** each cut itself is only ~0.07–0.12 s. The weight reads from the deep crouches and the long holds, not from slow swings.

**What changed**

- `sword_frame` holds can now take `world=True`: blade/flat in the root frame.
  - On a deep lean, a chest-relative low blade is pitched another 40–50° down and dives up to 3.7 studs into the ground.
  - Used for Light 2's hit / drag / settle and Light 3's hit / plant / settle.
- **Light 1:**
  - deeper anticipation: pelvis −0.54, coil −26/−24;
  - follow-through: pelvis (0.28, 0.26, −0.76), hips [20, 34, 6], chest [20, 28, −16]; blade low, tip 0.3–0.6 above the ground.
- **Light 2** (1.46 s, lunge 0.4 at 0.22–0.32):
  - Keys: start = L1 settle → 0.10 swing back low across the front → 0.17 out right → 0.22 **cocked high right** (stop; right foot stepped up and braced) → 0.28 mid → 0.32 hit → 0.39 **drag**.
  - Drag pose: pelvis (0.28, 0.28, −0.80), hips [22, 36, 6], chest [22, 26, −16]; the tip lies on the ground (0.0).
  - Then 0.75 settle, 1.05 lift, 1.28 shoulder, 1.46 rest.
- **Light 3** (1.62 s, no lunge; the right foot steps up square):
  - Keys: start = L2 settle → 0.13 heave up left (coiled left, hips +28) → 0.21 **over the top** (body rises to −0.38 and arches: chest pitch −8) → 0.27 over right (right foot planted) → 0.31 slam → 0.37 **planted**.
  - Planted pose: pelvis (−0.02, 0.26, −0.82), hips [26, −18, −8], chest [22, −22, −16]; the tip is 0.5–0.6 into the ground, front-right.
  - Then a 0.9 s hold → 1.20 wrench out → 1.44 shoulder → 1.62 rest.
- **Markers** (measured):
  - Light2: 0.167 / 0.283 / 0.35.
  - Light3: 0.183 / 0.25 / 0.35. The tip is fastest going over the top; the slam lands at 0.31.

**Checks**

- Blade inside the body: 0 samples on all 3 clips.
- Lowest blade point: 0.36 / −0.05 / −0.63 (the drag lies on the ground; the slam is planted on purpose).
- Fists on the grip: ≤0.08 studs through every swing (the left fist only travels while grabbing at the start of L1).
- Peak tip speed: 223 / 309 / 213 studs/s.

**In Studio**

- Imported with `import_rbxmx.luau` over the local HTTP server: the robloxstudio MCP (with `upload_asset`) was offline this session.
- The Greatsword Light ids were removed from `PublishedAnims.Sets.Greatsword` (the v2 ids are kept in a comment there), so Studio registers the local `WeaponClips.Greatsword` clips. **This plays only in Studio:** they need publishing before a live server.
- CombatConfig v3:
  - L2: 160 damage, window 0.26–0.40, length 1.46, combo 0.45–0.95, step 0.4.
  - L3: 200 damage, poise 46, window 0.24–0.38, length 1.62, no step.
  - Backup: `CombatConfig_preGSLight3`.
- Playtest: 3 clicks → L1 (1.40 s), then L2 at 0.62 s (1.47 s), then L3 at 1.17 s (1.62 s). No errors.
- Sheet: ![[greatsword_light_combo_v3_vs_er.webp]]

**Lessons**

- Find the right moveset section from the video's on-screen labels: sample a thin strip at the top-left every 2.5 s.
- Low blades on a deep lean belong in the root frame (`world=True`).


> [!warning] v1 was wrong: there is no loop (user, 2026-10-22)
> The user's feedback on v1: "there was no loop". The Elden Ring two-handed R1 is a **3-hit chain**. Most takes in 10:27–10:34 show only hit 1, or hits 1+2 (separate takes cut together). I read the cut + hit 2 as a "loop over the head". The full chain is in the take at **632.76–634.4 s**:
> 1. a diagonal down to the lower left (631.05–631.45);
> 2. a rising sweep from the low left up to the right, ending with the blade flat out to the right at chest height (632.76–633.0);
> 3. a flat sweep across the front, down to the lower left, with the tip in the ground (633.04–633.6), then back to the shoulder (~634.3).
>
> (The user quoted 10:02–10:08: at 1080p that part of the video is the switch into the two-handed stance. The chain is at 10:31–10:34.)

## v2 (2026-10-22): 3 hits, momentum

- **Momentum:** the body moves with the sword because of its weight.
  - Every follow-through drags the torso on past the hit (hit 1: chest yaw +26, pelvis carried 0.26 toward the front foot), then it settles back.
  - Hit 2 uncoils over the planted right foot: the chest opens right and leans back, and the front heel turns out.
  - Hit 3 steps the right foot up under the load, coils, then lunges 0.6 studs.
- **Light2** (1.0 s, turns in place): start = Light 1's settle.

  | Time (s) | Key | Hips `pelR` | Chest | Blade |
  |---|---|---|---|---|
  | 0.08 | Dip / coil | 16, 32, 6 | 16, 22, −12 | low, left and back |
  | 0.14 | Rising | 8, 6, 2 | 6, −4, 0 | straight ahead |
  | 0.20 | Hit | 0, −16, −2 | −4, −20, 6 | up to the right |
  | 0.28 | Follow-through | −2, −24, −4 | −6, −28, 8 | flat out right, behind |
  | 0.50 | Settle | | | |
  | 0.78 | Shoulder | | | |
  | 1.00 | Rest | | | |

- **Light3** (1.34 s, 0.6-stud lunge 0.14–0.25 s): start = Light 2's settle.

  | Time (s) | Key | Hips `pelR` | Chest | Notes |
  |---|---|---|---|---|
  | 0.10 | Cock | 2, −28, −4 | −2, −30, −8 | right foot steps up |
  | 0.14 | Hold | 2, −20, −4 | −2, −36, −8 | hips lead |
  | 0.20 | Flat sweep | 10, 6, 0 | 8, −6, −4 | |
  | 0.25 | Hit | 20, 26, 4 | 18, 12, −10 | |
  | 0.32 | Tip in the ground | 22, 34, 6 | 20, 24, −16 | |
  | 0.62 | Settle | | | |
  | 0.92 / 1.16 / 1.34 | Lift → shoulder → rest | | | |

- **Checks:**
  - Blade inside the body: 0 samples, except 1 sample in the right upper arm at Light 3 frame 10 (the whip).
  - Lowest blade point: 0.81 / 1.30 / 0.04 studs.
  - Fists on the grip: 0 through every swing.
  - Peak tip speed: 221 / 419 / 460 studs/s.
- **Markers** re-measured and re-published: Light 2 (0.05 / 0.117 / 0.217) as 130568342451391, Light 3 (0.10 / 0.183 / 0.283) as 140202708340269. These ids replace 125365023537040 and 111819621450796. Tested: the chain plays L1 → L2 (0.57 s) → L3 (1.12 s).
- **Published:**
  - Light1 72070078375673;
  - Light2 125365023537040;
  - Light3 111819621450796.
- **CombatConfig:** chain of 3.
  - Light1: 165 damage, combo 0.55–1.0.
  - Light2: 150 damage, window 0.10–0.26, length 1.0, combo 0.30–0.75, no lunge.
  - Light3: 190 damage, window 0.17–0.32, length 1.34, lunge 0.6.
- **Tested in play:** 3 clicks → Light1, then Light2 at 0.55 s, then Light3 at 1.10 s. No errors.
- Sheet: ![[greatsword_light_combo_v2_vs_er.webp]]

## v1 (superseded)

The user's batch-2 brief: a two-handed light combo that starts and ends in the one-handed shoulder rest (batch 1). Related: [[Greatsword-References|Greatsword references]], [[Sword-Animation-Principles|Sword animation principles]], [[Combat|Combat]], [[Elden-Ring-Attack-References|Elden Ring attack references]].

![[greatsword_light_combo_vs_er.webp]]
*Top rows: Elden Ring 2H R1 (back camera, 1080p). Bottom rows: ours (Blender, back camera).*

## Elden Ring analysis ("[Colossal Sword Attacks]" 10:27, 1080p)

> [!info] The video cuts between hits
> The 10:27 section is edited: each hit is a separate take, with hard cuts at ~628.78 and ~631.6. Sample at 0.02–0.05 s near a suspected cut. A sudden change of lighting or position means a new take, not a fast move.

| Moment (s) | What happens |
|---|---|
| 631.05 | Shoulder rest, both fists on the grip. |
| 631.10–631.15 | The blade leaves the shoulder. It does **not** rise overhead: it sweeps flat around the head, out to the left at head height. |
| 631.25 | The blade points left, horizontal, at shoulder height. The chest has turned left and the left leg strides. |
| 631.35 | Hit: the blade points forward-left at hip height, in a deep left-leg lunge with the right leg straight behind. |
| 631.45–631.55 | Follow-through low on the left, knee deeply bent; then the blade starts to rise. |
| 630.0–630.2 (prev. take) | Recovery: the blade rises in front on the right and lands back on the right shoulder. |
| 631.62–631.72 (hit 2) | Wound up with the blade horizontal to the right at chest height, the torso coiled right, wide stance. The loop up from the low left is hidden by the cut, but the smear arc shows it. |
| 631.78–631.84 | A flat sweep across the front, down to the lower left; the tip strikes the ground (dust). |
| 632.0–632.35 | Held low, then the recovery. |

- **Speed:** the blade goes from the shoulder to the hit in ~0.25 s.
- **Hit 2** (the user chose Elden Ring's version over the brief's rising cut): a loop up over the head to the right, without hitting, then the same diagonal again, steeper, into the ground.

## Joint spec (what's built)

**Conventions**

- Degrees are [pitch, yaw, roll].
- Pitch: + leans forward.
- Yaw: + turns left (counter-clockwise from above).
- Roll: − drops the right shoulder.
- **Hips / LowerTorso** = `pelR`. **UpperTorso** = `chest`, relative to the hips. **World shoulder yaw** = hips yaw + chest yaw.
- `pel` = pelvis offset (left, forward, up) in studs.
- **Shoulders and arms are IK.** Both fists follow the sword frame (`TH_Sword`): the right fist is at the grip point, the left fist 0.85 lower on the grip. So the arm angles come from the blade path below. Every grip point was searched so that both fists reach it with no body hits.

### Light 1: diagonal down to the lower left (1.40 s, 0.9-stud lunge 0.24–0.38 s)

| Time s (30 fps frame) | Phase | Hips `pelR` | UpperTorso `chest` | Shoulders (world yaw) | Pelvis `pel` | Legs | Blade |
|---|---|---|---|---|---|---|---|
| 0.00 (0) | Rest | 3, −11, −2 | 7, −1, −5 | −12 | 0, −0.02, −0.22 | wide stance | on the right shoulder, one-handed |
| 0.10 (3) | Grab | 5, −16, −3 | 8, −10, −6 | −26 | −0.04, −0.06, −0.32 | sinking | left fist onto the grip, blade lifts off |
| 0.20 (6) | Cock | 3, −24, −4 | 4, −22, −8 | −46 | −0.12, −0.12, −0.42 | weight back on the right leg | back-right-up over the shoulder |
| 0.24 (7) | **Hold** | 3, −16, −4 | 4, −30, −8 | −46 | same | hips start to turn first | held (ease in/out) |
| 0.29 (9) | Top | 6, −8, −2 | 6, −12, −4 | −20 | −0.02, 0, −0.40 | left foot in the air (stride) | up-left, passing over the head |
| 0.335 (10) | Sweep | 12, 12, 2 | 10, 0, −4 | +12 | 0.08, 0.10, −0.50 | left heel strikes | horizontal, to the left |
| 0.38 (11) | **Hit** | 16, 24, 4 | 14, 10, −8 | +34 | 0.16, 0.15, −0.58 | left foot flat; right heel up 30° (toe pivot) | forward-left, hip height |
| 0.46 (14) | Follow-through | 16, 30, 6 | 14, 20, −12 | +50 | 0.22, 0.20, −0.66 | ~70 % on the bent left leg | low on the left |
| 0.72 (22) | Settle | 15, 28, 5 | 12, 18, −10 | +46 | 0.20, 0.18, −0.62 | held | low left (Light 2 starts here) |
| 1.00 (30) | Lift | 6, 4, 0 | 6, −2, −6 | +2 | 0.06, 0.04, −0.36 | feet step back to the stance | rises in front on the right, left fist letting go (60 %) |
| 1.22 (37) | Shoulder | rest | rest | | | | lands on the shoulder from outside |
| 1.40 (42) | Rest | rest | rest | | | | settles inward to the rest |

- **Spine lean** at the follow-through is 30° in total (hips 16 + chest 14), and the right shoulder drops (roll −12).
- **Neck** counters the turn (yaw +30 at the cock, −30 at the follow-through), so the head stays on the target.

### Light 2: loop over the head, then the diagonal into the ground (1.50 s, 0.4-stud lunge 0.30–0.41 s)

| Time s (30 fps frame) | Phase | Hips | UpperTorso | Shoulders (world yaw) | Pelvis | Legs | Blade |
|---|---|---|---|---|---|---|---|
| 0.00 (0) | Start | = Light 1 settle | | | | left front, right back | low left |
| 0.10 (3) | Lift | 14, 14, 4 | 10, 8, −6 | +22 | 0.12, 0.10, −0.58 | right heel drops (pivot) | rises up-left in front |
| 0.20 (6) | Over | 8, −6, 0 | 4, −12, −4 | −18 | 0, 0, −0.50 | right foot steps up 0.35 | up, over the head |
| 0.28 (8) | Cock | 4, −28, −4 | 4, −26, −10 | −54 | −0.14, −0.12, −0.50 | weight on the right leg | horizontal to the right, chest height |
| 0.30 (9) | **Hold** | 4, −20, −4 | 4, −32, −10 | −52 | same | | held |
| 0.36 (11) | Sweep | 14, 12, 2 | 12, 0, −6 | +12 | 0.10, 0.12, −0.56 | left foot in the air | straight ahead, flat |
| 0.41 (12) | **Hit** | 20, 26, 4 | 18, 12, −10 | +38 | 0.20, 0.20, −0.66 | left plants, right toe pivot 30° | forward-left, going down |
| 0.48 (14) | Ground | 20, 32, 6 | 18, 22, −14 | +54 | 0.24, 0.24, −0.74 | deepest lunge | tip strikes the ground |
| 0.80 (24) | Settle | 18, 30, 5 | 16, 20, −12 | +50 | 0.22, 0.22, −0.70 | held | low left |
| 1.08 / 1.32 / 1.50 | Recovery | like Light 1 | | | | feet back to the stance | lift (release) → shoulder → rest |

### Timing and easing

- **Blade timing:** a monotone cubic through the keys (`_key_param`), so the blade carries its momentum through each key.
- **Stops** are the keys with ease-in/out: Light 1 hold / follow-through / settle (3, 7, 8); Light 2 hold / ground / settle (4, 7, 8). They give a 2–3 frame anticipation hold, then a whip, then a slow, weighted stop.
- **Tip speed:** peak 221 studs/s (Light 1) and 398 studs/s (Light 2), at 60 fps. The fast part is frames 7–11 at 30 fps, as the brief asked.
- **Markers** (measured from the tip speed):
  - Light 1: SwingStart 0.183, Impact 0.267, SwingEnd 0.367.
  - Light 2: SwingStart 0.25, Impact 0.35, SwingEnd 0.45.
  - The tip is fastest passing over the head, so Impact comes before the blade reaches the front.
- **Hit windows:** Light 1 0.26–0.42, Light 2 0.32–0.46.
- **Feet:** the lunges are compensated, so the planted feet stay put.
  - The back foot pivots on its toe (heel up 30°) and never drags.
  - The front foot lands heel first.
  - The recovery is a two-step return (`_with_steps`).

## Checks (2026-10-22)

- **Blade inside the body:** 0 samples on both clips.
- **Lowest blade point:**
  - Light 1: 0.81 studs.
  - Light 2: −0.24 studs (the tip digging into the ground at the strike, on purpose, like Elden Ring's dust).
- **Both fists on the grip:** 0.00–0.06 studs from the cock to the settle. The left fist is off the grip only while grabbing (frames 4–5) and releasing (the recovery), as designed.
- **Right hand / forearm vs the body:** up to 9 sample points of the right forearm touch the head or chest during Light 2's loop (frames 7–11) and up to 4 in Light 1. This is contact rather than clipping through, but watch it in game.
- **Exported** to `SoulslikeAnim/GreatswordLight.rbxmx` with 3 KeyframeMarkers per clip. **Not imported or published:** waiting for the user's OK on the comparison.

## Code

`soulsanim.py`, section "greatsword light combo (batch 2)":

- `gs_rest_pose`, `gs_light1_keys`, `gs_light2_keys`;
- `GS_L1_STEP` / `GS_L2_STEP`, `GS_LIFT`, `GS_LOOP_FLAT`;
- `_auto_flats`: the flat is the swing-plane normal from the neighbouring keys, so the edge leads;
- `_solve_th_grips`: a per-key grip search;
- the two-handed branch in `build_attack`;
- `ATTACKS["Greatsword"]`.

Build and check script: the scratchpad's `bg_gslight.py` (it builds, measures the tip speed and markers, renders, and exports). Backup: `soulsanim_before_gslight.py`.

## Published and wired (2026-10-22)
- The user asked to see them in Roblox (counts as the OK). Ids:
  - Light1: 131013130387817;
  - Light2: 97464605497572.
- They are in `PublishedAnims.Sets.Greatsword` and `publish/published_ids.json`. The KeyframeSequences are in `WeaponClips.Greatsword` (40 clips now).
- `CombatConfig`:
  - `Weapons.Greatsword.chain = {Light1, Light2}`, with **its own** Light1/Light2 tables (`table.clone` is shallow; editing the cloned ones would change the longsword).
  - Light1: damage 165, poise 34, stamina 26, window 0.26–0.42, length 1.4, cancel 0.95, combo 0.55–1.0, step 0.9 over 0.14 s from 0.24 s.
  - Light2: damage 175, poise 40, stamina 28, swing sound Light3, hit "Flesh", window 0.32–0.46, length 1.5, cancel 1.05, step 0.4 over 0.11 s from 0.30 s.
- Backups: `ServerStorage.Backups.CombatConfig_preGSLight`, `PublishedAnims_preGSLight`.
- Playtest: equipped the Greatsword, then LMB twice. Both new ids played in order; Light 2 started 0.57 s after Light 1 (the combo window opens at 0.55). No errors.

## Still to do (old list, before publishing)

1. The user approves the comparison sheet. Then publish the 2 clips and add them to `WeaponClips.Greatsword` + `PublishedAnims.Sets.Greatsword`.
2. In `CombatConfig.Weapons.Greatsword`:
   - make the combo 2 hits (Light 2 must not chain into the borrowed longsword Light 3);
   - set the windows, the steps (0.9 / 0.4) and the markers from above;
   - give it heavier stamina and poise than the longsword.
3. Playtest: the combo chain, hits on the dummy, and how the recovery blends into Idle.

## Man-body rebuild, attempt 1 (2026-10-23): not imported

- **Trigger:** the user's video `unknown_2026.10.23-18.02.mp4` of the in-game attacks, which are still the old compensated blocky clips (`GreatswordLightComp`):
  - the blade snaps vertical at the attack start (a blend from the new v5 rest into the old clip's first pose);
  - in the recoveries the blade vanishes into the body or ground;
  - the attacks end in the old rest.
- **Built on the Man body:** `bg_atk.py`, exported to `GreatswordManAtk.rbxmx`. Sheet with the red tip path: ![[greatsword_light_man_v1_tippath.webp]]
- **Problem: the left fist can't reach.**
  - Shoulder to wrist is only 1.26 studs, but the authored left-fist spots sit 1.3–1.95 from the left shoulder, because the grips are on the right of the body.
  - Tried: pulling the two-handed grips toward the shoulder midpoint (`MAN_TH_K` 0.77 / 0.65), a balance shift (`SOULS_TH_BAL`), and a wider grip search (±0.9, yaw ±40). None helped: worst miss stays 1.0–1.6 studs on 30–60 % of frames, and the hilt score is up to 11–14.
  - So the fix is re-authoring the keys, not tuning.
- **anim-critic** (FIX, Light2 close to REMAKE):
  - Light2 still snaps vertical at f0–12: needs the horizontal load out right first, a "high right" key at about 55° up, and a ~1.6 s clip;
  - floating left fist: grips 0.9–1.0 from the left shoulder, chest yawed further toward the sword in the right-side poses;
  - pommel in the belly: Light3's torso is pitched about 60° (ER: 25–30°);
  - Light3's planted blade is hidden by the body from behind;
  - frozen holds;
  - Light1's sweep is about 6 frames late.
- **Code:** `MAN_TH_K` (env `SOULS_TH_K`, 0.77), `MAN_TH_BAL` (env `SOULS_TH_BAL`, 0) and the wider Man grip search are in `soulsanim.py`. Backup: `soulsanim_before_manatk.py`.

## Light1 v7: rebuilt for the Man body (2026-10-23, imported in Studio)

- **User brief:**
  - short arms: elbows near the ribs, chest turned toward the sword;
  - no upward flip: the blade drops out right from the shoulder rest as the left hand joins, and motion starts at once;
  - hips-first uncoil, a diagonal down-left sweep, the tip scraping the ground on the left foot line;
  - feet planted, about 70% of the weight on the left leg, the right shoulder dipping;
  - a 4–6 frame drag and settle, no frozen hold.
- **Key insight:** two-handed grips are chest-relative. Turning the chest can't bring a far grip into the left arm's reach, so both fists stay about 0.6–0.9 in front of the chest centre and the torso makes the big arc.
  - Below about 0.65 forward, the fists sit inside the torso box.
  - A 5.5-stud blade at chest height can point only about 30° down before the tip hits the floor, so the "45° drop" became 25–30°.
- **Keys** (`gs_light1_keys` v7), in seconds: rest 0 → drop 0.25 → coil 0.55 → charge 0.88 → hips lead 1.0 → release 1.18 → sweep 1.32 → front-L 1.42 → ground 1.50 → drag 1.58 → settle 1.65 → breathe 2.0 → lift 2.25 → carry 2.45 → rest 2.6.
  - Stops (zero velocity): charge, ground, settle.
  - Step: `GS_L1_STEP = (0.2, 0.4, 0.35)`, the left foot stepping in the wind-up.
- **Solver changes for the Man body:**
  - hand-miss weight 40 (was 10);
  - floor weight 40;
  - a yaw-continuity term (a 40° to 0° jump between keys had whipped the blade);
  - `TWO_HAND` −0.66 (fists overlap 0.08).
- **Measured:**
  - coil 38° (hips) + 30° (chest) = 68°;
  - hips lead at 1.0 s (chest 41° behind);
  - weight on the left leg 60 / 64 / 66% at front-L / hit / drag;
  - knees 48–52° (left) at the hit;
  - tip minimum −0.03 (just touching the ground);
  - left hand on the grip through the swing (≤0.06) and the hit (0).
- **Still open:**
  - the left hand reaching in at f9–17 (it joins the grip) and letting go at f135–146;
  - 0.36 off the grip at the release (f69–72);
  - 0.1–0.3 off between settle and breathe (f99–128);
  - the hilt in the body at the settle (score 7);
  - the blade hidden from behind at f71–79.
- **Markers:** 1.15 / 1.43 / 1.52 (the hit at front-L, the end just after the ground). CombatConfig window {1.15, 1.52}, step {0.2, 0.35, 0.4}.
- **Backups:** `ServerStorage.Backups.Greatsword_Light1_preV7`, `CombatConfig_preL1v7`, `soulsanim_before_l1v7.py`.
- Sheet: ![[greatsword_light1_v7_vs_er.webp]]

## Real Man mesh in Blender + Light1 v7.3 at 1.5 s (2026-10-23)

- **Real body mesh:** read straight from Studio with `AssetService:CreateEditableMeshAsync` (one Luau call, POSTed to a local receiver), saved as `SoulslikeAnim/man_mesh.json`.
  - All 14 body parts load. The Head is refused ("no permission to load asset"), so an ellipsoid of the head's size stands in.
  - Code: `_mesh_body` (used by `build_rig` for MAN), `swap_man_mesh()` for an existing blend (parent at REST pose, or the pose bakes into the offset).
  - `mesh_clip(arm)` counts sword points (pommel to tip) inside the body meshes, using a ray-parity test because the Roblox meshes have no reliable normals.
  - The grip solver adds 4 per point inside (`MESH_SOLVE`).
- **Grip slide:** the greatsword handle was sized for blocky fists (2.2 studs guard to pommel). In two-handed attacks the sword now slides 0.45 up through the hands (`GRIP_SLIDE`, keyed on the Grip bone, scaled by `two`). The one-handed rests keep the fist under the guard.
- **Light1 v7.3, 1.5 s** (user: 2.6 was too long):
  - timing: drop 0.12, coil 0.32, charge 0.55, hips lead 0.62, release 0.68, sweep 0.74, front-L 0.79, ground 0.83, drag 0.88, settle 0.94, breathe 1.12, lift 1.28, carry 1.4, rest 1.5;
  - step (0.1, 0.25, 0.35);
  - markers 0.6 / 0.767 / 0.85;
  - CombatConfig target: window {0.6, 0.85}, length 1.5, cancel 1.15, combo {0.95, 1.4}.
- **Mesh check (honest):** sword points still inside the real body on 40 of 90 frames, at most 8 of 25.
  - The handle at the fists is inside the chest in the drop/coil (f5–16).
  - The lower handle and pommel are in the chest or right upper arm in the swing/recovery (f38–80).
  - Left hand off the grip 0.3–0.36 at f55–61, f68–72, f77–83.
  - Next: route the blade outside the right shoulder in the wind-up (fists further right, chest turned more), and point the pommel down-back past the hip in the follow-through.
- **2026-10-23, later:**
  - The user's own Studio export `Documents/rigr15.obj` (15 groups, Roblox studs, rest pose) is now the body mesh. Groups were matched to parts by bounding-box centre and size, giving exact matches, including the real Head. `man_mesh.json` is built from it; the EditableMesh copy is kept as `man_mesh_editable.json`.
  - Light1 v7.3 (1.5 s) imported into Studio: Grip pose slide 0.45, markers 0.6/0.77/0.85, CombatConfig window {0.6, 0.85}, length 1.5, cancel 1.15, combo {0.95, 1.4}, step {0.1, 0.35, 0.25}.
  - **Tried:** fists further right in the wind-up (−0.55…−0.7) with the mesh weight at 10. Wind-up clipping went 5 → 1 point, but the left hand fell 0.5–0.75 off the grip, so I reverted.
  - **Root cause of the rest:** the 2.2-stud handle (made for blocky fists) plus the Man's 1.26-stud arms. The real fix is a shorter handle (about 1.5) on the weapon model.

## Light1 v8 (2026-10-23): the user's photo brief again, 1.5 s, real mesh, imported

- **Brief:** the v6 photo brief again (hands not through the body, ER-like wind-up, wide low legs turned right, the right-hip charge, a diagonal swing left, the right foot stepping through, the ground stopping the sword), plus:
  - "hips initiate, torso follows, arms guide";
  - the pelvis lowered in the power phase and the torso leaning in;
  - the legs absorb the recovery;
  - each foot has a purpose; no high steps or sliding.
- **Key change: root-relative grips** (`gworld=True` in the hold). Chest-relative grips turn with the shoulders, so twisting the chest could never bring the left shoulder to a right-hip grip. With root grips the 70–80° twist does, and the left hand stays on from 0.25 to 1.03 s.
- **Keys (s):**
  - wind-up: rest 0 → grab 0.22 → lower 0.36 → coil 0.55 → **charge 0.70** (hips 48° + chest 33° to the right, hips 1.0 lower, hands at the right hip);
  - swing: hips lead 0.78 (chest 47° behind) → out 0.86 → mid 0.93 → **ground 1.0**;
  - recovery: bite 1.06 → settle 1.2 → lift 1.35 (one-handed, up the right side) → carry 1.45 → rest 1.5.
  - Stops: the charge, the ground and the settle.
- **Feet:**
  - the left foot steps forward and a little left (0.7, +0.22) in the wind-up and stays planted, pivoting;
  - the right foot steps wide back-right (−0.45, −0.3), then a low step through (0.18 lift) to land in front (1.15) at the ground hit;
  - root drive `GS_L1_STEP = (0.86, 0.14, 0.6)`.
- **Measured:** weight on the left leg 63–64% at the hit; tip 0.11 / −0.01 / 0.12 at the ground, bite and settle.
- **Still open:**
  - sword points inside the mesh: 1–5 at f8–20 (off the shoulder), 3–6 at f36–38, 3–6 at f61–78;
  - the left hand 0.63 off at the bite (f63–66).
- **Game:** markers set by hand to 0.8 / 0.93 / 1.02, because the tip-speed peak is the blade tipping off the shoulder at 0.15. CombatConfig window {0.8, 1.02}, length 1.5, cancel 1.25, combo {1.1, 1.45}, step {0.86, 0.6, 0.14}.
- **Backup:** `soulsanim_before_l1v8.py`. Sheet: ![[greatsword_light1_v8_vs_er.webp]]
- **v8.1 (anim-critic fixes), imported:**
  - chest leaning 12–14° more into the swing;
  - pelvis 0.08 lower at mid-swing;
  - right-foot step lift 0.1;
  - follow-through grips 0.15 further forward/left;
  - chest turned 8° less left after the hit;
  - recovery kept low up the right side (tip 4.65 at the lift; v8 looped overhead at 7.4).
  - **Result:** ground-hold clipping 1–4 points (was 3–6). Off-shoulder clipping (f8–20) unchanged: moving the grab grip 0.3 to the right didn't help. The left hand is off at the bite and settle (f63–78, up to 0.65).
- **Open, critic:** the blade off the shoulder runs across the back (f8–20), and the left hand releases during the bite. Also: plant the right foot by 0.95 s.

## Light1 v9 (2026-10-23): torso turned with the weapon, hands guard-to-pommel, imported

- **User (ER hand photos, front and back):** the hands sliced into the chest because the torso faced forward. Wanted:
  - hips and chest turned ~80° with the weapon;
  - the spine pitched 30–40° forward, knees low;
  - the right fist under the crossguard, the left at the bottom above the pommel (a rigid lever);
  - the arms wrapping around the outside of the body.
- **Changes:**
  - `TWO_HAND` Man −1.28 (was −0.66), `GRIP_SLIDE` 0 (was 0.45);
  - wind-up: hips −50°, chest −28…−32° more (chest 80–86° world), spine pitch 32–36°;
  - follow-through: hips 45° + chest 35° left (85°), pitch 36°;
  - ground, bite and settle grips moved left (0.85, 0.85, 1.85) for the turned torso.
- **Measured:**
  - left hand on the grip through the wind-up, swing and hit (0.0 at 1.0 s); off at the bite (f63–66, up to 0.68) and in the release;
  - tip 0.31 / 0.12 / 0.47 at the ground, bite and settle;
  - mesh points inside: f9 7, f45 9, f57 5, f62 5, f75–77 4–5, elsewhere 0–2.
- **Lesson:** grips relative to the root, plus a torso twisted 80°, give the short arms their reach. Chest-relative grips never could.
- Sheet: ![[greatsword_light1_v9_vs_er.webp]]. Backup: `soulsanim_before_l1v9.py`.

## Light1 v10 (2026-10-23): hands always in front of the chest, natural wrists, imported

- **User (in-game screenshot):** "hands should always be in front of the chest; the hand rotates in a way that's impossible in real life".
- **Root cause:** the two-handed IK only places the wrist. The hand copies the sword's rotation, so the forearm-to-hand angle was never checked. New metric `hand_comfort(arm)` (worst wrist bend, closest wrist to the chest's front plane) showed bends of 80–170° on most frames.
- **Fix:**
  1. The sword is locked ACROSS the chest with chest-relative grips: right fist (−0.35, 0.72–0.8, 2.95–3.15), left fist 1.28 down the handle to the left, blades pointing to the chest's right. The torso's 80–85° turn makes the whole arc: in the charge the chest's right is world back (the blade trails low behind); at the hit the chest's right is world forward (the blade goes into the ground in front).
  2. The grip solver searches the sword's roll about its own axis (12 steps of 30°) plus yaw, and scores `_comfort_cost`: 0.6 per degree of wrist bend over 35°, plus 30 per stud a wrist is behind 0.5 in front of the chest.
  3. One-handed transition keys `unrack` (0.11) and `rack` (1.30) with `solve=True`: the solver turns the sword in the fist for the right wrist too. The carryout key was removed (it bent the wrist about 150°).
- **Measured:**
  - wrist bend ≤58° in every two-handed frame; over 60° only at f5–6 and f81–83 (the one-handed rest to/from the grab);
  - wrists ≥0.5 in front of the chest;
  - left hand on the grip except while joining (f10–12) and releasing (f74–75);
  - mesh clipping only at f5 (1 point) and f82–83 (1–2 points), down from 30–40 frames;
  - tip 0.06 at the hit, −0.04 at the bite.
- **Lesson:** two-handed weapons on short arms work when the weapon lies across the chest and the torso turns. Reaching out to the weapon doesn't.
- Sheet: ![[greatsword_light1_v10_vs_er.webp]]. Backups: `soulsanim_before_handfix.py`, `soulsanim_before_l1v9.py`.

## v10.1: the user's hand fix (2026-10-24)

- The user re-posed the **left arm grabbing the handle** in the Animation Editor (dummy `workspace.Greatsword_L1_Dummy`, save `RBX_ANIMSAVES.Greatsword_L1_Dummy`, from its "Automatic Save"): LeftUpperArm / LeftLowerArm / LeftHand at 0.067 and 0.133 s, keys 0.083 and 0.100 deleted (the old f5–6 wrist kink). 89 keys, markers kept.
- Now the game's `WeaponClips.Greatsword.Light1`. Backups: `ServerStorage.Backups.Greatsword_Light1_v10_preUserHand` (ours) and `Greatsword_Light1_userHand` (the user's).
- **Critique 2026-10-24:** [[Greatsword-Light1-Critique|Greatsword Light 1 critique]] (v10.1 vs ER R1-1 at 0.25×, with the v11 prompt).
- **Kept for rebuilds:** `SoulslikeAnim/user_poses.json` holds these poses; `to_rbxmx.py` applies them to every export of `Greatsword/Light1` (tested: 89 keys, poses match). If a rebuild changes Light1's key times, re-check the fix still fits.

## v11: ER-fast rebuild (2026-10-24, built, NOT imported yet)

From [[Greatsword-Light1-Critique|the critique]] (ER capture 15.03 at 0.25x). `gs_light1_keys` v11 (backup `soulsanim_before_l1v11.py`), 1.10 s:
- 0.06 blade out right (clears the head), 0.12 ER 2H stance (blade upright right of the head), 0.18 load (tip back ~25), 0.20 hold, 0.23 hips lead, 0.27 mid, 0.29 pass, 0.31 contact front-left, 0.41 lunge follow (~90 left), 0.55 drifting settle, 0.68 rise, 0.84 rack, 1.0 rest. Root lunge `GS_L1_STEP = (0.21, 0.10, 0.45)`, stops (4, 9).
- **The fix that made the blade visible:** blade dirs are chest-relative, so convert ER's world direction by the chest's world yaw (hips + chest). At contact ER's blade is mostly LEFT in world; with the chest turned ~80 left that is mostly FORWARD in the chest frame (-0.33, 0.85, -0.2), not right.
- anim-critic round 1 (FIX): the tip path was an L over the head, mid too high, no lunge. Round 2 changes: mid blade 45 deg down-left (chest 50 world, +spine pitch), wider lunge (right foot -0.3/-0.2, root step 0.55), turn ~80-110 world at follow, stance blade tilted out more. Now ONE diagonal high right -> low left on the back camera.
- Measured (round 2): markers 0.217 / 0.267 / 0.3; tip 0.04 contact, 0.13 follow, 0.08 settle; no frozen frames; mesh clip f15 (4 pts, mid) and f59 (1).
- Open: left hand off at mid f15-17 (0.44) with wrist ~110; f3 unrack wrist 159; rack f57-59 ~148; f37-38 wrist ~100 (rise).
- `user_poses.json`'s left-arm fix (0.067/0.133) was made for v10's timing: disable or redo it before exporting v11.

![[greatsword_light1_v11_vs_er.webp]]

## v12: ER 1:1 pass (2026-10-24, built, NOT imported yet)

From the critique's "Review of v11" + v12 prompt. Backup `soulsanim_before_l1v12.py`. 1.10 s:
- 0.06 out, 0.12 stance (grip -0.6 right, beside the head, back 15 / out 10, wide soft stance), 0.17 load (tip back 25, coil 10 right), 0.20 hold, 0.21 hips lead, 0.23 blade starts over, 0.25 mid, 0.27 pass, 0.29 contact, 0.40 follow (~90 left, head up, right heel up), 0.55 settle (drifting), 0.72 low rise across the front (no stab, no loop), 0.86 rack, 1.0 rest. `GS_L1_STEP = (0.20, 0.09, 0.55)`, stops (4,) (the hold only).
- **Lesson:** with chest-relative grips a blade pointing LEFT of the chest (+l) puts the left fist out of reach (mid misses 0.4-0.9). Make the 45 deg crossing by turning the chest, keep the blade's chest-frame l <= 0.
- **Correction:** the "blocky" renders were the real rigr15 mesh all along (the default R15 head is boxy; `M_Head` has 1161 verts). Checks and renders use it.
- anim-critic round 1 (FIX): blade grew out of the skull, overhead chop at mid, snap, left fist off at mid, squat. Round 2: stance grip -0.7 right + blade out 8 deg, load clearly back, 0.23 still vertical (ease in), mid by turning the chest to ~65 world, follow turned ~100 world, pelvis -0.65..-0.71.
- Measured (round 2): markers 0.20 / 0.25 / 0.30; tip 0.27 pass, 0.47 contact, 0.28 follow, 0.17 settle; no still frames; left fist on the grip through the whole swing (off only at the load f10-11 0.21, joining, release, rack); mesh clip only at the rack f57-59.
- Open: wrists 66-81 in the stance/load (f5-15), 159 at f3, 63-86 on the rise, up to 147 at the rack.
- Media: `greatsword_light1_v12_vs_er.jpg`, `greatsword_light1_v12_slow4x.gif`.

## Real ER animation data (2026-10-25)

The user installed Soulstruct (Blender add-on) + UXM (unpacked game at `C:\Games\ELDEN RING (2022)\Elden Ring\Game`). `SoulslikeAnim/er_ref.py` imports any player animation onto `c0000 Armature` (`import_scene.player_flver` first): `er_ref.load("a034_032000")`. **Local reference only, never exported to Roblox.**
- IDs: `aCCC_0YYYYY`, CCC = weapon motion category (sub-binder `c0000_aCx`), 1H R1-1 = 030000, **2H R1-1 = 032000** (+2000), R1-2 = +10.
- The c0000 FLVER has no body mesh: a stick-figure mannequin (collection `ER_Mannequin`) + a 1.6 m blade on `R_Weapon` local +Y. Forward = -Y, +X = the character's left. HKX is 30 fps.
- Which category is the greatsword is NOT confirmed (the weapon param needs `ParamCrypt.exe`, missing). Best match to the 15.03 capture: **a034** (wind-up low behind right, f32 over the head, slam to the ground front-left f38, ~0.2 s).

### The real ER R1-1 (a026_032000, colossal swords, user 2026-10-25)

User: Guts' Greatsword = motion category **a026**, 2H R1 chain = `a026_032000 / 032010 / 032020` (1H = 0300x0). Measured (60 fps import, studs = m x 2.55), table in `SoulslikeAnim/er_a026_032000_keys.json`:

| ER t | Phase | Body | Blade |
|---|---|---|---|
| 0.00 | 2H stance | square, feet staggered (left 0.6 ahead) | upright, a bit forward |
| 0.00-0.40 | backswing | hips 93 / chest 128 deg RIGHT, pelvis -0.8, left foot steps 1.7 forward | goes back and DOWN behind the right, tip ~1.4 high |
| 0.40-0.50 | low hold | still | low behind right |
| 0.50-0.70 | rise | hips unwind to square, right foot starts stepping through | rises behind the right shoulder |
| 0.70-0.80 | slam | hips 48 / chest 65 LEFT, right foot lands 4.4 ahead | over the top, down to the ground front-left (contact 0.80) |
| 0.80-1.20 | drag | hips ~90 / chest ~120 left, pelvis -1.1, lean 30-40 | blade drags low, ending behind on the right |
| 1.20-2.50 | recovery | walks back to square | back up to the upright stance |

Root travel ~4.75 studs by 0.93 s (ER moves 1.86 m). **The 15.03 video critique (contact 0.12 s, "no backswing") was wrong:** it timed from the rise. The user's original v8 brief (low charge behind the right, right foot steps through, stop at the ground) matches ER.

v13 (in progress, `soulsanim.py`, v12 backup `soulsanim_before_l1v13.py`): keys generated from this table (pelvis, hip/chest turn, lean, feet, right fist + blade in ER's chest frame, fists 0.85 apart). Body turns match; the left fist still misses the grip in the charge and the drag (our arms are shorter and the blade points left of the chest there).
- Reference GIFs (4x slow, stick figure): `er_a026_032000_slow4x.gif` (R1-1), `er_a026_032010_slow4x.gif` (R1-2, 2.67 s, starts from R1-1's low drag behind the right), `er_a026_032020_slow4x.gif` (R1-3, 3.03 s), and `er_a026_2h_r1_combo_slow4x.gif` (R1-1 to 1.2 s, R1-2 to 1.13 s, then R1-3; the chain points are my guess, and each clip restarts at its own start spot).

### On our rig (2026-10-25)

`SoulslikeAnim/ER_reference_a026.blend`: the ER stick figure (`c0000 Armature`, actions `a026_032000/032010/032020`) and our rigr15 `R15` (actions `ER_R15_a026_0320x0`) with the three hits retargeted onto it, frame by frame. **Reference only, not exported to Roblox** (it is FromSoftware's motion data).
- Retarget: each R15 bone takes the ER bone's world rotation change from its rest pose; limbs are re-aimed along ER's segment directions (the rest poses differ); the pelvis moves ER's path x 2.55; the sword turns so our blade points along ER's. The 2H IK and foot IK are muted, so the left fist is not locked to the handle and the feet may slide.
- GIFs: `r15_er_a026_combo_slow4x.gif` and `r15_er_a026_0320x0_slow4x.gif`.
- Retarget pass 2 (user: "sword moving, hands weird, sword through body"): sword locked in the right fist (Grip at rest), the right hand turned so our blade follows ER's, left arm IK to the handle (0.85 below the right fist), baked. Result: the sword no longer slides in the hand, but clipping got WORSE (frames with the sword in the body: hit 1 125/167, hit 2 76/161, hit 3 116/183) and the left fist can't reach in parts of hit 2. **Lesson:** a straight copy can't fit our body: our torso is blockier, our arms shorter, our blade longer and wider, so the blade lands inside us wherever ER holds it close. Fix = our builder with ER's measurements as the target (v13), not a copy.
