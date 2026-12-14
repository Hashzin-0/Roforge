---
tags: [reference, breakdown, game-systems]
updated: 2026-11-02
sources: [place 107778070777162 Steal An Egg.rbxl (Volt workspace), read with Lune packdump]
---
# Reference Breakdown - Steal An Egg

Steal-and-grow tycoon: you run past a sleeping area guard, hold a prompt to steal a field egg, carry it home (slowed by egg weight, chased by the guard), plant it on your plot, wait for it to grow, hatch a pet and sell or keep it for money per second. Progress is gated by Speed Power (treadmills, trails, boosts) that raises WalkSpeed so you can outrun harder guards across 13 themed areas. Good for studying the guard-chase maths, server-driven egg state with versioned snapshots, balance-config binding, a registry-of-configs data layout and a dense monetization catalog; server code is NOT in the dump.

## Rights and security
- **Verdict:** RIGHTS: leaked/ripped (study only, never ship); no backdoor found. Scanned all non-trivial FLAGS (HttpService, RequestAsync, MarketplaceService, TeleportService, loadstring, getfenv, _G/shared, string.char, \ddd escapes, :Kick, GetAsync): all benign or dormant. Server scripts are absent, so server-side validation could not be audited.
- scripts\README.luau: SaveInstance header: PlaceVersion 764, client 0.745.0.7451137, executor Volt 1.3.20.1, 31 Oct 2026, 80 s. ServerStorage/ServerScriptService/server Scripts are not saved, so no server logic is visible.
- scripts\2084_ReplicatedStorage.BreakTheChains.Assets.OnlyHuman.Stage2Cutscene.Modules.MoonPla.luau:72,102,2958: loadstring(marker code) inside a Moon Animator player lib (RunMarkerCode) and shared.moon = module table. Runs animation-marker strings from the embedded cutscene save, only when IsRunning. loadstring is unavailable on live clients, so dormant. Not a backdoor.
- scripts\074_ReplicatedStorage.UserGenerated.IO.HTTP.luau:25: HttpService:RequestAsync wrapper (Url/Method/Headers/Body asserted). Grep found no require of IO.HTTP anywhere in the dump; client HttpService calls are blocked anyway. Benign, unused kit.
- scripts\933_ReplicatedStorage.Controllers.Game.AntiAFKController.luau:168,323: TeleportService:Teleport(game.PlaceId, LocalPlayer) after idle thresholds (idle-rescue server hop; also fires Telemetry.SubmitIdleState and IdleRescue.SubmitIdleFlag). Same place only. Benign.
- scripts\166_ReplicatedStorage.CmdrClient.Shared.Dispatcher.luau:168,179: TeleportService:Set/GetTeleportSetting('CmdrCommandHistory') for Cmdr command history. Benign. UserGenerated.Analytics.ClientRunner:234 only reads GetLocalPlayerTeleportData. Benign.
- scripts\1992_ReplicatedStorage.Client.Functions.PurchaseSession.luau:142,233,318: MarketplaceService:PromptGamePassPurchase for passes; products go through Storefront.AskPurchaseOffer(SkuId, Source, SpeedRevision) so the server authorizes first. Good pattern, benign.
- scripts\2117_ReplicatedStorage.RVBillboard_Cash_Reward.ServerCode.SaveData.luau:9,69,196: Server module shipped inside ReplicatedStorage (Roblox rewarded-video billboard package): DataStore 'RewardedAdData' GetAsync/UpdateAsync. Benign, but readable by every client.
- scripts\2119_ReplicatedStorage.RVBillboard_Cash_Reward.ServerCode.AdServer.luau:209,303: MarketplaceService:GetProductInfo on the ad dev product. Benign.
- scripts\1028_...BreakTheCha.luau:957; 1058_...BreakTheCha.luau:854,979; 1211_...PumpkinBoss.Cann.luau:393: :Kick( flags (3 files) are the author's UI spring-animation method (u20:Kick(obj,'Rotation',...)), not Player:Kick. Benign.
- scripts\567_ReplicatedStorage.Shared.Globals.Constants.luau:~35: 60+ files flagged for \ddd escapes; sample ROBUX_ICON_STR = '\238\128\130' (private-use glyph) and emoji bytes in area configs. string.char hits are LibDeflate, JSON5Decoder, FormatNumber, UserGenerated.DataModel. All benign.
- scripts\2002+ Packages._Index.roblox_testez@0.4.1 TestPlan/TestRunner: getfenv/setfenv/_G in the TestEZ library; _G.__ReplicatorClientReference (ReplicatorClient.luau:3,620); _G.__StartTime (Analytics ClientRunner:104). Benign.
- scripts\839_ReplicatedStorage.Controllers.GUI.AdminPanelController.luau:1253,1338,1379,1395,1408: Trusts-client risk if server is not gated: StaffConsole.GrantSelfPet{assetId,scale,mutations}, GrantSelfEgg, WriteWalkSpeed, WriteSpeedPower, WipeSelfProfile fired from a client panel. Server returns GrantVerdict/WipeVerdict events, so likely staff-gated, but not provable here. Admin UI + 196 Cmdr command modules ship to every client.
- scripts\2028_ReplicatedStorage.GearTools.ShopItems.Trap.TrapScript.luau:52: Trusts client: TrapPlacement.AskPlace:FireServer(gearName, worldPosition) where the position comes from a client raycast 4 studs ahead. Server must enforce MAX_PLACE_DISTANCE 10, 3 active traps, 1 s cooldown (config exists; enforcement not visible).
- scripts\783_ReplicatedStorage.Shared.Modules.BatController.Client.luau:529,533: Trusts client target: BatSwing.Trigger:FireServer(targetChosenByClient). Server cooldown config BatServer 0.7 s vs client 0.6 s suggests re-check, not visible.
- scripts\1119_...BossEventClientController.luau:1070,1168,1276; 957_...LightVsDark.luau:1161; 963_...SammyEvent.luau:787: Client reports hazard hits (HazardHit key) and pickup collects (AskCollectPowerUp/AskCollectPickup with ids). Event-only; server proximity/ownership checks not visible.
- scripts\1861_ReplicatedStorage.Client.EggState.luau (AskPlaceEgg LocalCFrame): Client sends the plant CFrame for AskPlaceEgg; server must clamp to plot bounds/grid (Constants MIN_PLACE_GRID_SIZE 3, SERVER_MIN_GRID_SIZE 2.25 hint at a server grid check).

## Slideshows
Folder: `Game Teardowns/Steal An Egg/` - Implementation Slideshow.html, Replication Slideshow.html
Implementation:
- 1. Overview and instance stats
- 2. World and map layout (Workspace)
- 3. Core gameplay loop
- 4. Scripts and module architecture
- 5. Remotes (name -> purpose -> validated?)
- 6. Economy A: eggs, earnings, selling, base
- 7. Economy B: speed, treadmills, guards
- 8. UI structure and look values
- 9. VFX and audio
- 10. Monetization hooks (ids as numbers only)
- 11. Pets, NPCs, animation, events
- 12. Security findings and performance
Replication:
- 1. Goal and mechanics to copy (not assets)
- 2. Stage 0 skeleton (Rojo-style paths)
- 3. Stage 1 core loop
- 4. Stage 2 economy (start numbers)
- 5. Stage 3 data saving
- 6. Stage 4 UI build list
- 7. Stage 5 world build kit
- 8. Stage 6 VFX and audio recipe
- 9. Stage 7 monetization and events
- 10. Server-authority checklist (original wrong -> fix)
- 11. Test plan
- 12. What NOT to copy (rights) vs generic mechanics

## What it teaches (rules)
1. Put every tunable number in one bindable balance module with assert validators, so tuning never needs a code edit.
2. Use Ask* request/response remotes where the client sends ids only and the server answers (ok, reason); never send results, prices or positions that the server cannot recompute.
3. Gate area progression by one stat (Speed Power -> WalkSpeed) and publish the required value from the guard chase maths on a sign, so players always know the next goal.
4. Make content a registry: one config module per pet, area, guard, treadmill and gear, validated at require, so adding content is one file.
5. Stamp client snapshots with a version and only adopt newer server data, so optimistic UI never rolls back to stale state.
6. Spread growth times from seconds to a day per rarity; that range is what makes time-skip products and offline earnings feel valuable.
7. Do not ship admin consoles, drop tables or server modules inside ReplicatedStorage; clients can read them.

## How to use this in our games
| Option | Gain | Cost |
|---|---|---|
| Build a mechanics-only steal-and-grow game with own theme and art | Proven loop with exact guard, growth and economy numbers to start from | Large build; server logic must be written from scratch; heavy content volume (13 areas, 276 pets) must be cut |
| Use the dump only as a balance reference (spreadsheet of curves, prices, weights) | Cheap and safe; informs any idle or collector game | No loop or architecture benefit; numbers tuned for a very large late game |
| Lift the architecture (Kernel autoload, BalanceConfig.Bind, Ask* remote namespaces, registry data) as a template for any game | Reusable skeleton that scales to many systems | Needs a clean-room rewrite; Networking and BalanceConfig packages are not in the dump in usable form |
| Study the guard chase and carry-slowdown design for a different theme (heist, relic run) | Distinctive tension mechanic with solved edge cases (drop rules, recovery, abandon timers) | Needs custom NPC pathing and chase tuning; playtests required to get the feel |
| Do not pursue; archive as reference for monetization catalog and event cadence only | Zero build cost; keeps the vault note for later | Misses the proven loop and the economy tuning data |

(Options with tradeoffs; Vanta picks.)

**Back:** [[Game Systems Index]]
