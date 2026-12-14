# Dimensions: rules and feedback
- [Self-drive Play](feedback_self_drive_play.md) — start/stop Play yourself in Dimensions; Studio stays on the user's 2nd monitor
- [No focus stealing](feedback_no_focus_steal.md) — 2026-11-13 his left click died (MButton stuck down after my focus.ps1 runs); only focus Studio when he's away; diagnose with GetAsyncKeyState, release with MIDDLEUP
- [No desktop capture](feedback_no_desktop_capture.md) — gdigrab caught the user's browser three times; use Studio's screen_capture and per-frame logs
- [No headless browsers](feedback_no_headless_browser.md) — 2026-11-10 headless Chrome previews flashed black boxes on the user's screen; preview in Studio only, say so in agent briefs
- [Skills + subagents rule](feedback_subagent_model.md) — 2026-11-12 RULE: always load matching skills, deploy subagents when useful; Opus subagents for quality work (20x plan)
- [Blender previews](feedback_blender_previews.md) — 2026-11-12: user watches Blender live; show moves on MrXen0's R15 FK/IK rig (devrig_retarget) in a Roblox-look scene at 60 fps, never box proxies
- [Codex = images only](feedback_codex_coordinator.md) — 2026-11-09: Codex ONLY for image generation; Claude does all implementation (older Codex-does-plumbing split superseded)
- [Obsidian vault](reference_obsidian_vault.md) — Documents\bui; read "Your rules for Claude" first; update Roadmap/History/Open items
- [Show visual options](dimensions_show_visual_options.md) — subjective picks = real in-game A/B/C renders on ONE page; pickers are temporary
- [Bright & vibrant](feedback_bright_vibrant.md) — vivid, never dark or purple, BUT 2026-11-06 "not a super bright day": the day now cycles A (13:00) ↔ B (16:00) every 8 min (LookConfig.DayCycle)
- [Vary VFX](feedback_vary_vfx.md) — don't reuse sunburst rays on every UI; give each design its own effects
- [Living FX](feedback_living_fx.md) — blood/drool/goo hang, stretch, swing and drip per frame; rigid pop-in meshes "LOOK STATIC"
- [Sound + action sync](feedback_sound_action_sync.md) — 2026-11-14: every beat of a designed sound gets correlated on-screen action on the sound's clock (turret deployBeats); gadget sounds quieter than guns (Volume 0.6)
- [Upload myself](feedback_upload_myself.md) — 2026-11-14: never ask the user to import; upload_audio.py / upload_model.py (Open Cloud) and upload_image, then verify the id loads
- [Modeling rules](feedback_modeling_rules.md) — round shapes OK, studs only as TEXTURE; lots of decals; ASK for references first
- [Thick layered models](feedback_thick_layered_models.md) — never pencil-thin; thicker parts that keep the slim look, built in layers
- [Blended anatomy](feedback_blended_anatomy.md) — humanoid bodies = one blended skin (metaballs/lofts), never balls and sticks
- [Ambiguous removal](feedback_ambiguous_removal.md) — "remove the X" with two candidates = remove the extra or ask; replace exactly what's named
- [VFX kit (THE pipeline)](reference_vfx_kit.md) — from 2026-11-02 follow the Roblox VFX Assistant kit (Documents\GitHub\roblox-vfx-assistant) for all VFX; Studio targeting, this PC's fixes; near-vertical VelocityPerpendicular particles never draw
- [Weapon screen check](feedback_weapon_screen_check.md) — 2026-11-15: hip + aimed + every reload/inspect beat on screen before handing a weapon over; the giant left fist hides things
- [Kit at max effort](feedback_kit_max_effort.md) — every kit step at max (breakdown xhigh), always; user on Ultra
- [Codex textures](feedback_codex_textures.md) — VFX textures: Codex paints, Claude only edits; hand-drawn blades read as lightning (2026-11-08)
- [VFX reference pipeline](reference_vfx_ref_library.md) — `fx refmatch` in the kit (measure, shape-aware diff laps, blade tracer, colour calibrator, Codex-from-reference painting); gold eruption PAUSED at i109b (user back on the game 2026-11-08)
- [Special-gun VFX](dimensions_special_gun_vfx.md) — all 7 special guns ported via the kit behind Studio P (2026-11-05); first-person sizing, Neon 2x, flat floor Beams, freeze-harness traps
- [Roll-screen VFX](dimensions_roll_vfx.md) — ENDED 2026-11-06: kit remake AND add-ons both rejected ("ass"); Roll screen reverted to how it was; runs paused
- [Gunfire polish](dimensions_gunfire_polish.md) — 2026-11-14 FINAL: live = "O" Original Soft (softer light); B4 + A pixel kept in the vault/H switch, not live
- [Old VFX skill](reference_vfx_skill.md) — roblox-vfx-animation, superseded by the kit; its Dimensions lessons (bright floor, Capture.aim negative angleY) still hold

