---
name: dimensions-boss-cutscene
description: Warden boss intro (2026-10-13) - crack emergence via vendored ViewportStencil + first-per-run cutscene with server-side CombatHold; how to test and preview; not play-tested yet
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-14T23:17:37.576Z
---

User asked for a cutscene when the Warden spawns at wave 5, with the Warden "coming out the ground from a crack like this" (a purple glowing-crack screenshot) and pointed at github.com/sebasvcx/ViewportStencil (MIT, by Aziorux): a ViewportFrame-on-SurfaceGui stencil that draws a model INSIDE a floor (needs a mesh whose top plane has erased vertex alpha).

Built (all synced, compiled, Edit-previewed for the crack + climb, NOT play-tested; title card never seen on screen because Studio's 3D view stopped rendering mid-session):
- ReplicatedStorage/Vendor/ViewportStencil/ (folder of modules; main = ViewportStencil.luau, requires via script.Parent; Renderer BIND_PRIORITY changed to Camera+12 so it draws after the cutscene camera +8 / DeathFX +10). Crack mesh rbxassetid://139122215021953 (the demo's, public), stored as instance ReplicatedStorage.Combat.BossModels.Crack (needs the place saved; BossEmergence falls back to AssetService:CreateMeshPartAsync).
- ReplicatedStorage/Combat/BossIntroConfig: per-boss intro (Title/Subtitle/colours/CrackSize/Shots in boss frame X right Y up Z front), Emergence timeline (heaves), RoarAt/TitleAt/HandBackAt/HoldFor/MinHold, OncePerRun.
- FPS/BossEmergence: in-world for everyone; MobSpawnFX routes IsBoss mobs with an intro to it (style "Emerge"); sinks body via Root Transform + climbing arms/neck, copies the rig's parts into the stencil model each frame (solved from motor C0*Transform*C1^-1) so the below-floor part shows in the crevasse; hairlines = Neon core + dark groove parts, floor-coloured slabs (floor Texture cloned), scorch decal, low PointLight (strong light washes the bright floor pink), stops at plate edges via floor raycasts.
- UI/BossCutscene (Init list): camera at Camera+8, letterbox, LuckiestGuy title card, [SPACE]/(A)/tap SKIP, hides PlayerGui ScreenGuis + restores, disables PlayerModule controls, music group to 0.25, hand-back aims the FPS camera Yaw/Pitch at the boss.
- Server: Combat/CombatHold (DamageService DamageMob/DamagePlayer return 0 while held; MobAI skips thinking + MoveTo-in-place), Combat/BossIntroService (Bootstrap list): fires Intro to IsInRun alive non-downed players, roar = MobEffects.PlayAggro + MobAggroSeq bump + MobEffects.SuppressNextAggro, release when all skipped (>= MinHold) or HoldFor; DownedService.ExtendBleedOut for downed teammates.

2026-10-14 user loved the cutscene but wanted it to "actually look like its crawling out of the crack instead of erupting". Reworked: BossIntroService moves every intro boss EmergeForward=12 studs ahead of its spawn on registration (raycast-checked) and stamps EmergeFrom (spawn ground) - the crack opens there, the body comes up ClimbFrom*CrackSize ahead of the crack middle (front wall of the hole) and crawls forward via Root transform Z. Climb = 5 hand-over-hand Pulls (R,L,R,L,Both) + StandAt/StandTime; arms are AIMED at floor grip points (gripFrom: arm-length reach from the shoulder, never short of Rim = RimFrom*CrackSize) with rotationBetween on the shoulder Transform - angle-based arms poked through solid floor. Quieter FX: slow embers, crumble at each hand slam, small thuds, no boom/surge flash. Timeline now RoarAt 5.3, TitleAt 6.3, HandBackAt 8.8, HoldFor 9.7, MinHold 5.1. Shots have On = "Crack" | "Boss". Edit-previewed at every phase, not yet play-tested. Preview harness must reset motor C0 to base before each Pose (aim code reads C0).

2026-10-14 bug: wave 5 played the crawl but no cutscene - the DevBossIntro test (run before/during wave 1) had set playedThisRun, and the reset only happened on ENTERING Waiting, so the real wave 5 intro was "already played". Fixed: dev intros never count, playedThisRun clears on leaving Waiting too, viewers = everyone alive & not downed (no IsInRun), server prints "[BossIntro] ...: intro for N player(s)" / client prints "[BossCutscene] playing ..." or warns why not. Skip is now HOLD (0.65 s, fill bar, SkipAfter 1 s) because Space is jump and tapping it cut the cutscene off ("half and half").

2026-10-14 user played it: "everything is good about the warden cutscene" except the first-person arms+gun showing. The arms are the ported IK view model (Workspace.View_Models[player]) that VMH_Both pins to camera.CFrame every RenderStepped, shown/hidden every frame by StarterPlayer.StarterCharacterScripts.View_Model.View_Toggle (NOT on disk - StarterCharacterScripts isn't synced; edited in Studio, user must save the place). Patched View_Toggle's Show_View_Model with `and Player:GetAttribute("Cinematic") ~= true`; BossCutscene sets LocalPlayer "Cinematic" while it plays (cleared at hand-back midpoint / finish). To undo: delete those 2 lines (original length 12911). Also learned: FPSController/CameraController are DISABLED in the IK weapon port - the live camera is Roblox's default one in CameraMode LockFirstPerson. Cutscene also now waits out the LoadingScreen (ReplicatedFirst, DisplayOrder 1000, sets LoadingDone) and prints "[BossCutscene] ended (<reason>)".

2026-10-14 scream + new impacts (user: "add vfx and sfx for when the warden screams and find different impact sounds for when the warden is climbing out"). New FPS/BossRoarFX, played by MobAnimator on every MobAggroSeq bump of an intro boss (the cutscene roar + phase-announce roars; a plain chase start doesn't bump it). It has a mouth flash, 6 sonic rings of Neon cubes (Minecraft sonic boom, thin while small or they read as gear teeth, fading in off the mouth so the face shows), breath streaks, a cyan PointLight on Body, 2 floor-block shockwaves + stud dust, and calls BossEmergence.Roar for a crack flare + ember gust. Sounds go round the rig's own Aggro roar (8908216019, whose loud part is ~1 s in): RoarBoom 9125484526, RoarBlast 9120025244 (thunder+lion roar, pitch 0.85), RoarSonic 9120769331, RoarRubble 9118694095. The climb slams rotate Shale Break 9119050286 / Rock Drops 9125869505 / Shale Break 15 9119037874; the two-hand haul is Shale Break 12 9119042093, Debris 9125931157 follows each slam, and Steps are Body Fall Master 43/27 at about 0.6 pitch. The old Deep Impacts 7 was a CARTOON-category sound. All are ProSoundEffects, checked loading + loudness via AudioPlayer→AudioAnalyzer in Edit. Intro gained Soul/SoulCore colours; the cutscene's roar flash is now SoulCore. Also fixed BossEmergence's ground shake writing the whole rotation each frame (walks the aim): both shakes now write only the pitch/yaw change, skip while Cinematic, and undo leftovers on unbind. Edit-previewed with a fake-clock harness (cleaned up); not play-tested.

2026-10-14 scream rework. The user said to use the animation/VFX skills and subagents. I ran an art-director subagent with roblox-animation-vfx + create-game-vfx, then a code-review subagent. The scream is now phased: anticipation 0–0.3, contact at BossIntroConfig.RoarContact = 0.3, peak to 1.2, staggered decay to 2.4.
- Anticipation: the brute pose hunches (gather), a dashed implosion ring + Sphere-Inward motes close on the mouth, a sped-up rumble riser is cut dead at contact, and the chest light charges.
- Contact: diamond flash + glow particle, an opaque first ring of radius 3 framing the face, a flat Neon floor ring with floor blocks at fixed spots that pop when its front passes, the cutscene flash (SoulCore, 0.32) and an FOV kick OUTWARD.
- Rings: 7 at a slowing beat, each smaller and fainter; a glowing mouth slab; a second wave at 0.75.
- Pose: brute has gather/throw (backOut overshoot)/whip/flare/shudder/slump, all zero by a = 1.7.
- Sound timing: each layer is started so its measured peak lands on contact. The server Aggro clip starts at Intro.RoarClipSkip = 0.5 (MobEffects.playSound gained a `from` arg).
- Reduced motion: GuiService.ReducedMotionEnabled gives the shakes ×0.25, no FOV kicks and a flash cap of 0.12.
- Shakes: both now skip while the LocalPlayer attribute "CinematicCamera" is set. The cutscene sets it on start and clears it only in finish(). "Cinematic" clears halfway through the glide for the view model, which left a half-kept shake.
- MobAnimator: a plain chase uses `math.max(AggroAt, now - 1.7)` so it never cuts a roar short.
- Edit preview: harness real-time task.delay must be faked (task.delay > 1 s dropped). The Edit frame rate is slow, so the leak guard fired mid-preview.

2026-10-14 (later) user: "the scream vfx dont work", the crawl "looks so stiff", and they "dont like the new impact sfx".
- **Scream:** the console from their run shows the cutscene playing through twice and no BossRoarFX or GunVFX errors. An Edit test of the real chain (MobAnimator.Start, then MobAggroSeq, then BossRoarFX.Play, building 104 parts) works. Added the prints "[BossRoarFX] <model> screams (<quality> effects)" and a MobAnimator warning when a boss roars and BossRoarFX isn't loaded. Unresolved until a Play test.
- **Crawl rework (BossEmergence):**
  - Timing: uneven Pulls at 1.2/1.9/2.55/3.15/3.7, plus E.Slip {At 2.28, Drop 0.07} with a scrape, crumble and shake.
  - haul(): a sink, then a 1.08 overshoot, then a settle.
  - Body: per-haul twist 16, roll 11, a weight shift, a lunge, and a jolt drop/nod on every slam and step. It breathes, trembles under strain, and rears back while standing.
  - Arms: reach high, then strike down (accelerating), a hand bounce on landing, a brace-out while hauling, and alternating snatch clawing deep down.
  - Head and the rest: the head leads the reach, strains up and nods on slams. Legs scrabble and shove; the knee comes up with backOut. Tendrils flick on jolts and the ribs heave.
  - Edit-previewed: a climb harness with a fake clock, ViewportStencil stubbed (no hole drawn), C0 posing.
- **Impact SFX:** SoundService.__ImpactAudition (Archivable=false) holds 12 numbered, loudness-matched candidates for the user to pick by number. #1 is the original Deep Impacts 7 and #2 is the current Shale Break.

2026-10-14 (later still):
- **Scream VFX confirmed in Play:** the console showed "[BossRoarFX] Warden (BOSS) screams (Medium effects)" on the cutscene roar and on the phase roars. The earlier "doesn't work" was most likely an older build.
- **New scream voice:** the user wanted "an actual screaming sfx ... like a beast roar scream". RoarBlast (thunder+lion) is replaced by three layers in BossRoarFX `voice()`, each with a TimePosition start and a volume fade, timed by peaks measured in Play. Clips are preloaded at module load because a TimePosition start needs the clip loaded.
  - RoarBeast: Tiger Roars 6, id 9120049293. Pitch 0.75, starts 0.6 s into the clip at t=0.03, fades 1.3–1.75.
  - RoarBark: Lion Roar Short Blast 2, id 9116302323. Pitch 0.8, at t=0.21.
  - RoarShriek: Creature Roar Mix of Animals Gate Creaks 1 (elephant-like whine), id 9113985604. Pitch 0.88, starts 0.15 s in at t=0.32, fades 1.1–1.45.
- **Other licensed beast candidates measured:** Tiger 6b 9120047949; Lion blast 1 9116302309; Lion bellow Cu9 9116296747 and Cu3 9116295546; Polar bear 9117733732; whine-roar variants 9113985717, 9113985598, 9113985721; Crab monster 9113980319 and 9113980512.
- **AudioAnalyzer probes work in the Client datamodel during Play** (Edit loadstring isn't available then).

2026-10-14 the user said "make the scream longer, I wanna hear the whole scream audio play out".
- **Timing:** new BossIntroConfig.RoarHold = 3.3, mirrored by MobPoses BRUTE_SCREAM_END = 3.3. The mouth stays open until 3.3, and the brute pose gets a slow head sweep plus a chest heave during the hold.
- **MobAnimator:** a plain chase starts at `max(1.7, MobPoses.RoarLength[archetype])`, where RoarLength.Brute = 3.9, so a chase start is never read as a roar.
- **BossRoarFX:**
  - Rings: the burst, then a pulse every 0.3 s (High), 0.42 s (Medium) or 0.6 s (Low) until the hold ends, following the head through blastOf(). Finished rings are destroyed.
  - A third wave at contact+1.5.
  - The voices play out in full; they fade only after RoarHold + 0.3.
  - Breath pulses; the light holds at 0.8 strength; the shake settles to a steady quake.
  - LIFE = RoarHold + 1.2.
- **BossCutscene:** the tremor lasts until RoarHold.
- **Not previewed:** the user entered Play before the files synced (the client source lacked "blastOf"), so it compiles but hasn't been seen.

2026-10-14: the user played the long layered beast scream with the phased VFX: "its pretty fucking good". The approach is approved: tiger + lion bark + creature screech, each started so its measured peak lands on the contact, left to play out, with the visuals held for the audio's length.

2026-10-14: the user picked sounds by ear in game with a temporary Studio-only UI/SoundPicker window (F4; PLAY/USE, a hear-in-context sequence, WATCH IT through a Studio-only DevBossIntroRequest RemoteEvent, and KEEP IT printing the pick to the output). It had HAND SLAMS and BOSS MUSIC tabs. After the final pick the user said "get rid of the picker", so the module, its loader entry and the server remote were all deleted.
- Final hand slams, baked into BossIntroConfig.Sounds.Slams: #2 Shale Break 9119050286 (0.69), Shale Break 15 9119037874 (0.75), Cinder Block 9125869505 (1.17). That's the original three reordered; the user tried Rock Scrape Thunks / Cinder Block / Heavy Body Fall first.

2026-10-14 boss entrance music. The user asked for "some music to play in the background while its coming up and screaming".
- **FPS/BossMusic:** started from MobSpawnFX's boss branch (both the Crack and Rift entrances), for screens within MusicRange 320.
  - Picks BossIntroConfig.Music, or an intro's own Music.
  - Timed to the boss's SpawnedAt: TimePosition = Hit − MusicHitAt + elapsed. MusicHitAt = RoarAt + RoarContact = 5.6.
  - Fades out from MusicFadeAt (9.4) over 3 s.
  - Silences the lobby/wave "Music" SoundGroup with an EqualizerSoundEffect "BossMusicDuck" at −80 dB rather than its Volume, which the cutscene and Hush tween.
  - Respects the Player attribute "Music" == false.
- **The pick:** Hybrid Horror (APM Kosinus climax edit), 9042038526, Volume 0.25, Hit 35.33.
- **The other measured candidates**, licensed, as Id / Hit / Volume (each volume puts the hit's RMS at about 0.11):
  - Haunted Place 9042038247 / 18.41 / 0.2
  - Life-Threatening 9042038756 / 27.75 / 0.25
  - Apocalypse Soon 9039270688 / 20.61 / 0.31
  - Rise of Vaurinox 80766740746561 / 9.69 / 0.43
  - Crawl Space promo 9043457429 / 14.89 / 0.29
  - End of Nothing promo 9043457787 / 22.91 / 0.27
  - Tell Tale Signs promo 9043458303 / 23.7 / 0.28
  - Nordic Code b2 9044845589 / 12.44 / 0.46
  - Battle Divine 9043173188 / 19.14 / 0.3
  - Last Sentinel 9042357727 / 7.4 / 0.3
  - Epic Boss Battle 128007000574959 / 22.87 / 0.39
- **Measuring hits:** silent AudioPlayer→AudioAnalyzer probes in the Client datamodel during Play. With no AudioDeviceOutput nothing is heard, so many tracks can run in parallel.
- **Status:** first Play test was SILENT with no errors. Likely cause: DevBossIntro spawns at a random mob spawn, possibly in another plot past MusicRange. Fix: BossCutscene also calls BossMusic.Play(model, mobType, true), which skips the range check; the range is now measured from the character; a second Play for the same model is ignored. It prints "[BossMusic] <boss>: playing ..." or why not. Re-test pending.
- Edit-mode note: a playing Sound's TimePosition doesn't advance in Edit.

Test: in Play, server command bar `game.ServerScriptService:SetAttribute("DevBossIntro", true)` spawns a Warden at a mob spawn and plays the intro to everyone (run or not).

Edit-preview gotchas learned: Motor6D.Transform does nothing in Edit (pose via C0 = baseC0 * transform); ViewportStencil needs RigPool's PlayerGui patched to StarterGui; when Studio's 3D view isn't visible RenderStepped fires 0 frames and screen_capture just times out (check with a RenderStepped counter, don't retry). Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC).old-2026-10-26/dimensions_mob_spawn_in|dimensions-mob-spawn-in]], [[Dimensions/05 Snapshots/Claude memory (desktop PC).old-2026-10-26/dimensions_edit_mode_verification|dimensions-edit-mode-verification]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_coop_health_onboarding|dimensions-coop-health-onboarding]].

