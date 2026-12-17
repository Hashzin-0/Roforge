---
name: dimensions-scarlet-king
description: "The Scarlet King (682's phase-4 transform) build state, the measured-gate method that finally worked, and the user's hard NOs (no spikes, no fur, no flames on him)"
metadata:
  node_type: memory
  type: project
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-10-21T05:36:50.299Z
---

**What it is:** the Scarlet King replaces SCP-3812 as SCP-682's phase-4 transform. Reference: `WaveSurvival/scp_refs/scarlet_king/` (turnaround + notes.md; `ref/front|side|back|threequarter.png` cropped by `sk_ref_measure.py`, and `ref/measure.json` holds the width/edge profiles).

**Current build:** `Dimensions_handoff/blender/scarlet_king4.py`.
- Set PHASE "blockout" or "forms" before exec. It also needs bl_common.py, which has the cavity / tip_ramp / stroke_attr material options.
- Each rig part (Body, Head, R/L Arm, R/L Leg) is its own metaball sculpt.
- Constants are measured: H_REF = 14.5 studs from the antler tips to the hip crop, Z_HIP = 8; zf(f) / hr(x) convert reference fractions to studs.
- Forms: muscle blobs (V-taper lats, traps, scapulae, erectors, glutes, pecs, abs, arms), softened torso creases, eye sockets with lids and almond eyes (positions measured on the reference), painted brush strokes as a per-vertex "stroke" attribute (6.7k strokes along the muscle flow, baked into the albedo), the approved hands at 1.2 scale with slender fingers, claws, and the antler crown radiating all round.

**Gate tools:**
- `sk_gate.py` renders ortho Workbench silhouettes vs the ref panels, gives IoU and band diffs, and writes review/<TAG>_front|side.png overlays.
- `sk_sheet.py` makes the side-by-side compare sheet (clay or material).
- Blockout scores went from 0.67 / 0.63 to 0.85 / 0.80 (front / side).

**The user's hard NOs (2026-10-19):**
- NO spikes or fur on the body ("this guy has a million spikes ... not a hair spiky beast"). The reference's strokes are PAINT, not geometry.
- NO flames ("just dont make the flames") — code is off behind WITH_FLAMES.
- NO stacked balls or sticks; NO flaky cards.
- The hands as built are approved.

**User asks that are now applied:** "make his body exactly like the reference"; "the back needs to be better, a V taper, he has hip dips, make him look strong".
- Stacked muscle blobs got "that is not a v taper, it's supposed to be smoother". The user then sent a bodybuilder's back photo: "this is a v taper see how natural it is".
- Fix (v5): the Body is now a single LOFT (`build_torso` in scarlet_king4.py), not metaballs.
  - Sections are superellipses. A "lat wing" term (`LK`) widens the back side behind the arm: widest at the armpit (f 0.46, 0.246 H), one smooth curve in to the waist (f 0.8, 0.13 H), a gentle flare into the hips.
  - The anatomy is soft numpy pushes into that one surface: the spine channel, erectors, shoulder blades, teres, glutes and cleft, plus the front's mound, sockets, pecs and abs.
  - `arm_joints(sx)` hangs the arms slightly out, with round deltoid caps below the traps' slope.
  - Gate: 0.833 / 0.793.

- v6 (the user on v5: "legs too bulky, V needs to be more noticeable, bigger delts, bigger clavicles, more eyes at the bottom of the stomach instead of abs, the chest looks like boobs"):
  - Slimmer thighs (r 1.12) with tapered calves.
  - Arms out on a wider girdle; deltoids 0.118 H.
  - Rear outline: 0.264 H at the armpit, 0.124 H at the waist.
  - Pecs = `pec_plates`: flat fans thickening to a hard lower edge that sweeps up into the armpit. Round dome pecs read as BOOBS, so never use them.
  - S-curve clavicle ridges.
  - 9 more eyes in EYES_REF down the lower stomach; no abs.
  - Front IoU fell to 0.805 because the shoulders are wider than the reference, as the user asked.