# Dimensions: UI
- [Retro stud recipe + depth look](dimensions_retro_stud_recipe.md) — HUD plate/stud spec, "Welcome Back" depth look, hand-pixel icons
- [Retro windows + RetroKit](project_dimensions_reward_card_style.md) — RetroKit windows (Arcade font, studs, chunky buttons); glossy = "AI"
- [Window colours from icon](feedback_window_colours_from_icon.md) — grey Steel frame + bar in the HUD button's colour + plain cards with ONE accent; rainbow/multi-colour windows = "too much going on"
- [Store restyle](dimensions_store_restyle.md) — Steel frame; 2026-11-14 Rebirth B + Rewards B BUILT, Store re-laid-out (rail + one list) from a reference video; Grips stall + Coach Knux
- [Verity voice](dimensions_verity_voice.md) — 2026-11-10 the corner guide speaks her bubble (AudioTextToSpeech, client-only) via UI/MascotVoice; blips fallback; DevVerityVoice
- [Feedback layer](dimensions_feedback_layer.md) — 2026-11-10 UI/Feedback Deny/Notify/Purchase/Ready/Tap in 26 files; draw words in the target's own ScreenGui; dev switches; backups
- [Early UI rules](project_dimensions_ui_style.md) — no box behind info text, label colour = icon colour, no sprite-sheet cropping
- [Popup redesign](dimensions_popup_redesign.md) — 2026-09-26 window picks (Arsenal Stage + Wine, Store B, Rebirth B...); roll-screen rules
- [Run Over recap](dimensions_run_recap_redesign.md) — 2026-10-27 Arcade/gold recap, rainbow 2X CASH (RunCashDouble + LastRunCash)
- [Claim/new indicators](dimensions_claim_new_indicators.md) — claim glow + count bubble (setPip); NEW WEAPON banner + Arsenal NEW tags
- [UI respawn reset](project_dimensions_ui_respawn_reset.md) — nested StarterGui.UI ScreenGuis re-clone every respawn; clone to PlayerGui or re-attach
- [Difficulty modes](dimensions_difficulty_modes.md) — Easy/Medium/Hard picked in the countdown by the run starter; wave-10 unlocks
- [Hit feedback](dimensions_hit_feedback.md) — style A: red vignette, direction wedge, camera kick and hit sound from DamagePlayer's from-pos
- [Kill coins](dimensions_kill_coins.md) — studded coins fly into the cash counter; HoldCash/LandCash contract; coin style B; sound ids

# Dimensions: gameplay systems
- [Dopamine layer](dimensions_dopamine_layer.md) — kill feel, streaks/Overdrive, wave moments, crates, golden mob, challenges; CoinBurst.Pay
- [Co-op, health, onboarding](dimensions_coop_health_onboarding.md) — HealthHUD, party HUD/bonus/revive, first-run guide, phone pass
- [Plot invites](dimensions_plot_invites.md) — CO-OP invites a guest into your plot (Plot attr + RespawnLocation); start-vote fix
- [Stim self revive](dimensions_stim_self_revive.md) — held self revive with a first-person stim; immunity HUD; View_Toggle patch is place-only
- [Map system + base plates](dimensions_map_kit.md) — only the 8 base plates replaced; worlds erupt per player; never rebuild plates unasked
- [LX weather](dimensions_weather_lx.md) — 2026-11-09 purchased LX Weather integrated minus its sky/clock (DayNight owns Lighting); per-world weather zones; Warden aurora; Nether sky = pick C (starry + blood moon); import + security review route
- [Nether skins + props](dimensions_nether_skins_props.md) — 2026-11-08 MobSkins (14 <Model>@Nether in MobPack, both rounds installed; Inferno Blaze kept), breakables, chain gas cans, slide-under beams (gap 3.0 measured)
- [Render distance](dimensions_render_distance.md) — client chunk culling (64-stud chunks) with a Settings slider 2-16, default 8
- [Pack-a-Punch](dimensions_pack_a_punch_model.md) — lore-accurate studded machine, upgrade animation, random skins under the purple outline
- [Machine entrance + spin climax](dimensions_machine_stage.md) — per machine: Mk I Assembly, Mk II triple crates, Mk III red lightning; Roll screen's own bloom (high threshold = glow without blur; HeldOff); camera moves in on every spin; free preview spins; freeze-frame recipe and cleanup
- [Reel symbols](dimensions_reel_symbols.md) — slot symbol colour = rolled rarity via GachaData ReelRecolor; Neon-tuned ReelColors
- [Molotov aiming](dimensions_molotov_aim.md) — molotovs share the frag hold/arc pipeline (Kind on the token); not play-tested
- [Slime split + goop](dimensions_slimes.md) — slimes split; slowing studded goop styles incl. the Warden's sculk prints and death pool
- [Mob spawn-in](dimensions_mob_spawn_in.md) — themed spawn styles per mob (Rise, Teleport, Flame, Web, Bounce, Charge, Glitch, Drop); voice lines

