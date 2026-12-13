---
tags: [roblox, ui, art-direction, cartoon]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/ui/appearance-modifiers
  - https://create.roblox.com/docs/ui/size-modifiers
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/reference/engine/classes/UIGradient
  - https://create.roblox.com/docs/ui/frames
  - https://www.roblox.com/charts?SortFilter=1&nl=true
  - https://www.roblox.com/games/85896571713843/Bubble-Gum-Simulator-INFINITY
  - https://www.roblox.com/games/1537690962/Bee-Swarm-Simulator
  - https://www.biggames.io/games/pet-simulator-99
  - https://progameguides.com/roblox/how-to-get-the-lucky-block-enchantment-in-pet-simulator-99-roblox/
  - https://earlygame.com/guides/codes/bubble-gum-simulator-infinity-codes
  - https://deltiasgaming.com/roblox/bubble-gum-simulator-infinity-roblox-guide-how-to-farm-gems/
  - https://www.sportskeeda.com/roblox-news/bee-swarm-simulator-diamond-mask-guide
---
# Cartoon Simulator UI Style Recipe

Use rounded shapes, warm colors, chunky outlines, playful icons, and clear reward emphasis. Treat the values below as a starting recipe; they are art direction choices, not Roblox standards.

For a darker charcoal variant drawn from the written Test 005 build report, see [[Dark Playful Simulator Shop and Index Recipe]]. It preserves the same playful outline language while using a separate palette and layout; it does not claim a match to the test's reference clip.

## Token starter set

```text
Canvas:        #FFF4D6  warm cream
Panel:         #FFFFFF
Ink/outline:   #53321F  dark cocoa
Primary:       #FFB52E  sunny orange
Success:       #56C86A  leaf green
Accent:        #58C9E8  pool blue
```

## Chunky button recipe

1. Use a `TextButton` or `ImageButton` with a 48–60 px starting height and generous horizontal padding.
2. Add a darker offset backing `Frame` 5–7 px below the button to fake a toy-like raised edge.
3. Add `UICorner` with `CornerRadius = UDim.new(0, 14)` for a 14 px starting radius.
4. Add `UIStroke` with `Thickness = 3`, `ApplyStrokeMode = Border`, and a dark outline color.
5. Add a subtle top-to-bottom `UIGradient`; keep the contrast large enough that the label stays legible.
6. On press, move the face down to the backing and reduce the shadow gap. On release, restore it.

