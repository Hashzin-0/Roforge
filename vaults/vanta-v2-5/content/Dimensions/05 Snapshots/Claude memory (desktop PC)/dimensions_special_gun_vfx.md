---
name: dimensions-special-gun-vfx
description: "Special-gun VFX (2026-11-03..05): all 7 special guns rebuilt with the VFX kit and ported behind the Studio P switch (SpecialLooks, GunFishLook, IceGunLook, SyringeLook, GravityLook, RetroLook); porting rules, harnesses, engine traps"
metadata:
  node_type: memory
  type: project
  originSessionId: 62d1a1af-3a4d-424a-bf9f-1798a204d9d7
  modified: 2026-11-05T20:35:25.582Z
---

The user, 2026-11-03: make VFX for the special guns ("rayguns, fishbones etc"), "use good references and make it via the pipeline as always". Paint puddles for FISHBONES were the user's own ask.

**State:** both guns ported and checked in a Dimensions playtest. Shots, blast/burst, puddle and RAY-GUN arcs were seen; the muzzles weren't captured. They're behind a preview switch, Workspace attribute `SpecialLook` = "New" (Studio: P on the DevGunfireLook chip, third chip "SPECIAL GUNS NEW").
- Module: `ReplicatedStorage/Combat/VFX/SpecialLooks.luau`.
- Hooks:
  - `FPS/Projectile_FX`: launch muzzle; FISHBONES rocket trail; RAY-GUN ring trail (old glow, trail and light destroyed); `onBlast` for Lock; `rayBurst` early path that keeps the sound.
  - `FPS/SignatureFX` makeZone Paint: new puddle; the old disc stays invisible as the carrier of the zone's sparks.
  - `Combat/VFX/Explosion.Play` gained `SoundOnly`.
- All textures uploaded at the user's OK:
  - inksplat 102554575900871
  - needles 120627350887755
  - glow 138601124614110
  - puff 92470875361898
  - spec, the public 8030760338
  - plus B's four shapes
- FISHBONES (kit experiments/2026-11-03-fishbones-rocket v5, critic 5.4-6.3):
  - pink/white mouth burst
  - pink→cyan Trail ribbons and puffs
  - blast: yellow pre-flash, pink ink splat, cyan needle star and floor ring, flung paint in 3 colours, yellow needle sparks
  - glossy wobbling puddle (17 parts) with bubbles
  - On the white floor the puddle reads pastel pink.
- RAY-GUN (kit raygun-ring round 3, critic 6.6 vs round 1's 6.8; the user insisted round 3 be judged on real frames, and it's the one ported):
  - muzzle: starburstThin, broken ring, needles
  - ring flight: halo glow, 2 short trails, specs
  - burst: starburst, core flash, floor ring, needles, 3 flickering Beam lightning arcs
- The user hasn't judged them yet. Remaining after ICE-GUN and GUN-FISH: SYRINGE-GUN, GRAVITY-GUN, RETRO-RAY.

