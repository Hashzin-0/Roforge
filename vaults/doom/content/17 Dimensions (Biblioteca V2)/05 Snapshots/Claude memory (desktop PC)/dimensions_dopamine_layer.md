---
name: dimensions-dopamine-layer
description: "The 12-feature \"dopamine layer\" (2026-10-04) built by 6 file-partitioned agent tracks - which module owns what, the CoinBurst cash-as-coins API, and the guarded startup loaders"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-11-11T20:35:06.818Z
---

The user asked for more dopamine during gameplay. I suggested 12 ideas, and the user said to build all of them, polished with VFX and SFX, using agents and skills.
- **First attempt:** workflow `dopamine-layer-build` (2026-10-04) died on the subagent weekly limit.
- **Rebuild:**
  - I built Track A myself and verified it in Studio.
  - Tracks B, C, D1, D2 and D3 went to five background Agent-tool subagents. They write files only; their only Studio use is search_asset.
  - I'm the only one touching Studio.
  - The user insisted ("make sure ur using the skills and subagents").
- **Track A as built (verified with frozen-clock Studio captures):**
  - The kill shatter now also sprays pooled loose studded "chips": `KillFXConfig.Shatter.Chips`, 0.4/0.6-stud cubes with STUD_TILE at 0.2 studs per tile, which matches the mob skin pixel.
  - Pieces are thrown flat-outward plus up, with lower and upper parts kicking up harder; otherwise the legs just lie at the feet.
  - Your own kills push debris away from the camera.
  - The crosshair spring is stepped with the exact critically damped solution. A plain Euler step at k=26 ate 87% of the kick, so an "11 px" punch peaked under 1 px.
  - Golden mobs (attribute "Golden") burst in gold.

**Tracks and the files each owns**
- **A, kill feel (client):**
  - stud explosion on kill;
  - head-pop on a headshot kill;
  - gold crosshair punch;
  - 45 ms hit-stop;
  - weapon-class kill sounds;
  - FOV kick on heavy weapons.
  - Files: FPS/MobFX, FPS/Crosshair, FPS/Gun_Feedback, the FOV owner, and new FPS/KillFX*.
- **B, streaks:**
  - tiers at combo 5, 10 and 25;
  - Overdrive, a PerkConfig perk granted at combo 10 by Combat/OverdriveService (8 s, fire rate x1.3, cash x2);
  - gold tracers in Effects_Handler;
  - UI/StreakFX and KillFeedback;
  - tuning in ReplicatedStorage/Combat/StreakConfig.
- **C, wave moments:**
  - a wave-clear bonus paid with CoinBurst, plus a slow-mo look;
  - the boss-kill ceremony;
  - the last-mob highlight (3 or fewer left).
  - Files: Combat/WaveMomentService, UI/WaveMoments, WaveMomentConfig.
- **D1, loot crates:** about 1 in 40 kills; rewards are cash, ammo or a power-up. Files: Combat/LootCrateService, UI/LootCrateFX, LootCrateConfig.
- **D2, golden mob:** marked with the model attribute "Golden"; it flees (MobAI edit) and pays x3 (MobKillRewards edit). Files: Combat/GoldenMobService, UI/GoldenMobFX, GoldenMobConfig.
- **D3, mid-wave challenges:** Combat/WaveChallengeService, UI/ChallengeHUD, WaveChallengeConfig.
- **Me:**
  - Economy/CoinBurst;
  - the CoinPickups screen shower and the bag jackpot hop every $1,000 (HUDController.GetShownCash);
  - the loaders.

**Round 2 (2026-10-05).** The user said "YES I LIKE AL THESE" to 7 more ideas. Nine background agents relaunched after the session limit reset, each with exclusive files.
- **The 5 original tracks:** D3 also took the CLUTCH bonus, with a callout above the crosshair.
- **Feel:**
  - an Overdrive phonk drop: edits FPS/MusicPlayer, adds `MusicPlayer.Drop(on)` and per-track `Drop` seconds that are estimates the user should tune;
  - UI/Haptics, controller rumble (player attribute "Rumble" == false turns it off).
- **Recap:** Progress/RunRecapService, UI/RunRecap, ReplicatedStorage/Progress/RunRecapConfig; NEW BEST is checked against profile.RunBests.
- **Mob collection:** Progress/BestiaryService, UI/Bestiary (a discovery card plus a collection window plus a MOBS rail button), Progress/BestiaryConfig; data is profile.Bestiary.
- **Mastery:**
  - files: Progress/MasteryService, UI/MasteryFX, Progress/MasteryConfig, with edits to UI/InventoryController (the Arsenal mastery bar and skin picker);
  - camo tiers by kills with the held weapon (the player attribute Ammo_Weapon_Name);
  - an ultra-rare 1/2000 skin drop with a server-wide callout;
  - data is profile.Mastery and profile.Skins; skins are published as the "MasterySkins" attribute; a Pack-a-Punch skin wins over a mastery skin.
