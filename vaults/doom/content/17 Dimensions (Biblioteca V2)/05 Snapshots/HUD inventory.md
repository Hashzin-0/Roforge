# Dimensions HUD inventory (for the reference-layout remake)

Surveyed 2026-10-21 from disk (`StarterPlayerScripts/UI`, `StarterPlayerScripts/FPS`) and the open place in Studio (Edit
mode, `StarterGui.UI.HUD`). Read-only: nothing was changed.

Covers the "external UI": persistent buttons and readouts around the screen, plus the callouts that share their space.
Big windows (Store, Arsenal, Rebirth, Trade, Quests, Mobs, Settings, Daily, Run Recap, Machine, Maps selector) are
only listed as the targets the buttons open.

Conventions:

- **P/S/A** are the authored `Position` / `Size` / `AnchorPoint` (design px at 830x640 for the HUD and 1200x780 for
  MOB ROSTER).
- **Wave states** come from `ReplicatedStorage.WaveHUD.State`: `Waiting` (lobby), `Intermission`, `Starting`, `Active`,
  `Completing`. "During a run" means anything other than `Waiting`.
- **DO** is the ScreenGui's `DisplayOrder`. Windows use 10 and up.

---

## 0. Who owns the screen today

`UI/Init.local.luau` starts the UI controllers in this order:

1. HUD, Shop, Machine, Rebirth, Rewards, Inventory, Store, Hotbar
2. SprintIndicator, PerkHUD, PerkFX, HurtFX, HealthHUD, TouchCombat, DownedHUD, PartyHUD, KillFeedback, CombatExtrasHUD,
   PackAPunchFX, CoinPickups
3. The "dopamine" loop (each guarded): StreakFX, WaveMoments, LootCrateFX, GoldenMobFX, ChallengeHUD, RunRecap,
   Bestiary, MasteryFX, LevelHUD, Haptics, WaveModifierHUD, ComboBank, PlateFX, Onboarding, BossCutscene, FandomShift,
   HugEscape, BlinkHUD, InfectionHUD, ScpBossHUD
4. Trade, Settings, Challenges and Party. These clone HUD buttons, so they must start before HUDButtonFX.
5. HUDButtonFX, WaveHUDController, MobHealthBars

`FPS/Init.client.luau` starts `Ported_Ammo_HUD`, `Crosshair`, `HitFeedback` and `HeadshotIndicator`, among others. The
old `AmmoDisplay` is commented out.

### Prebuilt vs. code-built

Prebuilt in the place file (only partly on disk), under `StarterGui.UI.HUD`:

- `HUDGui` (DO 0, IgnoreGuiInset):
  - `HUDGroup` is a **CanvasGroup** covering the full screen. The Maps selector and the Roll machine fade the whole HUD
    by tweening its `GroupTransparency`.
  - Its children are `CashDisplay`, `SideStack` (the left rail) and `TopBar` (the top row, holding `ReadyRow`).
- `WaveGui` (DO 1): `TopCluster.WaveBar` (MOB ROSTER's slot), `BossStack`, `BottomCluster` (`IntermissionRow`,
  `Cancel`) and `KillFeed`.

Everything else is built in code.

### HUD buttons share one look

Each HUD button is a `TextButton` with:

- the `BaseColour` attribute
- `UICorner`, plus two UIStrokes: `OuterBevel` and `RimLight`
- `PanelTexture`, `DarkOverlay`, `Icon` + `IconShadow`, `Label` + `LabelShadow` + `LabelOutline`
- `StudOverlay` (rbxassetid://75126840153671, `RetroKit.Art.Studs`)
- on some buttons, a `Watermark` and a `Flair`

Code-added buttons are cloned from `StoreButton` (rail) or `DailyButton` (top row) and recoloured with `paintHudButton`.

---

## 1. Top band (HUDGui.HUDGroup.TopBar)

### Behaviour of the whole band

- **Placement:** `HUDController.fitHud`.
  - The band is a horizontal `UIListLayout` row, centred on the screen. It is nudged right to clear Roblox's own top-bar
    buttons (`GuiService.TopbarInset`) and sits `BAND_TOP_MARGIN` 10 px from the top.
  - It is one scale (`BandScale`) shared with `WaveGui.TopCluster`, so the wave tracker moves with it.
  - It shrinks to fit. Below `BAND_MIN_SCALE` 0.4 (phones) it drops under Roblox's strip at full width.
- **During a run:** `HUDController.clearForWaves` slides it up off screen. This applies in `Intermission`, `Starting`,
  `Active` and `Completing`; MOB ROSTER then rises into its place.
- **When it is fully hidden:** the Maps selector or the Roll machine fade `HUDGroup` out.
- **Effects:** `UI/HUDButtonFX` wires every GuiButton under `HUDGroup`:
  - On hover: tilt 6°, scale 1.08, icon lift, and a `UISfx` sound. Pressing squashes the button to 0.94.
  - `SPIN_ICON`: the Rebirth and Settings icons spin.
  - `FLAIR_STYLE`: MachineButton has `Burst` (sunbursts), MapsButton `Ping` (radar rings), StoreButton `Gleam`.
  - A button shakes while its `ClaimDot` is visible.

### Top-band elements

| LayoutOrder | Element (built by) | Shows / does | Visible | Size, colour | Icon | Wiring | Special |
|---|---|---|---|---|---|---|---|
| 1 | **DailyButton** (place; bound by `RewardsController` via `RetroKit.bindHudButton`) | Gift icon only; its label is hidden. Opens the Daily / Playtime rewards window (`DailyGui`). | Lobby | 64x64, cyan `BaseColour` (0.13,0.78,0.86) | rbxassetid://77026914953797 | Rewards remotes (RewardsController) | Count bubble: `setHudPip(daily or playtime, count)`, so 1 or 2 |
| 2 | **MachineButton** "ROLL" (place; bound by `MachineController.bindMachineButton`) | Opens the gacha machine (`ScrapMachine`), which fades the HUD out | Lobby | 156x72, orange (1,0.59,0.15) | `Icon` hidden. Chest watermark rbxassetid://76940741293960 (`Art.Chest`). Flair art: Sparkle rbxassetid://99077009133836, Glow rbxassetid://138894969540682, Sunburst rbxassetid://94274297330172, Gold rbxassetid://85007916693582 | `EconomyRemotes.CashChanged`; `HUDController.LatestCash` | The sunburst brightens and sparkles when cash ≥ `GachaData.GetMachine("ScrapMachine").Cost` (an "affordable" state) |
| 3 | **ReadyRow** (place; driven by `WaveHUDController.attach/render`) | Holds PlayCoop, StartWave and ContinueWave (see below) | Only in `Waiting` (`readyRow.Visible = waiting`) | See below | See below | See below | See below |
| 4 | **MapsButton** "MAPS" (place; bound by `ShopController.bindMapsButton`) | Opens the map / buff selector. That fades `HUDGroup`, hides the hotbar and the wave buttons, and sets `MapsButton.Active = false`. | Lobby | 156x72, green (0.20,0.78,0.35) | `Icon` hidden. Watermark rbxassetid://122382799844467 | `Maps.MapRemotes` (`CurrentMapChanged`, …) | `Ping` flair |
| 5 | **SettingsButton** (code: `SettingsController`, cloned from DailyButton, `BUTTON_ORDER` 5) | Toggles the Settings window | Lobby | 64x64, slate (84,100,158) | Gear rbxassetid://128043301925167 | `Settings.SettingsRemotes.Set`; Player attributes of the same Id | Icon spins on hover |

**ReadyRow.** Built by `WaveHUDController.render`. It has its own `UIListLayout` and `UIScale`.

| Button | Shows / does | Visible | Size | Art | Wiring | Special |
|---|---|---|---|---|---|---|
| **PlayCoop** "CO-OP" (`paintCoop`, `COOP_BLUE`) | Calls `PartyController.Open()` (the INVITE window); falls back to `SocialService:PromptGameInvite` | Hidden until START WAVE is pressed (`coopArmed`) | 112x112 | — | — | — |
| **StartWave** | Reads "START WAVE 1", or "GETTING READY..." while `state.Ready` is false. Fires `WaveRemotes.Request:FireServer("Wave1")`. | `Waiting` | 324x86 | Green 9-slice background rbxassetid://97933099113906; burst rbxassetid://88921271057983 | — | Breathes (scale 1.045), a glint sweeps its face every 6-9 s, pixel sparkles. A celebration burst plays on click. |
| **ContinueWave** | Reads "CONTINUE WAVE N". Fires `Request("Retry")`. | `Waiting` and `CheckpointWave > 0` | 330x86 | Blue background rbxassetid://137072762590219; icon rbxassetid://115250376968564 | — | — |

---

## 2. Left rail (HUDGui.HUDGroup.SideStack)

### Behaviour of the whole rail

- **Layout:** a vertical `UIListLayout` of 180x66 pills, each with the icon on the left and the label on the right.
- **Placement:** `HUDController.fitHud` step 3.
  - Anchored (0,0.5) at `RAIL_LEFT` 10 px.
  - Vertically centred between the bottom of the top band and the top of the cash/health block.
  - Its own `FitScale` UIScale, between 0.35 and 1.
- **Touch:** `touchRail` aims for 44 px tall buttons (`TOUCH_TARGET`). When one column can't fit between the band and
  the thumbstick (`TOUCH_STICK_ZONE` 110 px), the rail wraps into **2 columns** (`UIListLayout.Wraps`, with 4 or more
  buttons).
- **During a run:** slides off to the left (`clearForWaves`).
- **Badges:** `RetroKit.bindHudButton` gives each bound button:
  - a pulsing two-layer glow behind it, in the button's own colour (rbxassetid://117119597990709, 9-sliced; companion
    ScreenGui `ClaimAmbience`, DO = HUD − 1)
  - a green 30 px **count bubble** at its top-right corner, showing "!" or 1-9 / "9+" (companion `ClaimBubbles`, DO =
    HUD + 1)
  - an invisible `ClaimDot` child, which makes HUDButtonFX shake the button
