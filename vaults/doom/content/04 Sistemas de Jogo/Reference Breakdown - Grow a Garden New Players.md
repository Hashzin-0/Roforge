---
tags: [reference, breakdown, game-systems]
updated: 2026-11-02
sources: [place 124977557560410 Grow a Garden New Players.rbxl (Volt workspace), read with Lune packdump]
---
# Reference Breakdown - Grow a Garden New Players

Idle/collect farming sim: buy seeds with Sheckles, plant them on a personal farm, wait for fruit, harvest, sell to an NPC, then reinvest (rebirth at 1e12 unlocks later seeds, gear, pets). The 2026 snapshot adds ~20 timed events, pets/eggs, trading booths and 17 currencies. Good for studying data-driven shop tables, a deterministic seeded weight/value formula, additive mutation multipliers and cycle-based event scheduling. Server scripts were NOT captured, only client and shared modules.

## Rights and security
- **Verdict:** RIGHTS: leaked/ripped (study only, never ship); no backdoor found (checked all flagged scripts: HttpService, RequestAsync, MarketplaceService, GetAsync, string.char, loadstring/getfenv, _G, TeleportService, \ddd escapes, require(Value)); 2 trust-the-client items listed
- scripts\740_ReplicatedStorage.CmdrClient.Types.AuthorizationMiddleware.LogCommand.luau:138-147: HttpService:RequestAsync POST of Cmdr admin-command log to a Discord webhook URL read from ServerStorage.SECRETS_DO_NOT_EXPOSE_TO_CLIENT (secret values not in dump). Dev telemetry, benign for study; never run.
- scripts\740_ReplicatedStorage.CmdrClient.Types.AuthorizationMiddleware.LogCommand.luau:125: HttpService:GetAsync to thumbnails.roproxy.com for a thumbnail. Benign.
- scripts\249_ReplicatedStorage.GameAnalytics.GameAnalytics.HttpApi.luau:139,242: RequestAsync POST to the GameAnalytics SDK endpoints (init + events). Standard third-party analytics SDK, benign.
- scripts\250_ReplicatedStorage.GameAnalytics.GameAnalytics.HttpApi.HashLib.luau (+Base64, LibDeflate, JSON5Decoder, DataModel): string.char and \ddd escapes are hashing/base64/deflate/JSON libs. No payload decoding or execution.
- scripts\1766_ReplicatedStorage.Modules.DumpTable.luau:138,212,237,310: loadstring/getfenv/setfenv appear only as table keys for naming functions and a pcall(setfenv) type test in a debug table-dump helper. Never called on foreign code.
- scripts\244_ReplicatedStorage.GameAnalytics.GameAnalytics.luau:857,881: MarketplaceService:UserOwnsGamePassAsync inside the GameAnalytics SDK (ownership dimension). Benign.
- scripts\293_ReplicatedStorage.UserGenerated.Analytics.ClientRunner.luau:12,234 and scripts\088_ReplicatedFirst.UserGenerated.Analytics.luau:3: TeleportService:GetLocalPlayerTeleportData and _G.__StartTime = os.clock() for client perf telemetry. Benign. Cmdr Dispatcher line 168 SetTeleportSetting only stores command history.
- scripts\1909_ReplicatedStorage.Modules.MarketController.luau:196-222: TRUSTS CLIENT / dev hook: if workspace attribute AllowFakePurchases is set, client fires GameEvents.Market.FakePurchase(id) with no real purchase. Safe only if the server gates it to Studio/admins; server code not in dump.
- scripts\2980_StarterPlayer.StarterPlayerScripts.WeatherClient.WaterYourGardens.luau:216-249: TRUSTS CLIENT: client picks the plant list (GetPartBoundsInBox on tag Harvestable) and the timing (18% roll or every 5th 2s tick) then InvokeServer('MutatePlants', char, plants, hose). Server must re-check range, ownership and cooldown.
- scripts\1176_ReplicatedStorage.Object_UI.Start_Val.LocalScript.luau:53-56: TRUSTS CLIENT (legacy template UI): checks Cost_Val <= leaderstats['$'] on the client, then FireServer(Object_ID). Server must re-check cost.
- scripts\079_Workspace.NPCS.Steven.HumanoidRootPart.ProximityPrompt.SellNPC.luau:104-135: Sell range (<=150 studs) is checked on the client. Sell_Item:FireServer() sends no price or item list, so price is server-computed. Good pattern, range check must also be server-side.
- scripts\094_ReplicatedStorage.Give_Gear.luau: Server-style item grant module (InventoryService:CreateItem) sits in ReplicatedStorage. No remote inside; harmless unless a server script exposes it. HttpService flag is an unused GetService line (line 7).
- ReplicatedStorage.Data.AuthorizedUsersLiveGame / AuthorizedUsersDevGame / AuthorizedGlobalCommand: Admin userid allow-lists and Cmdr admin commands (giveitems..., Weather/Event/Cycle types) are shipped to every client; only the server-side check protects them. Ids deliberately not copied here.

