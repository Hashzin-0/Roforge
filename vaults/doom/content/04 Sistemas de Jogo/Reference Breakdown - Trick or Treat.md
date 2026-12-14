---
tags: [reference, breakdown, game-systems]
updated: 2026-11-02
sources: [place 92909830836407 Trick or Treat.rbxl (Volt workspace), read with Lune packdump]
---
# Reference Breakdown - Trick or Treat

Halloween pet-hatching idle/collector: knock on house doors in 22 themed zones to get a 3-card egg choice, carry the egg home (guardian NPCs chase you), place it in your pen, wait out a growth timer, hatch a pet with rarity, size and mutation, and spend the candy those pets earn per second on treadmills (speed power gates the zones), pen slots and trails. Best for studying: one validated command-RemoteFunction protocol, frozen config modules with load-time asserts, a 11-rarity hatch-reveal beat table, a code-built UI token kit, and a deep monetization/live-ops stack. Only client + ReplicatedStorage code survived the rip, so all server logic is inferred from contracts.

## Rights and security
- **Verdict:** RIGHTS: leaked/ripped via UniversalSynSaveInstance (Volt executor, PlaceVersion 752) - study only, never ship; no backdoor found (server scripts not in dump, so server-side validation is unverified)
- scripts\1234_README.luau:1-60: Rip header: UniversalSynSaveInstance, Volt 1.3.20.1, PlaceVersion 752, 154 s. README states ServerStorage/ServerScriptService/server Scripts cannot be saved, so 0 server logic is present (only 5 Scripts, all stock PlayerModule stubs; 2 disabled).
- scripts\373_ReplicatedStorage.Shared.Apex.HttpTransport.luau:96-111: Only real outbound HTTP: HttpService:RequestAsync POST to an https endpoint passed in by server code, Authorization Bearer from HttpService:GetSecret(name), header X-Apex-Batch. Endpoint and secret name are not in the dump; Config.Apex sets ProductionTransportEnabled=false. Analytics/offer-relay style, not a backdoor, but it ships player data to a third party.
- scripts\091_ReplicatedStorage.Shared.Config.Notifications.luau:10: Endpoint https://apis.roblox.com/cloud/v2/users/%d/notifications with SecretName OpenCloudNotify: official Roblox Open Cloud push notifications (EggReady, FriendPlaying, AreaAlmost, AdminGift). Benign; server-only use.
- scripts\210_ReplicatedStorage.Shared.Contracts.Protocol.luau:99-109: TRUSTS-CLIENT RISK (unverifiable): public command table contains DevGrant, DevSpeed(Multiplier), DevAddCandy(Amount), DevAddKeys, DevReset, AdminWheelSpin, AdminHorsemanGive. Safe only if the server checks admin ids (LiveOps DevUserIds); server code not visible.
- scripts\081_ReplicatedStorage.Shared.Config.LiveOps.luau:37: Hard-coded DevUserIds = {438912814} in a replicated module (admin allow-list readable by every client). Info leak, not an exploit by itself.
- scripts\210_ReplicatedStorage.Shared.Contracts.Protocol.luau:133: ArcadeFinish sends client-reported Ticks (0..2147483647) plus a Proof log string (up to 60000 chars). Score is client-reported; server replay/proof check cannot be seen. Treat as client-trusting until proven.
- scripts\210_ReplicatedStorage.Shared.Contracts.Protocol.luau:34: PlaceCarriedEgg sends X,Z (-1000..1000). Client error table (Interact.luau:245) lists server reasons outside_pen, not_at_own_plot, invalid_movement, too_close, so the server does validate position.
- scripts\439_StarterPlayer.StarterPlayerScripts.Client.App.luau:151; 1005_...AdminAbuse.Panel.luau:472,968; 1013_...WheelBlock.luau:261; 1058_...AdminShow.Panel.luau:168; 977_...Feedback.luau:559; 997_...AdminGifts.Panel.luau:858: HttpService flag is only HttpService:GenerateGUID(false) to make request ids. Benign.
- scripts\017_ReplicatedStorage.Shared.CodesView.luau:281; 624_...Controllers.AdminShow.luau:205; 974_...RestartNotice.luau:47; 1030_...UI.Clubs.luau:1101: HttpService JSONDecode/JSONEncode on local strings only. Benign.
- scripts\1030_...UI.Clubs.luau:663; 1075_...FarmShop.luau:114; 460_...Arcade.Host.luau:2295; 488_...Farming.Plots.luau:45; 913_...CostumeShop.luau:291; 750_...Shop.Prices.luau:32,43: MarketplaceService flags: PromptProductPurchase, PromptProductPurchaseFinished listeners, GetProductInfoAsync/GetDeveloperProductsAsync for price display. Benign (no grant logic client-side).
- scripts\628_...Controllers.ChristmasPortal.luau:935; 555_...AntiAfk.luau:119; 1095_...UI.FreeCostume.luau:110: TeleportService flags: SetTeleportGui and GetLocalPlayerTeleportData only (portal to a Christmas place, anti-AFK rejoin). Config.ChristmasPortal PlaceId is nil in the dump. Benign.
- scripts\158_...Config.Clubs.luau:213; 952_...UI.Tasks.luau:865; PaidKeys, Catalog and 106 other modules: Other flags are false positives: 'GetAsync' is a key in a DataStore budget table; 'shared.' is a table field named shared; backslash-digit flag is UTF-8 escapes such as \226\128\166 in text. No string with 6+ consecutive escapes, no loadstring, getfenv, require(number), string.char, _G, or Kick call found.

