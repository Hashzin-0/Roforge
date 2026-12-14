---
tags: [game-systems, reference, breakdown, eggs, pets, mutations, simulator, steal-style, economy, datastore, monetization, security, leaked-study-only]
updated: 2026-11-01
sources:
  - smash eggs for animals updated (1).rbxl (re-read with Lune)
  - project folder: the pack dump folder (_report.txt + scripts/, 780 scripts)
  - Lune probes in a temp folder/b4_models (se1, se2, fm, fm2)
---
# Reference Breakdown - Smash Eggs for Animals Game

A whole game place, read with Lune and by reading its live scripts. It's a hammer-and-eggs collection game: smash eggs in rarity zones, carry the animals home past a zone guardian, place them on your base for income, and climb a speed treadmill to outrun the next guardian. Comments are in French. The configs name the owner and admins.

Every number below comes from the config scripts. File and line references point at `scripts/` in the dump folder.

**Study material only.** This is someone else's full game. Copy methods and numbers, not code, models or ids.

## Rights and security first

### Rights
- It's another developer's game: `EggConfig.OwnerUserIds = {2709850193}` (`109_ReplicatedStorage.EggSystem.EggConfig.luau` line 613), with admin and tag lists of named players.
- It contains third-party assets: `Workspace."Aura Pack Premium By luismakako777"` (1,431 instances), a `Workspace."FUSE MACHINE - SAB"` folder (SAB = Steal a Brainrot), and the Resurface stud variants in MaterialService.

### Security findings
| # | Where | What | Verdict |
|---|---|---|---|
| 1 | `368_ServerStorage.Gui3DBuilderV2.luau` lines 86, 173, 194, 221 | `assert(loadstring(s))`, then `module.Source = s` / `handler.Source = s` | **Studio-only build tool.** Header line 1 says "Outil d'édition (pas utilisé en jeu)" (edit tool, not used in game). It uses loadstring as a **syntax check** before rewriting other scripts' `Source`. Game scripts can't write `Source` at runtime, and the place has **`ServerScriptService.LoadStringEnabled = false`**, so loadstring would fail in a live server anyway. It only works from the Studio command bar or a plugin. It's a ModuleScript in ServerStorage that no live script requires (grep: 0 references). Dead at runtime |
| 2 | `395_ServerStorage.Angels_BeforeTextures.AnimalWiring_BeforeTextures.luau` line 171 | `loadstring(ServerStorage.AngelAdorn.Source)()` | **Studio-only, and broken.** Reading `.Source` is Studio-only, LoadStringEnabled is false, and `ServerStorage.AngelAdorn` no longer exists (only `AngelAdorn_Unused`). It sits in a backup folder. Dead |
| 3 | `206_ServerStorage.Removed_CodesAndLiveUpdate.UpdateServer.luau` lines 136–137 | `InsertService:GetLatestAssetVersionAsync` + `LoadAssetVersion` ("Live Update" admin command) | **Disabled, in ServerStorage.** If re-enabled it loads a model from an asset at runtime, which is a remote-content channel. Delete it |
| 4 | `112_ReplicatedStorage.AdminConfig.luau` lines 8–18; `187_ServerScriptService.StaffAccess.luau` line 6; `170_ServerScriptService.TagConfig_Old.luau` | **Hardcoded admins:** 4 UserIds + 1 username in `AdminIds`/`AdminUsernames`, an `OWNER_ID`, and DEV/Creator tags keyed by **username** that grant StaffAccess | **The real risk.** Anyone reusing this place hands these strangers the admin panel: give coins, eggs and animals, kick, ban (`Bans_v1`), wipe data, global events, private-server teleports. Username checks can also be taken over if a name is released |
| 5 | `109_...EggConfig.luau` line 612–613 | Owner starts with 1B money; `OwnerCooldown = 5` s hatch for the owner (`136_ServerScriptService.PetServer.luau` line 64, 797) | Owner perks baked into economy code. Remove if reused |
| 6 | `156_ServerScriptService.Purchases.luau` lines 15–22 | `ProcessReceipt` calls the handler and returns `PurchaseGranted` with **no PurchaseId record** | Could grant twice if a handler gives items then fails. Most product ids are still 0. See [[Roblox Purchase Receipt and Redeem Code Reward Delivery]] |
| 7 | `_G` in `021_ReaperFilmClient` L16, `040_SamuraiFilmClient` L26, `079_AlienFilmClient` L28, `051_IntroClient` L35, `046_HammerClient` L354, `080_CreatorEffectsClient` L166 | Cross-LocalScript hooks (`_G.SamuraiFilm.play`, `_G.BatHitSound`) | **Client only, harmless.** No server `_G` |
| 8 | `while true` + `spawn` loops (flagged in 30+ scripts) | Autosave every 60 s, leaderboards every 2 min, client animation loops | **Timers, not lag bombs.** The ones checked yield with `task.wait`. Many flagged copies are disabled backups |
| 9 | HttpService (flagged 8×) | Only `JSONEncode`/`JSONDecode` | Clean. No outbound HTTP |
| 10 | Bug: `NightServer` | Referenced by `143_EggZoneServer` line 565 and `EggConfig.MutationsAllowed` (`IsNight` attribute), but no NightServer script is in ServerScriptService | Not security. Night and Huge Egg events never start |

