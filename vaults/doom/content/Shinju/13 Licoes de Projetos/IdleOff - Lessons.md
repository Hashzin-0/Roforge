---
tags: [lessons, project]
genre: 2D idle MMO
updated: 2026-11-07
---
# IdleOff - Lessons

## What the game is
A 2D side-view idle MMO in Roblox, drawn entirely as pixel-art sprites (no rigs, no visible 3D models). The player runs a family of characters who fight, gather and craft, actively or while offline. Core loop: kill mobs, get drops and XP, gather ore and logs, craft gear, open the next map, claim offline gains on return.

## What worked

### Architecture and boot
- Exactly one server Script and one LocalScript. Everything else is a ModuleScript with `init()` and `start()`. Boot is two-phase: run Studio self-tests, then `init()` every service, then `start()` every service.
- One shared `Net` module is the only list of remotes. The server creates them at runtime; the client waits for them.
- Game rules live in pure shared modules (`Shared/Inventory`, `Shared/Shop`, `Shared/Anvil`, `Shared/Gather`, `Shared/Idle`, `Shared/Stats`), each with its own `selfTest()`. The server is the authority; the client only displays. The same module answers both "can I?" on the client and "do it" on the server, so UI and server never disagree.
- One `Stats.compute(character)` (level + starting sign + gear + talents) feeds combat, HP/MP and the stats panel. The panel always shows the numbers combat really uses.
- Single kill path: `EnemyService.kill` is the only way an enemy dies. Quests count kills through an `onKill` hook, so dev commands, player attacks and offline gains all credit the same way.
- Content is data. Every item, enemy, map, NPC, quest, shop row, recipe, node and talent is a registry row. `Registry.validate()` runs at Studio start and checks cross-links (NPC to quest to enemy, recipe inputs exist, drop items exist).
- All tunable numbers sit in one `Balance` module with a `selfTest()` (curves monotonic, clamps hold, formatter output). No script embeds constants. A generated CSV preview of the curves was cross-checked against the Studio output.

### Remotes and security
- Adding a remote: add its name to `Net`, register with `Remotes.on(name, rate, burst, handler)`, validate every argument in order type, range, permission, plausibility. The client never sends amounts, damage, rewards or timestamps.
- Token-bucket rate limits per remote, plus a strike log for rejects.
- Every interaction checks reach on the server: portal within 7 studs and on the player's current map; NPC talk within 7 studs and same map; shop within 10; anvil within 8; gather within 4.
- Each slice was tested with junk payloads: `NaN`, `inf`, `1.5`, `-1`, `99`, `nil`, tables, empty and 40-char strings, other maps' ids, and calls from far away. Ten spammed calls should let through only the burst (2 passed, 8 limited; 30 attacks in 0.3 s registered 1).
- Turn-in, claim and upgrade remotes are idempotent: replaying them pays 0.

### Save data
- One key per player in one store, written with `UpdateAsync` only. Session lock `{jobId, at}` goes stale after 150 s.
- A failed load kicks the player. Never fall back to a default profile over live data.
- Autosave every 60 s, staggered by UserId. Save on leave and in `BindToClose` (parallel, 25 s budget).
- `Schema.VERSION` plus `MIGRATIONS[old]`. New fields added without a bump get defaults from a deep-fill on load.
- Character switch saves the outgoing character first, then swaps, with a per-player switching lock.
- Bags are dense lists of `{id, n}` stacks with no holes, so arrays stay DataStore-safe. Keyed slots use string keys (`s1..s4`).
- Studio-only dev command endpoint (a BindableFunction in ServerStorage) with `reset`, `roundTrip`, `migrateTest`, `profile`, `strikes`, `log`, `give`, `kill(n)`, `setLevel`. It does nothing outside Studio. Tests reset the test account after every slice.