`UICorner`, `UIStroke`, and `UIGradient` are Roblox appearance modifiers; stroke thickness is measured in pixels by default and can have its own gradient. Avoid relying on outline alone to communicate button states. [Appearance modifiers](https://create.roblox.com/docs/ui/appearance-modifiers)

## Card recipe

Use a white surface, cocoa border, one bold icon, short title, large stat/reward, and one primary action. Use a repeated grid and bounded card width so it remains readable on mobile. Keep background decoration low contrast so item rarity, price, and claim states remain obvious. [Size modifiers](https://create.roblox.com/docs/ui/size-modifiers) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

## Dated simulator-shop screenshot scan

Checked 2026-11-01. The public Roblox chart snapshot surfaced Pet Simulator 99, Bubble Gum Simulator INFINITY, and Bee Swarm Simulator; Roblox charts and player counts are dynamic, and the captured search snapshot does not prove a fixed ranking. The official game pages identify the experiences and current update/description context. Use the screenshots below as layout references only. They do not establish current prices, policy, purchase behavior, or conversion results. [Roblox Charts](https://www.roblox.com/charts?SortFilter=1&nl=true) · [Pet Simulator 99](https://www.biggames.io/games/pet-simulator-99) · [Bubble Gum Simulator INFINITY](https://www.roblox.com/games/85896571713843/Bubble-Gum-Simulator-INFINITY) · [Bee Swarm Simulator](https://www.roblox.com/games/1537690962/Bee-Swarm-Simulator)

| Screenshot source | Visible layout observation | Safe design lesson | Evidence limit |
|---|---|---|---|
| Pet Simulator 99 Exclusive Enchants screenshot in Pro Game Guides (article updated 2023-12-08) | A bright “Limited Time” banner sits above three offer tiles; each tile separates the item icon and its price. | Use one short top ribbon for a real event state, then keep individual items in consistent, comparable cards. | Historical screenshot. It does not establish the current shop, offer rotation, or current charged price. [Source](https://progameguides.com/roblox/how-to-get-the-lucky-block-enchantment-in-pet-simulator-99-roblox/) |
| Bubble Gum Simulator INFINITY shop screenshot in EarlyGame's codes guide (updated 2026-05-21) | A persistent left navigation rail names Gems, Passes, and Codes; two boost cards show an icon, benefit, and price, while code entry is separated below. | Keep categories stable while the content panel changes. Put benefit and price in the same card; keep codes/rewards separate from checkout. | Third-party screenshot; capture build and current store contents are not independently verified. Do not copy names or values. [Source](https://earlygame.com/guides/codes/bubble-gum-simulator-infinity-codes) |
| Bubble Gum Simulator INFINITY gem-shop screenshot in Deltia's guide (screenshot filename dated 2025-04-15) | Three gem bundles sit side by side; the advertised “best value” item is labeled, and pass cards occupy a separate lower row. | Compare bundle amounts and prices in a consistent grid; separate premium bundles from permanent passes. | Historical image. The capture's prices, labels, and layout may have changed. [Source](https://deltiasgaming.com/roblox/bubble-gum-simulator-infinity-roblox-guide-how-to-farm-gems/) |
| Bee Swarm Simulator shop-interface screenshot in Sportskeeda's Diamond Mask guide | Resource totals remain visible above an item list; the rows show egg tiers with costs and odds. | For a progression shop, keep the player's relevant currency visible and show costs/odds beside the exact item they apply to. | The article page did not expose a verifiable capture date in this review; use only the visible information hierarchy, not as current feature evidence. [Source](https://www.sportskeeda.com/roblox-news/bee-swarm-simulator-diamond-mask-guide) |

The patterns are not one universal “top game” template. Pet Simulator 99's captured offer has a strong event ribbon; the Bubble Gum Simulator screenshots separate category navigation and bundles; Bee Swarm's shown progression shop keeps resources and probability details close to the egg list. The recipe below combines these useful structures in an original toy-store style. It does not reuse their logos, exact icon art, labels, prices, or panel arrangement.

## Full shop window recipe

All values in this section are art-direction starting points, not Roblox requirements and not tested outputs. Set the UI size before creating CanvasGroups; see [[CanvasGroup Clipping Fades and Cost]] for clipping and render-memory limits.

### Shell and ribbon

1. Center one panel with `AnchorPoint = Vector2.new(0.5, 0.5)` and `Position = UDim2.fromScale(0.5, 0.5)`. Start at `Size = UDim2.new(1, -24, 1, -48)`, with `UISizeConstraint.MinSize = Vector2.new(280, 320)` and `MaxSize = Vector2.new(920, 680)`. Let the design adapt inside those limits; do not force a wide desktop ratio on a phone.
2. Add a dark warm backing Frame 6 px lower, color `#874A23`, `UICorner.CornerRadius = UDim.new(0, 16)`. Place the white panel face above it with the same rounded radius and a 3 px `#53321F` `UIStroke`.
3. Inside the face, inset the content by 18 px on desktop and 12 px on a narrow phone. Use an inset well `#F2DDB0`, a 2 px `#D9B97E` outline, and radius 12. Put low-contrast pattern behind content, not over item text.
4. Use a 58 px header ribbon in `#FFB52E`, radius 12, 3 px cocoa border. Optional fold tails are two 14×14 px cocoa squares rotated 45° and placed behind the ribbon's lower-left/right edges. Give the title 28 px FredokaOne white text with a 2 px cocoa text stroke. Put a 44×44 px white close button on the right with a 3 px cocoa border and a readable “Close” accessible label.
5. Keep currency counters in one stable header zone: each pill starts at 132×40 px, uses 18 px bold text, a 28 px icon, and a separate currency name/accessible text. Use the code-only icon recipes for coin/gem; never rely on an emoji or color alone.

### Category navigation and responsive grid

- **Wide panel (content width ≥ 620 px):** use a 176 px left category rail with 44 px rows and 8 px gaps. Each row combines a 28 px icon and a 14–16 px label. Use tabs such as Featured, Tools, Pets, Eggs, and Boosts only when those categories exist in the game.
- **Narrow panel (content width < 620 px):** replace the side rail with a 44 px-tall horizontal category row. Allow scrolling; the selected tab stays visibly distinct. Keep 12 px safe margins around the edge controls.
- **Wide product region:** use three columns by two rows. Start with `UIGridLayout.CellSize = UDim2.new(0.333, -12, 0.5, -14)` and `CellPadding = UDim2.fromOffset(12, 12)`. A card starts at 176×190 px with a 64 px icon, 16 px title, 13 px description, and 48 px action button.
- **Narrow product region:** use two columns with `CellSize = UDim2.new(0.5, -8, 0, 164)` and `CellPadding = UDim2.fromOffset(10, 10)`. Reduce the card art to 52 px; preserve a readable item name and price. If the screen cannot fit, use a one-column list instead of shrinking text.
- The selected category uses a white surface, a 4 px white/cocoa-outline cue, and a check or short “Selected” state. Unselected tabs are 35% lerped toward neutral grey. Keep icons and labels visible on mouse, touch, and controller.

### Product card states

Every card keeps the item icon, item name, one benefit line, the actual price/cost, and the action in the same stable positions. Never move the price into a banner that belongs to a different item.

| State | Art treatment | Text/action |
|---|---|---|
| Available | White surface, 2 px cocoa border, rarity accent behind the icon only | Exact item name, benefit, current price, `Buy`/`Equip` action |
| Selected/equipped | 3 px bright outline plus a check and persistent state label | `Selected` or `Equipped`; do not rely on a glow alone |
| Owned | Green check badge, default card surface | `Owned`; hide or disable the purchase action if there is no repeat purchase |
| Locked | Neutral grey frame and visible prerequisite text | State the unlock condition; never communicate “locked” with low opacity alone |
| Loading | Fixed-size quiet skeleton shapes, no looping pulse | `Loading`; do not show a stale price/reward as current |
| Error/unavailable | Keep the normal icon/label and show a short explanation | `Retry` or `Unavailable`; no prompt until the offer is valid |
| Limited-time | Small event ribbon only when a real server-controlled expiry exists | Show the real end time in readable text; omit a countdown if no verified expiry is supplied |

Use a rarity palette as a border/accent rather than a full-card flood: Common `#9AAAB5`, Uncommon `#56C86A`, Rare `#58B9E8`, Epic `#A477E8`, Legendary `#FFB52E`, Mythic `#F16C8B`. Keep item names, ownership, and probabilities as text so rarity does not depend on color vision.

### Shine, press, and pattern details

- **Press:** keep the darker backing 6 px below the button. On press, move the button face down 4 px over 0.08 s with Quad-Out; release to its start over 0.12 s with Quad-Out. Keep the final button area and label position stable. Disable motion under Reduce Motion or use a static pressed color/outline. These times are authored values; Test 001 did not click through press/close behavior.
- **Shine:** put one 24 px white strip inside a rectangular card-art `Frame` with `ClipsDescendants = true`; make the strip full art-box height and rotate it 20°. Give the strip a `UIGradient` with transparency keypoints 1 at 0, 0.55 at 0.5, and 1 at 1. Move it once from 40 px left of the art box to 40 px right over 0.45 s, Linear, only after the card becomes selected/featured. Do not loop it across all cards. With Reduce Motion, keep a static white glint at 0.75 transparency or remove it.
- **Pattern:** use 12 px dots at 40 px spacing with alternate rows offset 20 px; fill `#F5E2B5` behind an `#FFF4D6` surface. The rounded inset uses CanvasGroup per [[CanvasGroup Clipping Fades and Cost]]; a plain rectangular ClipsDescendants region is enough for a rectangular art box. Keep the group size static and keep pattern contrast low.
- **Spacing:** use 8 px for icon-to-title, 8 px from title to benefit, 12 px from detail to price/action, and 12 px between cards. Allow text to wrap to two lines. Don't compress touch/controller buttons to make the grid match desktop.

## Match a visual reference without copying it

Use the screenshots above to ask what makes the hierarchy readable: where the category control lives, which details stay beside a price, how a time-limited item is marked, and which currencies matter to that choice. Rebuild those principles with the game's own item names, icons, palette, and economy. The screenshots are not a license to copy another experience's exact art or text.

For reference-video capture and measured screen geometry, use [[Workflow - Reconstruct UI from a Reference Video]] and [[UI Reference Evidence and Layout Measurement]]. For an unreferenced but cohesive first pass, use [[Workflow - Build a Cartoon Simulator Shop Visual System]].

## Tested recipes (from Test 001 - Cartoon Shop Panel)

- **Card art box:** a UIGradient at Rotation 90 from `rarity:Lerp(white, 0.45)` down to `rarity`, with UICorner 12 and a 2 px cocoa stroke. Give each rarity its own color; never use one color for every card.
- **Sun rays behind the icon:** six white Frames, 26 px wide and 400 px tall, Rotation 0/30/60/90/120/150, BackgroundTransparency 0.72, in a centered holder inside the art box with `ClipsDescendants = true`. Put the icon at a higher ZIndex.
- **Corner badge:** a 78×26 Frame, Rotation 12, anchored at the card's top-right (Position 0.82, 0, 0, 6), UICorner 8, a 2.5 px cocoa stroke, and white FredokaOne text with a 2 px cocoa stroke. Red for "BEST!", purple for "NEW".
- **Text:** `Enum.Font.FredokaOne`, white, with a 2.5 px cocoa UIStroke on titles. Labels on white cards use cocoa ink with no stroke.
- **Selected tab:** a white 4 px stroke, 12 px wider than the others, with the unselected tabs lerped 35 % toward grey. An arrow or a white fill would be an even stronger cue.
- **Background:** a polka grid of 14 px round Frames, 40 px apart with odd rows offset 20 px, in `#F5E2B5` on `#FFF4D6`. Put an inset well `#F2DDB0` with a 3 px `#D9B97E` stroke behind the item grid. A plain `ClipsDescendants` clip does not follow rounded `UICorner` edges; for a rounded pattern clip, use the hierarchy in [[CanvasGroup Clipping Fades and Cost]] and follow [[Workflow - Use CanvasGroup for Rounded UI Clipping and Fades]]. Test 001 saw the dot leak, but the CanvasGroup fix is still a proposed, untested setup.
- **Fill the panel:** for a 3×2 grid use `UIGridLayout.CellSize = UDim2.new(0.333,-12,0.5,-14)` (scale, not fixed px), so there are no empty bands.
- **Icons:** never use emoji. Some (🪙) render as an empty box, and the rest look off-style. For a no-upload shop/pet icon family, use the exact [[Code-Only Cartoon Shop and Pet Icon Kit]] recipes and [[Workflow - Build Code-Only Cartoon UI Icons]]. Its coin and egg use small ViewportFrame models; gem, lightning, clover, and paw use layered UI shapes. The 30 FOV and bright ambient values are proposed starting points: Test 001's first coin looked muddy with dimmer ambient, and these brighter values still need a screenshot check. For uploaded renders, see [[Icons and UI Image Assets]].

The style succeeds when buttons look pressable, rewards read at a glance, and the UI feels like it belongs to the game's world. See [[UI Component Kit]] and [[Icons and UI Image Assets]].

**Back:** [[UI Index]]