**Verdict:** no backdoor, no remote `require`, no live loadstring. The danger is **config trust**: hardcoded strangers as admins.

## Architecture

| Service | Instances | Parts | Scripts |
|---|---|---|---|
| Workspace | 60,479 | 39,408 | 6 |
| ReplicatedStorage | 29,177 | 14,918 | 31 (configs and shared modules) |
| ServerScriptService | 55 | 0 | 55 (51 Scripts + 4 ModuleScripts) |
| StarterPlayer | 79 | 0 | 77 LocalScripts |
| StarterGui | 540 | 0 | 18 |
| **ServerStorage** | **240,934** | **189,823** | **592** |
| **Total** | **331,288** | | **780** |

- **73% of the place is backups.** ServerStorage holds about 150 folders named `*_Before<Change>` (`Scripts_BeforeHammerTiers`, `EggModels_BeforeNestMesh`, `Void_BeforeArtDirection_1791981123`…). Each edit copied the old version aside. Only 188 of 780 scripts are live.
- `StreamingEnabled = true`, `SignalBehavior = Deferred`.
- **108 RemoteEvents, 4 RemoteFunctions.** Most live in `ReplicatedStorage.<System>/Remotes` folders (EggSystem, HammerSystem, PlantSystem, SpeedSystem, FuseSystem, AdminSystem…).
- **One config module per system** in ReplicatedStorage (EggConfig 66k chars, HammerConfig, SpeedConfig, ShopConfig, FuseConfig, TrailConfig, PlantConfig). Server and client read the same numbers.
- **One `MessagingService` wrapper**, `ServerScriptService.GlobalBus`, so the game has a single subscription for announcements, gifts, admin eggs, events and resets. See [[Cross-Server Messaging]].
- **Server-side builders kept as ModuleScripts** in ServerStorage (`AnimalWiring`, `EggBuilderKit`, `HammerBuilder`, `TreadmillBuilder`, `ZonesBuilder`…), run from the Studio command bar. They generate pets, eggs, hammers and zones from config.
- **Player state lives in attributes** set by the server: `Hammer`, `HammerDamage`, `HammerOut`, `Speed`, `TreadmillLevel`, `Pass_<Key>`, `Up_Carry`, `TutorialDone`, `IsAdmin`.

## The game loop
1. **Spawn** on one of 7 bases (`135_BaseServer`, assigned in join order).
2. **Treadmill on your base** gives Speed every 0.25 s. Speed sets WalkSpeed.
3. **Walk to a rarity zone.** 12 zones in a line, each with 20 eggs on the ground (99% normal, 1% royal). Respawn 5 s after one breaks.
4. **Take out the hammer, hit the egg.** Each hit removes `HammerDamage` HP. At 0 HP the egg cracks for 2 s and pops an animal, rolled from the egg's loot table.
5. **Carry it back** (carry capacity 1 → 3 by upgrade). The **zone guardian** chases you; if it touches you it takes what you carry and puts an egg back. Higher Speed outruns it.
6. **Reach the safe zone / base.** The animal goes to inventory (max 50) or is placed in the garden (5 slots → 10).
7. **Placed animals pay money every second.** Income = base × weight × mutation × level.
8. **Spend money** on better hammers (22 tiers), treadmill levels (11), trails (×2 to ×4,000 speed), garden slots. Feed plants for pet XP. Fuse 3 copies of an animal for a heavier one.
9. **Next zone.** Index rewards pay once per completed rarity.