- **I pre-added (my files):**
  - ProfileSchema fields RunBests / Bestiary / Mastery / Skins (additive, reconciled, rebirth only touches its own fields);
  - the Progress/Bootstrap guarded loader for {RunRecapService, BestiaryService, MasteryService};
  - the UI/Init loader list, now also {RunRecap, Bestiary, MasteryFX, Haptics}.
- **Mob roster:** it moved to the top middle on 2026-10-05 (the wave bar's TopCluster slot, MobRoster.Layout "Row"; "Stack" is the alternative). The user liked the roster and only wanted it moved.
- **Another session** was editing FPS/IK/view-model files on 2026-10-05. It turned out to be the user's own laptop work (see below).

**Status at 2026-10-05 ~07:30:**
- **Built:** all 9 tracks, after resuming the agents with SendMessage once the session limit reset (their context is kept).
- **Verified by me:**
  - every file compiles;
  - luau-analyze finds no unknown globals;
  - cross-module API calls resolve (scratchpad apicheck.js);
  - all 54 sound ids load;
  - every client module Start()s cleanly in an Edit sandbox (scratchpad client_smoke.lua);
  - previews rendered for Overdrive, the challenge card and clutch, the recap, the bestiary card and window, the boss shockwave, and the golden callout.
- **Not yet run in a real Play session.**
- **My fixes:**
  - PerkFX skips Overdrive (`OWN_SCREEN`), so there's one edge frame and one power-down;
  - an Overdrive music drop lands on StreakFX's boom, with no riser and no second boom;
  - the golden callout sits under the MobRoster band.
- **Edit sandbox gotcha:** a Bestiary sandbox clones its MOBS button into the real StarterGui HUD (SideStack.MobsButton), so delete it after a test.

**Later on 2026-10-05:** another session (finished by 14:27) added LevelService, ExplosivesService, WeaponStars, gacha and daily-reward changes, and appended LevelService / ExplosivesService to my guarded loaders. It also made MOB ROSTER the permanent wave HUD: WaveStyleRegistry always returns it, and the style picker is gone. All 288 files compiled at 22:45.

**Integration review (2026-10-05 23:00, review subagent).** It found no crash, double-pay or exploit. It found 10 seam findings, and I fixed 8 of them:
- WaveMoments skips GoldenMob in its last-mob marks.
- Crate power-ups call PerkDropService.NotePowerUp, so stats, XP and quests count them.
- The mastery tier-up callout sits at 0.75H (TIER_UP_Y).
- CLUTCH sits 250 px left of the crosshair and scales with the screen.
- StreakFX: the 10-tier waits OVERDRIVE_WAIT 0.25 s, so it merges into the OVERDRIVE slam.
- KillReward now carries Source as a 5th arg. Gun_Feedback gives one kill sound per 60 ms and picks the layer by source. MobFX allows at most 3 of a sound per 0.15 s.
- The golden callout and the Bestiary card stack under MobRosterBanner and under each other.
- MobKillRewards caps min(PerkCash*Combo, RUN_BONUS_CAP=4).
- Clutch is gated on IsInRun.

The "other session" was the user's own laptop work, synced in ("on my laptop i added a couple systems"). The user said "okay sure", and I fixed the rest:
- LevelHUD's playWhenClear waits for CombatExtrasHUD's PowerUp banner, at most 1.6 s.
- KillFeedback's multi-kill stays quiet while LevelUp.Stage is visible.
- ExplosivesService.ClearRun() destroys "LiveExplosive"-tagged parts and is called from the Combat bootstrap's Waiting hook.
- Cycle is rate-limited by CYCLE_GAP 0.12.
- The LEVEL 12 preview rendered fine in Studio.

**Round 3 (2026-10-06), "add more dopamine" while the user was away.** Built by four agents, then verified in Edit previews:
- **Wave modifiers** (WaveModifierService, WaveModifierHUD, WaveModifierConfig, plus a MobKillRewards factor outside RUN_BONUS_CAP):
  - from wave 3 there's a 30% roll among GOLD RUSH, HEADHUNTER, BOUNTY HUNT and LUCKY WAVE;
  - a chip sits beside the roster band;
  - bounty mobs carry the "Bounty" attribute and the "BountyMob" tag.
- **Combo bank** (ComboBank, ComboBankConfig): a running "+$N" right of KillFeedback's combo meter that BANKS into the money bag. Presentation only.
- **Run moments** (edits to RunRecap* and WaveMoment*): mid-run NEW BEST pings, FIRST BLOOD, and the WAVE ENDER payout.
- **Supply drops** (edits to LootCrate*): waves 5/10/15… get a parachute crate that pays the whole team. The same agent added `LootCrateService.SetChanceMultiplier`.
- **UI/TopStrip.luau** is the shared top-middle strip: Register(frame) + Offset(screen, frame, gap). Items stack, clamped at 50% of screen height, so they overlap only on very short viewports.
- **Debug previews:** a debug path that checks `typeof(LocalPlayer) == "Instance"` (WaveMoments FirstBlood) does nothing with a fake player table, which is a harness artifact. Use FirstBloodOther or WaveEnder instead.

**Round-3 review fixes (2026-10-06):**
- **BOUNTY never paid.** MobRegistry.onDeath sets MobAlive=false, removes the tag (which unregisters the mob, landing in onUnregistered), and only then fires the death that MobKilled builds on. WaveModifierService.onUnregistered now returns when MobAlive == false, so only despawns re-home a bounty.
- **DamageService.LastSource** is now set on every hit ("Other" when there's no attacker). A turret finishing a mob a player headshot earlier is no longer a "Headshot" kill.
- **IsInRun:** FIRST BLOOD and WAVE ENDER require it.
- **ComboBank:** n == count counts as the same combo (kills in one frame share one Combo update).
- **TopStrip:**
  - `Reserve(frame, settledHeight)` covers pop-in holders (GoldenMobFX, LootCrateFX).
  - `WaitForRoom(self, height, gap, maxWait)` yields until the item fits above MaxFraction.
  - It's used by the golden callout, supply callouts (now spawned), FIRST BLOOD (not WAVE ENDER, which cuts in), NEW BEST, the Bestiary card, and the modifier stamp (plus a 0.5 s ANNOUNCE_DELAY, so MOB ROSTER's WAVE banner goes first).
  - Verified headless.
- **Dev cash command (asked twice):** in Play, from the Server command bar, create a Script whose Source requires EconomyService and calls `:AddCash(game.Players:GetPlayers()[1], 1000000, "Dev")`. Requiring EconomyService directly from the command bar gives a separate module copy with no profiles.

**Arsenal on short screens (2026-10-06).** A phone on its side gave the window a main area under SHORT_MAIN_H (250 design px), which made the EQUIPPED button overlap the weapon strip and hid the mastery panel. Fixed in InventoryController:
- placeStage(short) puts the name and button in one row and hides the class line;
- the stats run full height on the right;
- the strip and its chips narrow to the stage column;
- compact stat gaps tighten from 4 to 2 when the panel is just short of room.

The desktop layout is unchanged; verified with a fake-remote preview on a Galaxy A06 and on desktop.

**Debug hooks (Studio):**
- **Server (on ServerScriptService):**
  - attributes DevOverdrive / DevOverdriveAt, DevWaveMoment, DevLootCrateChance / DevLootCrateReward;
  - modules: GoldenMobService.Debug.MakeGolden/Escape, WaveChallengeService.Debug.Offer/End/Clutch, MasteryService.Debug.AddKills/ForceDrop/Reset, BestiaryService.Debug (a BindableFunction), RunRecapService.Debug.Show.
- **Client (on the Player):** attributes DevStreak, DevOverdriveFX, DevMusicDrop, DevRumble, DevRunRecap, DevWaveMoment; F7 previews the challenge card.

**Fire-rate cap (2026-11-11, the user: "the max firerate percentage u can have is 30% not 80% with everything stacked"; keep Overdrive):** all fire-rate buffs together top out at x1.3. `PerkService.CapFireRate` / `MaxFireRateMultiplier` (ServerScriptService/Combat/PerkService, caps the perks' product in recompute) + the 4 sites in the Studio-only `ReplicatedStorage.Controls.Modules.Server.Action_Handler` that multiply in Pack-a-Punch. Rapid Fire 1.35 -> 1.3 (+ blurb) in the Studio-only PerkConfig. Old worst stack was x2.02 (RapidFire 1.35 x Overdrive 1.3 x PaP 1.15). Measured: AK47 667 RPM unbuffed, unchanged. Backup of Action_Handler in ServerStorage.__Backup_2026-11-11. Any new fire-rate buff must go through CapFireRate.

**Open tuning for the user:**
- the phonk Drop seconds (Lost Phonk 14.8, Rat Dance 7.4);
- unauditioned sounds;
- cash amounts;
- Overdrive x2 stacking with Double Cash (x4 or more).

**Contracts**
- `CoinBurst.Pay(player, amount, reason, where: Vector3?, kind)` calls EconomyService:AddCash, then fires the remote `Economy.EconomyRemotes.CoinBurst(amount, where, kind)`. The client's CoinPickups bursts coins from `where`, or showers them from the middle of the screen if `where` is nil.
- Combat/Bootstrap.legacy.luau starts {OverdriveService, WaveMomentService, LootCrateService, GoldenMobService, WaveChallengeService} if present, each pcall-guarded.
- UI/Init.local.luau does the same for {StreakFX, WaveMoments, LootCrateFX, GoldenMobFX, ChallengeHUD}.
- Each service clears itself when a run resets.

**Why:** a hard file partition is what lets several agents build in parallel without breaking the rule "never edit the same files simultaneously". Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_kill_coins|dimensions-kill-coins]].
