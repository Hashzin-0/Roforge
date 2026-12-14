---
tags: [rig, character, r15, avatar]
date: 2026-10-23
---
# Player character rig (2026-10-23)

The user asked to swap the blocky R15 for a smooth R15 mesh avatar, the Studio model **"r15 main rig"** (Roblox "Man" bundle, torso 376532000), and to use it for all future animations.

## In the game
- `StarterPlayer.StarterCharacter` is a clone of `workspace["r15 main rig"]`; every player spawns as it.
- Its joints are **AnimationConstraints** (the new avatar joints), not Motor6Ds. The Animator plays our KeyframeSequences on them. `LocomotionController` already handles both joint types (the root lift moves the HRP attachment).
- **Tested:** the character spawned with HipHeight 2.01 (auto-scaled), our idle playing, `Animate` disabled by our controller, the greatsword welded and on the shoulder, no errors.
- **To undo:** delete `StarterPlayer.StarterCharacter`.

## Proportions vs the blocky rig
| | Blocky (rig.json) | Man (rig_man.json) |
|---|---|---|
| UpperTorso | 2 × 1.6 × 1 | 1.82 × 1.77 × 1.11 |
| Shoulder pivot (from UpperTorso centre) | ±1.0, 0.56 | ±0.91, 0.47, 0.04 |
| Arm: shoulder → elbow → wrist → grip | ~1.64 reach | ~1.55 (shorter) |
| Hand | 1 × 0.3 × 1 | 0.69 × 1.10 × 0.74 (taller) |
| Joint offsets | on the axis | small z offsets (+0.04…0.15) |

## For Blender (future)
- `SoulslikeAnim/rig_man.json` holds the exported part sizes and joint attachment CFrames. The raw JSON is also in `ServerStorage.RigExport_ManR15`.
- The builder (`soulsanim.py`) still reads the blocky `rig.json`. Switching means:
  - building the Blender R15 from `rig_man.json` (joint frames = attachments);
  - re-tuning the constants (ANKLE_H, FOOT_HALF, CENTERS, the hand / grip offset, the greatsword holds and two-hand spacing);
  - re-exporting every clip.
- Until then, existing clips play on the new body with the old joint offsets. Rotations transfer, but the sword grip and the two-hand spacing are ~0.1 stud off.

## Weapon in the mesh hand (2026-10-23)
- The user: the handle "should fit the hand". In the shoulder rest the handle ran past the fist.
- **Done:** `WeaponService` now holds the handle at the mesh hand's own `RightGripAttachment` (−0.078, −0.147, 0.14 in hand space; Roblox's tool-grip point inside the curled fingers) instead of the blocky (0, −0.08, 0). Blocky hands keep the old value. Backup: `ServerStorage.Backups.WeaponService_preMeshHand`.
- **Test** (posed dummies with the Greatsword Idle frame in Edit mode, `_GripA/B/C`):
  - The handle only sits *inside* the fist when it runs along the fist's hole axis, **with no 24° IDLE_TILT** (dummy B): the handle enters the bottom of the fist, the guard sits on top. This matches the user's ER reference photo.
  - With the tilt, it crosses the fist diagonally and pokes out.
- **Why it isn't a one-line fix:** the tilt is part of every clip's grip frame (`soulsanim.HAND_GRIP` = `WeaponService.HAND_GRIP`, and the export writes the Grip pose relative to it). The greatsword clips place the sword and solve the hands to it, so changing the in-game C0 alone would rotate the sword 24° in every clip.
- **Proper fix:** a per-weapon grip (Greatsword: no tilt, the mesh grip point) in both `WeaponService` and `soulsanim` (HAND_GRIP / grip_rest / export / the Grip bone rest), then rebuild and re-import all greatsword clips (38 movement + 3 light). This is best done together with the Blender rig rebuild from `rig_man.json`.

## Rig rebuild + greatsword grip (2026-10-23, later)

