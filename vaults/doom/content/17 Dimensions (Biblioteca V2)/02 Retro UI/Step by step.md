# Step by step: how the retro UI was made

The whole process, from the first rejected mock to today, in order, with what was learned at each step. To build the
next screen the same way, follow [[#The method for the next screen]] at the end.

## 0. Why (2026-10-21)
I mocked a new Store in a style I made up: a rounded cartoon font, light-rim plates, a card grid. You said: "oh hell
no i like the old look better". Minutes later you sent a reference game's HUD and asked to "build that replica 1:1,
same font, same design, same everything", swapping in Dimensions' icons and content, using skills and subagents. The
reference is a fruit-simulator game: a retro pixel font, square-stud tiles in a two-column grid, a location plate with
a faded banner, and translucent currency strips.

The HUD before (left half):

![[ui-old-hud.jpg]]

The reference:

![[ui-reference-hud.png]]

## 1. Measure the reference (a subagent)
A subagent measured every element of the screenshot (`ui/reference-hud.png`) into `ui/hud-remake/REFERENCE_SPEC.md`
([[Reference HUD spec]]):
- **The font** is Press Start 2P, which Roblox ships as **Arcade**. Arcade's advance in Roblox is 0.5714 × TextSize,
  so a measured advance A needs TextSize = 1.75 × A.
- **Every element's box**, in the screenshot's own pixels (it was 1438 px tall). Crops of each element at 2x–8x are in
  `ui/hud-remake/crops/`.
- **The plate recipe:** a 1-art-pixel black outline with stepped corners, an inset line, a two-stop vertical
  gradient, and a checkerboard of square stud rings.
- **Text styles** (colours, strokes, drops) and **layout rules**: everything scales with the screen's height.
- Section 9 holds a correction measured later in Studio.

## 2. Map our HUD onto it (a second subagent)
A second subagent listed every piece of the Dimensions HUD, who owns it, and what other code finds by name:
`DIMENSIONS_HUD_INVENTORY.md` ([[HUD inventory]]). Its key rule: **restyle in place**. Keep every instance and name
(`StoreButton`, `InventoryButton`, `CashDisplay`, `ReadyRow`…), because controllers, HUDButtonFX and Onboarding find
them by name. Its section 12 proposes where each piece goes in the reference's layout.

## 3. Mock it on the canvas first
The canvas (a Claude design artifact) showed the reference beside a mock of the Dimensions lobby and a mid-wave
screen, in HTML at the reference's exact sizes, with our icons retrofied. You decided there:
- Health stays a strip under cash, bottom-left. On phones the strips move top-right. START and CONTINUE move to the
  bottom centre.
- **MOB ROSTER stays exactly as it was**; only the HUD around it changes. One mob counter only.
- The mid-wave challenge becomes a strip at the top right. The top banner shows timers in the "X Starts In: 2m 33s"
  pattern.
- The "Scrap Machine! ONLY 500" offer is removed for now. Offers stay hidden until sales go live, and the x2 Cash
  offer gets rotating rays.

Every mob also got a see-through portrait for the mock (the diffmatte method in [[Open items]]).

## 4. The art kit (`tools/hudart.ps1`)
One script draws the shared art at the reference's scale:
- `plate.png` (64×64): a **white** 9-slice plate at 4 px per art pixel, with a black stepped outline, an inset line
  pre-multiplied by (0.80, 0.86, 1.00), and a white fill. A UIGradient multiplies it to any colour's two stops, so
  **one image serves every colour**, exactly as the reference builds them. SliceCenter is (12, 12, 52, 52);
  SliceScale = art px ÷ 4.
- `studs.png` (128×128): a 2×2 checkerboard of square stud rings (white and black bevels on transparent), tiled at
  twice the stud pitch.
- `badge.png`: the reference's stepped-circle notification badge (#FF4C4C with a black outline).
- `strip.png` (16×16): white with notched corners, 9-sliced and tinted black for the translucent cash and health
  strips.

They were uploaded, and their ids went into `ReplicatedStorage/UI/RetroHudArt.luau` with the measured plate colours
(Gold, Red, Purple, Green, Teal, Blue, Orange, Lime, plus Pink for ROLL), the text inks, the font and
`DesignHeight = 1438`.

## 5. Icons, first pass
- The game's own HUD icons came from the Roblox thumbnails API. `tools/retrofy.ps1` turned them into pixel art: shrink
  to a 44 px grid (area average), hard alpha, a 10-colour k-means palette, a 1-cell black outline, a bevel, then a
  nearest-neighbour upscale.
- New pixel icons were drawn in code with `tools/pixelicons.js` (shapes, then 3-tone shading, then a 1 px outline):
  the capsule machine for ROLL, the heart, the plus key, and the mouse and keycap glyphs.

## 6. The left grid (`UI/RetroHUD`, 2026-10-22)
- The rail's buttons were restyled in place into the reference's grid: a wide **Store** tile, then Arsenal/Rebirth,
  Quests/Mobs and Trade/Maps. MAPS moved down from the top row. The grid is laid out by hand, because a list layout
  can't make one tile span two columns.
- Each tile has the plate (art pixel 5 on the wide tile, 4 on the small ones), studs inside the inset line, the icon
  breaking out of the top (the reference's look), and its label in Arcade at the bottom.
- `HUDController.fitHud` scales the grid by viewport height ÷ 1438, as the reference does.
- Count bubbles became the reference's pixel badge.
- RetroHUD runs from `UI/Init` after the controllers that clone rail buttons, and before `HUDButtonFX` (which reads
  each button's resting position).

## 7. Crispness (2026-10-22)
You found the HUD "a little blurry" next to the reference. There were two causes:
1. **`HUDGroup` was a CanvasGroup.** A CanvasGroup renders at the screen's logical resolution, so on a scaled display
   (your 175% laptop, phones, Retina Macs) everything inside it is soft. It became a plain Frame, and menus that take
   over the screen now call `HUDController.SetHidden(reason, hidden)` instead of fading it. **Rule: no CanvasGroups
   around HUD art.**
2. **Fractional pixels.** Scaled by height, one art pixel landed on 3.3 screen pixels and the edges smeared.
   `UI/RetroPixel` rounds each piece's design size to whole physical pixels.

Details: [[Scaling and crispness]].

## 8. The top (`UI/RetroTop`)
- **ROLL** takes the reference's centre "location" plate. Three options were mocked, and you took option 1's plate
  with option 2's sparks. `MachineButton` is restyled in place: a **pink** plate (ROLL's alone), the drawn capsule-toy
  machine through it, "Roll!" and a lime price, a breathing pink glow, and square sparks rising off it. You disliked
  the retrofied chest icon, so the capsule machine was drawn instead.
- The **banner** under it shows the saved checkpoint ("Checkpoint Saved: Wave 6").
- **Daily** became a round 44 px button just after Roblox's own topbar buttons. **Invite** (new: it opens the party)
  and **Settings** are round buttons at the top right.
- **START WAVE / CONTINUE** (`ReadyRow`) moved to the bottom centre as plates over the key hints. SKIP, CO-OP and
  CANCEL take the same look.
- During a run all of this steps aside, and MOB ROSTER keeps the top centre.

## 9. Bottom-left strips and key hints (`UI/RetroStrips`, `UI/RetroHints`)
- An orange line ("Lv 16 XP 340/500" in the lobby, "Wave Time" in a run) sits over three translucent strips:
  - **cash**: `CashDisplay` restyled in place; the store's "+" becomes the reference's green key
  - **health**: a pixel heart and the number (the old HealthHUD and LevelHUD are switched off)
  - **Cash Boost** in the lobby, **Kill Combo** in a run
- The key-hint row over the hotbar: a glyph, then the action on a thin band ("Shoot (Hold)", "Grenade (Tap)" or
  "Reload"). Keyboard and mouse only.
- The hotbar became Roblox-style slots: black at 0.40 transparency, a white border on the one in hand, no names. The
  ammo readout and the explosive counter use Arcade lettering.

## 10. Downed, MOB ROSTER and world prompts
- The Downed stack (`UI/DownedHUD`) got the retro look on request: "Downed" in red Arcade, pixel strip bars, plate keys
  with keycap glyphs.
- MOB ROSTER stayed untouched, apart from the one thing you asked for: on a kill, the tile's head spins once and a red
  "-1" pops (`MobRoster:_killMoment`).
- `UI/RetroPrompt` draws world ProximityPrompts in the hint row's style: the keycap, the action on a band, a lime price.
  - Holding fills the words lime from the left. That's a UIGradient sweep, because a fill inside the band hid behind
    the lettering.
  - Phones hold the prompt itself. There are no mouse clicks, because the crosshair would swallow shots.
  - Only Pack-a-Punch's prompt opts in so far.

![[ui-built-prompt-hold.jpg]]

## 11. The Roll screen (`UI/RetroRoll`)
- Designs A and B were mocked on the canvas, and **you picked A**. MachineController keeps every state, timer and
  request, and hands RetroRoll a context on each render.
- **At the machine:**
  - the machine's plate at the top centre, with its price
  - the pity on the banner, with a bar
  - the other machines as plates down the right (Mk I Gold, Mk II Teal, Mk III Orange, Melee Red)
  - the cash strip, and Odds / Spin / Leave over the key hints
- **A win:**
  - the plate turns the rarity's colour, and the gun sits over the reels with its name and New! (or its stars)
  - the stats on strips, the rarity's shelf, then Spin Again / Done
  - the scene behind steps back: a camera blur plus a dark shade
  - a breathing glow behind the gun, a pixel ring on the reveal, and **the weapon's own ammo orbiting it** (rounds,
    shells, rockets or grenades; a gem for melee). You replaced the first version's orbiting pixel squares with this.
- **Duplicates:** "Duplicate! Star Up To 3/5", and STAR UP slams the new star in. At max stars: "Max Stars! Paid Back
  +$250".
- **A bug found on the way:** the rarity shelf showed "?" on every tile, because MachineController connected after the
  one-time inventory snapshot. It now reads `InventoryController.LatestState()` instead.
- To test without spending, use `DevMachinePreview` ([[Dev commands]]).

![[ui-built-roll-mk1.jpg]]
![[ui-built-roll-win.jpg]]
![[ui-built-roll-duplicate.jpg]]

## 12. The look in Studio's Edit viewport (`.ai/bake-retro-hud.luau`)
You wanted the old UI gone from Edit mode too. The bake runs each module's `Bake` on `StarterGui.UI.HUD`, as one undo
step. That puts four rules on every style function:
- **Idempotent:** a live copy of a baked template gets styled again.
- **No attribute marks:** "already done" marks are weak tables, never attributes, which would ride into every copy.
- **Recursive lookups:** pieces now live inside Retro frames, so find them with `FindFirstChild(name, true)`.
- **Baked clones:** QUESTS, MOBS and SETTINGS are baked as clones, and their controllers bind to them by name.

Re-run it after any look change, then **save the place**.

## 13. The Maps screen (`UI/RetroMaps`, 2026-10-23)
You asked: "remake the UI for this map selection too". It was built straight from the Roll screen's A grammar, and the
shared pieces moved into `UI/RetroParts` (plates, lettering, the banner, strips, buttons, the hint row, notices,
bars). ShopController owns the maps' state and the camera tour; RetroMaps only draws.
- **The top:** the map's plate in its world's colour (Base Plate Blue, Nature Green, Desert Gold, Volcano Red, The End
  Purple), with its price while it isn't yours. The banner says where it stands (Active / Owned / "Unlocks At Wave 30,
  Best: 12"), with a bar toward a locked map's wave.
- **Map Buffs** down the left: each one an icon and its line in its own colour, **with no box behind** (your earlier
  call).
- **Every map** as a plate down the right, grey with a lock until your best wave reaches it. The one on screen stands
  out, with the reference's play arrow pointing at it.
- **Load / Buy** between play arrows. Buy asks "Confirm?" for 3 s.
- **Keys:** ← → or L1/R1 browse, Enter or X acts, B or Esc leaves.
- **Fixes on the way:**
  - The maps run in unlock order (`MapPreview.Order`).
  - The purchase eruption fires again (it had looked for a folder that was gone since Oct 10).
  - `InMapSelector` hides the grenade counter.
  - The root keeps the name `SelectorFrame` for RunRecap and Onboarding.

| Before | After |
|---|---|
| ![[ui-maps-before.png]] | ![[ui-built-maps.jpg]] |

## 14. Map buff icons
The buffs had borrowed the pickups' coins, sword, heart and arrows, and you said the icons were reused. Four new ones
were drawn in `pixelicons.js`: a money sack, a muzzle burst, a green medkit and a winged boot, each in its line's
colour. Vitality became a medkit so it reads as healing.

## 15. Studio-grade grid icons
You asked: "I wanna use better studio grade icons and always retrofy them".
- Rebirth, Quests, Mobs, Trade and Maps got Google's Noto Emoji 3D renders, retrofied (grid 44, 10 colours, scale 11).
- I first swapped them straight in, and you asked for A/B/C options instead. You saw three full sets and a per-tile
  board, and picked **set B with C's Mobs**: phoenix, clipboard, alien invader, balance scale, island.
- `keepfeatures.ps1` was written along the way, when retrofy averaged away a chick's eyes and a handshake's creases in
  Fluent's renders. That's also why Noto replaced Fluent.

| Before | After |
|---|---|
| ![[ui-grid-icons-before.png\|220]] | ![[ui-built-grid-icons.png\|220]] |

## 16. The Store icon (done 2026-10-24: A++)
- Options A to F went on the canvas. **A** is the reference's own Shop basket, rebuilt 1:1 from its pixels:
  `tools/depixel.ps1` recovers the pixel grid from a blurry screenshot. **B–F** are Noto renders: bags, cart,
  storefront, banknotes, purse.
- On our tile, A looked duller to you than the reference. In game its colours match the reference exactly; the small
  JPEG capture had dulled them.
- So brighter versions were made with `tools/vibrance.ps1`: **A+** (+22% colour, +10% light) and **A++** (+45%,
  +18%).

| A (1:1) | A+ | A++ |
|---|---|---|
| ![[ui-store-icon-A.png\|200]] | ![[ui-store-icon-A-vivid.png\|200]] | ![[ui-store-icon-A-extra.png\|200]] |

**You picked A++.** What changed:
- `RetroHudArt.Icons.Store` is the A++ basket. The coins moved to a new `RetroHudArt.Icons.Cash`, which the cash strips
  use (RetroStrips, RetroRoll, RetroMaps), so the basket only shows on the Store tile.
- The wide tile's icon is now the reference's measured Shop icon box: 120×98 design px (the spec says 120×96; 98 keeps
  the art's 22:18), 30 px out of the top, with its foot behind the "Store" label as in the reference.
- Baked into the template, and on the canvas as "Store icon in game: A++".

![[ui-built-grid-store-A3.png|260]]
![[ui-built-store-A3.png]]

## 17. The map column's glyphs (done 2026-10-24)
- Each map plate's state glyph came from a 16×16 icon pack, and the star and check also showed on the Roll screen.
- Twelve Noto Emoji 3D candidates (three per state), retrofied at grid 24 so the 54 px glyph keeps the HUD's pixel size.
  Two were dropped before showing: an open padlock that read the same as the closed one, and a green $ that vanished on
  Nature's lime plate.
- Shown as the real column in Studio: an Edit-mode harness renders a cloned `RetroMaps` into a temporary ScreenGui at
  2× and swaps each set's ids in. It hides the other StarterGui guis while capturing and restores them after.
- **You picked Active A, Owned B, For sale B, Locked A:** pin, check box, price tag, padlock (`RetroMaps` `GLYPHS`).
  Candidates and every id: `ui/hud-remake/icons-src-noto/maps-glyphs/README.md`.

## 18. The tutorial (done 2026-10-25: Set A)
You asked for the tutorial's UI redesigned, and for everything but the thing to click to be dimmed or blurred.
- A subagent mapped every step and target (`ui/hud-remake/TUTORIAL_INVENTORY.md`), and a reviewer subagent critiqued the
  first options: a blue plate (Trade's colour) and an RPG box (an invented style) were dropped before you saw them.
- Options on the canvas, lettered per item: Words (banner strip / floating / key-hint row) and Background (blur + dim /
  dim / darker dim). **You picked Set A:** the HUD's banner strip, blur + 55% dim.
- Built in `UI/Onboarding`: white Arcade titles, the line in the banner strip (`[bracketed]` words yellow), pips, a
  fixed grey SKIP TUTORIAL plate under the round buttons. On every click step a spotlight: one dim (a hole-sized frame
  with a screen-thick UIStroke: four blocks showed seams at 150%), the world blurred, a stepped black-gold-black frame
  and the old gold pixel arrow bobbing at the target. Never while fighting or walking to the Pack-a-Punch.
- New targets: SPIN on the Roll screen (frame only), the new gun then EQUIP in the Arsenal.
- A code-review subagent found real bugs before the playtest (a badge lookup, an Edit-mode crash, an equipped tile
  still pointed at, a blur that could be saved into the place); all fixed. Pixel pieces go through the Scale slots
  because UDim offsets are whole numbers (int32) and floor the fractional px a 175% screen needs.

## The method for the next screen
1. **Reference:** get the screen to copy and measure it (sizes in its own pixels, colours, the font's advance). If
   you say "like this" about one of our screens, reuse its grammar (the Roll screen's A layout).
2. **Inventory:** list what the current screen has, who owns its state, and what other code finds by name. Never break
   those names.
3. **Options on the canvas:** A, B and C at real size with our retrofied icons. Wait for the pick.
4. **Build:** a Retro module that only draws, while its controller keeps the state. Work in design px at 1438 tall,
   use the `RetroParts` pieces and `keepCrisp`, letter in Arcade through the shared helpers, and use no CanvasGroups.
5. **Verify** in a playtest and with Edit-mode captures:
   - every state (idle, busy, refused, each tab)
   - a narrow window, and the 175% laptop's scale
   - gamepad and phones, when the phase covers them
6. **Canvas:** in-game captures in a new section; mark the pick, and tick the cover's Built list.
7. **Bake** if the HUD template changed, and remind you to save the place.
8. **Write it down:** CLAUDE.md (how it works), Claude's memory (preferences), and this vault ([[Dimensions/03 Roadmap/Dimensions Roadmap|Roadmap]]).