Side systems: trading machine, gifting, polls, admin and creator panels, sky events (meteor, storm, UFO, candy, blood moon, blizzard, hacker, galaxy, disco) that add stacking mutations, zone bosses with full cutscenes (Samurai, Reaper, Alien films), a boss arena.

## Tuning tables

### Zones, eggs and animals
Animal income steps about ×1.35 inside a rarity (5, 7, 9, 12, 16, 22, 30, 40) and **×10 per rarity**. Egg prices go ×10 per rarity too.

| Rarity | Zone | Animals | Base income /s | Egg price (old shop) | Hatch (s) | Zone egg HP normal / royal | Speed needed |
|---|---|---|---|---|---|---|---|
| Common | Forest | 8 | 5 – 40 | 100 – 800 | 30 | 10 / 20 | 0 |
| Uncommon | Jungle | 8 | 50 – 400 | 1K – 8K | 120 | 120 / 250 | 100 |
| Rare | Aquatic | 8 | 500 – 4K | 10K – 80K | 300 | 1.5K / 3K | 1K |
| Epic | Ice | 8 | 5K – 40K | 100K – 800K | 600 | 18K / 36K | 10K |
| Legendary | Desert | 8 | 50K – 400K | 1M – 8M | 900 | 200K / 400K | 100K |
| Mythic | Lava | 8 | 500K – 4M | 10M – 80M | 1,200 | 2.5M / 5M | 1M |
| Secret | Demon | 8 | 5M – 40M | 100M – 800M | 1,800 | 30M / 60M | 10M |
| Ancient | Dino | 8 | 50M – 400M | 1B – 8B | 2,400 | 350M / 700M | 100M |
| OG | Candy | 6 | 500M – 4B | 10B – 80B | 3,000 | 4B / 8B | 1B |
| Divine | Angel | 8 | 5B – 40B | 100B – 800B | 3,600 | 45B / 90B | 10B |
| Prismatic | Halloween | 7 | 50B – 400B | 1T – 8T | 4,200 | 500B / 1T | 600B |
| Galactic | Galaxy | 7 | 500B – 4T | 10T – 80T | 4,800 | 10T / 20T | 60T |

Exclusive Robux-shop "Angel" pets: 40B to 1.2T income (Fallen Angel Egg). `EggZoneServer` also has a fallback HP list ×10 per zone (5, 50, 500… line 46).

**Zone egg loot** (`EggConfig` line 698+, chances from weakest to best animal):

| Animals in zone | Normal egg | Royal egg |
|---|---|---|
| 6 | 45, 27, 16, 8, 3.2, 0.8 | 24, 22, 20, 17, 11, 6 |
| 7 | 41, 26, 17, 10, 4.2, 1.4, 0.4 | 21, 19, 18, 16, 13, 8.5, 4.5 |
| 8 | 39, 25, 16, 10.5, 6, 2.5, 0.8, 0.2 | 20, 18, 17, 15, 12, 9, 6, 3 |

Then a cap: every animal after the 2 weakest is forced to **0.2%** in all zone eggs (`CAP_AFTER = 2`, `CAP_CHANCE = 0.2`), and the rest is rescaled. That's a steep rarity curve, copied from their Halloween zone.

### Weight, size and mutations
- **Weight bonus roll when an egg is placed:** 0.0003% → +90K–110K kg, 0.012% → +30K–70K, 0.12% → +10K–30K, 0.8% → +2K–10K, 3% → +500–2K (each nerfed from earlier values, noted in comments). Base weight varies up to +30%.
- **Giant zone eggs:** 0.13% at 1.4–2.4× player height, 0.025% at 3.5–6×, 0.007% at 8–15×, 0.0017% at 18–30×, 0.0005% at 50×, 0.0001% at 50× with 1–1.5M kg.
- **Weight → income:** `WeightMult = clamp(1 + log10(kg / 100), 1, 5)`. 100 kg ×1, 1,000 kg ×2, up to ×5.
- **Weight → size:** `1 + min(kg, 900000) / 10000`. Display scale 1.8× for all pets.
- **Growth while incubating:** every 60 s, 10% chance to grow ×1.15.
- **Income formula** (`EggConfig` line 575): `floor(Income × WeightMult × mutation.Mult × (1 + 0.1 × (level − 1)) + 0.5)`. Max level 50, XP to next level `50 × level²`.

