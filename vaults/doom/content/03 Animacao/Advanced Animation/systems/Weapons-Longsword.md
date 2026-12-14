---
title: Weapons - Longsword
date: 2026-10-13
tags: [system, weapons, combat, blender]
---

# Weapons: Longsword

First weapon, a straight sword in the style of the Elden Ring "Longsword": wheel pommel, dark leather grip, straight crossguard, fullered blade. The user plans four weapons: bow, straight sword, greatsword and magic staff. The straight sword comes first.

## User decisions (2026-10-13)

- Scope of this step: **model only**. The moveset and combat come later.
- Carry: **always in the right hand**, Elden Ring style, with no sheathe.
- Future controls: **LMB light attack, hold LMB heavy, RMB guard.** Shift is sprint and Ctrl is dodge.
- Import: automatic upload. The user made an Open Cloud API key (Assets read and write) and put it in the robloxstudio `env` in `claude_desktop_config.json`. Uploads must pass `userId` 11788463044.
- Animation references:
  - Longsword animations: https://www.youtube.com/watch?v=jyr3OsGlMR0
  - Mocap: https://www.youtube.com/watch?v=aJ1-fe2pMjM. The user says it is "too complicated and realistic", so use it for timing and weight only. Use stylized key poses.

## Moveset decisions (2026-10-13)

- Every attack starts from the shoulder carry. *(Changed 2026-10-14: the idle and every attack now start from the Elden Ring low hold.)*
- The light combo is **3 hits** (Elden Ring has 5; the user chose 3).
- Controls: LMB light, hold LMB heavy, RMB guard.
- The dummies need accurate hitboxes and an Elden Ring-style health bar above their heads: health only, no stamina or mana. See the references in [[Animation-References|Animation references]].

## Combat step decisions (2026-10-14)

- **Sprint, then attack:** that's the running attack, its own animation like in Elden Ring. It starts from the sprint trail pose, not the shoulder. Planned for the step after the light combo.
- **Health bar:** like Elden Ring. It appears when you lock on or hit the dummy, and fades about 5 s after the last hit when you're not locked on.
- **Damage numbers:** yes, the combo total (the number adds up across a combo). A yellow chunk shows the lost health, then drains.
- **This step:** hitboxes + health bar + the 3-hit light combo (so real swings test the hitboxes). Heavy, guard and running attack come next.
- **The 4 Elden Ring movement videos** (unarmed / light / medium / heavy): later, each weapon class gets its own idle, walk and run style. The longsword counts as "medium".

## Sword v2 (2026-10-15): longer, realistic, PBR steel

User request: "rebuild the sword more realistic, blade 15–20 % longer, real metal". The user chose:
- blade +18 %;
- the hitbox follows the visible blade (a little more reach; damage and combos unchanged);
- the Elden Ring Longsword design, made more detailed.

**Model** (`SoulslikeAnim/longsword.py`, `build()`; Blender scene "Weapons"):

| Part | v1 | v2 |
|---|---|---|
| Blade | 2.6 long, simple fuller | 3.07 long. Bevelled edges, a fuller from 7 % to 76 % that fades out, a defined point. The tip is 3.705 from the grip centre. |
| Guard | straight bar 0.86 | 0.9 octagonal quillons, a centre block with langets up the blade, end knobs |
| Grip | ridged rings | the same 1.12 length (fits the fist), a spiral leather wrap |
| Pommel | wheel | wheel with a rim and raised bosses, peen block |

- The grip centre and axis are unchanged: the weld, the hand hold and all clips still fit.
- Every part has UVs. The blade's UVs run lengthwise, so the brushed steel runs along the blade.

**PBR** (Roblox `SurfaceAppearance`): `longsword.textures()` renders tileable maps for steel, iron and leather into `SoulslikeAnim/sword_tex/`. Each kind has colour, roughness, OpenGL normal and metalness maps. Normals and data maps use the Raw view transform.
- **Steel:** fine lengthwise brushing, faint uneven polish, sparse scratches, roughness about 0.3, metalness 1.
- **Iron** (guard, pommel): darker, pitted, roughness about 0.45.
- **Leather:** dark brown grain and creases, roughness 0.8, not metal.

![](../references/media/sword_pbr_maps.webp)

**Assets:**
- Model 125442153516023 (FBX).
- Images (colour / metal / normal / rough):
  - steel: 104474773088047 / 135856999815014 / 140447708676667 / 106433413676714;
  - iron: 80297160153848 / 118403528330905 / 126164081667935 / 112499022648192;
  - leather: 130978878902499 / 125901965405436 / 136332190584683 / 102040699997735.
- `ReplicatedStorage.Weapons.Longsword` was replaced. The old one is in `ServerStorage.Backups.Longsword_v1`.