**GUN-FISH (2026-11-04): kit run done (kit gunfish-acid, kept round 3, critic 6.21); ported and checked in Dimensions (frozen frames plus a real full-speed burst, 0 errors). Waiting on the user's verdict.**
- Module `ReplicatedStorage/Combat/VFX/GunFishLook.luau`, behind P. Hooks: `FPS/Projectile_FX` (Muzzle, Launch, Land from the Burst; the Blast draws nothing), `FPS/SignatureFX` ("Puddle"). `SpecialLooks` exports `Curves` and `FloorBelow` for it.
- Both hooks use FindFirstChild, not a hard require, so a Script Sync lag on the new file can't break every projectile gun. Remove that when it ships.
- Fully pooled (152 parts, 37 emitters; Step 0.09 ms with 5 puddles). Edit-mode fake-clock lifecycle test passed: loadstring the Source with GF_STUB swaps, no Workspace parent.
- Textures uploaded at the user's OK (2026-11-04); the ids are in each look's TEX table.
- The kit's 4 other textures (acid_puddle, acid_fume_4x4, slime_trail_strip, acid_goo) failed on the rate limit, so the judged round never drew them and the port leaves them out. 4 Blender meshes replaced by the kit's ball fallbacks.
- Port choices: no finisher, no drool (GunLife has one), puddles merge when they land within 0.6 radius (server keeps 3 per player at 6.25 shots/s; the old look stacked 25). Biter landing and the Melt kill still use the old Splat.
- **The kit's numbers don't transfer to the game. Check this on every port.** Its brightness 4.5 clips any colour to white or yellow on Dimensions' bright floors (white-hot star, washed-out puddle, yellow Neon). Port at BRIGHT 1.3 and hot 2. Its sizes suit one burst seen from far away: at 6 shots/s and 18 studs the hit hid the target, so star 3.6→2.2, splat 6.5→4.2. Flat parts facing the sun read paler than their colour: deepen them (pool 95,215,40; Neon 105,235,30). Particles the same colour as the pool vanish on it: make them pale.
- Frozen-frame test: `shared.GF` in the Client thread, its own `require` of the module, rename the game's `GunFishFX` folder first (`ensure` destroys one of that name), `GunFishClock` attribute plus emitter `TimeScale`. Hot-swap = a ModuleScript `GunFishLook_hot` beside the real one, from a StringValue the Server fills by HttpGet.
- Traps seen: the PLAY button on the loading screen must be clicked (`LoadingScreen.Backdrop.Style.Armory.Stage.Play`), then close Rewards; a long held burst climbs the camera into the sky (recoil), and write the camera back with `CFrame.lookAt`; mouseButtonUp needs a moveTo first or the gun keeps firing; give a test mob 1,000,000 HP or a stray shot kills it; a fresh mob is still rising for a few seconds.

**ICE-GUN:** kit run done (`icegun-frost`, kept round 6, critic 7.07, stopped at the 90-min budget). Clip in the folder. Ported 2026-11-04 to `Combat/VFX/IceGunLook` behind P; 9 textures uploaded at the user's OK. Hooks: `Effects_Handler.Play_Tracer` (Shot), `FPS/TracerVFX` (Hit), `FPS/SignatureFX` (setChill Highlight build-up, setFrozen block shell, Burst on thaw and kill, Frost zone Patch). Uses the kit's real meshes, uploaded with `fx export` (MESH table); the game's own chunks are used on a shatter.
- Settings: codex_breakdown_model gpt-6-astra, capture_min_glow 19, studio_slots 2. kit_watch.ps1 patches fov 55→70 BOM-free.
- A run stopped by the limit or "Not logged in" (account switch) waits 30 min and retries. Check run.json and kit_status.txt.
- If usage is short, the user's Pro account hits its limit quickly: 16 tries were spent waiting on 2026-11-04.

**ICE-GUN test state (2026-11-04 22:12):** uploaded textures draw. Shell (real meshes, seen in a hot-swapped copy), patch and hit look right; the shell hasn't run through the real freeze path yet, and the shatter hasn't been seen. A zombie with 1M HP that was anchored stays at chill 0.9 (CanHold false: not a bug), so test the shell by setting FrozenUntil on the server. A minimized Studio turns the 3D black (HUD only) and stops mouse input reaching the game; check `IsIconic`, don't restore the user's window unasked. rock_faceted is about 1 stud at scale 1 (arsenal.json `dims`); `studs` is only its default size. FISHBONES and RAY-GUN still use the kit's brightness 3.5-5 and likely need the same fix (FISHBONES' puddle already read pastel). The clips show the kit's look, so they're whiter and bigger than GUN-FISH in the game.

**The user's verdict on my first ICE-GUN port (2026-11-04): "the ice just looks like some ass", "why doesnt it look like it in the video". Never swap the kit's judged meshes for blocks or balls to avoid an upload: the shapes ARE the look.** Ask to upload instead. GUN-FISH's port still has that swap (crown, ripple, tendrils, goo chunks). Flat particles under a ZOffset of about 0.6 sit below Dimensions' floor top and never draw. Pale streaks vanish on the white floor and bright sky.

**Mesh upload (done 2026-11-04):** `fx studio <name>`, `fx build <name> --no-play` (export needs Edit, and `fx studio` leaves it in Play), `fx export <name> --yes`, `fx quit <name>`. Ids land in `exports/assets_<userId>.json`; arsenal meshes (rock_faceted) already have public ids in `vfx/Arsenal.luau`. An uploaded mesh is re-centred, so `SpecialMesh.Offset = center * Scale`, or it sinks into the floor. `fx export` also re-uploads the effect's textures, so 17 duplicates exist beside the ids in the TEX tables (harmless). Its "verify: FAIL" on gunfish-acid only means the 4 never-baked textures. The user pasted the API key into chat and said to use it anyway; it's saved in vfx/local.json. Never print that file; the user was told to replace the key when they can.

