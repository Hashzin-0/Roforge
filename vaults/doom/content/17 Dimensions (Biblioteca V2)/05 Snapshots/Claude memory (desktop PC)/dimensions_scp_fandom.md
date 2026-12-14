---
name: dimensions-scp-fandom
description: "Waves 11-20 = SCP fandom (2026-10-16..21): fandom blocks + breach shift, Site-19, 049-2/939/999, specials 173/106/049/610, bosses 096 + 682 (Scarlet King transform); builds, picks and test notes per step"
metadata:
  node_type: memory
  type: project
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-10-17T01:47:22.404Z
---

On 2026-10-16 the user said "i wanna make it SCPS, like the popular ones" for waves 11-20. Waves 1-10 are the Minecraft fandom.

**Status (2026-10-27):** all of it is built and play-tested. 682 is the wave-20 boss, and the Scarlet King replaced 3812 as its phase-4 transform ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_scarlet_king|dimensions-scarlet-king]]). 096 was rebuilt, then replaced on 2026-10-26 by the developer's toolbox 096 ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_scp096_rebuild|dimensions-scp096-rebuild]]). 966 was scrapped for 610. The "Proposed" section below is the original plan.

**Starting point:** WaveConfig authors waves 1-5. `WaveConfig.Get` generates waves 6+ from EVERY MobDefinitions row with MinimumWave <= wave and SpawnWeight > 0. A boss comes every 5th wave, picked by Tier: the Warden is 5, the Dragon is 6. Nothing existed yet to swap rosters at wave 11.

**Proposed** (the user hasn't confirmed; two side questions were left unanswered, so I used defaults):
- Defaults:
  - The Minecraft mobs are fully replaced from wave 11.
  - Wave 11 opens with a "containment breach" moment: siren, red lights and a banner.
- Roster:
  - Fodder: SCP-049-2.
  - Fast pack: 939.
  - Special mobs:
    - 173 moves only while unseen.
    - 106 sinks and emerges, leaving a corrosion goop that reuses the SlimeConfig Styles.
    - 049 revives dead mobs as 049-2.
    - 457 is a fire man.
    - 3008 staff; 999 is the friendly one, like Friendly Verity.
  - Wave-15 mini-boss: 096, which enrages on the player who sees its face.
  - Wave-20 boss: 682, which adapts by resisting the weapon class that hurts it most.
- All cube and stud models are authored procedurally in mcpack (like mobs_mutant.js), per [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_cube_mob_pipeline|dimensions-cube-mob-pipeline]].

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_mutant_warden|dimensions-mutant-warden]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_slimes|dimensions-slimes]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_boss_cutscene|dimensions-boss-cutscene]].

**Built 2026-10-16 (step 1, the roster switch and the breach):**
- `WaveConfig.Fandoms` holds the blocks, with GetFandom / GetFandomId. Rows have `Fandom` (default "Minecraft"); a block with no rows yet borrows the whole pool. Waves 21+ are "All". Wave 20 has 096 and 682 together under the existing MultiBossStart = 20 rule.
- `WaveManager.OnFandomShift` and the `WaveRemotes.FandomShift` payload hold the first spawn for IntroHold = 14 s.
- `PlateService` world swap:
  - The new world is built at once as "EnvironmentNext", so PlateFX only ever sees "Environment".
  - At SinkAt 2 the old world sinks. At RiseAt − 0.3 the old one is destroyed and the new one renamed. At RiseAt 5.2 it erupts.
  - RenderDistance also chunks "EnvironmentNext".
- Client: UI/FandomShift and FandomShiftConfig, written by a subagent. A BossCutscene-style camera, C.A.S.S.I.E. lines, studded beacons. The user picked **banner B** (the terminal log with a red stamp) from live playback.
- Site19 is a MapKit world plus new facility block textures, built by a second subagent.
- **Studio renders gray when its window is covered**, not merely unfocused. The user keeps Studio on their second monitor so captures work.
- Edit-preview harness: gsub `Workspace:GetServerTimeNow()` to `os.clock()`. A fake Workspace table breaks Instance parenting.
- **Play-tested 2026-10-16 (by Claude):**
  - Setup: an injected server Script turned on god mode, set RunStartDelay = 3 and called StartRun(10), then WaveManager.ForceCompleteWave() through a polled attribute.
  - Wave 11 entered the SCP block with a 14 s hold. FandomShift played filmed with banner B and ended normally at 13.3 s. Site-19 erupted in a bright daytime look, replacing the night plate. There were no errors anywhere.
  - Screen captures mostly time out while the cutscene runs.
  - Facility textures: blocks/uploaded_6.json. 22 MC_ variants were installed in Edit; the place must be SAVED by the user.
  - Open nit: the low Sink shot stares into the base plate's stone walls until they sink.