### Timestamp idle systems
All timers are stored as `{value, since}` and computed on read, so they run offline with no loop:
- Production: `anvil = {item, since}`, one item every `secs`, at most 50 waiting. Collect keeps partial progress; time past the cap is dropped.
- Teleport charges: start 10, max 25, +1 every 60 minutes. Spending keeps refill progress; refill restarts when full.
- Shop stock: per-account, refills for everyone at the same UTC-aligned moment every 24 h (`period = floor(now / (H*3600))`).
- Offline gains: `elapsed = min(now - lastSave, 12 h)`; `reward = activeRate * idleRate * elapsed`, with idle rate 25% for fighting and 35% for gathering. Active kill time = expected hits x attack cooldown + 2 s walk. Use expected values, floored, no dice. Kills are capped by respawn: `spawnCount * 3600 / respawnSec` per hour. Skip absences under 60 s.
- Gains are saved as a pending claim and paid by CLAIM ALL. Leaving without claiming loses nothing; later absences add on top. Items that do not fit stay pending; place stackables before one-per-cell gear.

### Balance formulas
- XP to next level: `floor(15 * L^1.9 + 10 * L)` (L10 needs 1,291; L50 needs 25,859).
- Enemy stats per map tier k = tier - 1: HP `10 * 1.55^k`, damage `4 * 1.42^k`, XP `5 * 1.48^k`.
- Damage: `hit = (weaponPower + 2 * primaryStat) * (1 + sum of add%) * product of mults`, then `max(1, hit^2 / (hit + def))`. Smooth, never 0, defence fades as hit grows.
- Hit chance: `clamp(0.5 + 0.5 * (acc - eva) / eva, 5%, 100%)`.
- Diminishing returns for runaway stats: `cap * x / (x + k)`. Bonus order: base, additive %, multiplicative, then caps.
- Upgrade cost `floor(base * 1.12^level)`. Big numbers: Luau doubles reach about 1.8e308, so a suffix formatter (K, M, B, T...) is enough without a BigNum library.
- Combat feel target that tested well: 3-5 hits per first mob (about 2.5 s), 0.6 s swing, hold to repeat, damage spread 15%, crit 5% at 1.5x. The first build took 16 swings per kill; halving enemy HP fixed it.

### 2D on Roblox
- Sprites are uploaded sheets shown in ImageLabels or BillboardGuis with `ResampleMode = Pixelated`, stepping frames with `ImageRectOffset`. Frame and cell values in the sprite config are in uploaded pixels, not source pixels.
- Hero: 48x48 frames, auto dark outline, light from top-left; rows idle 4, walk 6, attack 4. Gear and hats are separate layers on the same grid; every layer animates and flips together.
- Enemies: 32 px sheets with idle, hop, hit and die rows. The server moves invisible parts at about 10 Hz; the client eases proxy sprites toward them every frame. Enemies only simulate on maps with players.
- World grid: 7 art px per stud, same as the hero, so hero and map pixels match. Hero size 48/7 studs.
- Maps are generated, never hand-edited: one Python layout table draws the art and writes `layout.json`; a generator turns it into a Luau module; an edit-time MapBuilder places unlit Pixelated SurfaceGui planes plus invisible collision, invisible TrussParts behind drawn ropes, and markers. Each map gets its own world X offset.
- Parallax depths (Z): terrain -1.2, props -0.8, ropes -0.6, mid -30, far -150. Side camera distance 56.
- Camera clamps to the map's art bounds (tagged map with `X0`, `X1`, `YMin` attributes) at the art depth with a 2-stud margin, aspect-aware, so no edge shows.
- Non-climbable cliffs are drawn darker as background with no collision. Every exposed side of a climbable terrace gets a rope. Ropes hug block edges up to the top surface.
- A shared map kit draws pixel-identical props, so uploads dedupe to the same images across maps.