**Mutations** (`EggConfig` line 431):

| Mutation | Chance | Income × | Colour | How shown |
|---|---|---|---|---|
| Rainbow | 0.1% | 10 | hue by height | tinted; SA hue cycles on client |
| Diamond | 1% | 5 | `#96ebff` | tinted |
| Gold | 10% | 2 | `#ffd73c` | tinted |
| Like | event only (concert) | 5 | `#ff4682` | |
| Cosmic, Storm, Alien, Candy, Blood, Frozen, Galaxy, Disco | event only | 4 each | `#8ca0ff`, `#78dcff`, `#6eff78`, `#ff82d2`, `#eb3246`, `#a0e1ff`, `#aa78ff`, `#ff6ee1` | **NoTint**: animal keeps its colours, an orbiting effect shows it |
| Hacked | event only (1% per egg) | 5 | `#28ff6e` | NoTint |

- **Event mutations stack** in one string, `"Disco+Galaxy+Blood"`, and **multipliers add** (Disco 4 + Galaxy 4 = ×8). Saves, trades and income all treat it as one name.
- **Tint formula** (`ApplyMutation`, line 463–487): `light = 0.62 + 0.55 × (0.3R + 0.59G + 0.11B)`; `part.Color = mutColor × light`; Neon → Plastic; SA parts get `SA.Color = mutColor:Lerp(white, 0.1)`. Compare the slot palettes in [[Reference Breakdown - Brainrot Models, Mutations and Templates]].
- **Mutation FX LOD** (`067_MutationFxLOD`): the server only sets an attribute. Each client builds effects for models within **110 studs**, removes them past **140**, at most **14** models at once.

### Hammers (`127_...HammerConfig.luau`)
Damage about ×4 per tier, price about ×4.6. Two per rarity.

| # | Hammer | Price | Damage | | # | Hammer | Price | Damage |
|---|---|---|---|---|---|---|---|---|
| 1 | Wooden | 0 | 1 | | 12 | Thunder | 5B | 4M |
| 2 | Obsidian | 1K | 4 | | 13 | Secret | 20B | 15M |
| 3 | Stone | 5K | 15 | | 14 | Shadow | 100B | 60M |
| 4 | Emerald | 20K | 60 | | 15 | Ancient | 500B | 250M |
| 5 | Iron | 100K | 250 | | 16 | Cosmos | 2T | 1B |
| 6 | Sapphire | 500K | 1K | | 17 | Divine | 10T | 4B |
| 7 | Gold | 2M | 4K | | 18 | Holy | 50T | 15B |
| 8 | Inferno | 10M | 15K | | 19 | Prismatic | 200T | 60B |
| 9 | Diamond | 50M | 60K | | 20 | Void | 1Q | 250B |
| 10 | Frost | 200M | 250K | | 21 | Planet | 5Q | 1T |
| 11 | Mythic | 1B | 1M | | 22 | Sun | 20Q | 4T |

Each tier is one model coloured from 4 config colours (`Head`, `Face`, `Band`, `Shaft`) plus an optional `Glow`. `ZoneHammer()` returns 1 for every zone, so no hammer gate; egg HP does the gating.

**Hit validation** (`143_ServerScriptService.EggZoneServer.luau` line 1222–1260): egg must be a Model inside the zone-eggs folder and not hatching; `HammerOut` must be true; **0.35 s cooldown**; flat distance ≤ egg radius + **10** + lag, where lag = `min(horizontal speed × 0.25, 12)`; damage read from the server-set `HammerDamage` attribute × the 2X DAMAGE event. The client only sends "I hit this egg". Bat in the boss arena: 0.5 s cooldown, 15 reach.

### Speed treadmill (`126_...SpeedConfig.luau`)
| Level | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Speed per 0.25 s tick | 1 | 3 | 8 | 22 | 60 | 170 | 475 | 1,350 | 3,750 | 10,750 | 30,000 | 90,000 |
| Cost to reach next | 10K | 1M | 50M | 1B | 100B | 1T | 10T | 100T | 500T | 1Q | 5Q | |

