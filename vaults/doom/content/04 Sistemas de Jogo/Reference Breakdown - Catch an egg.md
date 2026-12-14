---
tags: [reference, breakdown, game-systems]
updated: 2026-11-02
sources: [place 139851202299573 Catch an egg.rbxl (Volt workspace), read with Lune packdump]
---
# Reference Breakdown - Catch an egg

Pet-collecting tycoon: throw a net at wild animals roaming 4 biome wedges, tap-struggle to land them, hatch the egg in your base pen, and let pets earn money/s. You ride animals on treadmills to farm Speed, which gates which rarities you may catch, then rebirth. Best for studying a fully code-built UI kit, server-shared animal movement, rarity/net/speed gating math, and heavy Robux shop design. Internal names are German; server scripts are NOT in the dump.

## Rights and security
- **Verdict:** RIGHTS: leaked/ripped (study only, never ship); no backdoor found in the 362 visible scripts, but ServerScriptService/server scripts are absent from the rip so server-side safety is unverifiable
- scripts\002_ReplicatedFirst.RE_Bildrate.luau:360: loadstring("return 1") in pcall every 20s; if it works (exploit executor) it reports melden("l") to RE_Statistik. Anti-exploit probe, runs no outside code. Benign.
- scripts\002_ReplicatedFirst.RE_Bildrate.luau:373: Instance.new("StringValue").RobloxLocked = true in pcall; success means exploit context, reports "r". Same anti-cheat telemetry (also scans PlayerGui for cheat-tool window text, reports "w"). Benign but client-reported, easy to bypass.
- scripts\198_ReplicatedStorage.RE_UI_Cheater.luau:93: The word loadstring is only a label string ('Executor (loadstring)') inside demo data of an admin anti-cheat viewer. No call. Benign.
- scripts\010_ReplicatedStorage.RE_TierAnim.luau:49,78,82,173: string.char only builds bone names like TailA / NeckC / HeadC (A-Z loop 65..90). Benign.
- scripts\358_StarterPlayer.StarterPlayerScripts.RE_ReitAngebot.luau:305: Reads _G.RE_ReitAngebotVorschau (ride-offer preview hook). It is never written anywhere in the dump, so dead/dev hook. Benign.
- scripts\193_ReplicatedStorage.RE_UI_Umfrage.luau:587 (+LeaderboardClient:62, AfkWechsel:55, NdT/HS .Eternal:29, HS.Bruch:39, NdT.Szenen.HexeFluch:61): HttpService used only for JSONDecode of replicated attribute strings. No GetAsync/PostAsync/RequestAsync, no webhook URL. Benign.
- scripts\018_ReplicatedStorage.RE_ShopDaten.luau:518 and RE_UI_Shop/Staende/Rebirth/Starter/Offline/Geschenk, RE_HUD, RE_Ansagen, RE_ReitAngebot: MarketplaceService: UserOwnsGamePassAsync (retry loop), GetProductInfo, PromptGamePassPurchase, PromptProductPurchase. Standard shop code. Fulfilment (ProcessReceipt) is on the server and not visible.
- scripts\003_ReplicatedStorage.RE_SchuhDaten.luau:31-35 (and UI_Inventar, UI_Rebirth, UI_Umfrage, UI_Fusion, RadClient, Ansagen): \ddd flags are UTF-8 emoji bytes in icon strings (e.g. \226\154\161). Benign.
- scripts\ (all): Grep found no getfenv/setfenv, require(number), Kick, TeleportService, shared, RequestAsync, InsertService/LoadAsset, webhook or discord URL (only the SaveInstance header/README text). Checked: loadstring, string.char, _G, HttpService, MarketplaceService, require, URLs.
- scripts\362_README.luau: Confirms SaveInstance rip by Volt 1.3.20 on 2 Nov 2026, PlaceVersion 1874; server scripts and ServerStorage are impossible to save, so no server code (DataStore, ProcessReceipt, remote handlers) was available to audit.
- RE_Fang.Wurf client call: scripts\329_...RE_NetzClient.luau:2390: Trusts-client risk (server side unseen): client sends target position, animal id, throw time and its own character Position. Server must re-check distance, net range, cooldown and speed requirement.
- scripts\329_...RE_NetzClient.luau:1997 (ZappelTipp) and RE_TierDaten.zappelZaehlt: Struggle taps are sent with client os.clock() and a touch/gamepad flag; anti-autoclicker is a stddev check (ZAPPEL_STREUUNG 0.005 over 16 taps) in a shared module, and the client can skip it (touch/gamepad flag). Server must use its own clock.
- scripts\240_ReplicatedStorage.RE_HS.Geld.luau:172 and 215_RE_NdT.Bomben.luau:182: Event remotes: client reports collected bill id (Schein) and bomb origin/target/time. If the server trusts these, money/hit spoofing is possible.
- scripts\359_...RE_BlasterClient.luau:363,537: PvP blaster: client sends Schuss(origin,target,time) and Einschlag(impact pos, ...). Server needs cooldown (ABKLING 10s), range (REICHWEITE 150) and raycast checks.
- scripts\ RE_AdminClient.luau + RE_Admin.Befehl RemoteFunction: Admin panel shows only when Player attribute RE_Admin is true (client gate). Commands go through InvokeServer('Befehl'); server must verify user id, not the attribute.

