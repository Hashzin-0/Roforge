---
tags: [ui, reference, breakdown, simulator, store, spinwheel, daily, security]
updated: 2026-11-01
sources: [Best GUI Pack! - TU VIP (1) (2).rbxm (Vanta's Downloads), dumped with packdump.luau plus a Lune GUI-tree probe, never run]
---
# Reference Breakdown - Stud GUI Pack (10K Robux GUI Pack)

A full simulator UI kit called "10K Robux GUI PACK", folder `StudPack`. It has 21 screens: store, spin wheel, daily, codes, quests, upgrade tree, crates, playtime gifts, hotbar and backpack, notifications, cash counter, admin panel, group rewards, settings, bike shop, deliveries and a few banners. It comes from a bike game. All of it is client code plus configs. Values below were read with Lune from the file. Nothing was run in Studio.

Read a pro dev UI Breakdown - How the Simulator UI Is Built first. This pack is close to a pro dev's style, and the comparison table below shows where it differs.

## Rights and security (read first)

### Where it came from
- **It is a leak.** "TU VIP" means Tofi Uncopylocked VIP. The scripts are decompiler output: names like `u1`, `v2`, `-- Line: 24` and `-- upvalues:` comments. That points to an executor dump of a live game's client, not a source release.
- A disabled Script `ReplicatedStorage.some info :(` holds only `-- cr: karmaspack` (`039_...some_info___.luau` line 1).
- The codes panel says "Follow @ProjectSupreme…" (codes `body.follow` label). That is a real group's branding.
- `config.store` holds real dev product and pass ids from the original game, for example starter `product = 3716936527` (`030_...config.store.luau` line 24) and VIP `pass = 2006439832` (line 43).
- Others' assets: 945 image references (one stud tile, one gloss image and one burst image used hundreds of times), 82 Sounds and 638 MeshParts (bike models inside ViewportFrames).
- **Rule:** study only. Never import this .rbxm into a game, never reuse its images, sounds, meshes or ids, and never publish any of it. Rebuild from the values with our own art.

### Trust findings

| Question | Answer | Where |
|---|---|---|
| Any server code? | **No.** 65 scripts: 1 LocalScript (`client`), 63 ModuleScripts, 1 disabled Script that is only a comment. There are 27 remotes (15 RemoteFunction, 12 RemoteEvent) and no handler for any of them. Client strings like "The admin server isn't running." show the server was sold or kept apart. | `040_...client.luau`, `041_...admin.luau` line 223 |
| Does the client pick rewards or amounts? | **No.** The client sends only keys and ids. The server returns `{ok, message, reward, index}`. Cash is read from a `cash` attribute on the player, which only the server can set for everyone. | see the remote table below |
| Spin wheel | The client calls `spin()` with no arguments. It lands on `result.index` from the server. | `049_...spinwheel.luau` lines 505, 526 |
| Codes | Sends the typed text only. | `043_...codes.luau` line 153 |
| Daily | `claim()` with no arguments. The timer uses `workspace:GetServerTimeNow()` against a `dailylast` attribute. | `044_...daily.luau` lines 167-180, 405 |
| Crates | Sends `(crateId, count)`. | `058_...crates.luau` line 668 |
| Store | Sends `key`, or `(key, giftUserId)` for gifts. No `MarketplaceService` call on the client; the server must prompt. | `050_...store.luau` lines 545, 643 |
| Client-side gates | Only UX: `spins < 1` (049 line 466), `wallet.get() < cost` (051 line 108, 058 line 616), "already owned" from `starterowned`/`pass*` attributes (050 line 511), `paidCratesAllowed` (058 line 592), admin button only if attribute `admin == true` (041 line 1033). An exploiter can skip all of these and fire the remotes directly. **The server must re-check every one.** | as listed |
| Secrets the client can read | `config.codes` (RELEASE 500, STUDDED 1000) and `config.admin` sit in **ReplicatedStorage**, so every client gets the full code list and the admin id. No client script even requires `config.codes`. | `024_...config.codes.luau` lines 4, 8; `022_...config.admin.luau` line 4 |
| Hard-coded admin UserId | `only = 272629211`. Probably the original owner. | `022_...config.admin.luau` line 4 |
| External requires (asset ids) | None. | grep of all 65 files |
| HTTP, loadstring, getfenv, webhooks | None. | grep of all 65 files |
| Obfuscation | None beyond decompiler naming. | - |
| Name-based requires (minor) | `studui.topbar()` requires the first ModuleScript named `Icon` with a `VERSION` child anywhere in ReplicatedStorage (064 line 866). `confetti.party()` requires `ReplicatedStorage.Modules.Confetti` and `CameraShake` if they exist (063 lines 175, 181). Not malicious, but any module with those names will run. | as listed |
| MarketplaceService | Only TopbarPlus v3.4.0 `VERSION` calling `GetProductInfo(117501901079852)`. It is the normal version check, but it retries every 1 s forever if the call fails. | `003_...VERSION.luau` lines 20-27 |
| Admin powers | `admin.command` RF takes `announce, ban, unban, kick, give, grant, bring, goto, disguise, undisguise, fun, pollstart, pollend`. `admin.broadcast` lets the server fling or ragdoll the local player. The server must check the UserId on every call. | `041_...admin.luau` lines 229, 1541-1580 |

### Remote contract (what a server would have to answer)

| Remote | Client sends | Client expects |
|---|---|---|
| `spinwheel.spin` RF | nothing | `{ok, index, reward, message}` |
| `spinwheel.fast` RE | bool (fast-spin toggle) | - |
| `daily.claim` RF | nothing | `{ok, message, …}` |
| `codes.redeem` RF | code text | `{ok, message, reward}` |
| `store.buy` RF | key, or key + gift UserId | `{ok, reward, message}` |
| `store.granted` RE | (server to client) reward | triggers the celebration |
| `crates.open` RF | crate id, count | results with `wrap` and `duplicate` |
| `upgradetree.buy` RF | node id | `{ok, …}` |
| `quests.claim` RF / `quests.get` RF / `quests.sync` RE | quest id / - / state | quest state |
| `playtime.claim` RF | gift index | `{ok, …}` |
| `bikeshop.buy`, `bikepaint.choose` RF | bike id; slot id + colour id (or `"wrap", id`) | `{ok, …}` |
| `delivery.start/offers` RF, `cancel/event` RE | offer id | offers list |
| `settings.save` RE | key, value (debounced 0.6 s) | - |
| `grouprewards.claim` RF | nothing | `{ok, …}` |
| `funnels.step` RE | `("Shop", 1)` analytics | - |
| `notifications.notify`, `guide.event`, `admin.broadcast` RE | server to client | - |

**The lesson:** the client shape is right (ids in, results out). The pack is unsafe only because the half that matters, the server, is missing. Whoever buys or leaks it and writes a quick server tends to trust the client gates. Codes and admin ids must live in ServerStorage.

## The core recipe: the "brick" button
Every button, header, tab and card uses this one stack. Corner radius could not be read (Lune cannot read `CornerRadius`; all 1,297 UICorners came back unreadable). Check radii in Studio before copying them.

```
Frame <holder>  (Size in px, transparent; attributes like product="cash1")
└ TextButton button   Size 1,1  AnchorPoint .5,.5  Text=""  BackgroundTransparency 1  @grow=1.05–1.12
  ├ UIScale hover                 ← studui animates this
  ├ Frame side   Size 1,1   dark "side" colour   UIStroke 4 black, Border   UICorner
  └ Frame top    Size {1,0|1,-8}  white  ZIndex 2   UICorner          (-6 on 62 px buttons, -10 on headers)
    ├ UIGradient face, Rotation 90, 2 stops
    ├ ImageLabel studs   Tile, ImageTransparency 0.5, @rows=4 @fine=true   (TileSize set by code)
    ├ Frame shine        white, UIGradient Transparency [0:1 .34:1 .45:.72 .5:.18 .55:.72 .66:1 1:1] Rot 20 Offset (1,0)
    ├ Frame inline       Size {1,-6|1,-6} at (3,3), UIStroke 3 "inline" colour, Border, ZIndex 3
    ├ ImageLabel gloss   Crop, transparency 0 ; ImageLabel gleam  same image, 0.35
    ├ ImageLabel icon    ZIndex 4
    ├ TextLabel label    Montserrat Heavy, white, UIStroke 3 black (Contextual), ZIndex 4-5
    └ TextLabel shadow   same text 2-5 px lower, #10121c text and stroke, ZIndex 3-4, ObjectValue "source" → label
```

- The 8 px of `side` showing under `top` is the 3D lip. The black 4 px stroke goes on `side`, not on the face.
- The shadow label copies the real label's Text, Visible and TextTransparency through the `source` ObjectValue (studui `follow`).
- Shadow offsets used: +2 px (81 labels), +3 (71), +4 (18), +5 on 50 px titles, +6 rarely.

### The 8 "looks" (face gradient top → bottom, side, inline)

| Look | Face top | Face bottom | Side | Inline |
|---|---|---|---|---|
| Red | `#f04b37` | `#b4000a` | `#6d0000` | `#e99999` |
| Blue | `#0096ff` | `#0032d7` | `#00238c` | `#99b3ff` |
| Green | `#78dc32` | `#009128` | `#005b18` | `#99dbaa` |
| Gold | `#ffdc28` | `#e49600` | `#aa6400` | `#f6e499` |
| Purple | `#b94beb` | `#6e00b4` | `#46006b` | `#cc99e7` |
| Orange | `#ffc33c` | `#f0730f` | `#aa4600` | `#ffe6aa` |
| Pink | `#ff82f5` | `#e128d7` | `#8c238a` | `#ffb3fd` |
| Teal | `#78faeb` | `#00afb4` | `#00645f` | `#befff5` |
| Grey (poor / locked / off) | `#707482` | `#3e424e` | `#1e2028` | `#a0a4b2` |
| Done | `#eceff6` | `#a0a6b6` | `#565a68` | `#f5f7fc` |
| Codes header | `#78d7ff` | `#1687eb` | `#0a5aa5` | - |
| Redeem | `#96f046` | `#14af37` | `#007020` | - |
| Robux button | `#5ad7ff` | `#146edc` | - | - |
| Store header | `#cd1c24` | `#70000e` | `#3c0008` | `#e99999` |

Rule: inline is roughly the face colour blended 60% to white; side is roughly the bottom colour at half value. **State colours are stored as attributes on the holder** (`readyface`, `readyside`, `readyinline`, `poorface`, `maxface`, `lockedface`, `doneface`, `onface`, `offface`…). Code swaps the three values; it never rebuilds the button.

### Text recipe

| Use | Font | Size | Stroke |
|---|---|---|---|
| Panel title | Montserrat Heavy | 50 | 5 black |
| Close "X" | Heavy | 40 | 4 |
| Button label | Heavy, TextScaled | max 24-28 (UITextSizeConstraint) | 3 |
| Card title ("Day 1") | Heavy | 28 (34 on the big card) | 3.5 |
| Featured title | Heavy | 46, gold text gradient `#fff6be / #ffcd3c@.5 / #eb8c0a` | 4.5 |
| Body / desc | Heavy | 24 | 2.5 |
| Small row text | Heavy | 17-22 | 2.5 |
| Muted text | Heavy | 18-20, `#bec6de` or `#c4cae0` | 2.5 |

Font count: Montserrat Heavy 730, Montserrat Bold 34, GothamSSm Bold 2. Strokes: 771 Contextual (text), 540 Border, 20 Border+Miter (text boxes). All FixedSize (pixels). Thickness 3 is used 739 times, 4 is used 336 times.

### Shared surfaces

| Part | Value |
|---|---|
| Big panel body | `#222642` at 0.32 transparency, inline 3 px `#374169`, studs rows 14 at 0.93 |
| Small panel body (codes, quests, upgrade) | `#5c6070` at 0.45, stroke 4 black |
| List row | `#30323e`, 84 tall, stroke 4 |
| Bar track | `#1a1c26`, stroke 3 |
| Claimed overlay | `#080614` at 0.5 plus a check image |
| Locked label | gradient `#f6f8fc → #9ea4b4` (disabled until locked) |
| Scroll bar | 8 px (10 in store), `#ffcd32`, AutomaticCanvasSize Y (store uses a fixed 1618) |
| Header | 100 tall (96 on small panels), centred on y 50; studs with `drift=0.2` (scrolls sideways) |
| Rainbow "chase" border | 5 px strips around header and body; UIGradient `@rainbow=1, speed=-0.2`; each strip's `phase` continues where the last ended and `spread` matches its share of the perimeter, so one rainbow runs round the panel |
| Alert badge | 40x40; shadow frame black 0.55 at (-4,1) +8 px; dot gradient `#ff6858 → #d20022`, stroke 3.5; ring inset 8 with 2 px `#ffb2aa`; glint 0.3x0.17 white 0.3, rotation -28; "!" Heavy 30, rotation 8, stroke 2.8 `#60000e`; UIScale `@throb=0.16` |

## Screen recipes

| Screen | Panel px | `fit` scale | Structure and key values |
|---|---|---|---|
| Store | 1000x660 | 1 | Tabs 298x64, list pad 12. Scroll 920x452. Featured card 894x300 red, studs rows 10, inline inset 4 (Size -8). Burst image 340 `#ffd650` at 0.25 behind a 320x300 icon. ViewportFrame bike with a `camera` CFrame attribute and `fov=30`. Buy 220x56 gold, gift 56x56 pink. "NEW!" tag rotated 8, rainbow gradient `#ff9bfa → #eb32dc`, stroke `#280c46`. Section title Heavy 36 with gold 120x10 bars either side. |
| Spin wheel | 620x712 | 0.92 | No header. Timer "FREE SPIN IN:" Heavy 38 + clock 40 gold gradient, both stroke 4.5. Wheel 500x500 at y 348. Hub 0.2 size, gold, stroke 5. Pointer 72. Slice icon 0.168 at y 0.214, percent label at y 0.338. Spin button green, buy-spin buttons blue. |
| Daily | 1232x628 | 1 | Cards 220x242, gap 12 (x 0/232/464/696, y 0/254), blue look, stroke 4. Day 7 card 232x496 at x 928, purple with `@rainbow=0.95, spread=0.8`, Rotation 60, burst 330 at 0.35. Icon 92, claim 196x46 green. A 452x242 "next" box, black at 0.55. |
| Playtime | 1232x628 | 1 | Same card grid as daily. Labels are times ("2 min"). |
| Codes | 600x460 | 1.3 | Body 556x374. TextBox 516x78 `#30323e` at 0.35, stroke 4 Border+Miter plus 3.5 text outline, Heavy 36. Redeem 516x84 green, label 44. Status 28. |
| Quests | 640x658 | 1.15 | Purple header 96. Rows 84 with list pad 10. Title 24. Bar 214x26, fill `#6edcff → #0f82e1` while going, `#96f046 → #14af37` when done. Reward "+900" 22 `#ffe046`. Claim 136x62 with ready/locked/done looks. Footer "New quests in 3:59:59" and streak line, 20. |
| Upgrade tree | 640x678 | 1.15 | Green header. Tabs 276x46 on/off. Rows 84: icon 58, title 28, desc 18. Level pips 14x26, off `#1a1c26`, on `#8ceb3c`, pad 4. Buy 136x62 poor/ready/max looks. Paint grid cells 86x42, pad 9x8. |
| Crates | 800x628 | 1 | Three cards 232x496, gradient Rotation 60 in the crate's face colours, stroke 4 in its side colour. Icon 168. Open and Robux buttons 102x50, plus x3 versions. |
| Hotbar | 960x170 holder at bottom, y -16 | - | Bar 96 tall, UIListLayout horizontal pad 12, centred at the bottom. Slot 88x96, blue look; key number Heavy 24 at (6,2); icon 62. Selected slot turns gold and lifts 12 px (`@lift=12`). Backpack grid cells 88x96, pad 12x18. |
| Notifications | list 860x420 at (0.5, 0.2) | clamp | Rows 62, list pad 6. A black stripe with Transparency `[0:1 .22:.25 .78:.25 1:1]` (fades at both ends). Label Heavy 40, stroke 3, gradient by type: success `#8cff50 → #1eaf28`, error `#ff6969 → #be0f19`, info `#6edcff → #0f82e1`. |
| Cash counter | 420x84 at (24, bottom -22), anchor (0,1) | touch 0.5 | Icon 84. Amount Heavy 58, gradient `#a1ff3d → #149e29`, stroke 4, shadow +5. Gold "+" 62x62, grow 1.12. Gain popup 36 `#a1ff3d → #149e29`, spend `#d84d4d → #a00000`. Boost line 26 `#ffe85a → #ffa014`. |
| HUD side buttons | 228x430 at (24, 0.5) | touch 0.8 | Square 108x108 (grow 1.1): Store red, Codes blue. Wide 228x70: Upgrade green, Quests purple. Label at the bottom, TextScaled max 24. |

## Motion recipes (from the controllers)

### studui button feel (`064_...studui.luau` lines 17-23, 184-226)

| Event | Target | Value | Tween |
|---|---|---|---|
| Hover | `hover` UIScale | `@grow` or 1.08 | Back Out 0.2 s |
| Leave | `hover` | 1 | Quad Out 0.16 s |
| Press | `hover` | (hover scale) × 0.93 | Quad Out 0.07 s |
| Release | `hover` | back to the hover scale | Back Out 0.2 s |
| Click flash | white overlay on `top` | transparency 0.2 → 1 | Quad Out 0.3 s |
| Error shake | Rotation | -9, 8, -6, 4, -2, 0 | Sine Out 0.045 s each |
| Hover sound | - | throttled to one per 0.04 s, pitch ±5% random | - |
| Global release | any MouseButton1 or touch end releases every pressed button | - | - |

### Ambient loops (studui `stepShines` / `stepMotion`)

| Effect | Trigger | Formula |
|---|---|---|
| Shine sweep | a Frame named `shine` | every 3.4 s (random phase) the gradient Offset sweeps -1 → 1 in 0.8 s with smoothstep |
| Rainbow | UIGradient `@rainbow=v` | 6-stop HSV spectrum, saturation 0.85, value v, `@speed` 0.25, `@spread` 0.6, `@phase` |
| Throb | UIScale `@throb=a` | scale = 1 + a·max(0, sin 5t); parent Rotation = sin(10t)·that·9° |
| Drift | ImageLabel `@drift=s` | made 3x wide; the tile scrolls sideways at s tiles per second |
| Stud size | ImageLabel `studs` + `@rows` | TileSize = (4/cols, 4/rows), cols = round(W / (H/rows)). The texture holds 4x4 studs, so studs stay square. |

### Window open and close: `jelly` (lines 674-780)
- **Open, 0.36 s:** scale = 1 − e^(−17t)·cos(19t). Panel Rotation = e^(−10t)·sin(24t)·1.6°. Header `wiggle` UIScale = 1 + e^(−12t)·sin(26t − 1.2)·0.035.
- **Close, 0.17 s:** up to 1.045 in the first 30% (sine), then 1.045·(1 − x²) to 0. Rotation sin(πx)·−1.2°.
- Rotation is switched off if any descendant clips (`ClipsDescendants`), because rotated clipping looks wrong.
- **Backdrop:** Blur 14 and ColorCorrection Brightness −0.12, Quad Out 0.25 s. Skipped for codes, upgrade tree and hatch.
- **One menu at a time:** `studui.claim(name, open)` writes a PlayerGui attribute `openmenu`. Every other menu listens and closes itself.

### Spin wheel (`049` lines 40-140, 521-560)
- Duration 4.6 s (1.1 s with fast spin). 5 extra turns (2 when fast). Ease-out quart: 1 − (1 − t)⁴.
- Aims +5° past the target, then settles back with Quad InOut 0.35 s.
- Lands at a random point within ±32% of the slice width, so it never stops dead centre.
- `wallet.hold()` freezes the cash counter until the wheel lands, so the reward isn't spoiled.
- **The face is drawn with frames:** a `#18161e` circle, then a CanvasGroup at 0.965 filled with 0.012-wide "rays" every 0.5°. Rays within 2.6° of a slice edge use the colour at value ×0.82. Separators are 0.013 wide.

### Crate reel (`058` lines 279-380)
- 46 tiles; the winner is tile 42. Tile 130 px (one crate) or 76 px (multi; reels 92 tall, 98 apart). Gap 10.
- Time 4.2 s, plus 0.7 s per extra reel. Ease-out quart. Stops within ±30% of a tile, then snaps to centre.
- A tick sound plays per tile, pitch rising 1.0 → 1.4 as it slows.

### Cash counter (`042` lines 116-300)
- Count-up 0.45 s, ease-out cubic. Counter pop 1.1 on gain, 0.94 on spend, back to 1 with Back Out 0.3 s.
- **Flying bills:** count = clamp(floor(log10 n) + 3, 3, 10). Size 52 px × fit. They start at the last click (if within 1.5 s) or screen centre. They burst out 44-110 px, then curve to the cash icon over 0.6 s (quadratic bezier with smoothstep), spin ±220°/s, shrink to 55% in the last 40%, and start 0.045 s apart. Each landing pops the counter again.
- Popup text rises 46 px over 1.1 s (ease-out cubic) and fades over the last 40%.

### Notifications (`047`)
- **In:** stripe width 0 → full, Back Out 0.32 s. Label pop 0.3 → 1, Back Out 0.3 s.
- **Repeat:** the same text adds "(x2)", pops 1.15 → 1 (Back Out 0.25 s) and resets the 4 s timer.
- **Out:** stripe → 0 and text fade, Quad In 0.22 s. Then row height → 0, Quad Out 0.18 s.
- At most 5 rows.

### Other timings
- Hotbar select: lift 12 px with Back Out 0.22 s; drop with Quad Out 0.14 s. Drag starts after 10 px or a 0.3 s hold.
- Quests, upgrade and codes panels use Back Out 0.3 s and Quad Out 0.25 s for small pops.

## Confetti module (`063_...confetti.luau`)

| Value | Recipe |
|---|---|
| Colours | `#ff3c5a #ffcd00 #3cdcff #78ff46 #c85aff #ff8c00 #ffffff`; every 4th piece takes the reward colour if one is given |
| Pieces | 90 per `rain()`, cap 360. Size 12x20 × fit × 0.7-1.3. Black UIStroke max(1, 2×fit) |
| Spawn | random x, above the screen up to 420 px × fit |
| Physics | velocity x ±70, y 120-320 (× fit); gravity 900 × scale; drag e^(−1.5·dt) on both axes |
| Flutter | sway sin(age·(2-5) + phase)·26 px; width × (|cos(age·(4-10))|·0.75 + 0.25) fakes the flip; spin ±360°/s |
| Life | 5 s or below the screen |
| `burst(pos, size)` | a ring image grows to 1.9x (ease-out cubic) and fades over 0.45 s, plus a rain |
| Loop | one RenderStepped, disconnected when empty |

## studui: what it standardises
`studui` is the shared kit. Every controller calls `sounds`, `dress`, then wires buttons.

| Function | Job |
|---|---|
| `sounds(folder)` / `play(name, pitch)` | puts every Sound in an `sfx` SoundGroup; hover throttle and random pitch |
| `fit()` | clamp(viewport height / 1080, 0.55, 1.35) |
| `dress(screen)` | wires everything by **name and attribute**: UIScale `fit` (with `@scale`), `studs` tiles, `shine` frames, `shadow` labels, `@drift`, `@rainbow`, `@throb`, and touch placement |
| Touch placement | `@touchposition`, `@touchanchor`, `@touchscale`, `@touchoffset`, `@touchside`, `@touchtop`, `@touchpanel`. A `touchpanel` keeps clear of 24 + 228×fit×0.8 px on the left (the side buttons) and 24 + 150×fit×0.8 on the right, 58 px at the top. Phones are "touch and no mouse" |
| `button(btn, sound)` | hover, press, flash, sound |
| `shake(gui)`, `shine(gui)` | error shake; shine sweep |
| `jelly(pop, open, done)` | the spring open/close |
| `menu`, `claim`, `current` | one open menu plus the blur backdrop |
| `topbar()` | TopbarPlus v3.4.0 (admin, settings icons) |

## Systems and what a designer would tune

| Config | Shape | Real numbers |
|---|---|---|
| `cash` | name, attribute, suffixes, boosts list | Boosts: `cashmultiplier` (attribute value), double-cash pass ×2, VIP ×1.5, `cashboost` ×2 timed, `eventcash` ×2 timed. If all multiply, that is ×12 before `cashmultiplier`. Suffixes k, M, B, T, Qa, Qi |
| `codes` | `CODE = {coins, message, expires?}` | RELEASE 500, STUDDED 1000, EXPIRED 100 (expired 1700000000) |
| `daily` | 7 rewards, `cooldownHours` 24, `resetHours` 48 | 1k cash; 1 spin; 2.5k; 2 spins + 3 stars; common crate; 10k + 15 min 2x cash; rare crate. Day = streak mod 7 + 1, so it loops. Miss 48 h and the streak resets |
| `spinwheel` | rewards with `weight`, `lucky`, `jackpot`, colour | Free spin every 30 min (first after 10). Weights: 250 cash 25, 500 cash 22, 1k 16, +1 spin 12, 2.5k 10, 2x cash 8, 2 stars 6, 25k 1, common crate 0.01 (total 100.01, so weight ≈ %). Luck: "lucky" weights ×2 with the pass and ×2 more with the boost. With both, 25k goes from 1.0% to 2.3% |
| `store` | `starter`, `passes`, `products` (key → product, gift, price, reward) | Starter 99 R$ ("was 499", 24 h): 25k cash, 5 spins, 10 stars, Inferno paint, 30 min luck. Passes: VIP 299, double cash 199, double luck 249, dirt bike 399. Cash packs 25/99/199/499/999 R$ for 5k/22k/48k/130k/300k (200 → 300 cash per Robux). Spins 1 for 25, 5 for 99, 10 for 179. Fast spin 15. Crates 39/99/399, x3 for 99/249/999 |
| `upgradetree` | nodes `{id, cost, max 5, stat, per}`, `growth` 1.6 | Cost = round to 5 of cost × 1.6^level. Engine 1500 → 2400 → 3840 → 6145 → 9830 (total 23,715). Top speed from 2000 (total 31,615). Brakes from 800 (12,650). Tires from 1000 (15,810). Aero from 1200 (18,970). All maxed: 102,760 |
| `crates` | crates `{cost, face, side, shine}`, `duplicate` 0.3, `multi` {3, 0.9} | Common 7.5k, rare 30k, legendary 120k. x3 at 90%: 20,250 / 81,000 / 324,000. A duplicate refunds 30% (2,250 / 9,000 / 36,000). Contents come from `bikepaint` wraps of the same rarity (15 common, 16 rare, 12 legendary) |
| `playtime` | gifts `{minutes, vip, reward}` | 2/5/8/12/16/22/30 min (VIP 1/4/6/9/12/16/22): 500 cash, 1 spin, 2.5k, common crate, 5k + 2 stars, 2 spins + 10 min 2x, rare crate (once a day, else 10k + 3 spins) |
| `quests` | pool of 27 `{id, stat, goal, best?, reward}`; `shown` 5; `refreshHours` 4 | Rewards 300-3,500 cash, some +1 star. Every 5 done: +2k cash and a spin. Streak: claim 3 a day; bonus stars = min(days + 1, 7) |
| `delivery` | pay formula values | base 150 + 0.22 per stud, time bonus 30%, chain +10% per run up to +50%, "hot" ×2 (min 2,500), quick min 2,000, grace 20 s |
| `spawnbike` | bikes `{id, cost?, attribute}` | Volt 75k, Phantom X 250k, Ghost 450 750k; Dirt Bike is the pass |
| `grouprewards` | groupId (the game's own group), reward | 50 cash for joining |
| `hotbar` | keys and text | Backpack on the backquote key, drag 10 px, hold 0.3 s |
| `settings` | defaults | music 0.5, sfx 1, FOV 30-120 |

The client shows spin and crate odds computed from the same config. That only stays honest if the server rolls with the same table.

## Compared with a pro dev

| | Stud pack | a pro dev |
|---|---|---|
| Depth | separate `side` frame showing an 8 px lip, black stroke on `side` | one Surface, dark outer stroke on the face |
| Bevel | `inline` 3 px stroke inset 3 | InnerHighlight 1.5-2 px inset 3.5 |
| Studs | 4x4 tile at 0.5 transparency, sized by `@rows` | tile at 0.3, fixed TileSize |
| Extra layers | `shine` sweep, `gloss` + `gleam` image | Shade + Light frames |
| Scaling | per-panel UIScale `fit` = clamp(h/1080, .55, 1.35) × `@scale`, fitted to room | one design canvas 2009x1056 plus one UIScale |
| Hover / press | 1.08 / ×0.93, 0.2 s Back / 0.07 s | 1.075 / 0.95, 0.18 s / 0.06 s |
| Window open | spring formula (`jelly`) with header wiggle | Quart/Quint/Expo Out 0.18-0.22 s from 0.94-0.96 |
| Blur | 14 + brightness −0.12, 0.25 s | 22, 0.18 s in / 0.27 s out |
| Wiring | by name and attribute (`dress`) | explicit kit calls and `Pressable` profiles |
| Fonts | Montserrat Heavy on almost everything | Heavy for titles, Bold for HUD buttons |

## Problems in the pack
- No server, so nothing works and every gate is client-only.
- Codes and the admin id replicate to all clients.
- Someone else's product ids, group branding, images, sounds and bike meshes.
- Name-based requires (`Icon`, `Modules.Confetti`) can pick up the wrong module.
- The store scroll uses a fixed 1618 px canvas.
- `paidCratesAllowed` is a client attribute; the real paid-random-item check (PolicyService) must be on the server.
- Corner radii, `BorderStrokePosition` and `AutoButtonColor` could not be read with Lune.

## How to use this in our games
These are options for Vanta. Each has a tradeoff; none is chosen here.

| Option | Gain | Cost |
|---|---|---|
| Rebuild the brick button exactly (side lip + inline + studs + shine + shadow label) in our own kit, with our own stud and gloss art | the same chunky look | about 10 instances per button; a big screen gets heavy (this pack has 7,844 instances) |
| Use a pro dev's lighter surface instead and borrow only the shine sweep and shadow label | fewer instances; already matched in `MyUI` | less 3D lip |
| Copy the attribute-driven `dress()` idea (`@rainbow`, `@throb`, `@drift`, `@rows`, `@touch*`) | designers tune the look in Properties with no code | naming mistakes fail silently |
| Copy the `jelly` spring for windows | lively, toy-like open | stronger than a pro dev's tweens; may feel busy in a serious game |
| Use `fit` = clamp(h/1080, .55, 1.35) per panel | each panel fits on its own | panels scale differently from each other; a pro dev's single canvas keeps them in step |
| State looks as attributes (`readyface`, `poorface`, `maxface`) | one button, many states | the colours live in the instance, not in one theme file |
| Take the spin, crate-reel, cash-fly and notification timings as they are | proven feel values | none for the client; the server rolls still have to be written |

Whatever is chosen, keep these rules from this pack's mistakes:
1. The client sends ids only. The server decides every reward, re-checks spins, cash, ownership, cooldowns and policy, and returns `{ok, message, reward}`.
2. Codes, admin lists and loot weights live in ServerStorage. Only display odds go to ReplicatedStorage.
3. Prompt purchases and grant receipts on the server with our own product ids.
4. Admin commands check the UserId on the server on every call.
5. Never import a leaked pack into a place, even to test it. Read it with Lune as done here.

**Related:** [[Reference Breakdown - Full Store UI]] (same simulator look; uses ScaledSize strokes, this pack uses pixel strokes), a pro dev UI Breakdown - How the Simulator UI Is Built, [[UI Motion and Tween Recipes]], [[UI Component Kit]].

**Back:** [[UI Index]]
