---
tags: [reference, breakdown, game-systems]
updated: 2026-11-02
sources: [place 107535308163741 BOSS Huss Valley.rbxl (Volt workspace), read with Lune packdump]
---
# Reference Breakdown - BOSS Huss Valley

Internal name ChickenOrHero: a round-based tag/crossing game where runners (Chicken = cross as a group, Hero = cross solo) cross a field while knife-wielding chasers try to stab them, wrapped in a lobby meta layer of crates, spin wheel, gear/abilities, season track and Halloween live events (Fallen King boss, Outbreak, Haunt, Pumpkin Hunt). Dump is client-side only (no server scripts), but 419 ModuleScripts expose almost every config table, so it is excellent for studying round timings, prediction plus server-hit validation, crate/gear/season economy numbers, compact bot replication and a very consistent dark UI skin.

## Rights and security
- **Verdict:** RIGHTS: leaked/ripped (SaveInstance by UniversalSynSaveInstance, study only, never ship); no backdoor found (checked loadstring, getfenv/setfenv, require(number), Kick, _G, webhooks, all HttpService/TeleportService/MarketplaceService uses). Only external call is a third-party analytics SDK (GA -> ingest.kosmic.games) that ships gameplay replays and events off-platform.
- scripts\592_README.luau + every script line 1: Header 'Saved by UniversalSynSaveInstance', Volt executor 1.3.20.1, PlaceVersion 502, 31 Oct 2026. README says private assets will not load and ServerScriptService/ServerStorage are impossible to save. Rip: study only.
- scripts\054_ReplicatedStorage.GA.Server.BatchQueue.luau:180: HttpService:RequestAsync POST (Authorization header from apiKey, JSON body) to the configured endpoint; default API_ENDPOINT https://ingest.kosmic.games/v1/ingest (063_...GA.Shared.Config.luau:4). Third-party analytics batches (BATCH_SIZE 200, FLUSH_INTERVAL 10s). Not a backdoor, but player data leaves Roblox. Strip when reusing.
- scripts\059_ReplicatedStorage.GA.Server.ReplayUploader.luau:63: RequestAsync POST (gzip) to REPLAY_ENDPOINT https://ingest.kosmic.games/v1/replay. 058 ReplayRecorder keeps REPLAY_WINDOW_SECONDS 15 at REPLAY_RATE_HZ 10, byte budget 1e6 (Config). Uploads gameplay replay windows to a vendor. Privacy/ToS concern, remove.
- scripts\057_ReplicatedStorage.GA.Server.RemoteConfig.luau:77: RequestAsync GET of vendor remote config with Authorization header. Remote values can change behaviour at runtime without a publish. Benign but opaque. Remove.
- scripts\018_ReplicatedFirst.GAClient.luau:16: pcall(require, ObjectValue.Value) where ObjectValue 'GoatSdk' points to a ModuleScript instance (the GA module in the place). Not require(number), so no remote code, but it is a dynamic require of whatever the ObjectValue points to.
- scripts\019_ReplicatedStorage.chrono.luau:73: HttpService:GetAsync('https://api.github.com/repos/Parihsz/Chrono/releases/latest') = version check of the open-source Chrono replication library. Benign; game turns it off (371_...ChronoSetup.luau sets CHECK_NEW_VERSION false).
- scripts\068_ReplicatedStorage.EmitModule.luau:81,114: Sets and clears the global shared.vfx for the VFX library. Benign.
- scripts\007_AdminClient.luau:196-197,245-246,455; 013_ScreenPresentationClient.luau:17-19; 526_ProServerClient.luau:539: TeleportService flag is benign: only SetTeleportGui and GetLocalPlayerTeleportData (loading screen and teleport payload read). No TeleportAsync or server hop in any client script.
- scripts\275_...Interface.ClaimPop.luau:28 and 305_...Weapons.EmoteStoreClient.luau:67: string.char flag is benign: shifts the byte of a Latin-1 accented letter by 32 to upper/lower-case a label. The many \ddd flags are UTF-8 byte escapes in text (for example the three bytes of an em dash).
- MarketplaceService uses (22 call sites, e.g. 250_GearStoreClient.luau:467, 308_BundlePanel.luau:1563, 394_SpinWheelClient.luau:2872): Only PromptProductPurchase, PromptGamePassPurchase, *Finished listeners and GetProductInfoAsync (price display; 570_TopbarPlus VERSION.luau:30,84 is library update info). No ProcessReceipt visible (server side, not in dump). Benign.
- scripts\463_StarterPlayer.StarterPlayerScripts.MeleeInputClient.luau:113: TRUSTS CLIENT (needs server check, unseen): MeleeEvent:FireServer({id, at, direction, position}) sends client position and time. FFlags.HitModel = 'Server929' (010_FFlags.luau:21) and 370_CombatClaimMath.luau show the server rewinds a position history and clamps to MaxSweepDistance 12, so this is the validated design, but server code is not in the dump.
- scripts\359_ReplicatedStorage.ChickenOrHero.Game.TacklePrediction.luau:164: TRUSTS CLIENT (mitigated): GameAction:FireServer('Tackle', {id, at, speed, direction, position}). 358_TacklePredictionConfig limits MaxRequestAge 0.5, PositionTolerance 2.5, HistorySeconds 0.45, FutureTolerance 0.08.
- scripts\248_ReplicatedStorage.ChickenOrHero.Gear.GearPredictionClient.luau:1376,1406: TRUSTS CLIENT (weakest spot): GearEvent:FireServer('BowlingHitReport', id, hitPosition, nil, time) - the client reports where its bowling ball hit and when. Server must re-simulate; cannot verify.
- scripts\394_StarterGui.SpinWheel.SpinWheelClient.luau:2553,2594,2723: Client sends a developer product id in SpinWheelEvent('PurchaseIntent', productId, mode). Server must whitelist ids (3716057178, 3716057142, 3716072886, 3718405322 seen). Spin result itself is server side (client only sends 'Spin' and 'State').
- scripts\492 StudioKnifePreviewClient, 494 StudioAbilityTestClient (disabled), 497 StudioEmotePreviewClient, 524_ContentTeamClient.luau:697,1616: Dev preview tools shipped to every client; GearEvent has Studio* actions (StudioEquipItem, StudioUseItem, StudioClearAbility) and EmoteEvent has 'TestPlay'. Gating is by server-set attributes CreatorAuthorized/ContentTeam (141_CreatorPolicy.luau) and RunService:IsStudio(). Server must reject these from normal players; unverifiable here.
- scripts\ChickenOrHero.Admin.CommandCatalog.luau (8 tiers) + TextChatCommand x106: Tiered admin (Helper 1 to Owner 5; ban limits 3/7/30 days/permanent). No hard-coded admin UserIds anywhere in the 592 scripts; permission checks are server-side and unseen. Nothing dangerous in client code.

