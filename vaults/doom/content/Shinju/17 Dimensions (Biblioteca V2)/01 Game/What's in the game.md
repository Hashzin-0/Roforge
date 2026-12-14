# What's in the game

Dimensions (Roblox placeId 109457111256227) is a retro pixel-art wave-survival FPS. Between runs you're in the lobby on
your own plate: roll gacha machines for weapons, pick a map, trade, rebirth and claim rewards. In a run, waves of mobs
come at you and your squad, with bosses, power-ups and plenty of feedback.

Everything below is built and in the place unless it says otherwise. The project guide
(`05 Snapshots/Project guide (CLAUDE.md)`) has the deep detail; each line names the code to read.

## The loop
1. **Lobby:** your plate, the retro HUD and the machines.
2. **Roll** a machine for weapons, and set a loadout (Sidearm, Primary, Melee) in the Arsenal.
3. **Start Wave 1**, or **Continue** from your saved checkpoint. Survive the waves; bosses come at set waves.
4. Earn cash from kills (with a combo multiplier), XP and levels, challenges, mastery and bestiary rewards.
5. **Rebirth** to progress, unlock maps with better buffs, and trade weapons with other players.

## Saves, players and squads
- **Saves:** `Data/DataService` + `ProfileSchema` are the only persistence. Schema changes are additive, with
  migrations. A session lock can kick a quick rejoin for about 150 s. The `DataReady` attribute is set once every
  service has loaded the profile.
- **Spawning:** `Spawn/PlotSpawns`, `Spawn/DeathRagdoll`.
- **Squads:** `Party/PartyService` (plot invites), `UI/PartyController` and `PartyHUD`. `Combat/ScalingService` scales
  the enemies to the squad's size.
- **Settings:** `Settings/SettingsService` saves preferences in the profile and publishes each as a Player attribute
  (AutoSprint, AutoReload, RENDER DISTANCE, GRAPHICS…). The window is `UI/SettingsController`. Since 2026-11-09 also:
  FIELD OF VIEW, AIM SENSITIVITY, MUSIC VOLUME (it replaced the MUSIC switch) and EFFECTS VOLUME, DAMAGE NUMBERS, SCREEN
  SHAKE (Full / Reduced / Off, every camera shake), and CONTROLS: rebind reload, sprint, slide, throw, next explosive,
  inspect, ability and quick melee (`Controls/Keybinds`).