**Step 2, the SCP mob models (2026-10-17):**
- Options are in mcpack/lib/mobs_scp049_2.js, mobs_scp939.js and mobs_scp999.js (A/B/C each). Uploaded atlas ids are in mcpack/out/scp_uploaded.json. The Studio lineup was built with the McBuilder harness from a localhost:8764 server.
- **User picks:**
  - **999** combines C's jelly body, A's face and B's arms for a HUG ability: it grabs you into a half-cutscene and you mash to escape. The face is animated, the body jiggles, and the size is random ("interchangeable").
  - **939** combines B's body (reptile, tail) with C's head (gaping jaw). Its size is "2.2 m standing upright": the game's human Zombie is 6.4 studs, so that's about 7.8 studs reared up.
  - **049-2** uses BOTH looks (the user wants the variation): B, the researcher, is the main template, MobPack["SCP-049-2"]; A, the Class-D, is MobPack["SCP-049-2 Class-D"]. The row gets `ModelVariants = {"SCP-049-2 Class-D"}`: MobTemplate.Get picks one of the looks at random. Variants must stay out of ServerStorage.Mobs, where every model auto-registers as a wave-1 Minecraft row. SAVE the place.
- Being built: final `Scp999` (anim "Jelly" = Blob alias, RightPod/LeftPod arms, FacePlate, face frames in out/Scp999_faces), final `Scp939` (anim "Hound", a new MobPoses archetype), and the 999 behaviour (HugService, HugConfig, UI/HugEscape, FPS/Scp999FX as RIG_FX.Jelly, MobSpecials ScaleRange).
- Don't add SCP MobDefinitions rows until the 049-2, 939 and 999 templates all exist; any SCP row flips waves 11-20 to the SCP pool.
- **Roster additions requested by the user (2026-10-17):** 096, 173, 682, 106, **966** and **3812**.
  - 966 (the sleep killers) fits as a special: invisible unless close, a drowsy blur and slow on hit.
  - 3812 is reality-bending, so ask where it goes: a phase-2 transform like Warden into Mutant, or its own super-boss.
- **Finals built and rendered in Studio (2026-10-17).** Ids are in mcpack/out/scp_uploaded.json: Scp999, Scp999_faces (idle/blink/happy/wink/hug/surprised) and Scp939.
  - 999 is 24 boxes. FacePlate is see-through jelly with solid features. Pods rotate Y by ±a: 0 tucked, 165 hug (hands 3.7 studs in front), 185 squeeze.
  - 939 is 52 parts. The user said it was still "so small": 2.2 m is its STANDING height on all fours, so it was rescaled to SCALE_939 0.325 (head top 8.0 studs, 17.6 long; the atlas is unchanged, so no re-upload), with the "Hound" gait plus a "Jelly" alias in MobPoses.
  - **Edit-preview gotcha:** Edit runs no physics, so changing Motor6D C0/Transform moves nothing. Set each Part1.CFrame = Part0.CFrame * C0 * C1:Inverse() down the chain from the HRP. Newly uploaded atlases render blank until ContentProvider:PreloadAsync succeeds.
- **939 rebuilt from real references (2026-10-17).** The user asked to "analyze the actual body". Sources: SL models 939-53/89/12.0, the wiki and fan art.
  - Body: no tail; shoulders highest; a short thick neck; a head about 0.55 H long whose jaw opens 32°; red-pink needle teeth on see-through panels; a 12-spine ridge; crimson plates with pale seams; eye-spot pits.
  - Size: scale 0.26 at ppb 12. Shoulder 7.8 and spines 9.6 studs; 13.5 long; HipHeight 4.16; 51 parts. LegPixels.Hound = 19.
  - New atlas ids: 133196627603574 and 110492305306687, also in scp_uploaded.json.