**Blender**
- `soulsanim.py` now builds on the Man body by default:
  - `SOULS_RIG` env var; default `rig_man_compat.json` (rig_man.json in rig.json's format, joints ordered parent-first);
  - `SOULS_RIG=rig.json` gives the old blocky rig;
  - `MAN` flag; Man foot constants: `ANKLE_H` 0.347, `FOOT_TOE` 0.877 / `FOOT_HEEL` 0.365 (asymmetric foot);
  - box previews of the Man part sizes (no OBJ).
- Blend files: `SoulslikeAnims_man.blend` (the Man rig); `SoulslikeAnims.blend` stays blocky (it holds the longsword and the published clips).
- **Per-weapon grip:** `HAND_GRIPS["Greatsword"]` holds the handle at the mesh hand's RightGripAttachment (−0.078, −0.147, 0.14), **no tilt**. Both `add_weapon` and the TH rig rebuild when the grip changes; the export writes the Grip pose relative to the weapon's grip. Build scripts must set `S.CUR_WEAPON` before `add_weapon`.

**Studio**
- `WeaponService`: on mesh hands the Greatsword C0 = RightGripAttachment, no tilt; other weapons keep the tilt.

**Greatsword clips**
- The 38 movement clips are rebuilt on the Man body and imported.
- The 3 light attacks are still the blocky-built v6/v5 keys, re-exported with a Grip pose that corrects old grip → new grip, so the sword stays where it was built.
- Backups: `WeaponClips_Greatsword_preMan`, `PublishedAnims_preMan`.
- The `Greatsword` id set is emptied, so Studio plays the local clips. **Publish before going live.**

**Man-body numbers** (`bg_manprobe`)
- Shoulder → wrist is only **1.26 studs** (upper arm 0.69, forearm 0.57); the grip is 0.6 below the wrist.
- Mesh fist depth along the grip is 0.74, so `TWO_HAND` −0.78 = fists touching.

**Not done: the light attacks on the Man body**
- Their two-handed keys were tuned for the blocky arms: the left wrist misses the grip by up to 1.6 and the hilt clips the deeper torso (solver costs 6–25 per key).
- Lowering the grip points (`MAN_TH_SHIFT`) didn't help.
- They need new keys authored for the Man reach, which is the next animation job.
- Movement clips on the Man body: right-hand miss ≤ 0.18, hilt clear.

## Fix: the greatsword fell off the shoulder in Studio (2026-10-23, user screenshot)
- **Cause:** with the `Greatsword` id set emptied, `PublishedAnims.id` fell back to the **Base** set's published Idle (unarmed), so the sword hung in front.
- **Fix:** `PublishedAnims.id` now plays a set's own local clip (Studio `register`) when that set has no id for it, before falling back to Base. Live servers still fall back to Base until the clips are published.
- **Verified in play:** idle tip at (−1.07, 3.53, 3.49) from the root, up and back over the shoulder, leaning in (same as Blender).
- **Verified in Edit:** an FK dummy close-up shows the closed fist around the handle and the guard on top (like the ER reference).
- Note: the greatsword model runs along the Grip's **+Y** in Roblox; measure the tip with `grip.CFrame * Vector3.new(0, 5.5, 0)`, not +Z.

## Greatsword shoulder rest v4: the Guts rest (2026-10-23)

- **User:** the old rest was an overhand pinch with a "chicken wing" elbow (fist above the shoulder, elbow up and out). Wanted: a power grip with the palm toward the neck, the shoulder down, the elbow 90°, "like Guts" (Berserk figure), and the sword still on the shoulders.
- **Found by FK** on the Man body (scratchpad `p_guts.py`), then read back as a hold:
  - upper arm out to the side, about 25° below the shoulder; elbow 89°, 0.39 below the shoulder;
  - forearm up, fist beside the head (0.65 above the shoulder), 25° radial deviation so the blade lies level;
  - blade flat across the shoulders behind the neck, handle out to the right.
- **Code:** `GS_REST` grip `(-1.677, -0.176, 4.157)`, rest_pt `(0.108, -1.074, 4.244)`, flat `(-0.448, -0.894, -0.026)`. `carrywalk` and `carrytight` use the same blade. `carryout` (left dodges) sets rest_pt `(0, -1.5, 4.2)`, since the head leans into the blade there. `TH_POLES["R"] = (-0.43, -0.524, -1.11)` (out, back, down), `TH_VER = 4`. Backup: `soulsanim_before_guts.py`.
- **Grip:** `WeaponService` C0 / `HAND_GRIPS` unchanged. The blade comes out of the thumb side of the fist (hand -Z), so the fist is upright with the palm in.
- **Checks:** all 38 movement clips have hand miss 0 and blade/hilt in body 0. Exported to `GreatswordMan.rbxmx`.
- **v4.1 (after the `anim-critic` review):**
  - fist lower; radial deviation 10° (25° was past the wrist's ~20° limit); forearm leaning in;
  - elbow 78°, 0.49 below the shoulder;
  - blade tip ~14° up, like the Guts figure, its flat on the shoulders (axis 0.56 above the torso top);
  - chest roll −4° more, so the right shoulder dips under the load;
  - `TH_POLES["R"] = (-0.377, -0.42, -1.197)`, `TH_VER = 5`.
  - Imported into Studio (`WeaponClips.Greatsword`, backup `ServerStorage.Backups.WeaponClips_Greatsword_preGuts`). Studio mesh check: the handle goes through the closed fist right below the guard.
- **Critic items not done:**
  - the blade bob on walk (the sword rides the chest);
  - a full 90° elbow (78° is the closest that keeps the blade level).
- Sheet: ![[greatsword_rest_v4_guts.webp]]
- **Lesson:** sword roll in the hand. With a forearm-up fist, ulnar deviation tips the thumb side (the blade) UP and radial deviation tips it down.
- **Hand-editing dummy (2026-10-23):** `workspace.GreatswordIdle_Dummy` is the Man body with the greatsword on a `WeaponGrip` Motor6D (WeaponService's C0) and the current idle in `AnimSaves.Greatsword_Idle`, so the user can tweak it in the Animation Editor. The user found the v4.1 wrist/hand rotation too much. When the user saves an edit, copy it into `WeaponClips.Greatsword.Idle` and feed the change back into `GS_REST`.
  - The `Weapons.Greatsword` template has no Blade→Grip weld (WeaponService welds at runtime). The dummy needs a `Weld` Grip→Blade (C0 = the template's offset), or the blade stays behind at the origin. The new Clip Editor keeps its saves in `ServerStorage.RBX_ANIMSAVES` (the user migrated `Greatsword_Idle` there).

## Greatsword shoulder rest v5: the user's own pose (2026-10-23)

- **Source:** the user posed the dummy's arm in the Clip Editor without saving; the saved `RBX_ANIMSAVES` copy was unchanged. I read the dummy's live part CFrames instead. Fist in front of the right shoulder at chin height; blade diagonal back over the shoulder behind the head (the ER rest).
- **Turned into a hold** (scratchpad `p_user.py`):
  - the Roblox torso-local grip is mapped into Blender (calibrated on the old idle's grip, error 0), then converted to `GS_REST` grip `(-1.234, 1.182, 3.946)`, rest_pt `(-0.509, -0.614, 4.444)`, flat `(-0.912, -0.287, 0.293)`;
  - the pole comes from the user's elbow: `TH_POLES["R"] = (-0.768, 0.965, -1.307)`, `TH_VER = 6`.
  - The moving holds needed the blade further back and out, or the head (which leans forward) hits the blade: `carrywalk` / `carrytight` rest_pt `(-0.8, -0.95, 4.4/4.55)`, `carryout` `(-0.95, -1.05, 4.5)`.
- **Result in Studio:** grip and hand match the user's pose exactly (0°, 0.00 studs). The upper arm differs by 16° and the elbow is 105°, not 87°: the user's edit moved the joints (shoulder 0.18, elbow 0.36, wrist 0.07 studs), shortening the arm, which can't happen in a real clip. All 38 clips are clean (hand miss 0, no blade or hilt in the body). Backup: `soulsanim_before_userrest.py`.
- **Lesson:** a Clip Editor pose can translate joints. Read back only the hand/grip, not the elbow angle, and tell the user.

## Slim "Man" candidate (2026-10-25, NOT the player yet)

Why: vs Elden Ring's c0000 skeleton (scaled to the same neck height), our Man's shoulder joints are 2.1x wider (1.82 vs 0.87 studs), hips 1.9x, shins 0.72 vs 1.08. That width is what pushes ER-style 2H poses into the torso.
- `workspace.Man_Slim` = a clone of `StarterPlayer.StarterCharacter` (same Man meshes, not blocky), each MeshPart's Size and its rig attachments scaled (attribute `SlimScale`): UpperTorso width 0.62 / LowerTorso 0.65 / depth 0.85; arms 0.8 thick x 1.25 long; thighs 0.75 x 1.3; shins 0.72 x 1.75; hands 0.85; feet 0.8 x 0.9. HipHeight 2.82, neck 4.78 studs above the ground (was 3.97).
- Normalised to neck 3.97 vs ER: shoulders 0.94 (0.87), hips 0.54 (0.53), upper arm 0.66 (0.72), forearm 0.57 (0.59), thigh 1.05 (1.13), shin 1.01 (1.08), hip height 2.34 (2.47).
- Switching it in means: back up the current StarterCharacter, export a new rig json (`rig_man.json` / `_compat`) + `man_mesh.json` from it, rebuild every Man clip (movement + greatsword), re-check the camera height, hitboxes and the sword grip.

## "Man_ER" candidate (2026-10-25, replaces Man_Slim; NOT the player yet)

User: "more Elden Ring like", smaller head, correct measurements, then "shoulders seem small" and "look a little better". `workspace.Man_ER` = the same Man meshes, per-part scales in its attribute `ERScale` (joint attachments scaled separately from the meshes):
- Joints match ER's c0000 (same 3.97 neck height, so the player's height is unchanged): hips 0.53 apart, upper arm 0.72, forearm 0.59, thigh 1.12, shin 1.05, hip height 2.50 (ER 0.53 / 0.72 / 0.59 / 1.13 / 1.08 / 2.47). **Shoulder joints 1.06 apart** (ER 0.87): widened after the user said the shoulders looked small.
- Meshes: chest 0.82 wide, waist 0.74, head 0.84, thighs thicker than shins (tapered), torso height 0.77. HipHeight 2.51.
- Known look issue: a visible seam where the shortened UpperTorso meets the LowerTorso.
- **2026-10-25: Man_ER is now `StarterPlayer.StarterCharacter` for the user to test** (Animate carried over). Old body: `ServerStorage.Backups.StarterCharacter_Man_preER` (swap back = destroy StarterCharacter, clone the backup in, rename). Playtest: spawns, Running, no errors, head 4.41 above the ground, feet 0.10 up; the Humanoid settles HipHeight at 2.01 (not the 2.51 I set). All clips are still the OLD body's: they play (rotations transfer) but poses, reach and sword clearance aren't tuned for the new joints. AnimLibrary's procedural gaits use leg lengths (L1/L2) that may be the old ones.
- **Fix (user: "there is no new body"):** at spawn Roblox's `Humanoid.AutomaticScalingEnabled` re-applied every part's `OriginalSize` / attachment `OriginalPosition` (69 values) and rebuilt the old body. Now `AutomaticScalingEnabled = false` and all Original* values hold the new sizes. Playtest: the new body spawns (shoulders 1.06, HipHeight 2.51, feet on the ground, head 4.50).