# Dimensions: mobs and bosses
- [Studify mobs](dimensions_studify_mobs.md) — 2026-11-09 picked: Studify Studs via SurfaceAppearance (option 3); studify_maps.js; ship steps pending (box mesh, McBuilder)
- [Studify Sketchfab models](dimensions_studify_sketchfab_models.md) — 2026-11-14 recipe: Sketchfab pick -> headless Blender Studify bake -> MeshParts + SurfaceAppearance; MINI TURRET done; brighten dark sci-fi albedo; credit CC BY
- [Cube mob pipeline](dimensions_cube_mob_pipeline.md) — Minecraft box models, studded atlas Textures, Motor6D rigs, MobPoses/MobAnimator
- [Mob texture loading](dimensions_mob_texture_loading.md) — blank mobs = atlases never preloaded (MobTextureIds); loading screen is manual
- [Mob portraits](dimensions_mob_portraits.md) — Mobs window icons are ViewportFrame clones; SCPs via MobTemplate.PublishPortraits
- [New verities](dimensions_new_verities.md) — Verity Orb/Box/Monster; never add a laugh back; Scary Verity replaced by the Monster
- [Intro cutscene](dimensions_intro_cutscene.md) — 29 s first-join intro (UI/IntroCutscene + IntroFace + IntroSky); IntroRate/IntroSeek; 2026-11-12 hero Land/Run/Kick keyed in Blender → baked UI/IntroMoves (sources in Dimensions_handoff/intro_moves); v3 knife kill on the run (RunKnife on the story clock, husk Z0 Path, clearance.py judge); v4 FISHBONES finale (story-clock Sharks, Finale clip); v5 gun-fu fight rebuilt (TimeShift 2.5, 20 mobs, RAY/RETRO) + polished 2026-11-12 eve (resolver now any mob name, dead-mob looks continuous, travelYaw box filter, camera/arm per-frame judges); dodge pass 2026-11-12 late (lens on PathCF + soft floor, contact judge incl. hair boxes, every threat aimed at him and missing 0.3-0.85, mob Swings field, bullet-time one-move camera); TRAP enabled IKControl at weight 0 zeroes wrists; 2026-11-13 toss + punch (one shot, new camera `Eyes` keys), realistic arrows that sail off the open hangar end (Lost), Frozen face; TRAP IntroStage parts are CanQuery=false (raycast judges see nothing); 11-13 night: Warden arms = analytic two-bone IK (no flips), mob inertialization, hero floor clamp; TRAP the module top level is at Luau 200-local limit (new helpers in do-blocks)
- [Cutscene playbook](dimensions_cutscene_playbook.md) — READ FIRST for intro work: architecture, truth recorder + tempo meter (the judge), clip/stem pipelines, every error + fix (clock was the wrong lever; layer-handover pops; Back eases; sped-up cue Speeds; focus stealing; 11-14: headless luau.exe config eval, prop-box dump, install by md5, a reopened session relaunched the workflow, stock-R15 vs in-game rig)
- [Intro polish 2](dimensions_intro_polish2.md) — 2026-11-13: keyed Warden/Ben clips; night: "fast-forward" fix measured by a live truth sampler + tempo meter (deg per REAL s); 11-14 pass 2 INSTALLED (THE LONG TAKE re-cut, BEN'S LET-GO, tempo Brave/Hunt/Stalk/Grab/KO; IntroMoves b0c4050e), user OK'd it; open: Ben Catch/Hold rebuild on the in-game rig, 19.238 head spike; DEV_ recorders deleted
- [Intro story pass](dimensions_intro_story_pass.md) — 2026-11-13 his direction: Bacon companion (Ben) who dies, scarier Warden, Herobrine + Scary Verity hooks; night 11-13 BUILT: Ben clips baked headless, bubbles/look-back/fall-off-the-edge, Herobrine classic shade; synthesis picks D2/D3 await him
- [Boss cutscene](dimensions_boss_cutscene.md) — Warden crack climb + cutscene, scream VFX/SFX, boss music; BossRoarFX is Warden/Dragon only
- [Stencil holes](dimensions_stencil_holes.md) — ViewportStencil reuse: Rise-mob graves and Deep Dark sculk windows (Deep Dark not play-tested)
- [Dragon rift intro](dimensions_dragon_rift.md) — Ender Dragon breaks out of a sky rift; ViewportFrame lessons; streaming fix = Atomic mob models
- [Mutant Warden](dimensions_mutant_warden.md) — Warden phase 2 gorilla via BossTransform; MCP Play test recipe (DevGod, SpecCam, DevKill)
- [SCP fandom waves 11-20](dimensions_scp_fandom.md) — all built and play-tested: breach + Site-19, 049-2/939/999, 173/106/049/610, bosses 096/682
- [Scarlet King](dimensions_scarlet_king.md) — 682's phase-4 transform; measured-gate build, skinned rig, clips, frenzy eyes; NO spikes/fur/flames
- [SCP-096](dimensions_scp096_rebuild.md) — skinned rebuild and its gotchas; replaced 2026-10-26 by the toolbox 096 on a Motors rig
- [Blender model pipeline](dimensions_blender_model_pipeline.md) — approved 682 process: refs, scripted build, renders, LOD + bakes, FBX import
- [SCP model swap](dimensions_scp_model_swap.md) — 2026-11-06 downloaded SCP models with their OWN clips (MobPoses Rig clips, scp_tools pipeline, Open Cloud import); 427-1 replaces the Scarlet King (agents + kit in flight)

# Dimensions: Studio and tooling
- [Night shift 2026-11-09](dimensions_night_shift_2026_11_09.md) — 15 workstreams + picks, all built/reviewed/compiled by 17:30; page v7 (db picks/main); unseen-in-Play list; the user's to-dos; contracts (MaxHealth, HugShield, Q, WalkUpStand)
- [Workflow agent messages](feedback_workflow_agent_messages.md) — SendMessage to a workflow agent id spawns a SECOND copy; stop the workflow first
- [Dimensions roadmap](project_dimensions_roadmap.md) — Phases 6-12 built; sales OFF behind 3 flags; Trade on; live roadmap is in the vault
- [Dimensions Studio issues](project_dimensions_studio_issues.md) — Script Sync folder is Downloads\Dimensions; never suggest Vulkan
- [Script Sync conflict dialog](project_script_sync_conflict_dialog.md) — sync stalls behind a keep-Studio/Disk dialog; never accept it for NEW files
- [MCP quirks](project_mcp_flakiness.md) — capture/click timeouts = Studio minimized (RenderStepped 0, viewport 1x1); Server require() gets separate copies; upload_image images-only; locked-camera fix; a network drop closes the Team Create place (reopen via roblox-studio: protocol, new studio id)
- [Edit-mode verification](dimensions_edit_mode_verification.md) — loadstring + require-shim sandbox in Edit: compile checks, previews, fake clocks
- [Live Play hot-swap](dimensions_live_play_hotswap.md) — push disk code into a running playtest via server HttpGet → ModuleScript; patch a required module's table; freeze-frame effect harness; traps
- [FPS client gotchas](dimensions_fps_gotchas.md) — View_Toggle owns view-model LTM; camera keeps written pitch/yaw; UIGradient Offset axes; the view model's frame order; Motor6D.Transform garbles exactly 180°; put-away never moves the camera
- [Performance pass](dimensions_performance_pass.md) — 2026-11-15: Studio Play was CAPPED at 60 fps; fix VERIFIED = ClientAppSettings.json DFIntTaskSchedulerTargetFps 240 in the Studio version folder (redo after each Studio update): lobby 172 fps, wave 142 fps; script fixes, mob collision group, archive cleanup, measuring method
- [Dimensions Storage place](reference_dimensions_storage.md) — placeId 135855227064406 holds the pre-cleanup ServerStorage (370k objects); copy between places with game:GetObjects("rbxassetid://<placeId>&version=<n>")
- [30-day progression sim](dimensions_progression_sim.md) — 2026-11-10 simulator from real configs; fun = days 1-3; 10 switches tested; machines strongest; awaiting picks
- [Image upload pipeline](roblox_image_upload_pipeline.md) — localhost node server + upload_image; thumbnails API to view the game's own art
- [Blender MCP](reference_blender_mcp.md) — Blender 5.2 + ahujasid addon; uvx server with a pinned Python path; TCP 9876 fallback; wedges after a long call (Connect button) -> headless blender -b fallback

# Tools
- [Claude Discord remote](reference_claude_discord.md) — custom bot in Documents\GitHub\claude-discord (Claude-Code-Remote had no Discord); global Stop/Notification hooks

# Chicken-obby game (WaveSurvival)
- [Game concept](project_game_concept.md) — two games here: WaveSurvival = chicken-obby, Dimensions = the wave-survival FPS the user develops solo
- [Repo layout quirk](project_repo_layout.md) — the chicken game's live folder is "Chicken Run Game memory scripts", not WaveSurvival\WaveSurvival
- [Chicken roadmap](project_roadmap.md) — Phases 1-6 done; vending machine/shop GUI tweaks still open
- [Animal roster](project_character_roster_deferred.md) — 20 animals via AnimalRegistry.Category; mesh/rig pipeline, HipHeight/motionScale fixes
- [VFX pack](project_vfx_pack_resource.md) — chicken place only: Workspace["VFX Pack"]; particles can't render in ViewportFrames
- [Premium weapons](dimensions_premium_weapons.md) — sold for Robux via a game pass, no trades, not in machines; KARAMBIT first (CC BY credit owed); never run MonetizationTest casually; 2026-11-15 NAIL-GUN, FLAMETHROWER, BUTTERFLY-KNIFE + 3 BUNDLES (pass ids nil); night polish v3398: scripted reloads/inspects + synced sounds, nail-gun ADS, knife SHOW look (baseTurn trap), bundle icons
- [Weapon skins](dimensions_weapon_skins.md) — the GLOW recipe (Molten loved) on any gun; moving layers go on follower copies under the camera, never on the gun; metal/PBR rejected; K panel
- [Equip/swap flash fix](dimensions_equip_flash.md) — View_Toggle showed the VM a frame early; Swap's client C0 tween dropped the gun a frame; ffmpeg 60fps + per-frame logger method
- [Knife spin pull-outs](dimensions_knife_spins.md) — KNIFE/BOWIE/MACHETE: only the Blade joint turns, knife pops up out of the fist; MeleeDrawPreview + SpinTune_*
- [Slide jump](dimensions_slide_jump.md) — carried slide-jumps and faster jump slides; server lags client floor state; owner's AutoSprint breaks naive no-run tests
- [Knife tuner](dimensions_knife_tuner.md) — Studio-only L panel for any melee weapon; needs tools/tune_server.cmd to save; additive `tuned` layer; pose-recording regression recipe; no clip player, by decision
- [Weapon signatures](dimensions_weapon_signatures.md) — FINISHED 2026-11-02; 10 Sketchfab guns' tricks, moves, GunLife, kill looks; KeyCode "None" bug; test recipe and traps
- [Armory rooms](dimensions_armory_rooms.md) — Roll-screen background rooms; all four built; two kits to merge; build gotchas
- [Machine parking](dimensions_machine_parking.md) — black Roll screen = cabinet parked wrong; cabinets Persistent; stale WorldPivot trap; MC_DEBUG_LOG diagnosis and test recipe

# Thumbnails
- [Thumbnail kit + lighting](reference_thumbnail_lighting.md) — CTR-Pack + Rhino-Lightroom rigs (GFXRhino, no redistribution) + gfxrhino rim/face/light-link recipe
- [Thumbnail resources site](reference_ui_resources.md) — ui-resources.com is for THUMBNAILS/GFX only, never game UI (user likes the current UI)
- [Dimensions thumbnails](dimensions_thumbnails.md) — 2026-11-14 mocks (Boss Wave, Wave 100 A/B, Herobrine portal): thumb_lib.py builds real mobs in Blender; review page link
