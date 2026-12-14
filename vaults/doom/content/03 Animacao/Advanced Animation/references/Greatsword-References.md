# Greatsword (Elden Ring colossal sword): references and model (2026-10-22)

The user's next weapon after the finished longsword. Sources: [Fextralife: Greatsword](https://eldenring.wiki.fextralife.com/Greatsword), video [Elden Ring Attack Animations: Greatsword](https://www.youtube.com/watch?v=V6O_sMDWxDQ) (Video Game Animation References; use it for the moveset, back camera). The user's modelling brief is the "senior 3D asset artist" prompt (blocking → questions → compare → adjust → shading).

## Wiki facts
- Colossal Sword, weight 23, STR 31 / DEX 12, scaling C/E, skill Stamp (Upward Cut). "A coarse iron lump", a nod to Guts' sword.
- 2H R1 combo 599 / 419 / 419; 2H R2 is two hits (636 each), charged 1394; jump 2H R2 929. No dimensions on the wiki.

## Look (user's 4 images)
- Dark iron slab with one central fuller, a short triangular point, a cube-like block guard only a little wider than the blade, a long two-hand grip (right hand under the guard, left lower), a ringed neck and an elongated flared pommel.
- Carried **on the right shoulder**, blade back and up (all three in-game shots).
- The in-game blade has red stains: we use rust/oxide only (no blood, see the moderation rule).

## User decisions (2026-10-22)
- 7.4 studs total (~2.5 m on our 5.2-stud character), blade 1.0 stud wide, ~3k triangles + PBR maps, carried on the right shoulder.

## Model: `SoulslikeAnim/greatsword.py`
- Studs, built along +Z, origin = the right hand's grip centre (weld). `TIP`, `LEFT_HAND` (for the two-hand IK), `TOTAL`, `tris()`.
- v1.1 blocking: blade 4.55 × 1.0 × 0.24, fuller 0.26 wide to ~80 %, guard 1.22 × 0.48 × 0.40, grip 2.2 (r 0.13, wrap + collars), pommel 0.44. Total 7.59, 2,184 triangles.
- v1 → v1.1 after comparing: blade 0.17 → 0.24 thick (read as a needle from the side), chunkier guard, thicker grip, ball pommel → ringed flared teardrop.
- Sheet: ![[greatsword_v1_blocking_vs_er.webp]]

## v1.2: detail + textures (2026-10-22)
User: guard 1.15×, grip rings, a little edge damage, texture it, add rust.
- Guard 1.15 wide; fuller 0.16 wide to ~85 %; 6 shallow edge chips (0.03–0.06 deep, `CHIPS`); grip: 2 collars + 3 thin iron bands.
- `finalize()` joins everything into one mesh `Greatsword` (one MeshPart, one SurfaceAppearance) with a smart-UV atlas: **3,124 triangles**.
- `bake()` (Cycles, background): a procedural material from face masks (`part`, `fuller`, `honed`) + bevel edges + AO: dark forged iron with hammer mottling and lengthwise scratches, worn lighter honed edges, dark oxide in the fuller, brown-orange rust patches with pitting (never blood red), dark leather. 1024 px maps in `SoulslikeAnim/greatsword_tex/` (color sRGB; rough, metal, normal non-colour; normal is OpenGL tangent space).
- Files: `SoulslikeAnim/Greatsword.fbx`, `GreatswordModel.blend`. Build script pattern: scratchpad `bg_gs3.py` (read_homefile → build → finalize → bake → export → renders).
- Tuning lessons: AO cavities on narrow bevel faces rusted every edge (cut to 0.35); the honed mask must skip the fuller walls (they also face sideways).
- Sheet: ![[greatsword_v1_2_textured_vs_er.webp]]