- **Coordination:** `PartyHUD` measures `SideStack` to stay clear of it.

### Rail buttons, top to bottom

| LO | Element | Shows / does | Colour | Icon | Badge rule |
|---|---|---|---|---|---|
| 1 | **StoreButton** "STORE" (place; `StoreController` bindHudButton) | Opens the Store on its "Passes" tab | Gold (1,0.77,0.18) | Coins rbxassetid://134558816707728 (`Art.Coins`), plus a watermark | None. Has the `Gleam` flair. |
| 2 | **InventoryButton** "ARSENAL" (place; `InventoryController`) | Opens the Arsenal (Loadout / Index) | Red (0.96,0.26,0.26) | rbxassetid://96206271225821 | `NewItemFX` puts a tilted yellow **NEW!** star on it (A (1,0)) until the Arsenal is opened |
| 3 | **RebirthButton** "REBIRTH" (place; `RebirthController`) | Opens Rebirth | Purple (0.61,0.30,1) | Hourglass rbxassetid://97191199394390 (`Art.Hourglass`) | "!" when a rebirth is ready (`setHudPip(ready and progress)`). Icon spins on hover. |
| 99 | **TradeButton** "TRADE" (code: `TradeController.addTradeButton`) | Opens Trade | Deep blue (`Themes.Trade.TitleTop`) | rbxassetid://120785925655167 | "!" while trade invites are waiting (`Trade.TradeRemotes.State`) |
| 100 | **QuestsButton** "QUESTS" (code: `ChallengesController`) | Opens the QUESTS window | Green #3f9a4a | Star rbxassetid://138088700161128 (`Art.Star`) | Count bubble = the number of claimable challenges (`Progress.ProgressRemotes.State`) |
| 101 | **MobsButton** "MOBS" (code: `Bestiary`) | Opens the Bestiary / collection | Olive #7d9a2a | Enemy head rbxassetid://109687553495762 (`Art.Enemy`) | "!" when a collection reward is ready, or a newly discovered mob hasn't been seen |

There is no INVITE rail button today, despite the comment in `UI/Init`. CO-OP in the ReadyRow is the only way into the
INVITE window.

---

## 3. Cash and health block (bottom-left on desktop, top-right on touch)

| Element (built by) | Shows / does | Visible | Position now | Art | Wiring | Special |
|---|---|---|---|---|---|---|
| **CashDisplay** (place; `HUDController.attach`) | The money bag, then the balance (`CashLabel` + `CashLabelShadow`, LuckiestGuy) | Always, including during runs | P{0,20,1,-12} S 300x56 A(0,1) | Bag rbxassetid://112294602393364 | `Economy.EconomyRemotes.CashChanged` (amount, delta; delta 0 = the sync on join) | See the list below |
| **BuyCash** "+" (code: `StoreController.addCashPlus`, `RetroKit.chunky`, lime/green) | Opens the Store on its "Cash" tab | With the cash | P{1,6,0.5,0} A(0,0.5) inside CashDisplay; about 35 px square | Text "+" | — | `hitAround` tap growth |
| **HealthHUD** (code: `UI/HealthHUD`; ScreenGui `HealthHUD`, DO 2, root `HealthRoot`) | A pixel heart drawn in blocks, a studded red bar in 10 cells, and the number. While a Shield perk runs: a blue casing and a draining band. | Always while alive. Greys out with "DOWNED"; sinks and fades on death. | Follows the CashDisplay's live Position, AnchorPoint and FitScale. About 352x46 design px, directly under the cash. | Drawn, no image | Humanoid `Health`/`MaxHealth`; Player attributes `Downed`, `Perk_Shield` | Low health (<30%) throbs in time with HurtFX's heartbeat. Damage leaves a trailing chip; heals show a green lead. |

CashDisplay details:

- Count-up on gains, and "+$N" gold / "−$N" red floaters (gains within 0.45 s merge into one floater).
- A pop through the `PopScale` UIScale. That UIScale also carries the fit; its size lives in the `FitScale` attribute.
- `HoldCash` / `LandCash` let `UI/CoinPickups` coins land the cash. `GetCashTarget` is the coins' fly-to point, and
  `ComboBank` also flies to it.
- On desktop the cash rises `HEALTH_H` 46 px off its corner, so the health readout fits underneath.
- On touch:
  - The block moves to the **top-right** (A(1,0), `EDGE` 8 px in), beside the top row or just under it.
  - During a run on a tall touch screen (`TALL_TOUCH` 500 px or more), it drops below MOB ROSTER if the roster reaches it.