- **939 skins (user, 2026-10-17):** the ALL-RED skin is the original `Scp939`. V939Red recolours the pale seams to deeper red, and the spines stay red. The plated pale-seam skin is the variant `Scp939_Plated`, which goes in the row's ModelVariants like 049-2's.
  - Ids: Scp939 129346355431814 / 78150354859328; Scp939_Plated 95143981986720 / 83320995070361 (scp_uploaded.json).
  - Fresh uploads can take a minute or more before PreloadAsync succeeds. Until then models render flat.
- **Wired into waves and play-tested (2026-10-17):**
  - Templates: SCP-049-2, SCP-939 and SCP-999 are in ServerStorage.Mobs; the variants "SCP-049-2 Class-D" and "SCP-939 Plated" are in MobPack. SAVE the place.
  - The rows are in MobDefinitions. Wave 11 plans 049-2 x31 + 999 x6; 939 joins from wave 12.
  - Results: both looks of each mob spawned about half and half; 999 sizes varied 1.0–1.5; hugs released as Escape/Timeout; no new errors.
  - Fixes after the test:
    - HugEscape fades other mobs between the lens and you to LocalTransparencyModifier 0.9 (mob parts are CanQuery=false, so it tests a line against the mobs' roots).
    - GrabImmunity is 3 s, up from 1.2, which let 999s chain-hug you.
  - Still open:
    - Bosses on waves 15 and 20 are the Minecraft ones until 096 and 682 exist.
    - 939 has only Spider sounds.
    - The hug camera in a dense crowd is still busy.
  - Studio quirk: stopping and restarting Play quickly leaves the save session-locked ("still loaded in another server", then a kick). Stop, then start again a little later.

**Step 3, the specials 173/106/049/966 (started 2026-10-17).**
- Models: mcpack/lib/mobs_scp173.js, mobs_scp106.js, mobs_scp049.js and mobs_scp966.js, three looks each, for the user to pick by screenshot.
- Rig contract:
  - 173 uses anim "Statue" (a new MobPoses archetype).
  - 106 and 049 use "Biped" with the Zombie's joint names and a part named "Head".
  - 966 uses "Lanky" or "Biped", with claw parts named RightClaw/LeftClaw.
- One abilities agent owns all four behaviours:
  - 173 moves only when unseen. Clients report their camera look, there's a blink mechanic, and it kills with a neck snap.
  - 106 sinks into the floor and re-emerges, leaving a Corrosion goop style.
  - 049 "cures" corpses into 049-2.
  - 966 is invisible unless close, and its hits stack drowsiness (DrowsyWalkSpeedMultiplier) up to falling asleep.
  - Rows are pasted by me after the picks.
- **Specials built (2026-10-17):**
  - 12 looks are uploaded (ids in scp_uploaded.json) and were lined up in Studio as Workspace.__SCPSpecials, which isn't saved; screenshots went to the user for a pick.
  - Abilities are written and compile: ScpSpecialsConfig, ScpShared, Scp173/106/049/966Service, FPS/Scp*FX, UI/BlinkHUD and UI/DrowsyFX. Special Kinds are Statue, Phase, Cure and Drowsy (+Stealthy). There's a new SlimeConfig "Corrosion" style. Debug attributes: DevSCP, DevBlink, DevSink, DevCure, DevDrowsy.
  - The rows to paste are saved in Dimensions_handoff/scp_specials_rows.luau.
  - Open: MobSpawnFX still marks where 966 spawns.
- **Per-mob stride:** MobAnimator reads a model "LegPixels" attribute before MobPoses.LegPixels[archetype]. The rebuilt 966 (5.5 studs, Lanky joints, 22 px legs) needs LegPixels=22 on its template.
- **Specials feedback (2026-10-17):**
  - **173:** the user liked the OLDER first-round A (the CB cream peanut). Rebuild it as one final `Scp173` with ROUND parts: "you don't have to build him strictly out of squares".
  - **106:** "a darker dead-skin dead MAN, right now it looks like a creature" → three options of a dark human corpse.
  - **049:** keep A, but give it a hood that reads as a real draped hood → final `Scp049`.
  - **966 is scrapped** (too similar to 106) and replaced by **SCP-610**, round parts allowed: three options in mobs_scp610.js, plus a "Flesh" ability (creep and infection).
- **Round parts in the pipeline:** a box can have `round = {shape Ball|Ellipsoid|Cylinder, color, material, studs, studColor, decals}`. build.js skips the atlas for it; McBuilder makes the shape (Ellipsoid = SpecialMesh Sphere) with stud Textures wrapped round it, plus Decals mapped by opts.Decals[file]. Verified in Studio: decals render on Ball and Ellipsoid, and studs wrap a Ball.
- **Built 2026-10-18; not yet uploaded, because Studio was disconnected:**
  - Final `Scp049`: A plus a draped round-part hood (HeadHood, HeadHoodPeak, Brow, Sides, Lining, Cowl, BackDrape). 7.4 studs, 25 parts, 1 page.
  - SCP-106 A/B/C "dark dead man": 6.75 studs; A is the SL corpse, B the CB waistcoat, C is sinking in ooze with ellipsoid foot blobs. Each needs LegPixels≈24 on its template.
- **Also built 2026-10-18 (not uploaded; Studio is closed):**
  - Round `Scp173`: 14 round parts, 8.9 studs, and 7 decal PNGs in out/ (Scp173_face/body_front/body_back/body_side/head_back/feet/pool); the pool decal is keyed "Right".
  - SCP-610 A/B/C in mobs_scp610.js: A is a Class-D, B a lumbering mass, C a hazmat worker. Decals Scp610_eye/maw.png.
  - Offline previews were sent to the user (WaveSurvival/scp_mob_options/offline_previews).
- **966 is removed from the code. The SCP-610 "Flesh" ability is done:**
  - Files: Scp610Service, FPS/Scp610FX and UI/InfectionHUD.
  - Mechanics: Flesh goop style with growing creep (SlimeService.StyleAt, Drop's 7th arg grow) and an infection meter of 0–100 (InfectionWalkSpeedMultiplier in Action_Handler). Bursts fling via MobAggroSeq.
  - Debug attributes: DevSCP "610", DevInfect, DevBurst.
  - Rows for 173/106/049/610 are in Dimensions_handoff/scp_specials_rows.luau.
- **Left to do:** reopen Studio; upload 173 round (+7 decals), 106 A/B/C, Scp049 and 610 A/B/C (+2 decals); screenshot them; the user picks 106 and 610; install templates (LegPixels≈24 on 106); paste rows; play-test with the DevSCP spawns.
- **049 final = Scp049_A** (the rebuilt v2 A, atlas 97311068031372). The user REJECTED the draped round-part hood version ("change this back to the old design, this looks so ass"); the `Scp049` export with the hood is not to be used.
- **173 face decal:** my MCP uploads of Scp173_face/head_back stayed "Failure" in Studio. The USER uploaded them by hand: face rbxassetid://106099312203280 and head back 83302777474315 (now in scp_uploaded.json Decals), and they render. ContentProvider:PreloadAsync can report Failure for images that DO render, so check with a screenshot. If an upload is stuck, give the user the PNG to upload.
- **Gotcha, studded head:** a Humanoid rig draws NO Textures on the part its Neck joint drives (the "Head"). Decals still show, and the same part outside the rig shows its studs.
  - Fix for 173: "Head" is an invisible stand-in (`round.invisible`), and the visible egg is "HeadEgg" on a Fix joint.
  - McBuilder now sets decal ZIndex 2 over the stud Textures (ZIndex 1).
  - Any future round head needs the same split. Box heads with atlas Textures seem unaffected, though that isn't verified.
- **173 face:** the user found the clean face "too cute" and showed the CB texture as the target. It was redrawn as gritty aerosol paint plus grime (Scp173_face_grit.png etc., 5 _grit decals, ids in scp_uploaded.json), and my uploads of these loaded fine. Keep the 173 face gritty, never clean vector art.
- **Specials wired in and play-tested (2026-10-18):**
  - Picks: 173 = the round grit Scp173; 106 = **B**, the CB waistcoat dead man (LegPixels 24); 049 = **A** (LegPixels 16); 610 = **B**, the late-stage mass.
  - Templates are in ServerStorage.Mobs: SCP-173, SCP-106, SCP-049, SCP-610. 106 and 049 got Zombie sounds; 173 has none. SAVE the place.
  - Rows (from scp_specials_rows.luau) are in MobDefinitions; the specials join at waves 13 (049), 14 (173), 15 (106) and 16 (610).
- **Play test results:**
  - 173 freezes while watched (0 studs moved), and with your back turned it closes 26 studs in 0.25 s to kill range.
  - 106: DevSink sank it (Y 8 → -22 → 6).
  - 049: DevCure raised three 049-2.
  - No new server or client errors.
- **Test gotchas:**
  - 173's sight ignores players not in a run (InFight), so test inside a run.
  - Turning only the camera fails the 70° LookYawSlack check; turn the character too.
  - 999s hug you constantly in a crowded wave. Maybe too frequent; ask the user.
- **Script Sync:** after the Studio restart, the NEW files Scp610Service, FPS/Scp610FX and UI/InfectionHUD never appeared in Studio, though edits to existing files synced. The 610 ability is untested until they arrive.
- **SCP-610 play-tested (2026-10-18):**
  - Its three new files were restored after the sync deletion and created in Studio from disk; they're still on disk after Play.
  - Results: creep draws as studded pink-red bricks with cream flecks; infection climbs to 100, overtakes, then resets to about 44; the INFECTED HUD and veins show; DevBurst works. No errors.
  - **All four specials (173, 106, 049, 610) are now play-tested.**
- **Next:** bosses 096 (wave 15) and 682 (wave 20), and ask the user about 3812. Also consider the 999 hug frequency in crowds.
- **Step 4, the bosses (started 2026-10-18):**
  - 096 (wave 15, Tier 7) in mobs_scp096.js, built by the 173 agent: calm, rage when its face is seen, charges.
  - 682 (wave 20, Tier 8) in mobs_scp682.js, built by the 939 agent: Hound rig, adapts to the weapon class that hurt it most, regenerates.
  - **3812 = 682's phase 2** (user's pick): a BossTransform swap like Warden→Mutant, template in MobPack. It's a GLITCHED HUMANOID (user's pick), in mobs_scp3812.js, with teleports, echo copies, reality-fracture attacks and screen distortion.
  - The abilities agent builds all three: Kinds Shy/Adapt, the 3812 transform, debug DevRage/DevAdapt/DevTransform682.