- v7 (the user: "his arms just look big, make it more defined"):
  - Each arm is a sculpted loft (`build_arm`/`arm_detail`): four-reach sections AR_OUT/IN/FR/BK, angle-around-the-arm bumps and grooves for the deltoid heads + V insertion, biceps, triceps horseshoe, elbow, brachioradialis, extensors and flexors.
  - The loft is joined with the approved metaball hand, voxel-remeshed (0.045), and the wrist seam melted with a weighted Smooth modifier.
  - Vertex groups live on the MESH, so swapping ob.data drops them.
  - Gate: 0.80 / 0.796.

- v7 arms: the user said "it looks good".
- v8 head (the user: "his skull looks like 2 circles, give him a jawline", then "dont give him eyes or mouth", then "wider skull and give him a ramus"):
  - The head is a loft (`build_head`, tables HF/HW/HYF/HYB); the back half is squared in the jaw band so the jawline is a real corner.
  - HYB drops near vertical from f 0.2 to the jaw angle at f 0.265 (the ramus), then runs forward to the chin.
  - Pushes: a soft angled brow, the centre ridge, cheekbones and hollows, temples, the chin, the 3D jawline, the ramus edge, the gonial flare and the masseter.
  - NO eyes or mouth on the face (the stomach eyes stay).
  - Fused with the metaball neck (moved BEHIND the ramus), the throat and the neck-base flare via voxel remesh 0.03, plus seam smoothing weighted by BVH distance to both shells.
  - The chest top (LYF) was dropped behind the neck to kill the turtleneck-collar look.
  - Gate: 0.798 / 0.794.

- v9 antlers (the user: "too symmetrical, make some uneven, some come out at different levels of his head", then "put the antlers down a little bit on his forehead too"):
  - The `BEAMS` table gives each beam (side, azimuth, root height f, length, radius, tine depth), 9 right / 10 left, NOT mirrored.
  - Roots are found by a horizontal ray onto the Head mesh at that height: forehead f 0.145-0.165, top, upper sides, temples, the back.
  - Forehead beams turn sideways and up so they don't poke forward.
  - Beams are wavy catmull lines with a smooth taper and 1-4 uneven tines.
  - The side gate dropped to 0.763 because the crown sweeps sideways more than fore-aft.

- The user approved the v9 antlers: "antlers look good, go ahead and bake and export him".
- **Exported 2026-10-19** with `blender/sk_bake.py`.
  - Stages build | bake | preview | export, with ONLY for bake batches.
  - LO = a DECIMATE of the HI per piece (not a LOD rebuild): 40.9k tris in 8 parts (Body 12.4k with the eye whites, Head 5.5k, arms 6k each, legs 2.6k each, antlers 2.9k each).
  - BOTH maps are baked selected-to-active from the HI. COLOR is an EMIT bake with AO `only_local`, so the overlapping LO doesn't darken it; the irises and pupils are baked as paint onto the eye whites.
  - Output in `out_sk/`: ScarletKing.fbx, *_color/normal.png, and sk_joints.json (Brute rig: Root, Neck, R/L Shoulder, R/L Hip, R/L Tendril → the antler halves). Scene saved as `scarlet_king.blend`.