- **WalkSpeed from Speed** (piecewise on log10): 10⁰ → 16, 10³ → 28, 10⁶ → 48, 10⁷ → 62, 10¹⁰ → 165, 10¹³ → 225, 10¹⁶ → 268, 10²⁰ → 300 (max).
- **Guardians use a slower curve:** 10⁰ → 16, 10⁷ → 26, 10¹⁰ → 100, 10¹⁶ → 200, 10²⁰ → 300. So past a zone's speed requirement the player pulls away.
- Guardian: wander 20, chase 20, max chase 15 s, windup 0.35 s, leash 30 studs from the zone, hit radius 9 (÷1.5), ignores dragons above 14 studs.
- **Trails** multiply treadmill gain: White ×2 (2.5K), Blue ×4 (35K), Green ×8 (500K), Purple ×16 (7.5M), Red ×40 (100M), Golden ×100 (1.5B), Rainbow ×250 (20B), Galaxy ×600 (300B), Zebra ×1,500 (4T), Laser ×4,000 (60T). Each also has a Robux price 3–560.

### Garden, index, fuse, hatch
- Garden: 5 placed at start, +1 per upgrade for 1K, 10K, 100K, 1M, 10M (max 10). Max 10 eggs placed, 50 eggs total, 50 animals. Start money 500.
- Index reward (once per rarity complete): Common 10K, then ×10 per rarity to Galactic 1Q.
- **Fuse Machine** (`114_...FuseConfig.luau`): 3 copies of the **same** animal. Result weight = **sum** of the 3; keeps the best mutation and trait. **30% bad luck**: comes out normal (base weight, no mutation, trait or level). The fused egg hatches 1 h after placing. Prompt at 14 studs, window closes at 32.
- Hatch animation on a placed egg: wobble 3 s, pop 0.4 s, spin up 2 s (one 360° turn), shrink into pocket 1 s = 6.4 s. Zone eggs crack 2 s.
- Carry upgrade: base 1, +1 per level, max 3, costs 500K and 50M, or 80 Robux.

## Data
- **Main store `PlayerData_v3`**, key `u_<UserId>` (`136_ServerScriptService.PetServer.luau` line 27–42). The `_v3` bump wiped everyone; v2 is kept.
- **Autosave every 60 s**, save on leave and in `BindToClose` (waits up to 27 s). Each save tries **3 times** with 1.5 s / 3 s backoff.
- `UpdateAsync` is used **as an overwrite** (`function() return saved end`). It doesn't merge or check versions.
- **NaN/inf cleaner** before every write (line 1341–1353; `save` is line 1354): NaN → 0, ±inf → ±1e300. One bad number would otherwise fail the whole save.
- **Soft server-hop guard:** `MemoryStore SortedMap "SavingPlayers_v1"`, a 30 s "being saved" marker set on leave. Not a real session lock. See [[MemoryStore for Matchmaking and Temporary State]].
- Other stores: `PlantData_v3`, `PlayerSettings_v1`, `Tutorial_v2`, `FuseEggSkip_v1`, `FuseGlobal_v1`, `FeaturedPassGrants_v1`, `GiftPending_v1`, `AdminGifts_v1`, `AdminPasses_v1`, `AdminAccess_v1`, `Bans_v1`, `GlobalReset_v1`, `Countdown_v1`, `SpeedEvent_v1`, `DamageEvent_v1`, `GalacticUpdate_v1`, `PrivateServers_v1`; ordered `IncomeTop_v2`, `SpeedTop_v3` (top 99, every 2 min, admins hidden); `MemoryStore ActiveServers_v1`.
- Admin gifts use `UpdateAsync` read-and-clear, so a gift is never given twice and arrives offline.

## Monetization (`108_...ShopConfig.luau`)
| Item | Type | Robux | Effect | Live? |
|---|---|---|---|---|
| VIP | Gamepass | 160 | Name tag + **2× cash** | yes |
| Double Speed / x4 / x8 Speed | Gamepass | **3 / 8 / 12** | Treadmill gain ×2 / ×4 / ×8; only the best owned counts | yes |
| 2x Mutation Luck, 2x Weight Luck, 2x Hatch Speed, 2x Pet XP | Gamepass | 200, 250, 150, 100 | as named | Id 0 ("Soon") |
| Fallen Angel Egg ×1 / ×3 / ×10 / ×50 | Gamepass (one-time each) | 80 / 200 / 640 / 2,800 | Eggs of 6 Exclusive Angel pets; offer ended 2026-10-26 | yes |
| Gifts of all of the above | Developer products | same | Gift to another player | all 0 |
| Treadmill level | Developer product | 400 | +1 level | 0 |
| Carry upgrade, trails | Robux buttons | 80; 3–560 | | |