## Slideshows
Folder: `Game Teardowns/Grow a Garden New Players/` - Implementation Slideshow.html, Replication Slideshow.html
Implementation:
- 1. Overview and instance stats
- 2. World and map layout
- 3. Core gameplay loop
- 4. Scripts and module architecture
- 5. Remotes (name -> purpose -> validated?)
- 6. Data and economy numbers
- 7. Timers, gear, pets, NPCs, animation
- 8. UI structure and look values
- 9. VFX and audio
- 10. Monetization hooks
- 11. Security findings (summary)
- 12. Performance notes
Replication:
- R1. Goal and mechanics to copy
- R2. Stage 0 skeleton
- R3. Stage 1 core loop
- R4. Stage 2 economy (start numbers)
- R5. Stage 3 data saving
- R6. Stage 4 UI build list
- R7. Stage 5 world build kit
- R8. Stage 6 VFX and audio recipes
- R9. Stage 7 monetization and events
- R10. Server-authority checklist (fix list)
- R11. Test plan
- R12. What NOT to copy

## What it teaches (rules)
1. Keep all shop and item content in plain data tables (price, stockChance, stockAmount, rarity, productId) so a new item is one row, not code.
2. Roll weight and visuals from one integer seed so every client rebuilds the same plant and the server only stores the seed.
3. Sell with a no-argument remote and compute value on the server from the item's own attributes; never accept a price from the client.
4. Make multipliers additive (1 + sum(m-1)) with a soft-cap curve late, so stacked mutations cannot explode the economy.
5. Drive events with one CycleHandler table of {interval, duration, offset} on server time so every server agrees on windows.
6. Hold dev-only hooks (fake purchases, admin lists) out of shipped client-visible containers or gate them on the server.
7. Split event content into per-event folders with their own Data + Controller module so old events can be removed cleanly.

## How to use this in our games
| Option | Gain | Cost |
|---|---|---|
| Rebuild the farm loop 1:1 in mechanics with a new theme (e.g. different crop set) | Proven loop, fast to reach a playable slice; formulas already known. | Market is crowded by clones; needs strong art/identity; economy needs retuning. |
| Take only the systems (seeded weight, value formula, stock/restock, cycle scheduler) into another genre | Reusable data-driven shop and event backbone for any collect/idle game. | Loses the farm fantasy; still need a new core hook. |
| Use this as a UI/VFX look reference only (fonts, strokes, tween times, emitter values) | Cheap, no mechanic risk; exact values for polish. | Little gameplay learning; many assets are Halloween-event specific. |
| Skip building and log only the security/server-trust patterns into the vault | Zero build time; improves the authority checklist for every project. | No playable output from this study. |

(Options with tradeoffs; Vanta picks.)

**Back:** [[Game Systems Index]]