**Scream split (2026-10-21, the developer: "we keep reusing the same scream, only use that for the ender dragon and warden"):**
- BossRoarFX (the beast layers and the block rings) is now the Warden's and the Ender Dragon's ONLY. BossIntroConfig Intro.Scream: nil = shared; "Lizard" = SCP-682's own; "None" = SCP-096 (its Scp096FX screams).
- The SCP screams are FPS/BossScreamFX + ReplicatedStorage/VFX/BossScreamVFX (vfx-skill templates per kind: Charge / Blast / Pulse / PulseSoft / Ground), called by MobAnimator on MobAggroSeq beside BossRoarFX. The King keeps MobType "SCP-682", so KindFor checks TransformedInto == "The Scarlet King" first.
- New PSE sound ids are in ScpBossConfig.Sounds: KingInhale / KingScream / KingShriek / LizardRoar, plus replacements for the reused ScreamA / Bite / ChargeRoar. `From` = start offset, measured with PlaybackLoudness in a Client playtest. PlaybackLoudness reads 0 in Edit.
- Verified on the edit stage (frames) and live (both kinds fire, 0 client errors). The user hasn't heard the sounds yet.
- **Warden/Dragon visuals reworked (2026-10-21, user: "rework the Warden and Ender Dragon scream visuals with the vfx skill too"):** BossRoarFX no longer makes cube rings, popping floor blocks, implode cubes or pixel/stud motes/breath/dust. It plays BossScreamVFX kinds "Warden" (cyan/sculk navy) and "Dragon" (End purple). The beats are Charge at 0, Blast + Ground at CONTACT, GroundSoft at +0.45 and +1.5 (not on Low), and Pulse/PulseSoft every PULSE_BEAT. Its sounds, shake, chest light, mouth slit and crack flare are unchanged. Pre-rework copy in the session scratchpad (BossRoarFX.before.luau). Live-tested on the Warden: every beat fired with 0 errors. The Dragon was checked on the stage only.