- **682 looks built and uploaded:** A is the classic charcoal-olive, B acid-scarred tan with plates, C regenerating with exposed muscle. 29 studs long, head 12.7, shoulder 9.5; Hound rig, LegPixels 18. Ids in scp_uploaded.json.
- **Boss looks and abilities built (2026-10-18):**
  - Looks: 096 A/B/C (Lanky; LegPixels A 37, B 32, C 35) and 3812 A/B/C (Biped, LegPixels 20, Glitch* parts on Fix joints). Uploaded (scp_uploaded.json) and lined up in Workspace.__SCPBosses (not saved).
  - Abilities: ScpBossConfig, Scp096/682/3812Service, FPS/Scp096/682/3812FX and UI/ScpBossHUD. They're all in Studio; this time they synced.
  - Shared edits: DamageService.AddMobDamageModifier, BossTags/BossPhaseText in GetHUDState and WaveTrackerView, BossIntroConfig intros (096 "Sit", 682 crack).
  - Rows are saved in Dimensions_handoff/scp_boss_rows.luau. **SCP-3812 must be in BOTH ServerStorage.MobPack (transform) and Mobs (echoes/standalone).**
  - Debug: DevSCP 096/682/3812, DevRage, DevAdapt, DevTransform682.
  - BossTransformFX is still Warden-themed.
- **682 redesigned in Blender (2026-10-19)** from the user's turnaround reference (scp_refs/682): a furry crawler with a bone skull and human limbs. Low-poly is 17.8k tris, exported to Dimensions_handoff/blender/out682/SCP682.fbx. It replaces the old A/B/C crocodile looks. Import, rig and swap are still pending (see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_blender_model_pipeline|dimensions-blender-model-pipeline]]).
- **2026-10-19:** the new 682 is the live wave-20 boss template (ServerStorage.Mobs["SCP-682"]). The rows for 682, 3812 and 3812 Echo are in MobDefinitions; the 096 row isn't (no look picked).
  - SCP-3812 uses the C look as a STAND-IN (attribute StandInLook), in both Mobs and MobPack.
  - **The user wants 682's phase-4 transform REPLACED by THE SCARLET KING.** They'll send a reference; build it with [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_blender_model_pipeline|dimensions-blender-model-pipeline]], then point Transform.Model at it.