**Next guns (started 2026-11-04 22:37):** `scratchpad/kit_go_next.ps1` runs fx go for syringe-darts (projectile), gravity-punt (strike), retro-beam (beam), in that order, with refs in scratchpad/refs_next(2) and the bright-floor rules in each brief; clips go to the folder when each finishes; milestones in kit_status.txt, "next guns finished" at the end. Port each like IceGunLook: real meshes via `fx export`, BRIGHT about 1.3, deepen colours for white floors, ZOffset 1+ on flat layers, and compare to the clip before showing the user. Hooks to replace: SYRINGE-GUN `DartStick`/`Shatter`-style remotes in FPS/SignatureFX; GRAVITY-GUN `Punt`, `Well`, `WellBurst`; RETRO-RAY `SignatureFX.Beam`. While the kit's Studio is on top, Dimensions' 3D goes black.

**First-person tracers (the user: "where are the bullet tracers", 2026-11-04):** a kit clip is filmed from the side, but in first person a round flies straight away from the eye, so a short streak is seen end-on as a dot. It needs a solid line from the muzzle to the round's head (IceGunLook: THREAD_LEN 2000, widths 0.07-0.27, colour 95,185,255, 30-60% see-through, untextured, speed 320. The user approved exactly this on 2026-11-04, "it looks good now", after 0.12-0.46 in solid 45,150,255 was "too thick" and too dark. Start other hit-scan guns' tracers from these numbers). Kit strip textures are a hair-thin line in a faint glow and vanish on white, so don't use them. Check this on every hit-scan port, with a frame at 25+ studs: hold one real round with `workspace:SetAttribute("IceGunClock", os.clock())` when its head is that far out. To put a new version in a Play the user started: Server HttpGet to a StringValue, then Client builds ModuleScript `<Look>_hot` and a LocalScript that requires the original and copies the fields across. A test copy required in the MCP thread keeps its pools, so don't destroy its folder between tests.

**Stretched textures look like a ground bug (the user, 2026-11-04):** the kit sizes textures for its effect, not for the game's real zone radius. Stretching ICE-GUN's 256-pixel frost over a 12-stud zone smeared it, and its white core read as a hole in the frost on a white floor. Cover a real zone with several stamps at the kit's size instead, and drop white cores. A solid tint over overlapping stamps also read as paint: IceGunLook uses 7 stamps at alpha 0.45, a re-cut texture (rbxassetid://123202437172821: 512 px, faint haze removed, white so the colour tints it exactly) and smaller spikes. A freshly uploaded image shows nothing for its first few seconds, so don't judge the first shot. Not yet seen by the user at the time of writing.

**SYRINGE-GUN (2026-11-05):** kit run done (syringe-darts, kept round 3, critic 6.36), clip in the folder. Ported to `Combat/VFX/SyringeLook` behind P; logic test passed in Play (0 errors, all three serums, 15-dart cluster, overdose, zone cloud). Hooks: Effects_Handler Shot, TracerVFX Hit, SignatureFX DartStick → Stick, Overdose (finds the mob by its darts), Gas/Vital zones → Cloud. Serum palettes: Toxin is the kit's, Vital green, Gas violet. Pink stroke textures got white copies for tinting. 11 textures uploaded. MESHES NOT YET UPLOADED: tongue and fork (24 frames each), gas_ring, MeshFX slash_thin and ground_swirl (24 each). The UP table maps claudefx paths to {id, center}: fill it from exports/assets_<user>.json after `fx export syringe-darts --yes`, which needs a free Studio slot, so after the kit runs. NOT yet seen on screen. ICE-GUN's hooks were narrowed to `Weapon_Name == "ICE-GUN"`: `SpecialLooks.Active(name)` is true for every special gun, so check the gun's name in every hook.