**Clipping fixes for the longer blade:**
- `S.audit_weapon` now reads the tip from `longsword.TIP`; it had 2.6 hard-coded.
- With the old 30° rest tilt, the tip went down to −0.17 (floor) in Idle, JumpAttack, the landings and more.
- Fixes:
  - `IDLE_TILT` −30° → −24°, in both `soulsanim` and `WeaponService.HAND_GRIP`;
  - the Grip bone was rebuilt;
  - the deep-landing hold was raised (blade z 0.7 → 0.9);
  - Light2's wind-up was searched to a pose that clears both the head and the left arm: cock (0.92, −0.2, 0.22);
  - RunAttack's "across" pose was searched to (0.85, −0.38, −0.15), which clears the left thigh.
- Result: all 39 clips have the blade at least 0.12 above the floor and 0 samples inside the body. In the game, the idle tip sits 0.26 above the floor.
- All clips were rebuilt and re-imported, with the 15 markers. The old clips are in `ServerStorage.Backups.LongswordClips_v1`.
- `CombatConfig.bladeEnd` 3.22 → 3.70. The trail's tip attachment and the hitbox follow it.

![](../references/media/sword_v2_idle.webp)

In the game (playtest), the blade's SurfaceAppearance is tinted to 196/198/202, which tones the polished steel down about 20 % (it read too white under the open sky):

![](../references/media/sword_v2_ingame.webp)
![](../references/media/sword_v2_model.webp)

Tests (playtest 2026-10-15):
- The sword equips with PBR on all 4 parts, and the idle tip sits 0.26 above the floor.
- The chain L1 → L2 → L3 did 110 + 110 + 150 = 370 damage.
- The walking dummy took 5/5 hits, and the server rejected none.
- The trail tip attachment is at 3.70.
- 2 players: wind-up, swing, dust and hit arrived exactly once each on both clients.
- No errors.

## Holding poses, current (2026-10-14 evening)

The user changed the idle to Elden Ring's. **The shoulder carry is gone.** The holds below replace the 2026-10-13 table that follows it.

| Hold | Used by | Pose |
|---|---|---|
| rest | idle; the start and end of every attack; default for clips with no schedule | The sword sits straight in the right fist (`natural`). The arm hangs relaxed and a little forward (`REST_ARM = [2, 10, 5, 6, -4]`), the blade about 33° down with the tip ahead of the feet. The left arm hangs loose. |
| restup | strafes, walking back, hit stagger, the end of walk stop / sprint stop / landing | The same, with the blade a little flatter, so body dips don't put the tip on the floor. |
| walklow | walk, walk start, pivots | `natural`, the arm keeps part of the walk swing. |
| trail | sprint, running jumps | `natural`: the hand low at the right hip, the blade forward and down (Elden Ring 1080p frames). The sword arm barely swings. |
| jumplow / landdeep | jumps, landings | Low hold, raised for deep landings. |
| low | crouch | Forearm up, blade about 35° up. |
| dodge | quicksteps, death | Arm out, blade swept back and out. |

Attacks begin from the low hold, like Elden Ring's R1, which raises the sword from the low idle.

## Holding poses (2026-10-13)

User choices:
- **Idle:** sword resting on the right shoulder.
- **Walk:** small sway. **Sprint:** the sword trails low behind.
- **Left arm:** normal swing, slightly forward in a guard.
- **Other moves:** crouch, jump and dodge are all covered, so the sword never flails.

The holds per clip:

| Hold | Used in | Look |
|---|---|---|
| rest | idle, walk, start/stop, pivots, strafes, all standing and walking jumps, landings, heavy landing | Fist in front of the shoulder (arm 15° forward, elbow 120°). The blade passes over the top of the right shoulder and points back and up. |
| trail | sprint, running jumps, run landing | Arm swung back (-28°, elbow 22°). The blade trails behind, low, edge down. |
| side | waypoint in SprintStart and SprintStop | The blade swings out to the side, so the rest↔trail change goes around the arm, not through it. |
| low | crouch idle, crouch walk, crouch enter and exit | Forearm raised (arm 10° forward, elbow 75°, wrist 10°), blade **about 35° up** and forward, in line with the wrist. Changed 2026-10-13 at the user's request: the first version held the blade flat forward, which looked wrong for the wrist; the user wanted it raised 20–45°. The arm pose was searched so the sword sits in the fist with no extra twist. Playtest: 34–35° while crouch-walking, lowest point 1.1 studs above the floor, never inside the body. |
| dodge | quicksteps (from 18% to 65% of the clip, then back to rest) | Arm out for balance (28°). The blade swept back and out, away from the legs. |

How it's built: [[Blender-Animation-Pipeline|Blender animation pipeline → Weapon clips]]. In the game:
- `ReplicatedStorage.SoulsMovement.WeaponClips.Longsword` holds 31 KeyframeSequences.
- `AnimLibrary.build(..., weapon)` uses them in place of the base clips.
- `LocomotionController` reads the character's `Weapon` attribute (it waits up to 2 s) and loads the matching set.
- `WeaponService` attaches the sword with the `WeaponGrip` Motor6D.

