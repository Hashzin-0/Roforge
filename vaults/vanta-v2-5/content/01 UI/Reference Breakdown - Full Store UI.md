---
tags: [ui, shop, store, simulator, reference, breakdown]
updated: 2026-11-01
sources: [FullStoreUi.rbxm (Vanta's Downloads), dumped with Lune (packdump.luau + a stroke/layout probe), not run]
---
# Reference Breakdown - Full Store UI

A brainrot/simulator-style robux store: an "Exclusives" lucky-block offer, a "Luck Event" server-luck boost, and gamepass cards. It is **UI only**: 0 scripts, 36 top instances, 13 image ids. Lune opens it fine.

## Structure
`ScreenGui Store > Frame Holder` holds four children:
- `Title`, a yellow banner. Size `{0.998,0, 0.133,0}`.
- `BackTitle`.
- `CloseButton > MainColor`.
- The inner `Holder > ScrollingFrame`.

The scroll list is a vertical `UIListLayout` (padding 0) of sections. Each section is a TextLabel header followed by its holder frame:
1. `🌟 Exclusives 🌟` header, then `ExclusiveHolder`: the "[OP] LUCKY BLOCK" banner, a "6d 23h left.." timer, a row of pet cards (chance "0.5%", rarity "Secret", income "$10/s"), and x1/x3/x10 buy buttons priced 99/249/699.
2. `🍀 Luck Event 🍀` header, then `LuckHolder`: "Server Luck x1 -> x2", a "14:59" timer, and a 99 buy button.
3. `🌟 Gamepasses 🌟` header, then `PassHolder`: a `UIGridLayout` of 3 pass cards ("V.I.P", 99).

ScrollingFrame settings:
- Fixed `CanvasSize` of 1500 px. AutomaticCanvasSize is off, so the canvas does not grow with the content.
- `ScrollBarThickness` 18.

## Recipe values (exact)
- **Font:** GothamSSm Heavy on every label, white text, `TextScaled`. Section headers are `{0.454, 0.082}` at x 0.249.
- **Text outline:** UIStroke `#1e1e1e`, Thickness **0.08**, with `StrokeSizingMode = ScaledSize`. **All 75 strokes use ScaledSize**, so the thickness is a fraction of the element's size, not pixels. The outline stays in proportion at any screen size.
  - Card stroke: 0.04.
  - Panel stroke: 0.005.
  - Buy-button stroke: 0.05 `#b6ffa0` (light rim) over 0.06 `#043106` (dark rim).
  - Button-label stroke: 0.1 `#043106`.
- **Gradients** (all `Rotation 90`, top to bottom, two stops):

  | Element | Top | Bottom |
  |---|---|---|
  | Title banner | `#fcea00` | `#fba502` |
  | Green buy button | `#cbf578` | `#1cef1b` |
  | Orange buy button | `#f9f40c` | `#f77f2a` |
  | Pet income text | `#bbf26f` | `#2ef025` |
  | Lucky Block text | `#ff9d00` | `#c22d00` |
  | Gamepass card | `#e1ff20` | `#ffc800` |
  | "x2" after-value | `#ffb300` | `#fbff00` |

  - **Rainbow banner:** 6 stops `ff0004 / ffe100 / 00ff3c / 00aeff / 003cff / d400ff` at 0 / .175 / .381 / .559 / .742 / 1, Rotation 10.
- **Button depth:** each `BuyButton` is a dark frame (`#08590b`) holding an inner `BuyButton` that is 91.3% as tall (`{1,0, 0.913,0}`) with the gradient. The dark strip left at the bottom reads as a 3D lip. A gold card does the same: `#ba9201` behind a 97.4%-tall face.
- **Image layers:** a tiled stud texture (`ScaleType Tile`) on the title, a "shiny" streak image at x 0.383 covering 50% width, sunrays behind the pass icon, and an icon tilted `Rotation −9`.
- **Sizing:** 103 `UIAspectRatioConstraint`. 84 use `FitWithinMaxSize`; 19 use `ScaleWithParentSize`. Everything is scale-based, with no pixel offsets except the VIP text's 6 px inset.
- **Grid:** cell `{0.32,0, 0.975,0}`, padding `{0.012, 0.05}`, which gives 3 cards per row.
- **Pop:** `UIScale 1.1` on six labels (static enlarge, not animated).

## What this teaches
1. **`StrokeSizingMode.ScaledSize` is the trick for clean outlines on scaled UI.** Pixel-thickness strokes look thin on big screens and blobby on phones. ScaledSize thickness (0.04–0.1) scales with the element. Use it in place of the pixel strokes in a pro dev UI Breakdown - How the Simulator UI Is Built whenever the UI is all-scale.
2. **Lip buttons:** use a dark base plus a face that is ~91% as tall, rather than a drop-shadow image.
3. **Two-stop vertical gradients everywhere**, light on top, saturated at the bottom. Same rule as [[Cartoon Simulator UI Style Recipe]].

## Problems
- **No scripts:** the timers, prices and buttons are static mockups. Wire them with `MarketplaceService` prompts and server-side receipt handling yourself.
- **Fixed 1500 px canvas:** adding a section can clip it. Use `AutomaticCanvasSize = Y`.
- **Unknown image ids:** the 13 images belong to someone else. Treat this as a study piece; don't ship their images.

**Back:** [[UI Index]]
