---
tags: [reference, breakdown, game-systems]
updated: 2026-11-02
sources: [place 117104177335008 STEAL PRESENTS.rbxl (Volt workspace), read with Lune packdump]
---
# Reference Breakdown - STEAL PRESENTS

Steal-a-Brainrot-style idle/steal tycoon with a gift theme: you train on a treadmill for Speed (walk speed scales by log10), run into 8 themed zones, grab a guarded Present (0.5 s hold) while a zone monster chases you, carry it home to your plot, let it grow, then open it into a Toy that earns Money/s. Best for studying: config-driven rarity/odds/economy tables (RarityConfig, BalanceConfig), the 8-zone speed-gate ladder, the present-open reveal sequence, and a monetization stack of 5 passes plus 57 dev products. Server scripts are NOT in the dump (SaveInstance cannot save them), so server authority is inferred only from client calls.

## Rights and security
- **Verdict:** RIGHTS: leaked/ripped (study only, never ship); no backdoor found (347 scripts, all client-visible; ServerScriptService/ServerStorage absent from dump)
- scripts\_report.txt:SCRIPTS (347): All 347 scripts carry the 'Saved by UniversalSynSaveInstance' header (README says executor Volt 1.3.20.1, PlaceVersion 1707, 2 Nov 2026). Whole file is a rip. Server Scripts, ServerStorage and ServerScriptService were impossible to save, so the real server logic is not visible.
- scripts\005_ReplicatedStorage.Icon.VERSION.luau:25: MarketplaceService:GetProductInfo(117501901079852) inside the TopbarPlus (Icon) library version check. Benign library code; product id is only a number, never visited.
- scripts\193_ReplicatedStorage.PresentSystem.PresentUtil.luau:1163: HttpService:GenerateGUID(false) to make a unique tool id in makeTool. Benign, no web request.
- scripts\270_...PresentClient.CollectionUI.luau:457,735; 298_...Leaderboards.luau:103; 308_...Sfx.luau:179,232,257: HttpService:JSONDecode on strings read from attributes/values (leaderboard StringValue, sound lists). Benign: no RequestAsync/GetAsync/PostAsync anywhere in the dump.
- scripts\028_ReplicatedStorage.RigAnimations.RigAnimator.luau:42: string.char inside a base64 decoder for baked animation clips (int16 quaternion + position, read with string.unpack). Not loadstring, not code execution. Benign.
- scripts\269_...ShopUI.luau:4240-4455; 292_...OfflineClaim.luau:1129; 315_...Purchases.luau:230,283; 316_...SpeedOffer.luau:325: MarketplaceService PromptProductPurchase / PromptGamePassPurchase / PromptProductPurchaseFinished / GetProductInfo for the shop UI. Standard monetization, no require(number).
- scripts\178_ReplicatedStorage.PresentSystem.Config.luau (\ddd escapes): The \240\159... escapes are UTF-8 emoji in zone names (ZoneConfig, SettingsConfig, Config). 'Kick' hits are ScreenFX.kick (camera FOV) and the toy line 'Kickflip!'. utf8.char hits are icon glyphs. All benign false positives.
- scripts\(whole dump): Grep found zero loadstring, getfenv/setfenv, _G/shared, require(number), TeleportService, Players:Kick, RequestAsync, or external URLs (only the SaveInstance discord, a DevForum TopbarPlus link, the Asset-Reuploader github link, and one roblox.com/asset url). No backdoor found.
- scripts\178_ReplicatedStorage.PresentSystem.Config.luau:125: Config.Owners = {2003499556, 1833829379} hard-coded admin user ids in a client-readable module; owner-only perks gate on these. Anyone can read them; server must not trust a client claim of owner.
- scripts\178_ReplicatedStorage.PresentSystem.Config.luau:411: Redeem code names (PRESENTS, RELEASE, UNWRAP) and their rewards sit in ReplicatedStorage, so every code is exposed to every client. Server redeem (Request 'RedeemCode') is not visible.
- scripts\287_...Combat.luau:614: trusts client: Request:FireServer('Swing', playersInFront(root)) - client picks the victim list (max 3, Reach 7, ReachAngle 70). Server code not in dump, so range/angle recheck unverifiable.
- scripts\275_...StealEffects.luau:676: trusts client: client detects crossing the escape boundary (side-of-plane dot test) then fires Request 'Escape' and plays the effect locally. A server that accepts it without a distance check would let a player skip the chase.
- scripts\256_...PlacementController.luau:167: trusts client: Request:FireServer(action, ghost.Position) sends a client-computed placement Vector3. PresentUtil.canPlaceAt/clampToPlot are shared client code, so the server can re-run them, but not provable here.
- scripts\298_...SellUI.luau:1713; HudController.luau:841; Hotbar.luau:451; UnwrapClient.luau:881: trusts client (unverifiable): SellItems sends client item list, SlowMode sends a bool, HotbarLayout sends a layout table, Snip sends a target. 45 FireServer calls all go through one RemoteEvent 'Request' with a string action as first argument.
- scripts\300-series UpgradeBoards.luau:79-86: Ownership check for buying base upgrades is client-side only (OwnerId attribute == LocalPlayer.UserId, then FireServer(action)). Server must re-check ownership; not visible.