Tests (2026-10-13):
- Blender audit of all 31 clips: the blade never goes below the floor (lowest 0.26 studs, in SprintStop).
- The blade touches no body part, except the blade base grazing the right upper arm for about 2–4 frames at the end of the quicksteps and in SprintStart/SprintStop.
- In a playtest, every hold worked: idle and walk on the shoulder, sprint trailing behind, crouch low.
- A backstep in the playtest: lowest blade point 1.59 above the floor, 0 samples inside the body. Jumps worked, with no errors.

Known limits:
- Switching weapons mid-life would need the tracks reloaded. For now the weapon is set on spawn.
- The arm graze at the end of the quicksteps is visible only if you look closely.

## Elden Ring longsword research (fextralife)

- Weight 3.5, damage Standard/Pierce, 110 physical. Scaling Str D / Dex D. Skill: Square Off.
- 1H R1: a 5-hit chain of diagonal and horizontal strikes, ending in a downward diagonal.
- 1H R2: a thrust, then an uppercut on the second press.
- Running R1: horizontal left to right. Running R2: downward slam.
- Backstep R1: diagonal. Rolling (dodge) attack: thrust.
- Jump R1: horizontal right to left. Jump R2: downward slam.
- 2H: R1 diagonal and vertical; R2 horizontal, then uppercut.

## Model

- Blender script: `Documents\SoulslikeAnim\longsword.py`. Call `build()` to rebuild it in the "Weapons" scene of `SoulslikeAnims.blend`.
- Export: `Documents\SoulslikeAnim\Longsword.fbx`, with Y up and -Z forward. It has four meshes: Blade, Guard, Grip and Pommel.
- Dimensions (1 Blender unit = 1 stud):

| Part | Size |
|---|---|
| Grip | 1.12 long |
| Crossguard | 0.86 wide |
| Blade | 2.6 long, 0.18 wide at the fuller |
| Wheel pommel | radius 0.15 |
| Total | about 4.1 studs |

- Why the grip is long: the blocky R15 hand is about 0.98 × 0.32 × 1.03 studs. A real-proportion grip (0.54) disappears inside the fist and buries the guard. With a 1.12 grip, the guard sits just in front of the knuckles (0.60 in front of the hand centre; the hand face is at 0.51).
- Materials:
  - Blade: polished steel.
  - Guard and pommel: dark iron.
  - Grip: very dark leather.

## Game setup

- `ReplicatedStorage.Weapons.Longsword`: the real Blender mesh. It has four MeshParts (Blade, Guard, Grip, Pommel) and the attribute `AssetId`.
  - Uploaded as Model asset **128003962993282** (Open Cloud, 2026-10-13). The FBX imported at exact stud scale with the correct orientation, with no fixes needed.
  - Grip's centre is the middle of the handle, and its +Y axis points to the tip.
  - Roblox materials:

| Part | Material | Colour |
|---|---|---|
| Blade | Metal | 176,178,182, reflectance 0.05 |
| Guard and pommel | Metal | 48,47,50 |
| Grip | Leather | 40,29,22 |
- `ServerScriptService.WeaponService`:
  - On spawn, it clones `Weapons[player:GetAttribute("Weapon") or "Longsword"]` into the character as `EquippedWeapon`.
  - Each part is welded to Grip with an explicit `Weld`. Grip is attached to `RightHand` with the `WeaponGrip` Motor6D (C0 = HAND_GRIP), so animations can move the sword.
  - All parts are massless and have no collide, touch or query.
  - It sets the character attribute `Weapon`.
- HAND_GRIP:
  - The handle runs front to back through the fist.
  - The edges face up and down.
  - The blade is tilted 30° forward-down at rest (`IDLE_TILT`), like Elden Ring's one-handed low idle.

## Tested (2026-10-13)

- The guard sits 0.60 in front of the hand and the tip 3.24 forward. With the tilt, the tip is 1.14 studs above the floor at idle.
- Walking for 3 s: 0 of 990 blade samples are inside the legs.
- There were no errors in the log.
- Bug found and fixed: `WeldConstraint`s created before parenting captured the wrong offset (the blade stayed 50 studs away). Use `Weld` with `C0 = grip.CFrame:ToObjectSpace(part.CFrame)`.

## Status / to do

- Done: the real mesh is in the game and was checked in a playtest.
- The user must save or publish the place to keep it.
- Not yet checked: sprint, dodge and crouch clipping with the sword.
- Done: the holding poses (see above).
- Done (2026-10-14): the 3-hit light chain, hitboxes, damage and health bars. See [[Combat|Combat]].
- Next: heavy attack (hold LMB), RMB guard, running attack.

Related: [[Roadmap|Roadmap]], [[Blender-Animation-Pipeline|Blender animation pipeline]], [[Lock-On|Lock-on and training dummies]]
