---
tags: [reference, breakdown, game-systems]
updated: 2026-11-02
sources: [place 109983668079237 Steal a Brainrot.rbxl (Volt workspace), read with Lune packdump]
---
# Reference Breakdown - Steal a Brainrot

Base-building steal/idle simulator: brainrot characters spawn on a conveyor road, you buy them with cash, they sit on 10 podiums in your base and pay cash per second, and other players can steal them and slap you with tools. Rebirths (19 tiers) unlock slots, gear and a cash multiplier; 105 timed world events layer lighting, VFX and drops on top. Client-only rip (no server scripts), so it is best for studying data tables, client architecture, UI/VFX values and the monetization layout, not server logic.

## Rights and security
- **Verdict:** RIGHTS: leaked/ripped (study only, never ship); no classic backdoor found in readable code, BUT 5 VM-obfuscated scripts (~4.4M chars) could not be audited and must never be run; server code is absent from the dump.
- scripts\028_ReplicatedFirst.test2_.luau:1-12735 and scripts\029_ReplicatedFirst.TeleportGuard.luau:1-12735: Two byte-identical 944,553-char LocalScripts in ReplicatedFirst, Luraph-style VM obfuscation (tbl_1 dispatch, ends 'return setmetatable(tbl_1,{}):uP()(...)'). Flags getfenv/setfenv/string.char. Contents unreadable; name suggests an anti-teleport guard but that is unverified. No URL or service name was visible in the text. Do not run.
- scripts\204_ReplicatedStorage.Packages.Net.Net.luau:1-23534: 1,907,811-char obfuscated module behind every Net:RemoteEvent/RemoteFunction call (wrapper required by ~all controllers). Real remote handling is unreadable. Do not run; rebuild with our own remote wrapper.
- scripts\212_ReplicatedStorage.Packages.Synchronizer.ClientSynchronizer.luau and scripts\1155_ReplicatedStorage.Items.Grapple_Hook.HookScript.luau: Two more VM-obfuscated scripts (290,373 and 280,910 chars): the client side of the player-data replicator and the Grapple Hook tool script. Unauditable; treat as opaque.
- scripts\560_ReplicatedStorage.Controllers.HudController.luau:815-1110 (15 Kick sites, first at 871): Anti-screenshot watermark: ScreenGuis named U+FEFF fill the screen with '@username' TextLabels (Rotation 5, TextSize 30, TextTransparency 0.8). If either property changes it calls LocalPlayer:Kick(), fires remote '62c2c6cd-...' with math.nan, then spawns a runaway loop of buffer.create(1073741824) to crash the client. Self-harming code: never execute.
- scripts\558_ReplicatedStorage.Controllers.PlotController.luau:53 and :71: Executor detector: pcall(getfenv, 1..10) and if the env has cloneref/getrenv/getupvalues/getnamecallmethod it sets workspace.Gravity = 1000 on that client. Benign for us (anti-exploit), flagged getfenv.
- scripts\943_ReplicatedStorage.Shared.Animals.luau:4013-4052 and :4113: RelateChannels(): if getfenv(1..7) has writefile it fires a remote with 'LTO'..U+FEFF after 6-15 s (1 s on place 120148879522453) and returns a different key, so GetGeneration returns nil for that client. Server-flagging honeypot; benign flag getfenv.
- scripts\1301_ReplicatedStorage.Classes.PlotClient.luau:2340: TRUSTS CLIENT: u1:FireServer(ProductId, UserId) on 'ShopService/Purchase'; client picks product id (from Datas.UnlockBase) and target user id. Server must whitelist ids and prompt via PromptProductPurchase; server side not in dump.
- scripts\1301_ReplicatedStorage.Classes.PlotClient.luau:1480-1481, 2140-2161: TRUSTS CLIENT (unverifiable): Steal sends GetServerTimeNow()+141 plus fixed GUIDs, plot name and podium id; delivery to base is detected by a client GetPartBoundsInBox(4,4,2) every 0.05 s then fires a GUID remote. Each call is made twice (cached FireServer + normal) as anti-hook.
- scripts\025_ReplicatedFirst.DesyncTempPatch.luau:10-22: Duels-server client patch: OnClientEvent on Desync UnreliableRemoteEvent teleports another player's HumanoidRootPart to a server CFrame when it is >4.5 studs (Stealing) or >7 studs away. Client moving other players is only safe because the server sends the CFrame; disabled when ServerAuthority is on.
- scripts\136_ReplicatedStorage.UserGenerated.IO.HTTP.luau:25: Benign: generic HttpService:RequestAsync wrapper with Asserts-validated params (Url, Method, Headers, Body). No URL, no webhook and no caller found anywhere in the dump (only the SaveInstance discord link and github/assetdelivery links in comments).
- scripts\252_...Packages.Conch...conch.0.2.5-rc.2.conch.src.lib.luau:201: Benign: Conch admin-console lib kicks a sender whose log command arg is not a string (server-side input check).
- Checked and benign: Benign flags: HttpService = JSONEncode/Decode/UrlEncode/GenerateGUID (31 files); GetAsync = in-house Cache/helper modules (Policy/Voice/Group/Localization/Marketplace helpers); MarketplaceService = GetProductInfo with 3600 s cache (Shared.Marketplace), no PromptPurchase calls anywhere on client; TeleportService = GetLocalPlayerTeleportData and TeleportInitFailed only; _G/shared = _G.__StartTime telemetry and EmitModule globals; string.char/\ddd = LibDeflate, Squash, JSON5Decoder libs and UTF-8 names. No loadstring, no require(number), no webhook/discord.com URL in any script.
- Datas.AdminCommands + AdminPanelController:172: Admin Commands is a purchasable gamepass: client reads attribute 'AdminCommands' to show the panel and calls RemoteFunction GUID e4ad4242-... with (target, command). 10 commands, cooldown 30-120 s. Validity rests on the hidden server; client-side attribute is cosmetic only.