### Image export
Every image goes through one exporter that refuses bad input:
```python
alphas = {v for v, n in enumerate(im.getchannel("A").histogram()) if n}
assert alphas <= {0, 255}, f"{name}: semi-transparent pixels"
assert im.width % cell[0] == 0 and im.height % cell[1] == 0
k = pin[0] if pin else max(1, min(8, 1024 // max(im.size)))
big = im.resize((im.width * k, im.height * k), Image.NEAREST)
assert big.resize(im.size, Image.NEAREST).tobytes() == im.tobytes()  # lossless
```
- Largest whole-number upscale up to 8x, both sides at most 1024. Icon sheets the UI draws at a fixed size are pinned to that scale (16 px icons at x3 = 48 px) and wrap into rows instead of losing scale.
- After upload, verify each image with a real ImageLabel's `IsLoaded`. `ContentProvider:PreloadAsync` on plain id strings reports Failure even for good images.

### UI system
- Design in Figma first from components and tokens at 1280x720, then rebuild 1:1 with a theme module of builder functions (`T.button`, `T.itemCell`, `T.statBar`). When Figma is unavailable, build from tokens and keep a list of owed frames.
- Centred panels live in a 1280x720 DesignRoot with `UIScale = min(vp.X/1280, vp.Y/720)`. Edge-pinned HUD stays full width: size = viewport / scale.
- Pixel font text size: Roblox TextSize = Figma px x 264/154 (measured on one heading at 24).
- Tokens that worked for a cosy wood theme: wood #8B5E3C / #3E2618, parchment #F4E4BC, card #E2CC9E, leaf #6EBE50, alert #C8463C, HUD bg #2E1C12, bar track #24150D, HP #D8443C, MP #4A8CE0, XP #F2C14E. Spacing 4/8/12/16/24, radius 4/6/8, stroke 2/6. Text 24/16/12/10/8.
- Locked features are real buttons (dim icon plus padlock) that print "X is locked for now". No dead buttons.
- One centre panel at a time. Dialogue sits top-centre (bottom covered the characters), typewriter text, E/Enter as primary.
- One hint line at a time (top-left), one-time GOT IT tip boxes saved per account, a collapsible quest tracker top-right.
- Floating numbers in 4 styles: hit white, crit big yellow with "!", miss grey, +EXP gold. Enemy HP bar appears only once hurt.
- Click to equip, buy and sell instead of drag: simpler, and it works on touch.
- Recipes show "?" until the account has held every input. Irreversible choices use CHOOSE then CONFIRM? on the same button.
- Errors tell the player what to do: "Walk up to the rock first", "Reach level 10 first".
- Name containers and cells (`Slots`, `Bag1..16`) so test tools can find them.

### Process
- Small slices: each one built, playtested, screenshotted and approved before the next. Every slice note lists tests run, what was not tested, and what was skipped on purpose.
- Status words with evidence: designed, implemented, Studio-tested, multi-client-tested, release-ready.
- Batch changes into one script, test once, one short report.
- Never invent asset ids; use placeholder keys like `ANIM_SWORD_SWING_01`.
- Onboarding demo: new accounts play a high-level demo character for 10 kills, then a cutscene drops them to level 1. The demo character is session-only (stripped from every save) and its enemies drop nothing, so nothing leaks into the real account.