- **Quick melee:** V bashes with the gun in hand (60% of your melee weapon's hit, 0.85 s cooldown).
- **Skipping a break** waits only for players who aren't idle (45 s with no input or movement).
- **Inspect Mode:** inspecting a weapon clears the screen to show it off (`UI/InspectMode`; the INSPECT MODE setting, on
  by default). Damage, a window or a new screen brings the UI back early.

## Weapons and fighting
- **48 weapons** (40 guns, 8 melee) on the ported IK system: one row each in `Weapon_Data`, models in
  `ReplicatedStorage.Weapons.Assets` (place only), server actions in `Controls/Modules/Server/Action_Handler`.
- **Shooting:** hitscan with spread, lag-rewound mob hitboxes and near-miss forgiveness; headshots deal ×1.5
  (`FPS/HeadshotIndicator`). The RPG-7 and M32 fly real projectiles. Auto reload, sprint and slide.
- **Last round:** the last round in a magazine deals ×2 on guns with 5+ rounds. The ammo counter turns cyan and says
  "Last Round!"; the shot leaves a cyan trail, hits with heavier sparks, bangs deeper with a ping, and its damage number
  is cyan (`LAST_ROUND_MULTIPLIER` in `Action_Handler`).
- **Kill feel** (`FPS/MobFX`, tuning in `FPS/KillFXConfig`): mobs shatter into blocks and pixels. A headshot kill
  knocks the head off and it bursts at the top of its flight. Big kills and multi-kills freeze for a beat and jolt
  your view. The kill sound climbs a scale through a combo. A wave's last kill gets a white impact frame and
  slow-motion debris for everyone.
- **Explosives:** frag grenades (refilled each life), plus Molotov, C4 and Mine (a saved stock, up to 30 each). G
  throws, T switches.
- **Animation:** a different pull-out for every gun, inspects, reloads that drop magazines and casings, melee swings and
  throws (`FPS/Reload_Animator`, `FPS/Melee_Animator`; foley in `FPS/Gun_Feedback`).
- **Downed and revive:** lethal damage in a run downs you; teammates hold a prompt to revive you. Self-revive tokens
  exist, but their paid products aren't set up.
- **Pack-a-Punch:** a machine that upgrades the held weapon for the run (damage, fire rate, a random skin).
- **Weapon progression:** stars from duplicates (`Gacha/WeaponStars`), mastery camos and ultra-rare skin drops
  (`Progress/MasteryService`).

## Mobs, waves and bosses
- **Waves:** `Combat/WaveManager` is the state machine and `WaveConfig` the composition and pacing. Checkpoints feed
  CONTINUE. On top of that:
  - wave moments (WaveClear, BossKill, FirstBlood…) and wave modifiers
  - mid-wave challenges and clutch kills (`WaveChallengeService`)
  - a golden bonus mob
  - loot crates (about one kill in 40)
  - Overdrive for long kill streaks
  - fandom-shift cutscenes when a run crosses into a new block
- **The mob pipeline:** `MobDefinitions` (data rows), `MobCatalog`, `MobRegistry`, `MobFactory`, `MobTemplate`,
  `MobRigger`, `MobCleaner`, `MobAI` (targeting, ledge guard), `MobSpecials` (special mechanics and ranged shots) and
  `DamageService` (the only way anything damages a mob).
- **The roster:**

| Block | Mobs |
|---|---|
| Waves 1–10 (Minecraft and Verity) | Zombie, Slime (splits), Small Slime, Chicken Jockey, Spider, Enderman, Boomer (shown as the Creeper), Skeleton (bow), Blaze (3-fireball volley), Inferno Blaze, Sprinter, Armored Zombie, Husk; Verity, Friendly Verity, Verity Orb, Verity Box (a summoner), Scary Verity, Verity Monster (wave 7) |
| Bosses of waves 1–10 | the Warden (mini boss, wave 5: the Deep Dark's sculk; the Mutant Warden bursts out below 60% health) and the Ender Dragon (wave 10: flies, dragon fireballs) |
| Waves 11–20 (SCP: "Containment Breach / Site-19") | SCP-049-2, 939, 999 (hugs), 173 (moves when you blink), 106 (sinks), 049 (infects), 610; **SCP-096** (wave 15 mini boss: shy, screams, charges); **SCP-682** (wave 20 boss: adapts to your weapon class, regenerates), with **The Scarlet King** tearing out of it as its last phase. SCP-3812 is a dormant spare, unused |

- Boss cutscenes (`BossIntroService`; the fight holds still meanwhile, `CombatHold`), boss music and boss HUDs.
- The first-join intro cutscene (2026-11-10): a 29 s Halo-style opening with your own avatar, in a stud hangar built for it (`UI/IntroCutscene`, data in `ReplicatedStorage/Intro`, `Progress/IntroService`; notes in the project's `.ai/intro/README.md`).

## Economy and progression
- **Cash:** kill rewards (`Economy/MobKillRewards`), 3-second kill combos (`KillCombo`) with a combo bank ("+$340"),
  cash that arrives as coins (`CoinBurst`).
- **Levels** to 100 (`Progress/LevelService`): each level pays $150 + $60 × level, and every 5th level adds
  explosives. XP pops on screen.
- **Rewards and goals:** daily rewards (a 7-day cycle that grows each week), playtime rewards, daily and weekly
  challenges (the QUESTS window), milestones and badges (badge ids not set yet), global leaderboards, the bestiary
  (kills per mob, with rewards), the end-of-run recap.
- **Rebirth** (`Rebirth/RebirthService`). It resets cash (`RebirthConfig.CashPolicy = "Reset"`).
- **Trading** (`Trade/TradeService`): server-authoritative from end to end, with a journal and recovery.
- **Store** (`UI/StoreController`, `Monetization/PurchaseService`): **sales are off**. See [[Launch checklist]].

## Gacha
- Four machines: Scrap Machine Mk I ($500), Mk II, Mk III and Melee. Pools map rarity to weapons (`Gacha/GachaData`);
  a weapon has one rarity everywhere.
- **Pity:** the top rarity is guaranteed within 30–240 pulls, depending on the machine.
- **Duplicates** add a star: +6% damage each, up to 5 stars (+30%). At max stars a duplicate pays half the pull back.
- The cabinets are in Workspace, tagged `GachaMachine` with a `MachineId`. They wait about 600 studs underground and
  drop in when the Roll screen opens.
- **Armory rooms:** on the Roll screen each machine stands in its own room, hung with every weapon it can roll, black
  until you own it. A win wipes into colour when you press DONE. Mk I is a scrap yard, Mk II an olive ARMS ROOM, Mk III
  a crimson WARLORD hall with carved skulls, Melee a BUTCHER shop. The rooms are `ReplicatedStorage.Armories.<MachineId>`
  (place only), drawn by `UI/MachineArmory`; the laptop's builders are in `.ai/armory/` (see [[Dev commands]]).

## Maps
- Five worlds: Base Plate, Nature, Desert, Volcano and The End. Each unlocks at a best wave and a price, and each gives
  buffs (cash, damage, health, speed; `Maps/MapPassiveTypes`).
- The chosen world erupts round your plate in the lobby (`Maps/PlateService`). You pick it on the retro Maps screen.

## Visuals and feel
- **The look:** `Visuals/LookConfig` + `LookService` (anime sky, atmosphere, post effects), and night during runs
  (`FPS/DayNight`).
- **Shots:** tracers, impacts and muzzle pops, all drawn on each client; launcher explosions (`Combat.VFX.Explosion`).
- **Deaths:** the death ragdoll and the YOU DIED camera; mobs flash when hit and burst into pixels.
- **Feedback:** hurt and low-health warnings, damage numbers, multi-kill callouts, streak effects, mob health bars.
- **Performance:** a render-distance chunk loader and GRAPHICS levels (Auto, Low, Medium, High).
- **Effects** made with Qwinkle's Particles 2, a music player and controller rumble.

## UI
- **The retro HUD**: the left grid, ROLL, the round buttons, the strips, the hints and hotbar, the wave buttons,
  Downed, the world prompts, the Roll screen and the Maps screen. See [[Retro UI]].
- **Windows** (Arsenal, Store, Quests, Trade, Settings, Rewards, Bestiary, Rebirth…) still use RetroKit's older look;
  they haven't been remade.
- **The wave HUD is MOB ROSTER**, for good.
- **Onboarding** (tutorial v2, a guided first run): shoot 3 tutorial zombies, a free spin that lands a THOMPSON, the
  Arsenal equips it, then Start Wave 1; after that, tips arrive when their trigger fires. Each step is logged to
  Roblox's onboarding funnel (`Progress/FunnelService`).
- **Quests lock:** the QUESTS tile is chained shut until level 3, then the chains break (`UI/QuestsLock`).
- **Admin panel** (F4 or Right Shift; admins only): `Admin/AdminService` + `UI/AdminPanel`. See [[Dev commands]].
- **Touch controls** for phones (`UI/TouchCombat`).

## Loading screen
`ReplicatedFirst.LoadingScreen` (place only; its source is in `ServerScriptService/LoadingScreenSource`) runs four
stages: game, assets, save, spawn. The style is **Drop-In** (picked 2026-11-13 from three researched options,
https://claude.ai/artifact/RTjbCMVPyy7ZYFGZwusjjd; a recording of the mock is in your Videos folder):
- Your own avatar stands in a spotlight on the lobby's spawn pad, with the rift torn across it, as a silhouette until
  your save arrives. The players in the server deal in along the bottom as cards with their Best Wave and level, a red
  "Run Live, Wave n" plate over anyone mid-run, and the real loading stage under "Survivors Here n".
- When the save lands: a white flash, the room lights up, your card turns gold and counts up your numbers, your three
  loadout weapons pop in beside you, and a tip types on.
- A vibrant green loading bar under the counter fills with the real progress, naming each group it loads (the HUD, the lobby, mobs, weapons, effects, sounds, your loadout) with its count, and flashes Ready! when it's all in. Motion is smooth (eased), not stepped.
- No PLAY button. About 1.5 s later (and at least 0.7 s after Ready!) the cards drop away, you leap out of the spotlight, and a stepped pixel iris opens
  from your character's head onto the real lobby, with no black frame.
- First join: the screen holds until the intro is ready (about 3.4 s in Studio), cuts to black in two hard steps, and
  the intro starts.
- The room, pad and iris are baked pixel art (`.ai/loading-styles/dropin-art/bake.js`, ported from the mock in
  `.ai/loading-styles/mocks`). Your avatar is Roblox's own render, made into the silhouette, the rim light and the white
  flash with EditableImage. That needs Game Settings > Security > **Allow Mesh / Image APIs** on in the published game;
  without it everyone gets the plain render with no rim.
- Armory (2026-10-11), Rift, Poster (KeyArt) and Shooting Gallery (Arcade) stay in the source as alternatives, but only
  Drop-In is deployed.

## Monetization (switched off)
One pass (2x Combat Cash), three cash packs and two Self-Revive products are built, but every id is `nil` and the
switches are `false`. See [[Launch checklist]].

## Only in the place file (not on disk)
These are lost if Studio closes without saving, and they only travel with the published place:
- weapon models (`ReplicatedStorage.Weapons.Assets`) and their sounds and particles (`Effects.Assets.Weapons`)
- the machine cabinets in Workspace (`ScrapMachineModel_New` and the three `AuxScene` models)
- the armory rooms (`ReplicatedStorage.Armories`) and the replaced ones (`ServerStorage.__ArmoryArchive`)
- pickup and explosive models (`Combat.PickupModels`, `Combat.ExplosiveModels`) and the raw imports in ServerStorage
- the StarterGui templates, including the baked retro HUD
- `ReplicatedFirst.LoadingScreen`
- the QP2 effect library (`ServerStorage.QP2_Library`) and practice effects (`Workspace.QP2_Practice`), and the QP2
  effects the game plays (`ReplicatedStorage.Combat.QP2Effects`: MutantSlam)
- the stud T-rex backups (`ServerStorage.StudRex_v1`–`v8`)
