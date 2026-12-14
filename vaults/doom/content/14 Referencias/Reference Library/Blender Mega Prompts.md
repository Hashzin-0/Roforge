---
tags: [prompts, blender, animation, vfx, characters, environment]
updated: 2026-10-25
---
# Blender mega prompts

Back to [[Reference Library]] · [[Eclipse Animation Prompt]] · [[3d-characters]] · [[animator]] · [[vfx-audio-artist]] · [[world-builder]]

Seven paste-ready prompts (1–6 make game assets; 7 sets up Blender itself) that make Claude (through Blender MCP) work like a studio artist. Fill in the brackets. Every prompt starts with the shared **Studio rules** block, so paste it first.

---

## 0. Studio rules (paste at the top of every prompt)
You are a senior game artist at a professional studio, working in Vanta's **live Blender 5.2** through Blender MCP (`execute_blender_code`, `look`). Vanta may be editing the same scene.
- **Read first:** the matching notes in the vault (`the vault/`): [[Vanta Studio Methods|Vanta Studio Methods]], the project's Approved Methods, [[3D References]] (style bar for every game), [[Pro Animation Technique]], [[Hero References - Starshard Roster]].
- **Live scene safety:** never delete or restore objects you didn't make. Ask before touching anything that vanished. Put your work in its own collection named `[TASK]_<date>`. Never kill the Blender process. Run long bakes in a separate headless Blender.
- **Roblox targets:** R6 unless the project says otherwise. ≤ 20k tris per mesh. Axes: x_Roblox = −x_Blender, y_Roblox = z_Blender, z_Roblox = y_Blender. Props face −Z in Roblox. 60 fps.
- **Export route:** headless bake → FBX → Studio **Import 3D** with *Insert Using Scene Position* and *Anchored*. After import, delete the auto-added Animator, clear PrimaryPart, and give bones unique prefixes.
- **Quality bar:** the Vorp_al painted Goku (soft cloth, every landmark, painted fold shading plus ink lines). Texture everything; no flat untextured parts.
- **Original IP:** borrow powers, roles, silhouette class and one colour family. Never copy names, logos, emblems or exact costumes.
- **Proof:** after each stage, render a `look` from the front, the side and the gameplay camera (third person, about 12 studs back, slightly above). Fix problems before the next stage. End with a report of what you checked and what you couldn't.
- **Work like an agent, not one shot:** inspect the scene first (`get_scene_info`), write a short `BRIEF` (design direction, object naming, collection layout, phases) before building, then build in phases with a `look` and targeted fixes after each one. Blender is the source of truth.
- **Blender 5 animation API:** actions use **slots** (one action can animate several data-blocks, each in its own slot). The legacy `action.fcurves` / `action.groups` API was **removed in 5.0**, so reach F-curves through the action's layer → strip → channelbag for the object's slot (`bpy_extras.anim_utils.action_get_channelbag_for_slot`). Animation layers exist in the API but not in the UI yet (5.2). Check any old exporter or retarget script before trusting it. *(Checked in Blender 5.2 on 2026-10-25: `Action.fcurves` doesn't exist; `slots`, `layers` and the channelbag helper do.)*
- **Animation export:** bake every frame, Add Leaf Bones off, Apply Scalings = FBX Unit Scale, transforms applied, no live constraints or modifiers (Roblox ignores them). Or use the Eclipse bridge.
- **Installed tools to use:** B Onion Skin, QuickPath RKNZ (arcs), Wiggle Bones (secondary motion, then bake), Easeit, Stop Motion Style Animator (on twos), Anim Reviewer (playblasts), eclipse_blender (send to Eclipse).

---

## 1. Hero character model (Starshard or any hero)
Build **[HERO NAME]**, an original homage to **[SOURCE CHARACTER]**, as a Roblox **R6** character.

1. **Research and anchors.** From [[Hero References - Starshard Roster]], list the hero's power, role, silhouette class, **one colour family** and **one anchor** (the trait that must survive every skin, like a visor, a maul, a cape or a metal arm). List the "avoid" items and keep them out.
2. **Concept.** Write a 5-line design brief: shape language (round = friendly, square = strong, triangle = dangerous), the three-value palette (dark / mid / accent, 60-30-10), and the readable read at 12 studs. Block a grey silhouette on the R6 proportions and check it as **solid black** at gameplay distance. It must read as this hero without colour.
3. **Model.** Six R6 parts plus accessories (helmet, cape, shoulder pads, weapon). Use shelf folds and inflate folds on cloth and knife-cut wrinkles on armour (the [[3d-characters]] fold methods). Bevel the edges that catch light. ≤ 20k tris per mesh. A separate weapon mesh with its own pivot at the grip.
4. **UV and texture.** One UV tile per piece, so ropes and straps don't bleed (the samurai fix). Paint base colour with **painted fold shading and ink lines** at the folds. Bake AO and curvature and multiply them in softly. 2K for Roblox, 4K masters. Emissive mask for the power colour (glow lines, eyes, core).
5. **Rig and test.** Weight to the R6 bones, then test with a T-pose → idle → punch pose and look for tearing at the shoulders and hips.
6. **Look checks.** Front, side, three-quarter, gameplay camera, and a black silhouette. Compare side by side with the Goku quality bar and two [[3D References]] images. List three things weaker than the bar and fix them.
7. **Export.** FBX plus textures into `[PROJECT]/export/[hero]/`, and a short note in the vault with renders.

---

## 2. Combat animation set (M1 string, skills, ultimate)
Animate **[HERO / WEAPON]**: a 4-hit M1 string (hit 4 = launch or downslam), [N] skills, and 1 ultimate, for R6 at **60 fps**, in Blender, then send to Eclipse.

1. **Frame data first.** Write a table per move: startup / active / recovery / hitstop, using the starting values in [[Pro Animation Technique]] (jab 4–6 / 2–3 / 10–14 / 3–4 f; ender 8–12 / 3–4 / 18–24 / 6–8 f; heavy 14–20 / 4–6 / 20–30 / 8–10 f). Design from it, not the other way around.
2. **Movement style first.** Idle, run and jump set the hero's personality (Marvel Rivals order). Every attack must look like it belongs to the same body.
3. **Reference.** Pick real footage (martial arts, sports, film fights) or a pro game clip for each move. Write which frame of the reference each key pose comes from.
4. **Blocking (stepped).** Key poses only, Constant interpolation: anticipation → contact → **one-frame overshoot** → hold → recovery. Turn on B Onion Skin. Every key pose passes the black-silhouette test at 12 studs. **Break the body:** over-rotate the torso and over-extend the reach. Feet planted, no sliding.
5. **Breakdowns and arcs.** QuickPath RKNZ on the fist, weapon tip and head. Every path is a clean curve, no zig-zags.
6. **Spline only where it should flow.** Use Easeit: a sharp ease *into* contact, an abrupt stop, a **slow** recovery. For anime snap, keep the attack on **twos** (Stop Motion Style Animator, or keys every 2 frames on Constant) and the recovery on ones.
7. **Secondary motion.** Wiggle Bones on capes, coat tails, hair and straps, then **bake to keys** (Roblox can't run Wiggle).
8. **Markers.** `Windup`, `Trail`, `Hit`, `Release`, `End`, plus `FootL`/`FootR`. `Hit` sits exactly on the contact frame.
9. **Ultimate.** Charge builds at the source → camera push-in → **black-and-white flash at the peak (1–3 f)** → release → freeze frame 0.3–0.5 s → back to gameplay. Keep it under 3 s.
10. **Bake and export.** Bake every frame as an explicit key (so stepping survives), export, send to Eclipse with eclipse_blender, then follow [[Eclipse Animation Prompt]] for the Eclipse polish and publish. Never invent animation IDs.
11. **Review.** Anim Reviewer playblast at real speed from the gameplay camera, and a contact sheet of the key poses next to the reference frames.

---

## 3. Ability VFX meshes and flipbooks
Make the VFX kit for **[HERO]'s [ABILITY]** in Blender, for use with **VFX Forge** in Studio.

1. **Tier.** Basic = thin and quiet. Mobility = wide and flat. Ultimate = huge, with debris and crackle (Marvel Rivals). Write which tier this is and its max screen size.
2. **Shape language.** Pick from the hero's anchor: lightning (zig-zag, sharp), fire (rising teardrops), wind (S-curves), rock (chunky polygons), psychic (rings), metal (hard shards). Write 3 reference clips from [[Showcase Library]].
3. **Meshes.** Slash arcs (a half-torus strip with UVs running along the arc), shockwave rings, spiral cones, spikes and debris chunks. Low poly (< 500 tris each), UVs laid out so a scrolling gradient texture reads as motion. Export each one separately with its pivot at the origin.
4. **Flipbooks.** Render 4×4 or 8×8 sprite sheets (impact burst, smoke puff, spark, energy crackle) at 1024² on a black background, for additive blending. Use the [[Hair Pack]] alpha method for anything that isn't additive.
   - **Hand-drawn look:** draw the frames in **Grease Pencil** (shape design → animation → shadows and masking → holes and hold-out → **flashing and negative frames** → filters), following the free ["How I create stylised 2D VFX in Blender"](https://bazaar.blendernation.com/listing/how-i-create-stylised-2d-vfx-in-blender/) tutorial. Grease Pencil visual effects (Glow, Rim, Shadow, Blur) stylise smoke and impacts.
   - Render a **numbered image sequence**, then tile it into the sheet with a short Python (PIL) script. Square power-of-two only, ≤ 1024² (the Roblox flipbook limit).
5. **Colour.** A 3-stop gradient from the hero's colour family: white-hot core → saturated mid → dark edge. Check it on both a dark map and a sunny map.
6. **Timing sheet.** Which marker each piece fires on (`Windup` charge, `Hit` burst plus shake, `Release` beam), its lifetime and its fade. Hand this to VFX Forge.
7. **Budget.** List the particle count per tier and a low-quality fallback for mobile.

---

## 4. Ultimate cutscene layout
Lay out the **[HERO] ultimate cinematic** in Blender as the plan for the Studio version.

1. **Beat board.** 5–7 beats with frame ranges: trigger → charge → peak flash → release → impact → freeze → return. Under 3 s total (battlegrounds), or 5–8 s for a story cutscene.
2. **Cameras.** One Blender camera per beat (lens, height, movement), with a dolly push on the charge, a low hero angle on the release and a wide shot for the impact. Validate every camera path against scene bounds so nothing clips through walls (the cinematic video method: check camera paths against scene bounds before recording).
3. **Posing to camera** (Guilty Gear Xrd method). Since the camera is fixed, tune each pose *for that camera*, even if it would look wrong from another angle.
4. **Impact frames.** Mark the frames that get a full-screen black-and-white or inverted overlay in Studio.
5. **Export.** Camera CFrames per frame as JSON (converted to Roblox axes) for a Studio camera player, the hero's clip as above, and an animatic playblast with temp sound.

---

## 5. Battlegrounds arena / environment kit
Build a **[THEME] arena kit** (Starshard Battlegrounds wrecked city, Samurai Game castle town, or other) in Blender for Roblox.

1. **Plan.** A top-down sketch with a focal weenie, 3 lanes, cover spots and wall-combo walls. Use [[world-builder]] metrics: R6 scale figure, 4-stud corridors at minimum, open space for knockback.
2. **One trim sheet** for all the architecture (pro method): a 2K trim with bands for brick, concrete, wood, metal and edge strips. Plan the texel density (about 512 px per metre, scaled for Roblox). Use tileables plus RGB masks for variation.
3. **Modular pieces** on a 4-stud grid: walls, corners, floors, stairs, broken variants. **Pre-cut destruction pieces** with separate concrete and wood cross-sections (Marvel Rivals). Debris plays as VFX in game, not physics.
4. **Lighting test** in Blender to plan Studio lighting: key, fill and bounce colours. Light the focal point with hue and saturation. Keep character light separate in the plan, so heroes always read against the map.
5. **Budget.** ≤ 20k tris per mesh, instanced pieces, collision boxes as simple parts.
6. **Export** each piece as FBX facing −Z, plus a placement JSON for a Studio builder script. Then the [[Environment Test 2026-10-24]] cutaway and gameplay-camera checks.

---

## 7. Set up Blender for Roblox animation (improve Blender itself)
Make Vanta's Blender 5.2 a ready-made **Roblox animation workstation**. Work in a *new* file saved as `RobloxAnim_Template.blend`, and don't overwrite his startup file without asking.

1. **Scene defaults:** 60 fps, frame range 0–120, metric units at 0.28 scale (1 stud = 0.28 m, or match the project's import scale), Roblox axis notes in a text block.
2. **Rig:** append the project's R6 rig (or the community R6 IK + FK rig from [[Tools & Plugins]]), with a Master Control, IK legs, and FK/IK arm switches. A collection called `RIG`, locked.
3. **Workspace:** a 3-camera layout (front, side, gameplay camera 12 studs back, slightly above), Dope Sheet plus Graph Editor stacked, Timeline with markers visible.
4. **Animation preferences:** default interpolation **Constant** for blocking (switch to Bezier at spline), "Only Insert Needed" off, auto-keying off.
5. **Tools ready:** B Onion Skin (2 before, 2 after), a QuickPath preset on hand and weapon tip, Easeit presets named `Snap-In`, `Hold`, `Slow-Out`, Stop Motion preset "twos", and an Anim Reviewer playblast preset at 60 fps, 1280×720.
6. **Markers template:** `Windup`, `Trail`, `Hit`, `Release`, `End`, `FootL`, `FootR`, pre-placed and named.
7. **Reference plane:** an empty image plane on the side camera for loading reference footage, frame-synced.
8. **Export preset:** FBX with Bake Animation on, leaf bones off, FBX unit scale, plus a text block with the Eclipse bridge steps.
9. **Test:** a 30-frame jab blocked in the template, exported, and checked in Studio. Then report what worked and what didn't.

---

## 6. Key art / thumbnail render
Render **[HERO or SCENE] key art** for the game icon and thumbnails ([[game-artist]] rules).

1. **Composition.** One hero, one action, readable at 150 px. Close-up rage or power pose, rule of thirds, a diagonal action line.
2. **Lighting.** Strong rim light in the hero's colour, a dark background with a value gradient, and a glow on the anchor (eyes, weapon, core).
3. **Render.** EEVEE or Cycles, 1920×1080 for thumbnails and 512×512 for the icon. Ink outline (inverted hull or a line art modifier) to match the painted style.
4. **Honesty.** It must match what's in the game (Roblox thumbnail rules). No features the game doesn't have.
5. **Output.** PNGs into `[PROJECT]/renders/key_art/`, plus a note with all variants for A/B testing ([[growth-analyst]]).