## Slideshows
Folder: `Game Teardowns/Trick or Treat/` - Implementation Slideshow.html, Replication Slideshow.html
Implementation:
- 1. Overview and instance stats
- 2. World and map layout
- 3. Core gameplay loop
- 4. Script and module architecture
- 5. Remotes
- 6. Data and economy numbers
- 7. UI structure and look values
- 8. VFX, audio and lighting
- 9. Monetization hooks
- 10. NPCs, pets and animation systems
- 11. Security findings
- 12. Performance notes
Replication:
- R1. Goal and what to copy (mechanics only)
- R2. Stage 0 skeleton (Rojo layout)
- R3. Stage 1 core loop
- R4. Stage 2 economy
- R5. Stage 3 data saving
- R6. Stage 4 UI build list
- R7. Stage 5 world build kit
- R8. Stage 6 VFX and audio recipe
- R9. Stage 7 monetization and events
- R10. Server-authority checklist
- R11. Test plan
- R12. What NOT to copy and what is generic

## What it teaches (rules)
1. Route every client action through one validated command channel that carries ids and indices, never prices, amounts or damage.
2. Keep all tuning in frozen shared config modules and assert coverage at load (every zone has a guardian, egg and gate; odds sum to 1,000,000 ppm).
3. Gate progression with one stat (speed power) on a geometric ladder so zones, treadmills and pen slots all price off the same number.
4. Drive reveals from a rarity style table (pause, silence, shake, sparkles) so 203 pets need zero custom hatch scripts.
5. Budget visuals per device: cap animated pets, popups and plants on phones and low graphics instead of cutting content.
6. Flag paid-random products and provide a refusal path; store receipts so every grant is idempotent.
7. Ship unit tests beside modules (276 _tests files here) and keep admin allow-lists out of replicated code.

## How to use this in our games
| Option | Gain | Cost |
|---|---|---|
| Faithful mechanic rebuild with our own theme and art | Proven loop (knock, egg, pen, treadmill, zones) and retention hooks; most of the numbers are already known | Huge content bill (22 zones, 28 eggs, 203 pets, 22 guardians) and economy needs its own tuning |
| Vertical slice: 3 zones, 24 pets, 6 treadmills, one guardian | Tests the fun of knock-carry-chase-place in days; small content cost | Late-game economy and event stack stay untested |
| Take only the architecture: Command protocol + frozen configs + UI token kit + LOD budgets | Reusable in any Roblox game of Vanta's; no theme or rights questions | No gameplay gained; requires building the systems fresh |
| Graft single mechanics onto an existing egg game (guardian chase while carrying, 3-card door pick, rarity hatch table) | Cheap upgrade to a game already in progress; each piece stands alone | May not fit the host game's pacing; pieces depend on the state/command layer |
| Study only: log numbers (ladders, odds, beat tables, timings) into the vault and stop | Zero rights risk and no build time; numbers stay for later | No playable result |

(Options with tradeoffs; Vanta picks.)

**Back:** [[Game Systems Index]]