## In Studio (2026-10-22)
- Uploaded with the robloxstudio MCP (all approved): mesh Model **129269288316142** (FBX → one MeshPart 1.15 × 7.59 × 0.48); maps (decal → image): color 114049679697482 → **116596386541782**, normal 84422369333876 → **106714233301594**, rough 101267597644630 → **80165570009397**, metal 128551512250202 → **87010998828825**.
- `ReplicatedStorage.Weapons.Greatsword`: invisible `Grip` part at the weld point (PrimaryPart, WeaponService needs it) + `Blade` MeshPart at (0, 1.705, 0) with the SurfaceAppearance. Attributes: Version, AssetId, BladeEnd 5.5, LeftHand -1.05.
- Not equipped yet: DEFAULT_WEAPON stays Longsword until the greatsword has its own WeaponClips + CombatConfig entry (WeaponService's HAND_GRIP is the one-hand longsword grip; the greatsword needs its own two-hand grip offset).
- Checked in Studio beside Dummy1: size and textures read correctly.

## Weapon bar (2026-10-22, user: "a little bar to choose which sword is in my hand, using that sword's animations")
- `StarterPlayerScripts.WeaponBar` (LocalScript): 5 dark slots at the bottom centre, keys 1–5 or click; each slot shows the weapon model in a ViewportFrame (no icon uploads); the held weapon's slot gets a gold border. No swapping mid-attack, dodge or guard.
- `CombatConfig.Hotbar = { "Longsword", "Greatsword" }`. Remote `SoulsCombat.EquipWeapon` → `WeaponService` (validates the name is on the bar, alive, 0.5 s cooldown, keeps `player.Weapon` for respawn) → `equip`, which now also sets the character's `ClipSet` (model attribute `ClipSet`, else the weapon name) **before** `Weapon`.
- Controllers reload on the character's `Weapon` change and read clips from `ClipSet`: CombatController `loadWeapon`, DefenseController `loadWeapon`, LocomotionController `loadTracks` (swaps the clip set and resumes the same loop).
- **Placeholder:** `Weapons.Greatsword` has `ClipSet = "Longsword"` and `Config.Weapons.Greatsword` is a clone of the longsword's (blade 0.9–5.5, width 1.0). Remove both when the greatsword's own clips exist.
- Tested in play: swap to Greatsword and back, Light1 and Guard play, a bad name is ignored, no errors. Backups: `ServerStorage.Backups.*_preHotbar`.

## v1.3: "why is the sword transparent?" (2026-10-22)
- Cause: ~80 % of the blade's faces pointed **inward** (the loft's `recalc_face_normals` failed on the degenerate tip rings). Blender draws both sides, so the renders looked fine; Roblox culls back faces, so in game you saw the inside of the far side through the near one.
- Fix: `_orient_outward()` in `finalize()` (recalc, then flip any connected piece with negative signed volume). Check: blade faces 600 outward / 120 inward (the inward ones are the fuller's side walls, which really face the centre).
- Re-uploaded: mesh **79751811195316**; images color **84300089246219**, normal **105288358323188**, rough **83768768262329**, metal **99024196917602** (the v1.2 ids above are superseded). `Weapons.Greatsword.Blade` swapped; checked in Studio: solid and textured.

## Animation refs (user 2026-10-22)
- **Use the "[Colossal Sword Attacks]" video** (https://www.youtube.com/watch?v=JOn-ti7_lNI, Video Game Animation References): our sword is ER's "Greatsword", a colossal sword; the "[Greatsword Attacks]" video is the smaller greatsword class. Two-handed time codes: idle 9:46, equip 9:57, guarding stance 10:13, light combo 10:27, heavy 11:21, charged 12:00, running light 12:47, running heavy 13:18, backstep 13:53, rolling 14:24, jump light 15:18, jump heavy 15:47, guard counter 16:18. (One-handed 0:00–9:45, dual 16:34+.)
- Second video: "All Colossal Sword Weapon Moveset Showcase" (https://www.youtube.com/watch?v=WxR6QPR0ke8): mostly skills in dark arenas, little use for the base moveset.
- **User decisions:** batches (1 holds → 2 light combo → 3 heavy + charged → 4 running/jump → 5 guard), Elden Ring speed, always two-handed, keep our parry + guard system but with colossal-fitting animations.
- **2H idle (9:46, back camera):** the blade rests on the right shoulder pointing back and up (~35–40°), both fists on the grip at about shoulder height in front of the chest (left lower), chest turned a little right, wide stance. Guarding stance (10:13): sword upright in front of the body.

## Batch 1: two-handed holds (2026-10-22)
- **Two-handed rig in `soulsanim.py`** (section "greatsword"): sword-driven. Bone `TH_Sword` (child of UpperTorso) is where the grip goes; both arms reach it by IK (`TH_RHand`/`TH_LHand` ride on it, elbows pulled out by `TH_RElbow`/`TH_LElbow`), the hands copy its rotation, so the sword sits straight in both fists. `two_hand(arm, offset)` builds/unmutes it (`TWO_HAND = {"Greatsword": -0.85}`), `None` mutes it for one-handed weapons. Holds give `grip` (point) + `rest_pt` or `blade` + `flat` + `chest_add`/`pel_add`; `sword_frame()` / `set_sword()`.
- Why: the one-handed way (aim the blade from a keyed right arm) could never get the left fist onto the grip; R15 arm bones reach only 1.64 studs (searched ~20k arm poses).
- **Carry (searched):** grip (-0.45, 1.0, 3.75), blade through (-1.25, -0.3, 4.65) over the right shoulder (~35°), chest 18° right. Variants: `carrywalk`, `carrytight` (jumps/quicksteps), `carryout` (quickstep left: the head leaned into the blade).
- **Checks, all 38 clips:** both fists on the grip (IK miss 0.000), lowest blade point 1.9 studs above the floor, the blade clips the body in one sample only (QuickstepLeft, head, 1 frame). In game: right fist at the grip, left fist 0.88 lower on it.
- **Published** (38 clips, ids in `PublishedAnims.Sets.Greatsword` + `published_ids.json`). `WeaponClips.Greatsword` imported; `Weapons.Greatsword` ClipSet = "Greatsword". Attacks and parry/guard still borrow the longsword's (`Config.Weapons.Greatsword.fallbackClips = "Longsword"`; DefenseController borrows missing clips too) until batches 2–5.
- Sheet: ![[greatsword_batch1_holds.webp]]

## Batch 1 v2: one-handed shoulder rest (2026-10-22)
User (ER screenshot, one-handed rest): "the two-handed grip looks unnatural" for idle/walk/sprint → every movement clip now carries the sword **one-handed on the right shoulder**; attacks stay two-handed.
- `two = 0` in a hold keys the left-arm IK influence to 0 per frame (`build_weapon_clips`), so the left arm hangs and swings with the clip; `aL_add` [-8, -3, 0, -6, 0] lowers it to the side. `two_hand()` resets influence to 1 for attack clips.
- Searched rest (`GS_REST`): right fist in front of the right shoulder (-0.9, 0.55, 3.6), the blade's flat on the shoulder (`flat` up), through (-1.05, -0.6, 4.62): ~37° up, straight back. Body: chest roll -5 (right shoulder dips under the weight), chest yaw -6; idle `stance` 0.16 wider each side + `sink` 0.08 lower.
- Checks: lowest blade point 1.95 above the floor; one blade sample per frame touches the raised right upper arm at the blade root (not visible). In game: right fist at the grip, left hand hanging at the hip, blade tip 4.0 up and 3.7 behind the root.
- Re-published all 38 (v2 ids in `PublishedAnims.Sets.Greatsword` + `published_ids.json`; the v1 two-handed-carry ids are superseded). Note: freshly uploaded animations take a few seconds to load the first time in Studio.
- Sheet: ![[greatsword_onehand_rest_vs_er.webp]]

## Rest v3 (2026-10-22, user: lock-on angle bad; ER side/back/3-4 screenshots)
User: forearm/arm bend like ER, sword turned 90°, lower (~30° not ~45°), leaning inward from behind (ours leaned out).
- `TH_POLES` (+ `TH_VER` rebuild key): right elbow pole out to the side and up → elbow at shoulder height, forearm bent forward to the fist (was hanging down).
- `GS_REST`: fist (-1.15, 0.7, 3.95), blade through (-0.35, -0.9, 4.88) behind the head: ~31° up, leaning inward; `flat=(1,0,0)` → the wide flat faces sideways (seen from the side, like ER), the edge sits on the shoulder. Walk −0.55 / tight −0.7 / out −1.05 lean less (the leaning head otherwise clips); crouch clips use `carrytight`.
- Checks: 0 blade-in-body samples on all 38 clips, lowest blade 2.03. In game: blade 31° up, tip 1.07 left of centre and 3.5 behind, right elbow out at upper-chest height, left hand hanging.
- Re-published v3 (ids in PublishedAnims + published_ids.json; v1/v2 superseded). Sheet: ![[greatsword_rest_v3_vs_er.webp]]
- Lesson: judge the back view from the game's camera height (behind and above); the low offset render camera hid the inward lean.

## Batch 2: light combo (2026-10-22)
- See [[Greatsword-Light-Combo|Greatsword light combo]]: ER frame analysis, joint spec, checks. Hit 2 = ER's loop + second diagonal (user's choice).