**The user's RETRO-RAY verdict from the kit's Studio (2026-11-05 6:28):** "the coil going around the beam is kinda stupid and the muzzle vfx looks stupid too, the hit impact is cool though". It went into the run as `VFX_LOOP_NOTE`, which `fx loop` hands to every fix round; kit_go_next.ps1 sets it per gun through a `LoopNote` field. The note: no spiral or wave line round the beam; the muzzle is a small gold star with 2-3 needle sparks, under 0.08 s, no rings; keep the hit exactly. When porting: no coil, the new muzzle, and keep the hit.

**GRAVITY-GUN (2026-11-05):** kit gravity-punt kept round 9 (critic 6.71), ported to `Combat/VFX/GravityLook` behind P. Checked in Play (frozen frames, 0 errors): punt rings, hits on 3 mobs, well, rocks, burst. Hooks in SignatureFX: `Punt` → GravityLook.Punt (rings, muzzle, cone hits on the client's own mob search), `startWell`/`endWell` (the old core stays as an unseen holder for the hum, `well.New`), `GravityImpact` → Impact. The grab (GrabStart/GrabEnd) keeps the old look: the kit never designed one.
- Your own well sits about 12 studs ahead (HoldDist 8 + Well.Out 4), while the kit filmed it from about 30. At the kit's size it filled the screen, so for the holder it is drawn at 0.55 size, laid back like a whirlpool (n = flat 0.45, up 0.9), strokes 25% see-through, and the burst at 0.6. Other players see the kit's size.
- The kit's amber tints turned lemon yellow under Dimensions' daylight: TINT_AMBER is now (1.3, 0.55, 0.1) and TINT_ARM2 (1.3, 0.46, 0.1). The tan dust puffs read as brown balls on the white floor, so the well's floor dust and the blast dust were made see-through.
- Bug caught on screen: the chunk field `up` (fling speed, a number) was also used as the "risen" flag, so rocks never showed. Field names in ported kit code can collide like this.
- Freeze harness: `_G.GravTest(fire)` requires a fresh ModuleScript clone, renaming the live `GravityFX` folder around it; `_G.GravFreeze` replaces Step with a no-op and sets TimeScale 0. The MCP thread's `require` is cached across calls, so clone the module to get a fresh copy.

**RETRO-RAY (2026-11-05):** kit retro-beam round 4 (critic 4.5), ported as-is with the user's notes (no coil, a small star muzzle with 3 needles at the start and the snap, hit kept) to `Combat/VFX/RetroLook`. Checked through the real trigger, 0 errors, cleans up after release. Hooks in SignatureFX's beam: makeBeam → `RetroLook.Start` (old beams skipped, sounds kept, `state.New`), `SignatureFX.Beam` → `Shot`, stepBeams → `Step(muzzle)` each frame, drop → `Stop` (0.12 s collapse to 0.22 wide, snap, cleanup after about 1.2 s). Its type is Secondary, so test it with `DevSidearm`, not DevPrimary.
- **The user's pick (2026-11-05, after seeing it): "i kinda like the old color and thickness of the old retro ray better".** The beam layers are now the game's OLD ones (`OLD_BEAM` in RetroLook, copied from SignatureFX makeBeam: core 0.16 white LE 1 brightness 2, body 0.7 (255,176,24) LE 0.35 brightness 1.4, glow 1.9 GOLD streak 14684195806 alpha 0.5 LE 0.8; Width0 = w*0.5, Width1 = w*1.4; old wobble), at a fixed width with no hold growth. The kit's rings, star muzzle, hit and floor glow stay. The kit's amber/gold/cream beam and the FP taper below are history. Lesson: the game's existing look can beat the kit's; when porting, offer keeping the old layer.
- **Aim lag fixed (the user: "make the retro ray beam follow the mouse faster, theres like a little delay"):** your own beam's end is no longer the server's End_Position (a shot every 0.1 s plus the round trip, plus my smoothing). `localEnd()` casts the server's own ray (Action_Handler Fire_Beam) every frame: camera, look * Weapon_Data Range, past View_Models, characters and Mobs, stopped by the first wall. Shot() is ignored for your own beam. The server's beam PIERCES mobs and ends at the wall, so End_Position and Normal are the wall's: the hit look (star, rings, sparks, gold glow) now goes on the first mob along the drawn line (`firstMobOnLine`), else on the wall. Other players' beams still follow their shots, eased at dt*30.
- First person: the beam leaves the gun about 2 studs from the eye. At the kit's taper (0.7) it read as a cone, wide at the gun, which is what the critic meant by "thins". FP taper 0.1, so the far end is the full width. Ring pulses shrink near the eye (scale = distance/24, minimum 0.15) and fade in. The floor glow starts 35% of the way out.
- Neon renders about twice its Color: the gold rings use (215,135,15). The beam body is deepened to (255,165,20) at Brightness 1.
- **Flat particles (the kit's `flat = true`, VelocityPerpendicular going up) never drew in Dimensions, even with an exact-up host frame.** Floor glows are now FaceCamera-off Beams. A Beam's width spans the attachment's Y axis, so to lay one flat use `CFrame.fromMatrix(pos, Vector3.yAxis, side)` (X = up, Y = side); X along and Y up stands it on edge. Pale gold at 55% opacity vanished on white: FLOOR (255,150,15) at transparency 0.2.
- **Freezing particles with TimeScale 0 breaks velocity-oriented particles:** they render as giant smears. Check those live. A yellow haze at the bottom-left of the screen is a HUD effect, not VFX: it's there with no beam.
- Harness: RetroLook owns no Heartbeat while live, so a test copy from a ModuleScript clone is driven by a loop (Shot every 0.1 s from a camera raycast, Step every frame). `screen_capture` with `camera_position` works in Play for side views; the view model follows that camera.

**fill_up.py bug (2026-11-05):** its first regex matched from the empty UP table's brace to the next table's end and deleted SyringeLook's asset(), tex() and TEX. Nothing drew in game (51 errors). luau-compile didn't catch it because the file still compiled; only a Play test did. Fixed: the regex now matches only the table's own rows, proven by a refill that changes 0 lines. After any automated rewrite of a look, run it in Play and look for errors before saying it works.

**Clips for the user (2026-11-04):** finished videos go in `Downloads\Dimensions_handoff\special guns\` ("GUN-FISH - acid shots.mp4" is there). `scratchpad/kit_record_clips.ps1` is queued behind ICE-GUN's runner: it copies ICE-GUN's clip, then records FISHBONES and RAY-GUN on their real models (`fx studio`, ak_inject, `fx build`, FORCE=1 `fx record`, `fx clip`). The kit's live files had gone back to its kept round, so it first restores what was ported: FISHBONES `versions/v5`, RAY-GUN `review/r3`; the replaced files are kept in `review/pre_clip`. Results are lines in kit_status.txt; "clips finished" means the kit's Studio is gone and Dimensions can be frame-checked.

**How the kit was driven (worked):**
- Serialize the gun model from Dimensions (Server datamodel in Play works) and POST it to `scratchpad/receiver.py` (kit .venv python).
- `make_model_loader.py <b64> <out.luau> <RSName>`, then `fx quick <name> "<idea>" mixed --ref=...` (refs: web pictures plus our B frames), then `fx studio`, then `ak_inject.py <exp> <loader>`, then `fx edit` "use RS.<Name>: set WorldPivot to its Handle's CFrame first" (the stored pivot is off the parts: the launcher never showed).
- Then `fx loop` / `fx stills` with `scratchpad/studio_topmost.ps1 -Match <name>` (covered Studio = blank or invalid stills; Discord over it gave round 3 a fake 3.7).
- `fx quit`, then archive the AutoRecovery files.

**Traps:**
- The user's live log window only tails `experiments/.logs/*.log`. Piping fx through `Select-Object -Last` hid everything. Always `| Tee-Object -FilePath experiments\.logs\<name>.log -Append`.
- While the kit's Studio is kept on top, Dimensions' 3D view goes black (HUD only). Test Dimensions after the kit quits.
- The kit's ring-flight still barely reads in its stills.
- A Dimensions playtest can open the Rewards window: close it through `RewardsWindow.Backing.Window.CloseButtonHit` (instance_path click), never CLAIM (real save).
- Studio input x/y from captures don't map 1:1; use instance_path clicks.

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_gunfire_polish|dimensions-gunfire-polish]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/reference_vfx_kit|reference-vfx-kit]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_weapon_signatures|dimensions-weapon-signatures]].