## Slideshows
Folder: `Game Teardowns/Steal a Brainrot/` - Implementation Slideshow.html, Replication Slideshow.html
Implementation:
- Overview and instance stats
- World and map layout
- Core gameplay loop
- Server scripts and module architecture
- Remotes (name -> purpose -> validated?)
- Data and economy numbers
- UI structure and look values
- VFX and audio
- Monetization hooks (ids as numbers only)
- Tools, NPCs, animation and events
- Security findings summary
- Performance notes
Replication:
- Goal and mechanics to copy
- Stage 0 - Skeleton
- Stage 1 - Core loop
- Stage 2 - Economy numbers
- Stage 3 - Data saving
- Stage 4 - UI build list
- Stage 5 - World build kit
- Stage 6 - VFX and audio recipe
- Stage 7 - Monetization and events
- Server-authority checklist (original weak points -> fix)
- Test plan
- What NOT to copy

## What it teaches (rules)
1. Put every price, weight and timer in a Datas module so balance changes never touch logic; the original does this for ~40 tables.
2. Never let the client name a product id, amount or target; send intent only and resolve on the server.
3. Accrue idle income as (now - LastCollect) x rate on the server and cap offline time, instead of ticking every podium.
4. Replicate per-player state through one synchronised table the client reads, not one remote per value.
5. Drive live-ops with remote config flags (DataStore + MessagingService) plus an ActiveEvents table so events ship without a place update.
6. Hide nothing behind obfuscation: unreadable Net/anti-cheat scripts make audits impossible; validate on the server.
7. Pool overheads and keep emitters disabled until Emit() to survive 10k+ emitters and 25k+ parts.

## How to use this in our games
| Option | Gain | Cost |
|---|---|---|
| Use as a data and economy reference only | Exact rarity colours, rebirth ladder, multiplier formula, gear prices; fast to turn into our own tables. | Server logic and true spawn odds are missing (ServerRoadWeights hidden), so balance must be re-simulated. |
| Rebuild the architecture (Loader, controllers, Datas, replicated tables, FFlags) with our own Net layer | Proven client lifecycle and live-ops pattern; fits our Rojo/Studio MCP flow. | We must write the entire server side and a safe remote layer from scratch. |
| Mine UI and VFX values for our visual quality bar | Concrete emitter, beam, trail, lighting and atmosphere numbers per event. | Particle textures and meshes are private ids; we must draw/make our own and re-tune. |
| Clone the full loop 1:1 with new art | Fastest route to a proven genre loop (steal, defend, rebirth). | Highest rights/originality risk and need to rebuild 100+ event ideas; theme overlap with the original. |
| Skip it and treat only the security lessons as takeaways | Zero legal exposure; reuse the client-trust checklist. | Loses the economy and architecture detail already extracted. |

(Options with tradeoffs; Vanta picks.)

**Back:** [[Game Systems Index]]