---

## 4. Wave HUD (WaveGui + WaveStyles/MobRoster; `WaveHUDController`)

### Feeds

- `Combat.WaveRemotes.State`, every 0.25 s: `State`, `Wave`, `Living`, `Queued`, `Spawning`, `Countdown`,
  `CheckpointWave`, `Ready`, `Bosses[]`, `Announcement`, `AnnouncementId`.
- `ReplicatedStorage.WaveHUD` attributes: `State`, `StateReason` (`"run starting"`), `StartedAt`, `EndedAt`,
  `IsBossWave`, `Wave`, `TotalMobs`.
- `Economy.EconomyRemotes.KillReward`.
- Requests go out through `Combat.WaveRemotes.Request`: `Wave1`, `Retry`, `Skip`, `Cancel`.

### Style

The style is MOB ROSTER for good: `WaveStyleRegistry.Get` always returns it and ignores the `WaveHudStyle` attribute.
WaveTrackerView (RIFT) is only the fallback.

### Elements

| Element | Shows | Visible | Where now | Art |
|---|---|---|---|---|
| **MOB ROSTER root** (`MobRoster.new`, frame `MobRoster` in WaveGui) | Header: "WAVE 7" or "BOSS WAVE", with "+4 coming" under it. A row of 72 px 3D mob portrait tiles with "x6" badges; the last three glow orange; a boss gets a big purple 96 px tile. During breaks: the next wave's faces dimmed under "NEXT", with NEW! tags and the countdown. A CLEAR! stamp. | During a run (`bar.Visible = inWave or intermission`) | Top centre, A(0.5,0), 6 px under `TopCluster.WaveBar`. The cluster rises to the top of the screen while TopBar is away. Scale is viewport/1200x780, clamped. | Mob icon rbxassetid://109687553495762; sparkle rbxassetid://133922680220478; bursts rbxassetid://88921271057983 (gold) and rbxassetid://82340397392448 (red) |
| **Banner** (MobRoster `Notice`) | A big title over a subtitle: wave start, boss, cleared, "Bad" | On events | Under the roster, through `UI/TopStrip` (tag `TopStripItem`; `TopStrip.Top()` stacks callouts; fallback 132 px; never below 50% of the screen height) | — |
| **Boss bars** (`MobRosterBosses`) | Name, phase, a wide purple bar with a damage ghost | Boss waves | Bottom centre, A(0.5,1), 10 px above the hotbar `Container` (fallback `1,-110`) | — |
| **Kill feed** (`WaveGui.KillFeed`) | "ZOMBIE x3 +$30" | **Currently off** (`KILL_FEED_ENABLED = false`) | Desktop P{0.16,100,0.5,20}. On touch or below 1000 px wide it moves to the left edge at mid-height. | — |
| **IntermissionRow** (`BottomCluster`, P{0.5,0,1,-86} A(0.5,1), 960x220) | **SkipIntermission** (380x96, blue background rbxassetid://137072762590219): "SKIP INTERMISSION", or "WAITING FOR PARTY" after the vote; sends `Request("Skip")`. **PlayCoop** (112x112), only during the run's opening countdown. | `Intermission` | Bottom centre, above the hotbar | — |
| **Cancel** (220x64, P{0.5,0,1,-124}) | A dark key with a red "X CANCEL"; sends `Request("Cancel")` | Only the opening countdown (`StateReason == "run starting"`) | Bottom centre | Red background rbxassetid://134230305061710 (hidden and repainted) |

### Callouts that share the TopStrip under the roster

- `WaveModifierHUD`: the announcement, plus a **chip** just right of the roster, as tall as it, with the modifier's
  icon, name and rule. It reads the `Combat.WaveModifier` attribute and `Combat.WaveModifierRemotes`.
- `GoldenMobFX`: "GOLDEN ZOMBIE! CATCH IT", "JACKPOT!", and an edge arrow.
- `Bestiary`: the NEW MOB DISCOVERED card.
- `WaveMoments`: FIRST BLOOD.
- `NewItemFX`: the "NEW WEAPON!" banner at y=128.

---

## 5. Bottom centre

| Element | Shows / does | Visible | Where now | Wiring | Special |
|---|---|---|---|---|---|
| **Hotbar** (`HotbarController.buildContainer`; `HotbarGui.Container`) | 3 slots of 56 px with an 8 px gap, ordered Sidearm, Primary, Melee. Each slot has the weapon icon (`Weapon_Icons`, cropped by `Weapon_ArtBounds`), its number and its name. | Whenever the player has Tools. `SetVisible(false)` while a full-screen window is up. | P{0.5,0,1,-18} A(0.5,1). `FitScale` ≥ `READOUT_MIN_SCALE` 0.8. | Keys 1-3; `Humanoid:EquipTool`; a long press (0.4 s) on the held slot sets `InspectRequest`; reads `Downed` | The equipped slot gets a gold stroke, a pop and a border flash. While downed, everything but the sidearm fades. On touch it rises above any touch button, the ammo readout or the grenade strip in its way (`fitCorners`). The stock Backpack is disabled. |
| **XP bar + "LV 12"** (`LevelHUD.buildBar`; ScreenGui DO 2) | A slim studded cyan bar as wide as the hotbar, along its underside, with the LV badge just left of it. "+15 XP" pops and its reason. | Follows the hotbar's visibility | Measured live under `HotbarGui.Container` | Player attributes `Level`, `XP`, `XPNeeded`; `Progress.LevelRemotes.Event` | The level-up moment is centred at 34% of the screen height (DO 11) |
| **Downed stack** (`DownedHUD`, DO 8) | DOWNED over a bleed-out bar, the revive progress, and keys [V] SELF REVIVE / [B] BUY / hold [X] GIVE UP (touch: tap) | While you're downed | `Centre` P{0.5,0,1,-92} A(0.5,1). On touch it centres in the room left of `ClusterLeft`. | `Downed`, `DownedUntil`, `RevivingBy`, `ReviveDoneAt`, `ReviveTokens`, `SelfRevivesLeft`; `Combat.DownedRemotes.Request/Event`; `MonetizationRemotes.State` | — |
| **Revive hint** (`DownedHUD`) | "HOLD [E] TO REVIVE <NAME>", with a fill bar | Near a downed teammate | Under the crosshair, P{0.5,0,0.5,46} | DownedService's ProximityPrompt (Style Custom) | — |
| **ScpBossHUD "hunted" chip** | An arrow and the distance to SCP-096 | While it hunts you | Bottom of the screen | — | — |

---

## 6. Bottom right (the ammo column)

| Element | Shows | Visible | Where now | Wiring | Special |
|---|---|---|---|---|---|
| **AmmoReadout** (`FPS/Ported_Ammo_HUD`; ScreenGui `Ported_Ammo_HUD`, DO 9) | Weapon name, a big magazine count with a dim reserve (RichText), red when low, a gold reload bar, and "−N" / "+N" pops | Weapon held | P{1,-28,1,-28} A(1,1) 220x78 | Player attributes `Ammo_Weapon_Name`, `Ammo_Clip`, `Ammo_Magazine_Size`, `Ammo_Stock`, `Ammo_Reloading`, `Ammo_Reload_Duration` | On touch `fitCorners` lifts it clear of Roblox's `JumpButton` and the TouchCombat discs, and hugs the right edge |
| **Mastery bar** (`MasteryFX`; ScreenGui `MasteryHUD`, DO 9) | A thin bar under the ammo readout: the next camo, and kills toward it | Weapon held | Right edge, 28 px margin, under the readout | `MasterySkins` | — |
| **Explosives counter** (`CombatExtrasHUD`; ScreenGui DO 4, frame `Grenades`) | The selected explosive as a turning 3D model, "x3", and its name. A C4 that is out makes the name read "G: DETONATE". T pops the `ExplosiveStrip` of all four for 1.6 s. | While a life counts frags (`Grenades` ≠ nil) | Just left of AmmoReadout, bottom-aligned with it (fallback viewport.X−220) | `Grenades`, `SelectedExplosive`, `Explosive_Molotov/C4/Mine`; tag `LiveExplosive` | — |
| **Sprint arrow** (`SprintIndicator`, DO 2) | A pixel double arrow with dash afterimages, plus edge speed lines | Only while `Sprinting` | P{1,-28,1,-116} A(1,1), 44 px | `Sprinting` | Icon rbxassetid://76038783274728; speed lines rbxassetid://103611930149544. On touch it follows the lifted readout. |
| **Perk chips** (`PerkHUD`; ScreenGui DO 2, column `Perks`) | One chip per running perk: its pixel icon in a ring of dots that go out as time runs down, plus the seconds left | While perks run | A column A(1,1) above the sprint arrow and the ammo readout. On touch it is a horizontal row kept below `HealthRoot`. | `Perk_<Id>` (expiry, server clock); `Combat.PickupRemotes.Collected` | Glow rbxassetid://88172507927269. Pickup callouts slide in from the right. |

---

## 7. Right side, mid-height

| Element | Shows | Visible | Where now |
|---|---|---|---|
| **Wave challenge card** (`ChallengeHUD`, DO 3) | A 300x112 RetroKit card: gold header with the reward, the challenge text, pips or "2/12", a draining timer bar, and a DONE / FAILED stamp | Mid-wave challenges (`Combat.WaveChallengeRemotes`) | P{1,-28+PAD,0.375,0} A(1,0.5); slides in from the right |
| **Progress toasts** (`ChallengesController.toast`; ScreenGui `ProgressToasts`, DO 4) | 320x70 cards: "CHALLENGE DONE!" (Star), "BADGE EARNED!" (Shield rbxassetid://95717419762254), "+N CASH" (Coins) | On events | Right edge at y = 30%, stacked 80 px apart, A(1,0), 16 px in |

---

## 8. Top left (under Roblox's top bar)

| Element | Shows | Visible | Where now |
|---|---|---|---|
| **Party list** (`PartyHUD`, DO 4) | "PARTY BONUS +20% CASH", then a row per teammate (not you): headshot, crown on the host, name, health bar, DOWN 23 / REVIVING / RESPAWNING | When in a party | P(14, 10 under the inset). Moves beside SideStack when they'd meet, and back to the edge when the rail slides away. Kept clear of TopBar and MobRoster. |

Wiring: `PartyHost`, `PartyCashBonus`, `Downed`, `DownedUntil`, `ReviveDoneAt`, teammates' Humanoids. Over-head name
and health tags are world-space.

**Invite card** (`PartyController`): pops near the top with the inviter's avatar, a timer and JOIN / NO (J / N keys
mid-wave).

---

## 9. Centre and crosshair band (keep where they are)

- **Crosshair** (`FPS/Crosshair`). **Hitmarker**: `StarterGui.IK_Hitmarker` (place only) and `FPS/HitFeedback`.
- **HEADSHOT callout** (`FPS/HeadshotIndicator`): just under the crosshair.
- **KillFeedback** (DO 3):
  - Damage numbers in the world.
  - Multi-kill callouts at P{0.5,0,0.5,-120}.
  - The **combo meter** at P{0.5,58,0.5,34}, right of the crosshair (mirrored to the left on touch). It reads `Combo`
    and `ComboUntil`.
- **ComboBank** (DO 8): "+$340" right of the combo meter, then BANKED, then it flies into the cash bag.
- **StreakFX**: "5 STREAK" below the crosshair; the Overdrive timer above the combo meter; edge bars.
- **ChallengeHUD CLUTCH!** above the crosshair.
- **CombatExtrasHUD**: the power-up banner at (0.5, 0.3) and a toast at (0.5, 0.62).
- **SCP meters**: `BlinkHUD` BLINK and `InfectionHUD` INFECTED, both studded blocks at the top centre. `ScpBossHUD` IT SAW
  YOU / ADAPTED.
- **Full-screen effects**: HurtFX (vignette, direction wedge), PerkFX, DeathFX, HugEscape, FandomShift, BossCutscene and
  WaveMoments.
- **Onboarding**: floating hint text with a bouncing arrow and a pulsing ring **around HUD buttons found by name**
  (`StartWave`, `MachineButton`, `InventoryButton`, `MobsButton`, `QuestsButton`, `CashDisplay`), plus a world beam over
  the Pack-a-Punch.
- **World-space UI**: `MobHealthBars`, PerkHUD pickup icons, DownedHUD markers, WaveModifier bounty markers, and edge
  arrows (PerkFX, GoldenMobFX, WaveMoments, DownedHUD).

---

## 10. Touch only: `UI/TouchCombat` (ScreenGui `TouchCombat`, DO 3)

Discs beside Roblox's `JumpButton`, measured live:

| Disc | Size (px) | Action / art |
|---|---|---|
| **FIRE** | 78 | Hold. It is drawn rather than a button, so the same thumb still drags the camera. |
| **SCOPE** | 58 | Tap to toggle aim. With a melee weapon it becomes **THROW** (rbxassetid://120035051670600). |
| **RELOAD** | 46 | rbxassetid://132436532322820; hidden for melee |
| **GRENADE** | 50 | Hold to aim with frags; rbxassetid://140641405586786 |
| **Swap** | 32 | Cycles explosives (T) |
| **SLIDE** | 46 | rbxassetid://76038783274728 |

- Inputs go through `Controls.Remotes.Send` as `MouseButton1` / `MouseButton2` / `R` / `G` / `T` / `C`.
- Shown only on touch screens, while alive with a weapon in hand and the hotbar up. Studio: `DevTouchControls`.
- **It publishes `ClusterTop` and `ClusterLeft`** on its ScreenGui. HUDController (the ammo lift) and DownedHUD (the
  stack centring) read them.

---

## 11. Cross-module contracts the remake must keep

### Instance names that other modules look up

| Name | Looked up by |
|---|---|
| `HUDGui`, `HUDGroup` (a CanvasGroup) | everything that binds a HUD button |
| `TopBar` | Settings, PartyHUD |
| `SideStack` | Trade, Quests, Mobs, PartyHUD |
| `CashDisplay` (+ `Icon`, `CashLabel`, `CashLabelShadow`, `PopScale`, `FitScale` attribute) | Store, Onboarding, HealthHUD |
| `DailyButton`, `MachineButton`, `MapsButton`, `SettingsButton`, `StoreButton`, `InventoryButton`, `RebirthButton`, `TradeButton`, `QuestsButton`, `MobsButton` | each owner's binding, and Onboarding |
| `WaveGui.TopCluster.WaveBar` | MobRoster's slot |
| `ReadyRow` / `StartWave` / `ContinueWave` / `PlayCoop`, `IntermissionRow` / `SkipIntermission`, `Cancel` (each with `Main` and `LabelText.Text` / `.Shadow`) | WaveHUDController |
| `MobRoster` | TopStrip, PartyHUD, GoldenMobFX, HUDController |
| `HotbarGui.Container` | LevelHUD, MobRoster, DownedHUD |
| `Ported_Ammo_HUD.AmmoReadout` | HUDController, SprintIndicator, PerkHUD, CombatExtrasHUD, MasteryFX |
| `HealthHUD.HealthRoot` | PerkHUD |
| `CombatExtrasHUD.Grenades` | HUDController |
| `TouchCombat` | HUDController, DownedHUD |
| `JumpButton` | HUDController, TouchCombat |

### Other contracts

- `RetroKit.bindHudButton(playerGui, name, onActivated)` returns `setPip(visible, count?)`. This is the badge API: keep it
  and point it at the new tiles.
- `HUDController.LatestCash`, `HoldCash`, `LandCash`, `GetShownCash` and `GetCashTarget` are used by CoinPickups,
  ComboBank and LevelHUD's coin shower.
- `HotbarController.SetVisible` and `ShopController.setWaveButtonsVisible` are the declutter hooks for full-screen
  windows. The `HUDGroup.GroupTransparency` fade is done by Maps and Machine.
- Touch constants live in HUDController:

  | Constant | Value |
  |---|---|
  | `TOUCH_STICK_ZONE` | 110 |
  | `TOUCH_TARGET` | 44 |
  | `READOUT_MIN_SCALE` | 0.8 |
  | `HUD_MIN_SCALE` | 0.55 |
  | `TALL_TOUCH` | 500 |
  | `HEALTH_W` / `HEALTH_H` | 352 / 46 |
  | `READOUT_TEXT_W` | 120 |
- Developer rules recorded in the code:
  - No boxes behind floating text or readouts. Only clickable things get a box.
  - MOB ROSTER is the wave HUD for good.
  - Money on top, health below.
  - Icons, not text labels, over pickups.

---

## 12. Proposed mapping to the reference layout

### Left edge, vertically centred: 2-column grid of studded tiles

- Tiles keep the existing button names, so their owners' `bindHudButton` and Onboarding still find them.
- `SideStack` becomes the grid: a `UIGridLayout`, or the current `UIListLayout` with `Wraps`, which touch already uses.

| Row | Left tile | Right tile |
|---|---|---|
| 1 (spans both columns) | **SHOP** = `StoreButton`. Coins icon breaking out of the top. Promo tag "2x CASH" / "SALE" (from `MonetizationConfig.Passes`; show only when `LiveSalesApproved`). | — |
| 2 | **ROLL** (`MachineButton`, chest icon). Promo tag "SPIN!" in the affordable state that HUDButtonFX already computes. | **ARSENAL** (`InventoryButton`). The NEW! star becomes the promo tag. |
| 3 | **QUESTS**, with a red count badge (claimable count) | **MOBS**, with a "!" badge |
| 4 | **REBIRTH** ("!" when ready) | **TRADE** (invite count) |
| 5 | **DAILY** (gift; count 1-2) | **MAPS** |

- The badge restyle is one place: `RetroKit.claimMark` (green bubble → red count badge). `setPip(visible, count)`
  already carries the count.
- The grid keeps today's behaviour: it **slides off during a run** (`clearForWaves`) and fades with `HUDGroup`.

### Top right: small round buttons

- **Settings** gear (`SettingsButton`).
- **CO-OP / Invite** (`PartyController.Open`). This finally gives the party window a permanent entry; today it only
  opens through CO-OP after START.
- Optionally a **music / mute** toggle; Settings already has MUSIC.
- **Conflict:** on touch, HUDController parks the cash and health top-right. With round buttons there, the touch cash
  needs a new rule (see Bottom-left).
- Keep measuring `GuiService.TopbarInset`; the reference has nothing top-left because Roblox's own buttons live there.

### Top centre: location plate ("Center") and banner

**Lobby (`Waiting`):**

- The plate shows the **current map's name** (`Maps.MapRemotes.CurrentMapChanged`, `MapData` DisplayName), coloured per
  map.
- The banner reads e.g. "READY - **START WAVE 1**" or "Checkpoint **WAVE 11** - CONTINUE", or "GETTING READY..." while
  `state.Ready` is false.

**During a run:**

- The plate becomes **"WAVE 7"**: gold, purple for "BOSS WAVE", blue during a break.
- The banner reads "**12 LEFT** · +4 coming". In a break, "NEXT WAVE IN **0:12**". With a modifier active, append its
  rule in its colour (e.g. "KILLS PAY **DOUBLE**").
- The **MOB ROSTER face row stays directly under the banner**, because it is the developer's locked choice; its own
  "WAVE 7" header is what the plate replaces.
- TopStrip callouts (MobRoster banners, golden mob, discovery, first blood, NEW WEAPON!) keep hanging below the roster
  via `TopStrip.Top()`.

**Conflicts:**

- The BLINK / INFECTED SCP meters also sit at the top centre. Stack them under the banner through TopStrip, or render
  them as banner states.
- PartyHUD's top-left list must stay clear of the plate on narrow screens.

### Bottom centre: counter box, key hints, hotbar

From top to bottom:

1. **Boss bars** (MobRoster; boss waves only).
2. **Counter box ("0 / 5")**:
   - During a wave: mobs killed / `TotalMobs`, or a mid-wave challenge "2/12".
   - In the lobby: hidden, or the daily quests "1/3".
3. **Key-hint row** (a new element; nothing like it exists today):
   - Contextual: `[G] Throw (Hold)`, `[T] Switch`, `[R] Reload`, `[F] Inspect`, `[C] Slide`.
   - Gamepad and touch glyphs, the way DownedHUD/HugEscape already pick keys.
   - The DownedHUD key row ([V] / [B] / hold [X]) and "HOLD [E] TO REVIVE" can move here.
4. **Hotbar** (3 slots), with the **XP bar + LV** under it.

**Wave buttons:**

- **START WAVE / CONTINUE / CO-OP** go here in the lobby, as one large studded CTA row above the hotbar.
- That joins **SKIP INTERMISSION / CANCEL**, which already live in `BottomCluster`. Every wave control then shares one
  slot, freeing the top centre for the plate.

**Conflicts:**

- This column is crowded during a run: boss bars + counter + hints + DownedHUD + hotbar + XP.
- On touch the hotbar already rises over the discs, so the hint row should hide on touch, since the discs carry the
  icons.

### Bottom left: orange timer, currency strips, green "+"

- **Orange timer label**: the run/wave clock (`StartedAt`), the intermission countdown, or the longest running team
  power-up (DoubleCash / InstaKill).
- **Strips** (dark translucent, icon + number):
  - Cash (bag icon), with **BuyCash "+"** as the green "+".
  - Optionally Level/XP, or Revive Tokens.
- **Health:** the reference has no health readout, and FPS players expect it near the bottom. Keep HealthHUD as the
  **top strip of this block** (today's "money on top, health below" order is the developer's call; ask whether to
  flip it).
- **Conflict (phones):** the thumbstick owns the bottom-left. Keep HUDController's rule:
  - Either move the strips to the **top right, under the round buttons**,
  - or move them to the **bottom centre-left above `TOUCH_STICK_ZONE`**.
- Coins fly to `GetCashTarget`, so point it at the new cash strip icon.

### Bottom right: small item counters ("x1")

- The **ammo readout** stays here; it is FPS-critical.
- To its left, the **explosive counter** ("x3" with its model) and the **perk chips**, restyled as compact "x1"-style
  counters with timers.
- The sprint arrow sits above them, and the mastery bar under the ammo.
- Touch: the TouchCombat discs and `JumpButton` own this corner. Keep the `ClusterTop` / `ClusterLeft` lift logic.

### Right edge, vertically centred: offer tiles and callouts

- **Offer tiles** from `MonetizationConfig`, each opening the Store tab:
  - `Pass2xCombatCash` "x2 CASH!"
  - `PassInfiniteAmmo`
  - `PassExtraSlot`
  - Self-Revive products
  - `CashSmall` …
- Visible in the lobby only, gated by `LiveSalesApproved`, with a collapse arrow.
- **Conflict:** the **wave challenge card** (y 37.5%) and **progress toasts** (y 30%) use this edge. The offers must
  slide away during a run, like the grid does, and the toasts should stack under the offers in the lobby.
- **The "Upgrade!" floating callout over a world object** maps to:
  - the **Pack-a-Punch machine** (cost, "PACK-A-PUNCH!")
  - the **gacha cabinets** (`GachaMachine` tag: "ROLL $X")
  - Onboarding's world beam.

### No obvious home (decide explicitly)

- **Crosshair-band feedback** (combo meter, ComboBank, StreakFX, multi-kill, HEADSHOT, CLUTCH!, the revive hint): keep
  it centred and untouched; it is not part of the HUD frame.
- **PartyHUD teammate list**: keep top-left under Roblox's bar, or move it to the right edge under the round buttons
  during a run, when the offers are gone.
- **Kill feed**: currently disabled; no slot needed.
- **NEW WEAPON! banner** (`NewItemFX`, y=128 under the old top row): re-anchor it to TopStrip.
- **Power-up banner** (0.5, 0.3) and **level-up moment** (0.34): centre-screen moments; leave them.
- **Wave-modifier chip** (right of the roster): fold it into the banner line, or into a small tag on the plate.
