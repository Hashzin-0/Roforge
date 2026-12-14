# Dev commands

Studio-only switches and scripts. Most are attributes you set from Studio's command bar during a playtest. **Server**
means the command bar is set to Server (attributes on `game.ServerScriptService`); **Client** means it's set to Client
(attributes on `game.Players.LocalPlayer`).

> [!warning] Playtests save to the REAL DataStore
> Kills with weapons pay real cash. None of these switches grant anything or write a save, so use them instead of
> giving yourself things.

## Loadout and testing (Server)
| What | Command |
|---|---|
| Any weapon in a slot, this session only | `game.Players.<name>:SetAttribute("DevPrimary", "M249")`; also `DevSidearm`, `DevMelee`. Set on ServerScriptService for everyone |
| Equip anything from the Arsenal | `game.ServerScriptService:SetAttribute("DevOwnAll", true)` |
| A session stock of every explosive | `game.ServerScriptService:SetAttribute("DevExplosives", true)` |
| Pack-a-Punch for free (no charge, no stats) | `game.ServerScriptService:SetAttribute("DevFreePunch", true)` |
| Start a run at a wave | `game.ServerScriptService:SetAttribute("DevStartWave", 11)`. 11 is the SCP block, and its breach intro still plays. A run already going is stopped first. It never saves a checkpoint (the recap still writes a new best wave to the real save), so your real CONTINUE stays where it was |

## Bosses and mobs (Server)
| What | Command |
|---|---|
| Warden **with** its intro cutscene (crack, climb, roar) | `game.ServerScriptService:SetAttribute("DevBossIntro", true)` |
| Ender Dragon with its cutscene | `game.ServerScriptService:SetAttribute("DevBossIntro", "Ender Dragon")` |
| Any mob, 30 studs in front of you | `game.ServerScriptService:SetAttribute("DevSpawnMob", "Warden (BOSS)")` |
| Spawn distance (studs) | `game.ServerScriptService:SetAttribute("DevSpawnDistance", 30)` |
| An SCP in front of you | `game.ServerScriptService:SetAttribute("DevSCP", "173")`: also "106", "049", "610", "049-2", and the bosses "096" and "682" |
| SCP extras | `DevBlink`, `DevSink`, `DevCure`, `DevInfect`, `DevBurst`, `DevRage`, `DevAdapt`, `DevTransform682`: read `Combat/ScpShared` and each `Scp*Service` header first |

The **Mutant Warden** only bursts out at phase 2, when the Warden drops below **60% health** (about 1,400 of 3,500 HP).

## Kill mobs (no credit, no cash)
Careful: a death still rolls perk and power-up drops, and walking over them counts toward your stats and XP (it gave
+15 XP on 2026-10-29). To clear test mobs without drops, destroy them instead:
`for _, m in workspace.Mobs:GetChildren() do m:Destroy() end`
```lua
-- every mob
for _, m in workspace.Mobs:GetChildren() do local h = m:FindFirstChildOfClass("Humanoid") if h then h.Health = 0 end end
-- every mob except bosses
for _, m in workspace.Mobs:GetChildren() do local h = m:FindFirstChildOfClass("Humanoid") if h and not tostring(m:GetAttribute("MobType")):find("BOSS") and m.Name ~= "Ender Dragon" then h.Health = 0 end end
```