## Slideshows
Folder: `Game Teardowns/STEAL PRESENTS/` - Implementation Slideshow.html, Replication Slideshow.html
Implementation:
- 1. Overview and instance stats
- 2. World / map layout
- 3. Core gameplay loop
- 4. Server scripts and module architecture
- 5. Remotes list
- 6. Economy numbers (config tables)
- 7. UI structure and look values
- 8. VFX, audio, lighting
- 9. Monetization hooks
- 10. Monsters, toys, animation
- 11. Security findings (summary)
- 12. Performance notes
Replication:
- 1. Goal and mechanics to copy
- 2. Stage 0: skeleton (Rojo layout)
- 3. Stage 1: core loop
- 4. Stage 2: economy
- 5. Stage 3: data saving
- 6. Stage 4: UI build list
- 7. Stage 5: world build kit
- 8. Stage 6: VFX and audio recipe
- 9. Stage 7: monetization and events
- 10. Server-authority checklist
- 11. Test plan
- 12. What NOT to copy

## What it teaches (rules)
1. Keep one balance file that overwrites per-item stats at load, so odds, income and grow times can be retuned without touching item definitions.
2. Gate content with one visible stat (Speed) and show the exact required number on the zone sign; players always know why they cannot go further.
3. Make rarity a data row (colours, OpenGrow, announce flag, size rolls, VFX folder) so adding a tier is config-only.
4. Run all gameplay events through one string-action Request remote only if the server validates every argument; this game's client sends victim lists and positions, which is the weak spot to avoid.
5. Drive reveal drama with a timing table per rarity pace (Short/Medium/Long) and allow skip with a minimum window, rather than hard-coded waits.
6. Bake rig animation into compact int16 clips and cull playback by distance (150/300 studs desktop, 70/160 touch) to afford 89 animated toys.
7. Expose a Low Graphics toggle plus hide-other-toys and item-VFX toggles from day one for phone players.

## How to use this in our games
| Option | Gain | Cost |
|---|---|---|
| Rebuild the full loop (treadmill -> steal -> grow -> open) with a new theme | Proven idle/steal retention structure and a clear 8-zone ladder; mostly data work | Large content load (89 toys, ~74 presents, 8 monsters) and server code must be written from scratch with proper validation |
| Take only the economy shape (rarity x zone tables, size curve, grow timers) into a different genre | Cheap, reusable numbers system for any collect/idle game | Loses the chase tension that makes the loop sticky; needs fresh balancing |
| Take only the open/reveal sequence and rarity VFX pacing (RevealTiming, RarityConfig colours) | High-impact payoff moment for any gacha-style feature | Needs original aura/particle art and sound; timing alone does not give the look |
| Use as a security and monetization reference only (what to server-check, how passes/products are tiered) | Fast, low risk lessons: 57 product tiers, offline x5, starter pack, limited stock | No gameplay gained; server side is not visible so some checks stay guesses |
| Build a minimal vertical slice: 1 plot, 2 zones, 1 monster, 4 rarities | Playable in a short time to test whether the loop is fun before investing in content | Does not test the long-term gating (8 zones, 40B treadmill) or event systems |

(Options with tradeoffs; Vanta picks.)

**Back:** [[Game Systems Index]]