## What failed and the fix
- Inline `--` comment added mid-line swallowed the rest of a table, so a module failed to load and the server never booted (happened twice). Fix: run every self-test on a fresh Clone in Edit mode before every play. If a module edit breaks boot, check for a comment inserted mid-line.
- Studio edit-session `require()` cached modules, so tools ran stale data. Fix: require a fresh `Clone()`. If an edit-time tool ignores your change, check module caching.
- An MCP bulk `replace_all` edit reported success but changed nothing. Fix: explicit edits, then read the source back. If a tool says "done", check the actual file.
- `i % math.huge` is NaN in Luau, so single-row icon sheets got NaN offsets and every HUD icon vanished. Fix: only wrap when the sheet defines `Cols`; check every sheet's offsets. If sprites go blank after a math change, check for NaN.
- AutomaticSize TextLabel with a UIScale inside a BillboardGui collapsed to 13x0 px. Fix: fixed-size label plus scaled TextSize. If a billboard label is invisible, check AutomaticSize.
- `AlwaysOnTop` billboards did not show in Studio captures. Fix: `AlwaysOnTop = false` with nothing occluding. If a capture misses a billboard, check AlwaysOnTop.
- Workspace BillboardGuis do not take clicks. Fix: parent them to PlayerGui with `Adornee` set. If a world sprite will not click, check its parent.
- World sprites at the same depth drew over the player. Fix: `StudsOffsetWorldSpace` z -1.5 for nodes. If props cover the hero, check lane depth.
- Test clicks missed: captures include a 58 px top bar, billboard buttons report AbsolutePosition 0,0, and path clicks fail when siblings share a name. Fix: click screen GUI by a unique instance path, billboard GUI by coordinates minus the inset. If test clicks miss, check GuiInset and duplicate names.
- Idle claim filled the bag with one-per-cell gear, then threw away 214 stackables. Fix: stackables first, leftovers stay pending. If rewards can exceed bag room, check the fill order and where leftovers go.
- Sprite hidden locally during a cutscene never came back, because the server value never changed and nothing replicated. Fix: restore it locally after the cutscene ends. If client-only state sticks, check that the client resets it itself.
- Map layout traps: a terrace with no way back up, a cave inside a solid ledge, a rope under a floating ledge, an NPC inside a cliff. Fix: extra rope, background-only cliff, ropes on block edges, check layout before placing. If a map is new, walk every route and rope before review.
- Text ran past card boxes. Fix: wrap, taller card, shorter strings. If text fits the sample, check the longest real string.
- A test teleported straight into a map, so the server still had the old map and found no targets. Fix: tests travel through the real portal. If server state looks wrong in a test, check the test used the real path.
- Actions appeared that the test script never sent; a collaborator was using the shared Studio session. Fix: note it, reset, retest. If inputs appear from nowhere in Team Create, check who else is in the session.
- `execute_luau` without script capability cannot read some properties (`Lighting.Technology`). Fix: set them by hand. Keep each call under 60 s and chunk big builds with `task.wait()`.
- Clearing a test profile from the cloud was blocked. Fix: a dev command that replays the fresh-account path. If you cannot reset data, add a dev command for the path you need.

## Build order that worked
1. Tool audit: confirm every tool really connects before planning on it.
2. Research and a feature matrix: every system gets an unlock path and at least 2 links to other systems.
3. Design bible and balance module: rules and tunable numbers before content, so later tuning never touches core scripts.
4. Architecture: bootstrap, schema and migrations, session-locked saves, remote middleware, registry, dev tools. Proved save, migrate and reject before any gameplay.
5. Character creation, then roster and switching (saves outgoing state first).
6. HUD bar with locked buttons, so every later system has a home.
7. Town map, then first combat map with enemy and portals. Kills were proven through the server kill path by dev command before player attacks existed.
8. Combat, then dialogue and quests, then inventory, shop, crafting, gathering. Each reused the previous one: drops needed the bag, the shop sells tools that gathering uses, recipes use gathered items.
9. Stats and talents, then world map and teleport.
10. Idle claim after every activity existed, so offline gains could reuse each system's own rate.
11. Prologue and class choice last, once the systems they show off were real.

## Related
- [[ModuleScripts and Startup Architecture]]
- [[Secure Client-Server Actions]]
- [[Remote Communication Patterns]]
- [[Session Locking and Shutdown Saves]]
- [[Profile Schema Versioning and Migration for Roblox]]
- [[Inventory Data Model and Equip Flow]]
- [[Shops and Purchase Handling]]
- [[Quests, Dailies, and Season Passes]]
- [[Tutorials and Onboarding]]
- [[UI Foundations and Responsive Layout]]
- [[UI Component Kit]]
- [[Number Pop-Ups and Reward Reveals]]
- [[Particle Flipbooks and Sheet Animation]]
- [[Modular Map Kits and Assembly]]
- [[Retention and Ethical Progression Design]]
