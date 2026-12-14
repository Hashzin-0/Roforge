---
name: dimensions-kill-coins
description: "Kill coins (2026-10-03) - mobs burst into studded gold coins that get pulled to you and fly into the HUD cash counter; files, the held-cash contract with HUDController, verified sound ids, and the A/B/C coin styles"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-03T04:47:21.654Z
---

The user asked for kill coins ("thats fucking dopamine"): coins burst out of a killed mob, get pulled to you, then fly into the cash UI. Built 2026-10-03 with subagents: a designer (coin art), a sound scout and a code reviewer.

**Files**
- `StarterPlayerScripts/UI/CoinPickups.luau` is the whole client flow:
  - burst: the coins plus a gold Neon flash, sparkle particles and stud-tile particles;
  - pull: trails, with a sideways "curl" kick;
  - handoff to a 2D ImageLabel that keeps its screen velocity and spin, with 2 ghost copies behind it;
  - land: UI sparkles, a ring on a kill's last coin, the icon flash, and a rising-pitch tink.
  - Coins are pooled and moved with one `Workspace:BulkMoveTo` per frame.
- `StarterPlayerScripts/UI/CoinArt.luau` builds the coins in three styles:
  - A: a studded-"$" coin;
  - B: a Minecraft-item pixel coin made of studded bricks (the Default);
  - C: a gold LEGO round plate.
  - Root is an invisible "card" part whose faces point along ±Z and which spins about Y. It also returns full-colour 16px pixel icons (B: 101334544487186).
- `ReplicatedStorage/Economy/CoinPickupConfig.luau` holds all tuning and sounds. **The user picked style B** (2026-10-03, answering "do 2" to the A/B/C picker; they may answer lettered options with numbers), and it is locked in as `Style = "B"`.
- `MobKillRewards` now sends `mobInfo.Position` as the 4th KillReward argument.
- The SettingsConfig option is "CoinPickups". The attribute is nil by default; false turns the coins off.

**The held-cash contract (HUDController)**
- A CashChanged gain is held for CLAIM_WINDOW (0.12 s).
- KillReward arrives right behind it, and `HoldCash(reward)` claims the gain by exact delta.
- The counter shows `LatestCash - held`, and `LandCash(share, bump)` adds each coin.
- A spend sets held to 0 (it snaps to the truth).
- `GetCashTarget()` returns the icon centre in VIEWPORT pixels, i.e. AbsolutePosition + GuiInset (AbsolutePosition is measured below the top bar).
- Presentation only: server cash never waits.

**Sounds**
All were verified by the scout to load in this place and measured silently with AudioPlayer→AudioAnalyzer:
- Spill: 9125444951 (ProSFX coin clatter, EQ high -4 dB).
- Pour (rewards ≥ 250): 85588599399233 at volume 0.22.
- Pull: 104835897489348.
- Collect: 138090647930091 (backup 129920969187183).
- Jackpot: 131886985 (cash register; keep volume ≤ 1).
- UISfx "Reward" 1169755927 is too long for a streak tink.

**Verification**
- Edit-mode harness: the MCP thread has NO `_G`/`shared`, so run the whole sandbox, the fake kills and the frame-stepping in ONE execute_luau call.
- Result: 31 coins, $362 landed exactly, held back to 0, first landing about 1.3 s after a kill.
- On 2026-10-03 the Studio 3D view captured black for a while while the GUI rendered and Lighting was normal: the Studio window or viewport wasn't visible. It came back later on its own.
- Live demo method that worked: from execute_luau, task.spawn a real-time loop (task.wait) that feeds a slowed fake clock (0.3x) to the sandboxed module and fires fake kills in front of a fixed camera. Then call screen_capture with no camera args: the spawned thread keeps running after the call returns. The second capture often lands after the demo ends, so run it for 20 s or more.
- Code-review fixes applied:
  - a hold epoch (a spend makes leftover coins pop-only, with no cross-kill leak);
  - the floater fade restarts on each merge (one floater counts a whole boss payout);
  - Counter.Set cancels the running tween;
  - the icon is FindFirstChild (optional);
  - the coins ScreenGui is DisplayOrder 9, under the RetroKit windows (10);
  - first-person handoff: AIM_DEPTH 14, HandoffDistance 5, screen size cap landing*3.2;
  - Init wraps Start in a pcall.

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_show_visual_options|dimensions-show-visual-options]] (A/B/C picker), [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_cube_mob_pipeline|dimensions-cube-mob-pipeline]].
- **Quest claims (2026-10-11):** ChallengeService pays claims straight through AddCash (not CoinBurst). ChallengesController therefore calls `CoinPickups.Shower(reward, viewportPoint, 0.5)`: coins come out of the claimed card into the bag, and the quest window's backdrop lifts to 0.85 while they land so the bag reads bright. Before this, the window flew its own coins at its top "LootTile", which read as flying into START WAVE (the user was angry about it). Each screen coin now has its own Flight time (SWOOP by default).