- **One `ProcessReceipt` for the whole game** (`Purchases.register(productId, handler)`), the correct shape. Missing piece: a PurchaseId record (finding 6).
- Gamepass ownership is checked server-side and stored as `Pass_<Key>` attributes.

## Performance notes
- 331k instances, but 241k are ServerStorage backups. They cost file size, Studio load and server memory, not client render (ServerStorage doesn't replicate).
- Workspace has 39,408 parts, `ZoneDecor` alone 29,273 instances. StreamingEnabled is on.
- Effects are client-built and distance-limited (mutation FX LOD above; `AntiLagClient`, `ClientPerformance`).
- The Fuse Machines are studded Part builds: `Fuse Machine 2` is 257 Parts all `Plastic + Studs`, with **674 Textures** of `6372755229` at StudsPerTile 8 and Transparency 0.45–0.75, **tinted to 0.70× the part colour** (`#ff55dc` part → `#b33c9a` texture, `#aa5aff` → `#773fb3`, `#ebaf32` → `#a57b23`). The first `Fuse Machine` is 106 Parts `Plastic + Inlet` with the same texture at T 0.5. MaterialService holds `Studs` (10509831729) and `Inlet` (10509827175).

## What this teaches
1. **×10 per tier everywhere.** Income, egg price, egg HP, zone speed and index reward all step ×10 per rarity. Hammers step ×4 damage for ×4.6 price, two per rarity.
2. **Speed is a chase stat, not just movement.** Two WalkSpeed curves (player vs guardian) make "enough speed for this zone" a real gate.
3. **Weight is a second, log-scaled multiplier** (×1 to ×5) with rare jackpot rolls, and it also drives model size. Cheap excitement from one number.
4. **Stacking event mutations as one `+` string with summed multipliers** keeps saves and trades simple.
5. **Server owns damage and range**; the client only names the target. Lag allowance scales with player speed.
6. **One config module per system**, read by both sides.
7. **Builders as Studio ModuleScripts** generate content from config; loadstring is only a syntax check there.
8. **Don't back up by copying into ServerStorage.** It made the place 3.7× bigger. Use version control.
9. **Hardcoded admin lists are the first thing to strip** from any downloaded game.

## How to use this in our games
- **Egg/pet loop numbers:** the zone table, loot tables with the 0.2% cap, weight tiers, and the income formula are a full starting economy. Vanta picks whether to copy the ×10 steps or use a gentler curve. See [[Pets, Eggs, and Collection Indexes]] and [[Currency and Virtual Economy]].
- **Mutation options:** one-tint formula (this game) vs slot palettes (brainrot pack). Tradeoff: the formula needs no per-part setup; slot palettes look hand-made.
- **Hit validation template:** class + folder check, cooldown 0.35 s, reach 10 + speed lag cap 12, damage from a server attribute. See [[Server-Validated Client-Proposed Hitscan Rays]] for the same idea in FPS.
- **Saves:** keep their NaN cleaner, 3-try backoff and BindToClose wait. Add a real session lock and receipt records ([[Roblox Purchase Receipt and Redeem Code Reward Delivery]]).
- **Fuse Machine look:** Studs parts plus a Texture overlay at StudsPerTile 8, T ≈ 0.55, colour 0.7× the part. Pairs with the solar panel recipe in [[Reference Breakdown - Studded Packs, Map Packs and Props]].
- **Never import this place as a base.** Strip admins, owner perks, the disabled LoadAsset updater and the ServerStorage backups first, or rebuild.

## See also
- [[Reference Breakdown - Brainrot Models, Mutations and Templates]]
- [[Steal-Style Games]], [[Shops and Purchase Handling]], [[Reference Breakdown - Social, Admin, Tag and Chat Systems]], [[Server-Side Cheat Detection Signals]], [[Leaderboards and Ordered Data Stores]]

**Back:** [[Game Systems Index]]