## Slideshows
Folder: `Game Teardowns/Catch an egg/` - Implementation Slideshow.html, Replication Slideshow.html
Implementation:
- Overview and instance stats
- World and map layout
- Core gameplay loop
- Server scripts and module architecture
- Remotes (seen from client)
- Economy numbers (from RE_TierDaten / BaseDaten / Preise)
- UI structure and look values
- VFX, audio, lighting
- Monetization hooks
- Animals, eggs, mutations, animation
- Security findings
- Performance notes
Replication:
- Goal and mechanics to copy (not assets)
- Stage 0 - skeleton (Rojo layout)
- Stage 1 - core loop
- Stage 2 - economy
- Stage 3 - data saving (not in dump; our design)
- Stage 4 - UI build list
- Stage 5 - world build kit
- Stage 6 - VFX and audio recipe
- Stage 7 - monetization and events
- Server-authority checklist (original weak points -> fix)
- Test plan
- What NOT to copy and what is generic

## What it teaches (rules)
1. Gate progression with two orthogonal stats (net power and Speed) so catching a rare animal needs both a purchase and a grind.
2. Send animals as sparse movement segments (from, to, start time, speed, mode) plus a synced clock, and let clients interpolate.
3. Keep every number in shared data modules (rarity, nets, prices, timers) so the UI and the server use the same function.
4. Build the whole UI from one code kit (panel, button, outline text) so a re-skin is a palette change, not a rebuild.
5. Never trust client positions or clocks in a catch/throw remote; the original sends them, so rebuild with server-side checks.
6. Mirror player state as attributes for easy client reads, but save from a session-locked profile on the server.
7. Derive prices with one snapping function (x10 mass, log premium, round to 1/1.2/1.5/2/2.5/3/4/5/6/7.5/8/10) for clean store numbers.

## How to use this in our games
| Option | Gain | Cost |
|---|---|---|
| Rebuild the whole loop as our own pet-catch sim | Proven gating loop (net + speed + hatch + rebirth) with all numbers known; clear 8-stage plan. | Large scope (animals, bases, shop, events); needs lots of own art and animation. |
| Take only the catch minigame (net throw + struggle taps) into another game | Small, self-contained system: flight time, power compare, 3 tap tiers, 7 result states. | Without the speed/economy loop it lacks long-term progression. |
| Take only the UIKit recipe (panels, 3D outline text, palette lerp) | Fast consistent UI across every future game; exact stroke/gradient/tween values listed. | Needs our own icons and a font decision; no gameplay gained. |
| Take the economy and monetization tables as a benchmark only | Real R$ price ladders, potion/luck/skip structure, event cycle times to compare against. | Server logic unseen, so conversion and balance claims are unverified; easy to over-copy. |
| Archive for reference, build nothing from it | Zero rights risk and no build time; keep as a lookup for numbers. | Uses none of the findings; time to the next game is not reduced. |

(Options with tradeoffs; Vanta picks.)

**Back:** [[Game Systems Index]]