- **The user's next ask:** at half health he goes into a frenzy: floats into the air and his whole body turns into the chest eyes. They also said "study his actual SCP abilities". Lore notes:
  - SCP-6462: named Shormaush Urdal; can only destroy and take, never create; immortal (erased his name from death's records); spreads like water into open space; works through dreams and false histories; doors to any world; a "Dominion of Eyes".
  - "Seven seals, seven rings, seven brides"; seven chains.
  - SCP-231: a lash, a red flag, "the moon will no longer shine".
  - "When We Came Home": he was killed by seven spears.
  - Proposed kit: Scarlet Lash, Seven Spears, Scarlet Tide, Implicit Door, a "He Only Takes" drain. The frenzy is the Dominion of Eyes: he floats, bursts into a tracking eye swarm, fires gaze beams and diving eyes, and seven Seal Eyes are the only way to hurt him; break them all and he crashes down stunned.

- **Kit + frenzy CODED (2026-10-19, not yet play-tested):**
  - `ServerScriptService/Combat/ScarletKingService` (Special.Kind "Scarlet"; Seal Eyes "SealEye") and `FPS/ScarletKingFX` (Scp682FX hands over on TransformedInto; MobAnimator RIG_FX["The Scarlet King"]).
  - `ReplicatedStorage/VFX/ScarletKingVFX` holds the particle templates (see [[Dimensions/05 Snapshots/Claude memory (desktop PC).old-2026-10-26/reference_vfx_skill|reference-vfx-skill]]).
  - Config: `ScpBossConfig.ScarletKing` / `ScarletClient`; SlimeConfig style "Scarlet".
  - BossTransform got `Refill` (682→King: 0.6 x the max, a fresh bar) and sets the `TransformedInto` attribute.
  - MobDefinitions: 682's Transform → "The Scarlet King"; new rows "The Scarlet King" and "Scarlet Seal Eye". The Bootstrap starts the service. DevSCP "king"; DevScarletFrenzy; DevScarlet = Spears|Tide|Door|Drain.
  - `ReplicatedStorage/Combat/ScarletKingPoints` is generated by Blender (body-surface points + chest eyes).
  - The ServerStorage.Mobs["Scarlet Seal Eye"] template is built in Studio (the place must be SAVED).

- **2026-10-19 in Studio:** the 8-part ScarletKing.fbx was imported and rigged on Brute; templates are in Mobs + MobPack.
  - Play-tested via DevSCP "682" + DevTransform682: he transforms with a refilled 2700 bar. The frenzy, the seals (4% each), FALLEN 1.5x and UNCHAINED all verified, with no errors.
  - The user: "why is he so stiff, arms and legs in one piece".
- **Articulated rig (exported, NOT yet imported):** `sk_split.py` cuts the LO into 17 parts (UpperTorso/LowerTorso, per side UpperArm/LowerArm/Hand, UpperLeg/LowerLeg/Foot; faces within 0.35 of a cut go to both sides), then `sk_trim.py` brings it to 40.5k tris.
  - Output: `out_sk/ScarletKing2.fbx` + `sk2_joints.json` (Root, Waist, Neck, Shoulder/Elbow/Wrist, Hip/Knee/Ankle, Tendrils).
  - MobPoses got `King` (AnimRig "King"): an articulated stride, an overhand lash, and the roar on the brute clock.
  - ScarletKingFX layers the ability poses on top (spear throws, tide slam, drain reach, door, FALLEN kneel).
  - ScarletKingPoints is regenerated with the new part names; ChestEyes rows are now { part, x, y, z, r }.
- **MCP testing gotcha:** server execute_luau `require()` gets a SEPARATE module copy (an empty MobRegistry), so DamageMobInstance from MCP does nothing. Inject a real Script (like `__DevBreakSeals`) to drive game modules.

- **The jointed version is LIVE (2026-10-19):** ScarletKing2 was imported, rigged with 17 Motor6Ds (AnimRig King, PackScale 0.4, LegPixels 22, HipHeight 9) and replaced the templates in Mobs + MobPack.
  - Play-tested: the stride bends at the knees and elbows, the lash and the tide pose work, no client errors.
  - The user's verdict on the motion is pending. The place must be SAVED by the user.
- **v10, exported and NOT yet imported** (the user: "still stiff, make his fist ball up, legs look funny, butt looks big"):
  - Glutes 0.008, LYB slimmer at the hips, fuller legs (hamstring and inner-thigh blobs, thicker calves).
  - `sk_hands.py` splits each hand into Hand/Fingers/Fingertips/Thumb with joints <Side>Knuckles / FingerJoints / ThumbBase, and the thumb claw was moved onto Thumb. That makes 23 parts, 40.5k tris → `out_sk/ScarletKing3.fbx` (joints in sk2_joints.json).
  - **IMPORTED and LIVE 2026-10-20** (23 Motor6Ds). The King gait / lash were rebuilt on the vfx skill's R15 walk + slash recipes (GAIT table keys). Play-tested clean; the user's verdict on the motion is pending.
  - **Studio sits on the user's 2nd (left) monitor and must STAY there** (the user rejected moving it). `desk.ps1 focus` raises it in place and prints its rect; crop its rect and click in negative-x screen coords. The MCP studio_id changes between Studio restarts, so call list_roblox_studios.
  - **v11 SKINNED rig (2026-10-20, exported, NOT yet imported).** The user on v10: "hands look crippled, fingers flared up, palms face forward, fist clenched at idle and open on a move, legs longer, knees rigged like a human".
    - Rigid splitting gave jagged seams and fingers too short to close, so `sk_skin.py` skins the 8-part LO to 47 bones with its own nearest-bone + 50/50 joint-zone weights. Fingers get Knuckles_n / FingerJoints_n / FingerTips_n (the claw); the thumb gets ThumbBase / ThumbBase_2 / FingerTips_5.
    - Output: `out_sk/ScarletKing5.fbx` + `sk5_rig.json`; the scene is in `scarlet_king_skinned.blend`.
    - Legs are longer (KN z 3.7, AN -1.3, the foot at about -2.4), with a kneecap, a tapered shin and a fused foot.
    - Blender pose test: `pose_test.py` with POSES in Roblox CFrame terms (R() maps the axes). The verified fist is K85 / M105 / T140 (claws tucked) with thumb ry(-45s)*rx(35); open is K-12 / M8 / T4; palms in come from Elbow and Wrist ry(30s).
    - Game side: the `ReplicatedStorage/Combat/RigJoints` module; MobAnimator poses Bones (Rest^-1*pose*Rest; "_n" bones take the base name's pose). The King pose: fist idle, opening on the lash / roar; FX handPose opens the hands on casts.
    - Still TODO after import: an HRP + Root Motor6D onto the bone-holding part, HipHeight from the measured foot bottom, a bigger Hitbox in both MobDefinitions rows, then check the bone axes in a playtest.
  - **v12 fists (2026-10-20, exported as `out_sk/ScarletKing6.fbx`, 44.8k tris; NOT yet imported).** The user: "hands look crippled, why is it slanted, make his thumb go in". The clawed hand can't fold cleanly, so `sk_fist.py` builds sculpted <Side>Fist meshes:
    - the hand is curled on the rig with the claws excluded, holes filled, voxel-fused at 0.1, crumbs dropped, then smoothed, puffed, decimated to 1.8k and baked;
    - each fist is skinned 100% to the Wrist, and the open hand is split off as <Side>Hand.
    - ScarletKingFX swaps them with LocalTransparencyModifier: the fist at idle; the open hand for the lash, the roar and casts. Arms are palms-in (Elbow/Wrist ry 45) with a straight wrist (-12).
    - Scene: `scarlet_king_fists.blend`. The fist renders were approved by me, not yet by the user.
    - **IMPORTED + LIVE 2026-10-21:** the skinned import gives a RootPart holding the bones + an AnimationController (deleted). Rig setup: HRP + "Root" Motor6D onto RootPart, WeldConstraints from RootPart to every MeshPart, Humanoid HipHeight 10.5, LegPixels 26.
    - Play-tested: bones pose (46), fists at idle, open on casts and the roar.
    - **Frenzy reworked 2026-10-21** (the user: "everything in his body sprouts eyes, not him becoming a clump of eyes"):
      - His body stays visible. 170 eyes are pinned to the nearest Bone: Local and Out in bone.WorldCFrame space, posed each frame through TransformedWorldCFrame.
      - They ripple out from the chest, bulge out of the skin and stare at the camera; Hand and Fist points are skipped.
      - Reform sinks them back into the skin.
    - **Seal Eyes REMOVED 2026-10-21** (the user: "remove the floating shit around him, that shit is ugly"; asked, and they picked the Seal Eyes + chains). He's damageable in the Frenzy; FrenzyBreak (0.2 of max) dealt up there → FALLEN. If unbroken by FrenzyMax (30 s): TakeBack 0.1 heal, then he comes down. The Seal Eye row and template are now unused. Verified in Play.
    - **Polish pass 2026-10-21** (the user: "polish up his vfx and animation", then "use the vfx skill AND animation skill"):
      - Animation is now CLIPS made with the skill's animate.mjs.
        - Sources: `Dimensions_handoff/blender/king_anims/King{Idle,Walk,Lash,Roar}.json` + king-rig.json, read with read_rig.lua off a `workspace.__KingRig` copy. The copy had a JSON AnimRig declaration: feet heel/toe points, hips, knee/elbow hinges, limits.
        - **The game's AnimRig attribute is the string "King" — only put the JSON on a temp copy.**
        - All checks pass. The skill's sheet draws skinned meshes rigid, so judge in Studio.
        - `scratchpad anim/make_clips.js` turns the compiled .lua into `ReplicatedStorage/Combat/KingClips.luau`: 4-decimal numbers, no fingers or tendrils, under Studio's 200k Source limit.
        - MobPoses King plays the clips: idle under walk by speed, lash with Hit = damage, roar on the scream clock, fists in rig space. It writes out["@Bone"] = raw Transform, which MobAnimator honours. LegPixels is now 13 (one cycle = 12 studs).
      - Edit-mode pose stage: `Dimensions/__king_stage.txt` → ServerStorage.__KingStage (contact sheets of copies). It loads MobPoses with a setfenv require-shim.
      - VFX:
        - javelin throw with a blood spear forming in his hand (thrown from it);
        - the drain is a thick 3-layer beam (Stretch, solid core/twin, ZOffset order) plus torn droplets and a palm orb;
        - the tide is fewer tongues (no swallowing blob) plus studded spike rings erupting;
        - the door has a glowing rim and teeth.
      - Live play is verified, and the client log is clean.
    - BossTransformFX has a PALETTES table by Transform.Model (the Scarlet King: 682 hide chunks plus crimson blocks instead of navy sculk).
    - Verified in Play: the 682 → King transform, then the frenzy.
    - **Sync gotcha:** a user "resync" overwrote the disk with Studio's older copy and wiped 3 edits. Afterwards, grep the disk for your edits. Push sources to Studio in Edit via HttpService:GetAsync("http://127.0.0.1:8765/<path>") from the scratchpad serve_dim.js (port 8765, not 8751).
  - The King pose drives the fist curl: Knuckles rx(65c), FingerJoints rx(80c), ThumbBase ry(±40c)*rx(30c). FX overrides it for spears / tide / drain / fallen. The stride was softened (hip 26, knee 46).
2. Rig on Brute (sk_joints.json; the HRP is Blender (0, 0.2, 11), size 6x4x10; AnimRig "Brute").
3. Templates "The Scarlet King" in ServerStorage.Mobs AND MobPack.
4. Play-test with DevSCP "682" + DevTransform682, and DevScarletFrenzy.
2. The antlers vs the reference: thinner, wavier, coral-like tines.
3. The bake pipeline for this model (adapt scp682_bake.py: parts + `__` layers; LOD by decimate, budget 41.5k).
4. Import, rig (Brute: no Rib parts now that the flames are gone), and make it 682's Transform.Model.

**Key technique notes:**
- The image-to-3d gate loop (measure → blockout → IoU → fix constants) is what got the proportions right. Do it FIRST for every reference build.
- Skin-modifier hands fell apart; metaballs work; numpy for per-vertex work.
- Fused fur (voxel remesh) looked good to me but was the wrong read of the reference.