## Slideshows
Folder: `Game Teardowns/BOSS Huss Valley/` - Implementation Slideshow.html, Replication Slideshow.html
Implementation:
- Overview and instance stats
- World and map layout
- Core gameplay loop (GameConfig + MapVoteConfig)
- Server and module architecture
- Remotes (name -> purpose -> validation)
- Data and economy numbers
- UI structure and look values
- VFX and audio
- Monetization hooks (ids as numbers only)
- NPCs, bots, rigs and animation
- Security findings
- Performance notes
Replication:
- Goal and mechanics to copy (not assets)
- Stage 0 - Skeleton (Rojo layout)
- Stage 1 - Core loop and combat
- Stage 2 - Economy
- Stage 3 - Data saving
- Stage 4 - UI build list
- Stage 5 - World build kit
- Stage 6 - VFX and audio recipe
- Stage 7 - Monetization and events
- Server-authority checklist (original weakness -> fix)
- Test plan by stage
- What NOT to copy (rights) vs generic mechanics

## What it teaches (rules)
1. Put all tunable numbers in frozen shared config modules so server and client agree and tests can import them.
2. Predict on the client, but let the server decide hits from a short position history (0.45s) with a small studs tolerance (2.5).
3. Keep round state in Attributes on one Session instance so every UI reads the same truth without extra remotes.
4. Normalise every weighted table to a total (10000) so luck boosts and rarity percentages are exact and testable.
5. Use distance fade plus per-effect caps (10 to 24 characters) on all gameplay VFX; keep heavy VFX in display props.
6. Never ship test or Studio-only actions in the client; they show up in every rip and widen the remote surface.
7. Run time-boxed events from one StartsAt/EndsAt table keyed by id so the same code serves live and test universes.

## How to use this in our games
| Option | Gain | Cost |
|---|---|---|
| Study-only: mine round/economy/combat numbers into vault notes and build nothing | Zero rights risk; reusable tables for crate odds, XP, gear cooldowns, hit tolerances | No playable result; the server logic still has to be designed blind |
| Rebuild the chase-round loop (Stages 0-2) with our own theme and art | Fast playable prototype with proven timings (choice 8, run 30, 3 clean escapes) | Needs custom maps, rigs and animations; tuning without the original server code |
| Borrow only the hit-validation pattern (prediction + rewind) for another combat game | Reusable netcode idea that fits tag or melee games; small scope | Has to be written and tested from the client protocol since server code is absent |
| Borrow the meta layer (crates, gear catalog, season track, wheel, scheduled events) for a different core loop | Complete monetization and retention structure with concrete numbers | Heavy UI/art work; risk of looking like a clone if themes and names are not changed |
| Use the UI skin and bot-replication ideas as isolated modules | Small, safe wins (dark card palette, 11-byte bot frames at 10 Hz) | Skin only helps if the rest of the UI is also built to the same system; bots need a server simulation |

(Options with tradeoffs; Vanta picks.)

**Back:** [[Game Systems Index]]