## Drops, power-ups and moments (Server)
| What | Switch |
|---|---|
| Perk drops | `DevPerkDropChance` (0 to 1) |
| Team power-ups | `DevPowerUpChance` (0 to 1) and `DevPowerUp` ("DoubleCash", "InstaKill", "MaxAmmo", "Nuke") |
| Loot crates | `DevLootCrateChance`, `DevLootCrateReward`, `DevSupplyEvery` (LootCrateService) |
| Overdrive | `DevOverdrive`, `DevOverdriveAt` (OverdriveService) |
| A wave moment | `DevWaveMoment` = "WaveClear", "BossKill", "FirstBlood"… (WaveMomentService) |
| A kill beat, without killing anything | From an injected LocalScript: clone a mob from `workspace.__MobLineup`, tag it `Mob` on the client, then `MobFX.Debug.Feed({ State = "Active", Living = 1 })` (a wave's last kill), `MobFX.Debug.KillShot(true, 300, position)` (your headshot) and set its `MobAlive` false. Nothing is paid |
| A wave modifier | `DevWaveModifier` = a modifier id, or "End" (WaveModifierService) |
| The guided first run | `DevOnboarding` = true |
| Real leaderboard writes from Studio | `DevLeaderboardWrites` = true (off by default: Studio only reads the boards) |

## UI and screens (Client)
| What | Switch |
|---|---|
| Roll screen preview, nothing spent | `game.Players.LocalPlayer:SetAttribute("DevMachinePreview", "M249,new")`; also "M249,3", "M249,max", and add ",pity". **Set it before pressing Spin**: without it, Spin is a real paid pull |
| Touch buttons on a desktop | `DevTouchControls` = true (set it mid-playtest and they appear; W then counts as a full thumbstick push, so you run) |
| Freeze a slide for screenshots | `DevSlidePose` = 0..1 (that moment of a slide: pose, camera, gun, effects) |
| Phone layouts on a PC | `DevTouchFirst` = true on **ReplicatedStorage**, set in Edit before Play; every touch-only layout runs (remove it afterwards) |
| Record a weapon demo clip | `.ai/demo/special-guns-demo.luau` (its header has the steps): no UI, evening light, the new VFX, a zombie that can't die as the target; recorded with a portable ffmpeg. Keep every other window off Studio while it records |
| GRAPHICS Auto step-down in Studio | `DevGraphicsAuto` = true |
| Your own perk auras | `DevSelfAuras` = true |
| Preview an effect | `DevXPFX`, `DevLevelUpFX` (LevelHUD); `DevStreak`, `DevOverdriveFX` (StreakFX); `DevComboBank`; `DevRunRecap`, `DevRunBest` (RunRecap); `DevRumble` = a kind name (Haptics); `DevMusicDrop` (MusicPlayer) |
| The live-game look, without beta shadows | in **Edit**: `workspace:SetAttribute("DevNoBetaUI", true)`, then Play. Clear it after |
| Count beta shadows | `local n=0 for _,d in game.Players.LocalPlayer.PlayerGui:GetDescendants() do if d.ClassName=="UIShadow" then n+=1 end end print(n)` |

## Animation previews (Client)
| What | Switch |
|---|---|
| Freeze a reload or melee pose | `ReloadPreview` / `MeleePreview` = 0 to 1 |
| Tune a reload live | `ReloadTune_<ProfileKey>` while previewing; `ReloadPlay` = seconds; `ReloadFreezeProps` = true |
| Gun pull-outs | `DrawPreview` (0 to 1), `DrawPlay`, `DrawRecipe` (JSON), `DrawTune_<Entry>_<key>_<Move/Turn/Hand>`, `DrawDebug` = true, `DrawPreviewU` |
| Inspect | `InspectPreview` = 0 to 1 (a real inspect is `InspectRequest` = `os.clock()`; only that clears the screen) |
| Tune a Sketchfab gun's clips live | `SigMoves_<WEAPON>` = JSON (`{ Reload = {...} }`, `clipFromJson` in `Reload_Animator`), against `ReloadPreview` frames |

## VFX
| What | Command |
|---|---|
| Play a practice effect 25 studs ahead (from `Workspace.QP2_Practice`) | `game.ServerScriptService:SetAttribute("DevPlayEffect", "MutantSlam")` |
| Its distance | `game.ServerScriptService:SetAttribute("DevEffectDistance", 25)` |
| In **Edit** mode | select the effect folder (e.g. `Workspace.QP2_Practice.RiftSlamV6`) and press **Emit** in QP2's HUD. Only press Emit: typing in the Emit/Delay/Duration boxes with a folder selected overwrites every layer |
| Gunfire look A or B (preview, Studio only, this screen only) | press **H** in Play: game's own → A → B. The GUNFIRE chip on the right edge shows which. Same as `workspace:SetAttribute("GunfireLook", "A")` |
| Gunfire in slow motion | press **U** (1/10 speed), or `workspace:SetAttribute("GunfireLookSlow", 0.05)`. Only the look slows; guns, damage and sounds don't |

## Loading screen (attributes on `ReplicatedFirst.LoadingScreen`)
| Attribute | Effect |
|---|---|
| `PreviewHold` = true | holds the screen until Enter, Space, a click or a tap (off since 2026-11-13) |
| `SkipInStudio` = true | skips the screen |
| `PreviewProgress` = 0 to 1 | freezes the bar |
| `Style` = a style name | overrides the default (DropIn) |
| keys `[` and `]` | cycle the styles in a playtest (only DropIn is deployed) |
| `PreviewPhase1` = true | DropIn: ignores the save, so the silhouette phase stays up |
| `PreviewRevealT` = seconds | DropIn: freezes the reveal that long after the save |
| `PreviewHandT` = seconds | DropIn: freezes the hand-off that far in; the screen stays until you remove it |

## Scripts (Edit-mode `execute_luau`, then save the place)
| Script | What it does |
|---|---|
| `.ai/bake-retro-hud.luau` | bakes the retro HUD into `StarterGui.UI.HUD`, so the Edit viewport shows it |
| `.ai/deploy-loading-screen.luau` | rebuilds `ReplicatedFirst.LoadingScreen` from its source, keeping its attributes |
| `.ai/preview-loading-style.luau` | previews one loading style in the Edit viewport (`STYLE = nil` removes it) |
| `.ai/preview-dropin.luau` | previews DropIn at any moment `T` (fast/slow, returning/new, phone size, reduced motion) with made-up players; `T = nil` removes it |
| `.ai/melee-draw-sounds.luau` | sets the 12 melee pull-out sounds, one line per weapon (`REVERT = true` puts the old pistol slide back) |
| `.ai/qol-camera-tween.luau` | the FIELD OF VIEW setting in the place-only `StarterCharacterScripts.Tween.Tween` (`REVERT = true` puts the old script back) |
| `.ai/qol-input-sender.luau` | key rebinding in the place-only `StarterCharacterScripts.Controls.Input_Sender` (`REVERT = true` puts the old script back) |

Testing a setting without saving it: set its local-only `<Id>Preview` attribute on the player from an injected LocalScript (FieldOfViewPreview, AimSensitivityPreview, MusicVolumePreview, EffectsVolumePreview, ScreenShakePreview), or for DamageNumbers / Keybinds the attribute itself on the client. Using the Settings window writes your real save.

## Tests (Server command bar)
`require(game.ServerScriptService.Trade.TradeTest).Run()`, and likewise `RewardsTest`, `MonetizationTest`,
`RebirthProgressionTest`, `GachaDistributionTest`, `WaveTest`, `MobRosterTest`. Read each file's header first: some
paths write a real save and only run when you opt in.

## Gotchas
- Restarting playtests back to back can kick you with "save is still active": wait about 150 s.
- The loading screen hands over by itself in Studio now (`PreviewHold` is off); with it on, press Enter or Space, click or tap.
- A playtest copies the Edit place: undo any Edit-mode capture setup first.

## Added on the desktop PC (2026-10-23)
- `ServerScriptService:SetAttribute("DevVerityBox", true)` (Server, Studio): drops a Verity Box in front of the first
  player.
- `ServerScriptService:SetAttribute("DevSCP", "Verity Monster")` (or any mob type): spawns one in front of you.
- `ServerScriptService:SetAttribute("DevSCP", "096")` and `SetAttribute("DevRage", "go")`: SCP-096, then set it off.
- Set these from an injected Server **Script**. Setting an attribute from the MCP thread doesn't fire the handlers.
- **Restarting Play inside about 150 s** kicks you with "save still active in another server" (DataService's session
  lock). Wait it out.
- `ServerScriptService:SetAttribute("DevSelfRevive", true)` (Studio only, from a Play-mode server Script): free self revives that never touch the save.
- To down yourself in a test, during a run from an injected server Script: `require(ServerScriptService.Combat.DamageService).DamagePlayer(player, 1e6)`.
- `DamageService.GrantImmunity(player, 5, "Shield" | "Rush")` previews the immunity looks.
- Real held keys in a playtest: the MCP `user_keyboard_input` keyDown / wait / keyUp.
- The loading screen holds in Studio (`PreviewHold`); Enter or Space hands over. Or hide it from the Client datamodel: `PlayerGui.LoadingScreen.Enabled = false`.

## Admin panel (F4 or Right Shift; laptop 2026-10-26)
Everyone is an admin in Studio; live, only the game's owner, group rank 254+ or `ADMIN_IDS` in `Admin/AdminService`.
Type in the box first where a button needs it. **Bold** buttons write your REAL save.

| Tab | Buttons |
|---|---|
| Cash | **+Cash** (amount, default 10000), **Give Gun** (weapon id, any case; typos are refused), **Give Stims** (1-99, default 5; added on the desktop 2026-10-28), Coin Rain (looks only, no cash), **Give Karambit** (no typing; gives it if you don't own it and puts it in your melee slot) |
| Run | Start Wave (wave number), Boss Wave (wave 5), Skip Wave, Stop Run |
| Mobs | Spawn Mob ("Zombie x10", "Blaze 5"; up to 25), Spawn Boss (a name, or random), Freeze Mobs, Clear Mobs |
| Me | God Mode (ends on respawn), Heal, Speed x2, Refill Ammo, Kill Me, Respawn |
| World | To Pack-a-Punch, To A Player, Announce (your message on everyone's screen) |
| Guide | Test Tutorial (restarts the guide now, nothing saved), **Reset Tutorial** (your save's guide starts over) |

For free stims that never touch the save, set the ServerScriptService attribute `DevSelfRevive = true` instead.

## Quests lock (Client, laptop 2026-10-26)
- `game.Players.LocalPlayer:SetAttribute("DevQuestsLock", true)` chains the QUESTS tile whatever your level; setting it
  back to false plays the break.
- In **Edit**: `require(game.StarterPlayer.StarterPlayerScripts.UI.QuestsLock).Preview("B", 0.7)` shows look A, B or C
  on the tile, frozen 0.7 s into the break (leave the number out for the locked look). `Preview(nil)` removes it:
  always do that before saving, because C hides the tile's label. The look in game is `QuestsLock.Style` at the top of
  `UI/QuestsLock`.

## Armory rooms (laptop kit, 2026-10-29)
1. In `.ai/armory`, run `node serve.js` (it serves the builder files on port 8766).
2. At the top of `run_room.luau`, set `MACHINE`, `THEME` (`armory_room_mk2.luau`, `armory_room_mk3.luau` or
   `armory_room_melee.luau`), `COMMIT` and, for Mk III, `SKULLS` ("Bone", "Warlord" or "Pixel").
3. Send `run_room.luau` through an Edit-mode `execute_luau`. With `COMMIT = false` it builds a lit preview far from the
   lobby (`Workspace.__ArmoryPreview`) and returns the camera for a screenshot. With `COMMIT = true` it saves the room to
   `ReplicatedStorage.Armories` (the old one goes to `ServerStorage.__ArmoryArchive`). Then save the place.
- Textures: `node armory_textures.js` draws the PNGs; upload them with `upload_image` from `http://127.0.0.1:8766/<file>.png`.
- The Mk I room was built with the desktop's kit (`Downloads/Dimensions_handoff/armory`).

## Slot machine staging (2026-10-27)
- On the Roll screen in Studio, the **ENTRANCE (STUDIO)** chips at the top left replay the entrance in place: REPLAY THIS
  ONE plays the machine's own; A SCRAP, B CRATES, C LIGHTNING preview another on it (the local player's
  `DevMachineEntrance` attribute, "A"/"B"/"C"; REPLAY clears it). Temporary: they go once the entrances are signed off.
- `LocalPlayer:SetAttribute("DevStageSpeed", 0.1)` (Client, Studio): plays the entrances and the spin climax ten times
  slower (clocks, effects, debris) so each beat can be screenshotted. `nil` puts it back.
- To screenshot a beat exactly, FREEZE it: set `DevStageSpeed` to 0.001, press REPLAY (or switch machine), then step the
  clock: set 0.25, `task.wait(dt / 0.25)`, set 0.001 again, and capture. screen_capture times out while the stage moves.
  Let a frozen entrance finish (speed 1 for 3 s) before replaying: a replay is ignored while one is still running.
- `LocalPlayer:SetAttribute("DevMachinePreview", "AK47,new")` (already there): SPIN plays a local preview of that pull,
  so the climax can be tested at any rarity without spending or winning anything (`SPAS-12,new` = Uncommon).

## The dev chips (Studio only)
The column on the right edge in a playtest: Skins (K), Knives (L), Look (Y, only with a weapon that has looks) and its letters, Gunfire (H), Slow-Mo (U, only with a look on), Special Guns (P). Blue = at rest, gold = on or open, red = Not Saving. It hides while a window is open. Drawn by `StarterPlayerScripts/UI/DevChips`; each tool adds its chip with `DevChips.chip(name, order, key)`.

## Weapon skins and knife pull-outs (desktop, 2026-10-30)
- **SKINS panel (Studio only):** press **K** in a playtest (or click the SKINS chip on the right). Pick a skin: the glow skins (Molten, Sculk, Frost, Void Rift, Redstone) work on any gun; the metal ones (Marble Fade, Rift Matter, Diamond) only on the rebuilt AKM, so GET AKM gives it to you for the session. METAL SHINE flips `EnvironmentSpecularScale` on your screen only. Nothing is saved. Command bar (Client): `game.Players.LocalPlayer:SetAttribute("DevSkin", "Molten")`.
- **Freeze a melee pull-out:** `LocalPlayer:SetAttribute("MeleeDrawPreview", 0.5)` (0 to 1) holds the held melee weapon at that point of its draw, a knife's spin included. Set it from an injected LocalScript: setting it from the MCP thread doesn't fire the handler.
- **Tune a knife's spin live:** `SpinTune_Start`, `_End`, `_Turns`, `_Pivot`, `_Toss`, `_Face` (numbers) and `_Axis`, `_Present` (Vector3s) override the held knife's spin. Clear them after.

## Knife tuner (desktop, 2026-10-31)
- **What it is:** a Studio-only panel for dialling in any melee weapon's pull-out, inspect, idle and hold while you watch. **L** opens it, or the KNIVES chip on the right.
- **To save, the file writer must be running:** double-click `Downloads/Dimensions_handoff/tools/tune_server.cmd` and leave the window open. Without it the panel says NOT SAVING in red and holds what you move until the writer is back.
- **Each row:** drag the bar (it moves from where it is and never jumps to the mouse), - and + to step (hold to repeat), or click the number and type (it empties when clicked, so typing replaces it; leave it empty and it goes back). R puts that row back. The gold tick is the shipped value, and a moved value turns gold.
- **MINE / SHIPPED** (also the `;` key): A/B. SHIPPED is the game's own code path, and your values stay.
- **RESET TO SHIPPED:** two clicks. Backs up to `<NAME>.prev.json` first, and UNDO RESET brings it back.
- **COPY:** the full value set as one block, on the Windows clipboard, in `tuning/last.txt`, in the Output and in a box on screen. Paste it to Claude to ship it. Nothing in the source changes before that.
- **The clip row:** PULL-OUT or INSPECT; < and > step one frame, or drag the bar. LOOP plays it at 1X, 1/2, 1/4 or 1/10, so a move shows as you make it. PLAY is the real thing with sounds and trail. LIVE lets go. FIDGET swings it now instead of in 8-14 s.
- **WEAPON:** puts any melee weapon in your slot for the session, remembered between playtests. MY SLOT clears it. Never touches your save. A weapon picked in the Arsenal in the same session wins over it.
- **Values live in** `Downloads/Dimensions_handoff/tuning/` (`<NAME>.json`).

| Try the melee looks (SUPER-SLEDGE, LEAD-PIPE, WRENCH) | Studio only: hold one and press **Y** (or click the LOOK chip under KNIVES, or a letter under it). It switches to the next look and pulls the weapon out again; inspect as usual. Session only, per weapon (`MeleeLook_<NAME>` on the LocalPlayer). Script: `StarterPlayerScripts/DevMeleeLooks` |

## Voice and feedback (desktop, 2026-11-10; Studio only)
- `workspace:SetAttribute("DevVerityVoice", "6,5,1.15")` - Verity's voice id, pitch (semitones), speed; `"off"` = blips.
- `workspace:SetAttribute("DevMascotSay", "tutorial.welcome#1")` - she says a line now (change the suffix to repeat).
- On the LocalPlayer (client): `DevReadyMoment = "Reward" | "Rebirth"`, `DevStorePurchase = "CashSmall"` (or `"CashSmall,SalesNotApproved"` for a refusal), `DevRunDoubled = true`, `DevDownedBuy = "tap" | "refused" | "granted"`, `DevSettingsDrop = true`. They play the real moments; nothing is bought or saved.
- `DevStoreFrame` ("Ruby" | "Steel" | "SteelRuby") still swaps the Store frame; Steel is the default now. The other two get deleted once the pick is final.
- The first-join intro cutscene, nothing saved: `game.ServerScriptService:SetAttribute("DevIntro", true)`, then Play; the loading screen hands straight to the intro and prints its timings. Remove it afterwards.
- Intro mock switches: ServerScriptService `DevIntroAvatar` = "Classic" / "R15" / "Tall" / "Slender" (before Play); in the playtest's client, LocalPlayer attributes `IntroMusic` = "HybridHorror" / "LostPhonk" / "RatDance", `IntroEnding` = "Title" / "WhiteOut" / "Iris", `IntroFrom` (start at a story second) and `IntroRate` (speed; 0 freezes).
