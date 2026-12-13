# Screens and modules

What each retro module draws, who owns the state behind it, and what it must keep working. The modules are in
`StarterPlayerScripts/UI/` (the art table is in `ReplicatedStorage/UI/`) and run on each client.

## Start order
`UI/Init` starts the controllers first, then the Retro modules, then `HUDButtonFX`.
- RetroHUD has to run after every controller has made its HUD buttons. QUESTS, MOBS and SETTINGS are cloned onto the
  rail by ChallengesController, Bestiary and SettingsController, unless the baked template already has them.
- It has to run before HUDButtonFX, which reads each icon's resting position. HUDButtonFX re-reads it when a button's
  `RetroTile` attribute appears.

## The modules
| Module | What it draws | Who owns the state | Notes |
|---|---|---|---|
| `RetroHudArt` | nothing: it's data | — | art ids, plate colours, inks, the font, `DesignHeight = 1438` |
| `RetroPixel` | nothing: it sizes things | — | whole-pixel sizes from `CrispText`, `CrispStroke`, `CrispSlice` ([[Scaling and crispness]]) |
| `RetroHUD` | the left grid; shared helpers `plate`, `letter`, `letterInPlace`, `keepCrisp`, `scaleFor` | each button's own controller | grid in rail px: columns 152 wide, tiles 123 tall, the wide tile 104; the Store icon is 120×98 and overhangs 30 |
| `RetroTop` | the ROLL plate with glow and sparks; the checkpoint banner; the Daily, Invite and Settings round buttons; ReadyRow and Skip/Co-op/Cancel at the bottom centre; where TopCluster sits in a run | MachineController (ROLL), WaveHUDController (wave buttons), PartyController (Invite) | ROLL shows in the lobby only and steps aside in a run |
| `RetroStrips` | the orange line, then the cash, health, and boost-or-combo strips | HUDController (cash count-up, floaters), StoreController (the "+") | switches off the old HealthHUD and LevelHUD |
| `RetroHints` | the key-hint row over the hotbar | nobody: it follows what's in hand | keyboard and mouse only |
| `InspectMode` | nothing: it clears the screen during an inspect | the animators' inspect; the `InspectMode` setting | turns off every ScreenGui that's on, folders included, and restores only those. Anything that sets its own `Enabled` every frame must read `InspectShowcase` (see `FPS/Crosshair`) |
| `RetroPrompt` | world ProximityPrompts that set `Style = Custom` and the `RetroPrompt` attribute | the engine (keys, hold, trigger) | phones use InputHoldBegin/End; no mouse clicks |
| `RetroParts` | the full screens' shared pieces: frame, image, paint, word, banner, strip, slot, button, keycap, hints, notice, bar | — | design px; the banner is 806×48 and the hint row 61 tall |
| `ChallengeHUD` | the mid-wave challenge strip at the top right (beside RetroStrips' block on a phone) and the CLUTCH! callout | WaveChallengeService (the `WaveChallengeRemotes`) | Studio: F7 previews; `Debug.Hold(true)` keeps a finished strip up |
| `RetroTimers` | **not started** since 2026-11-06 (your call): the timer banners under the roster ("Next Wave In", power-ups' "Ends In") | the wave feed (`WaveRemotes.State`) | left in place; add "RetroTimers" back to `UI/Init`'s list to bring it back |
| `GroupFade` | nothing: fades a plain Frame as one, in place of a CanvasGroup (which blurs on scaled screens) | — | `GroupFade.new(frame)` → `Set(alpha)`, `Tween(time, alpha)` |
| `DevChips` | Studio only: the right-edge column of dev-tool toggles (SKINS, KNIVES, LOOK + letters, GUNFIRE, SLOW-MO, SPECIAL GUNS) as colour plates with keycaps | the Dev* scripts in StarterPlayerScripts | blue at rest, gold when on or open, red for NOT SAVING; no gaps; hides while a window is open |
| `RetroRoll` | the Roll screen | MachineController: every state, timer and request | `RetroRoll.new(root)` gives a view with `Render(ctx)` |
| `RetroMaps` | the Maps screen | ShopController: the maps' state, the camera tour, the requests | `RetroMaps.new(root)` gives `Render(ctx)`, `Hide(onDone)` and `Measure` |
| `DownedHUD` | the downed stack, in the retro look | DownedService (server attributes) | teammate markers and the revive hint keep their old look |
| `HotbarController` | Roblox-style slots | — | |
| `MobPortrait` | nothing: frames a mob's portrait for the roster and the Mobs window, centred and fitted to its shape | — | per-model tweaks in its `FRAMING` table |
| `WaveStyles/MobRoster` | the wave HUD, **unchanged** apart from `_killMoment` (the kill spin and "-1"), boss tiles and boss waves in the bosses' colours, and the boss bars under it: a boss's red plate and red bar, a mini boss's banner and orange bar (Warden, SCP-096) | WaveHUDController | Studio: `MobRoster.PreviewBosses` from an injected LocalScript during a run |

## The grid (`RetroHUD`'s TILES)
| Tile | Button | Colour | Icon |
|---|---|---|---|
| Store (wide) | `StoreButton` | Gold | the reference's basket, brighter (A++), 120×98, 30 px out of the top |
| Arsenal | `InventoryButton` | Red | the game's gun icon (124 px, lifted 15) |
| Rebirth | `RebirthButton` | Purple | phoenix |
| Quests | `QuestsButton` | Green | clipboard |
| Mobs | `MobsButton` | Teal | alien invader |
| Trade | `TradeButton` | Blue | balance scale |
| Maps | `MapsButton` | Orange | island |

## The Maps screen's context
ShopController passes `Maps`, `Selected`, `Cash`, `BestWave`, `Arming`, `Busy`, `Message`, `InputKind`, `Transition`
(`"Open"`, `"Step"` or `"Celebrate"`), and the callbacks `OnStep`, `OnPick`, `OnAction` and `OnLeave`. The main sizes
(design px): the plate 268×83, the banner's top at 142, the bar 400×16, the map column 330 wide with plates 110 tall
and 13 apart, the action button 288×86.

The Roll screen's context is typed at the top of `RetroRoll.luau`.

## Contracts to keep
- **Names other code finds:**
  - the rail buttons: `StoreButton`, `InventoryButton`, `RebirthButton`, `TradeButton`, `QuestsButton`, `MobsButton`,
    `MapsButton`
  - `MachineButton`, and the Daily and Settings buttons under HUDGroup
  - `CashDisplay` (now inside `RetroStrips`) and `ReadyRow` (now inside `RetroActions`)
  - `SelectorFrame`, the Maps screen's root, which RunRecap and Onboarding look for
- **Look things up recursively** (`FindFirstChild(name, true)`), since pieces now live inside Retro frames.
- **Hide old pieces; don't destroy them.** Some controllers still read them.
- **`HUDController.SetHidden(reason, hidden)`** hides the HUD for full screens (`"Machine"`, `"MapSelector"`). Never
  fade it with a CanvasGroup.
- **`ShopController.Close()`:** MachineController closes the map selector before a machine takes the camera.
- **`InMapSelector`** is set on the Player while the Maps screen is open. CombatExtrasHUD hides the grenade counter then.
- **MachineController reads `InventoryController.LatestState()`** when the Roll screen opens. The inventory snapshot is
  sent once and never again.
- **The `RetroTile` attribute** on a restyled button tells HUDButtonFX to re-read its resting position.
- **Every style function is idempotent**, and its "done" marks are weak tables, not attributes (see the bake in
  [[Step by step]]).
