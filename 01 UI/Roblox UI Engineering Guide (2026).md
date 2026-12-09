---
tags: [guide, ui]
updated: 2026-11-07
sources:
  - https://create.roblox.com/docs/ui/appearance-modifiers
  - https://create.roblox.com/docs/en-us/reference/engine/classes/UIStroke.md
  - https://devforum.roblox.com/t/full-release-uistroke-improvements-scaling-offsets-and-more/3958036
  - https://devforum.roblox.com/t/studio-beta-upgraded-ui-gradients/4846594
  - https://create.roblox.com/docs/en-us/reference/engine/classes/CanvasGroup.md
  - https://create.roblox.com/docs/ui/on-screen-containers
  - https://create.roblox.com/docs/reference/engine/enums/ScreenInsets.md
  - https://create.roblox.com/docs/ui/size-modifiers
  - https://create.roblox.com/docs/ui/list-flex-layouts
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://devforum.roblox.com/t/full-release-ui-styling-is-officially-released/4275082
  - https://devforum.roblox.com/t/full-release-stylequery-more-styling-features/4566519
  - https://devforum.roblox.com/t/studio-beta-styling-transitions/4646870
  - https://devforum.roblox.com/t/full-release-input-action-system-ias-newly-converted-player-scripts/4678416
  - https://devforum.roblox.com/t/full-release-input-action-manager/4965021/1
  - https://devforum.roblox.com/t/flex-features-for-uilistlayout-client-release/3096190
  - "[[CanvasGroup Clipping Fades and Cost]]"
  - "[[UI Component Kit]]"
  - "[[roblox-ui-reference]]"
  - "[[ui-ux-designer]]"
  - "[[UI Foundations and Responsive Layout]]"
---
# Roblox UI Engineering Guide (2026)

This guide covers how to build Roblox UI that holds up on phones, PCs and consoles. It covers safe areas, sizing and text, layouts and flex, the appearance modifiers (UIStroke, UIGradient, UICorner, UIShadow), CanvasGroup cost, UI Styling (StyleSheets, StyleQuery, transitions), and the Input Action System. It merges four older vault notes and checks them against the Roblox docs and DevForum posts up to 2026-11-07. Each researched claim links its source. "Unverified" means it was not confirmed this pass.

## 1. Containers and safe areas

`ScreenGui.ScreenInsets` ([enum](https://create.roblox.com/docs/reference/engine/enums/ScreenInsets.md)):

| Value | Avoids | Use |
|---|---|---|
| None (0) | nothing | Non-interactive backgrounds only |
| DeviceSafeInsets (1) | notches and cutouts | Full-bleed art that must avoid the notch |
| **CoreUISafeInsets (2)** (default) | cutouts + Roblox core UI | **Anything with buttons or status text** |
| TopbarSafeInsets (3) | the strip beside the top-bar buttons | Small top-bar widgets. Read `GuiService.TopbarInset`, which changes at runtime. |

- `ResetOnSpawn` is true by default. A ScreenGui only survives respawn when `ResetOnSpawn = false` **and** it is a direct child of StarterGui. Inside a Folder, it still resets ([containers](https://create.roblox.com/docs/ui/on-screen-containers)).
- Layer ScreenGuis with `DisplayOrder`. Modals get the highest value. Toggle `Enabled` to hide whole screens: a disabled ScreenGui doesn't render or take input.
- On mobile, the **bottom-left (thumbstick) and bottom-right (jump)** are taken. Put action buttons beside the jump button, about 0.8× its size. (From [[roblox-ui-reference]], not re-checked.)

## 2. Size, text and scaling

- Use Scale for panel placement and Offset for borders, padding and touch targets. Cap big panels with `UISizeConstraint` so they don't fill a TV screen.
- `UISizeConstraint` and `UIAspectRatioConstraint` **override** layouts such as UIListLayout. AspectRatio defaults to 1 ([size modifiers](https://create.roblox.com/docs/ui/size-modifiers)).
- `UIScale` multiplies everything inside, strokes and corners included. It is good for hover pops (1 → 1.05).
- `AutomaticSize` (None/X/Y/XY) treats Size as a minimum and respects AnchorPoint. ScrollingFrames use `AutomaticCanvasSize`.
- `UITextSizeConstraint.MinTextSize`: never below **9** ([size modifiers](https://create.roblox.com/docs/ui/size-modifiers)).
- **TextScaled ignores the player's `PreferredTextSize`** ([accessibility](https://create.roblox.com/docs/production/publishing/accessibility)). For body text, use a fixed TextSize from tokens plus `AutomaticSize` and `TextWrapped`. Keep TextScaled for big display numbers only. Leave room for longer translations (Spanish runs about 30% longer, from [[roblox-ui-reference]]).
- Touch targets: Roblox gives no number. Use 44 pt (Apple) or 48 dp (Material). The kit's primary button is 52 px high ([[UI Component Kit]]).

## 3. Layouts and flex

| Object | Key properties |
|---|---|
| UIListLayout | FillDirection, SortOrder = LayoutOrder, `Padding` (gaps between items only; use UIPadding for edges), `Wraps`, `HorizontalFlex` / `VerticalFlex`, `ItemLineAlignment` |
| UIFlexItem (on a child) | `FlexMode` = Fill, Grow, Shrink or Custom. With Custom, set GrowRatio and ShrinkRatio (property names not re-checked). |
| UIGridLayout | CellSize, CellPadding, FillDirectionMaxCells. Use it for shop and inventory grids. |
| UIPageLayout / UITableLayout | Carousels / stat tables |

Flex costs a little more than a plain list, and more while resizing or adding items. Use it only where needed ([flex layouts](https://create.roblox.com/docs/ui/list-flex-layouts)). Typical use: equal-width tabs with `HorizontalFlex`, or a slider bar that fills the space between two fixed labels with `FlexMode = Fill`.

## 4. UIStroke

Full release **4 Dec 2025** ([DevForum](https://devforum.roblox.com/t/full-release-uistroke-improvements-scaling-offsets-and-more/3958036)).

| Property | Values / default | Notes |
|---|---|---|
| `Thickness` | float, pixels | Never tween it on text: it flickers and costs performance |
| `StrokeSizingMode` | **FixedSize** (default) / **ScaledSize** | ScaledSize = fraction of the parent's **shortest axis**; on text it follows font size ([guide](https://create.roblox.com/docs/ui/appearance-modifiers)) |
| `BorderStrokePosition` | **Outer** (default) / Center / Inner | Border strokes only |
| `BorderOffset` | UDim | Scale = fraction of the shortest axis, Offset = px. (0.15, 0) pushes out; (0, -16) pulls in. |
| `ApplyStrokeMode` | Contextual / Border | Contextual = text outline. Border = box edge. |
| `LineJoinMode` | Round (default) / Bevel / Miter | Under a UICorner, Bevel and Miter were forced to Round at release. A fix was "in progress"; current status unverified. |
| `ZIndex` | int | Equal ZIndex gives undefined order. Give stacked strokes different values. |
| `Transparency` | float | Independent of the parent. Clear text + visible stroke = hollow text. |

- You can now stack **multiple border strokes** on one object. Only **one contextual** (text) stroke is allowed per object.
- Keep fewer than **300 UIStrokes** on screen for low-end devices. Strokes don't affect layout and can spill past their parent.
- For all-Scale UI, use ScaledSize. Measured packs use about **0.04–0.1** ([[Reference Breakdown - Full Store UI]] uses 0.08 on text).

```lua
local s = Instance.new("UIStroke")
s.StrokeSizingMode = Enum.StrokeSizingMode.ScaledSize
s.Thickness = 0.08 -- 8% of the label's shortest side
s.Color = Color3.fromHex("1e1e1e")
s.Parent = label
```

## 5. UIGradient, UICorner, UIShadow

**UIGradient**: upgraded gradients went to full release on **29 Oct 2026** ([DevForum](https://devforum.roblox.com/t/studio-beta-upgraded-ui-gradients/4846594)).

| Property | Values |
|---|---|
| `Type` | Linear (default), Radial, Elliptical, Conical |
| `TileMode` | Clamp (default), Repeat, Mirror |
| `Scale` | Default 1. Linear: keypoint spread. Radial: outer radius. Conical: sweep angle (below 1 = partial ring). |
| `Offset` / `Rotation` | Fraction of parent size / degrees. Radial ignores Rotation. Conical uses it as the start angle. |

- Radial radius = (width + height) / 4. Elliptical radii = half the width and half the height ([guide](https://create.roblox.com/docs/ui/appearance-modifiers)).
- Performance: stay under **1,000** gradients. Tweening Scale, Offset, Rotation, Type or TileMode is cheaper than tweening Color or Transparency. Two-stop or evenly spaced gradients are fastest. Interpolation is now in linear space. Dark gradients had a known banding regression at release.
- A Conical gradient with Scale tweened from 0 to 1 gives a radial progress ring without textures.

**UICorner**: `CornerRadius` Scale is a fraction of the shortest edge; **0.5 or more makes a pill**. Each corner also has its own radius property (`TopLeftRadius` and so on).

**UIShadow**: BlurRadius (UDim), Offset (UDim2), Spread (UDim2), Inset (default false), ShowBehindParent (default true), Color, Transparency, ZIndex. Mode is Shape (default) or Text. It follows UICorner and Rotation. It does not support Path2D or images. Some features need the "Upgraded UIShadows" beta ([guide](https://create.roblox.com/docs/ui/appearance-modifiers)). The launch date and live-publish status are **unverified**.

## 6. Clipping and CanvasGroup

| Need | Use |
|---|---|
| Rectangular crop | `Frame.ClipsDescendants = true`. It does **not** follow UICorner rounding. |
| Rounded crop of children (dots, shine) | Small `CanvasGroup` with a child UICorner |
| Fade many objects together | One `CanvasGroup`, tween `GroupTransparency` 0 ↔ 1 |
| Fade one object | Its own transparency property |

CanvasGroup facts ([API](https://create.roblox.com/docs/en-us/reference/engine/classes/CanvasGroup.md)):

- It uses extra texture memory. Quality and total memory are capped by the client's QualityLevel. **Above the cap it renders blank.** No numeric cap is published, so don't trust community "1024×1024" figures.
- It only flattens when the ancestor ScreenGui has `ZIndexBehavior = Sibling`.
- Use static sizes. A size change needs a new texture, so never animate `Size` on it.
- `GroupTransparency = 1` does not disable input. Set `Interactable` or `Visible` yourself. The token-guarded open/close state machine is in [[CanvasGroup Clipping Fades and Cost]].
- Don't nest CanvasGroups or wrap every card. Test on the lowest device and quality level.

## 7. UI Styling (StyleSheets)

Full release **20 Jan 2026** ([DevForum](https://devforum.roblox.com/t/full-release-ui-styling-is-officially-released/4275082)).

- **StyleSheet** holds **StyleRules**. A **StyleLink** applies a sheet to the tree under its parent. **StyleDerive** inherits rules and tokens from another sheet (use it for themes).
- Selectors: class (`Frame`), tag (`.ButtonPrimary`), name, pseudo-instances (`::UICorner`), GuiState (hover, press). Tokens are attributes referenced as `$Token`.
- **StyleQuery** (full release 11 May 2026): conditions MinSize, MaxSize, AspectRatioRange, ViewportDisplaySize, PreferredInput, ReducedMotionEnabled, PreferredTextSize. Built-in selectors: `@PreferredInputTouch`, `@PreferredInputGamepad`, `@PreferredInputKeyboardAndMouse`, `@ViewportDisplaySizeSmall`, `@PreferredTextSizeLargest` ([DevForum](https://devforum.roblox.com/t/full-release-stylequery-more-styling-features/4566519)). Prefer built-ins: many StyleQueries on one instance slow things down. A size query that changes size can flicker.
- You can now style multiple and nested pseudo-instances (several UIStrokes, each with a unique name and a different BorderOffset).
- **Transitions** (full release 27 Jul 2026): `StyleRule:SetPropertyTransitions({ ["*"] = TweenInfo.new(0.12), BackgroundColor3 = TweenInfo.new(0.2) })`. They fire on style changes (tags, GuiState), not on layout changes. The transition rule needs a higher Priority than the base rule. Per-property transitions are faster than `"*"` ([DevForum](https://devforum.roblox.com/t/studio-beta-styling-transitions/4646870)). TweenService is not deprecated.

```lua
local touch = Instance.new("StyleRule")
touch.Selector = "@PreferredInputTouch"
touch.Parent = buttonRule
touch:SetProperties({ Size = UDim2.fromOffset(64, 64) })
```

## 8. Input Action System (IAS)

- IAS went to **full release 11 Jun 2026**. It added TouchPosition, TouchPinch and TouchDelta key codes, plus ClampMagnitudeToOne and Vector3Scale ([DevForum](https://devforum.roblox.com/t/full-release-input-action-system-ias-newly-converted-player-scripts/4678416)).
- Structure: `InputContext` (Priority, Sink) → `InputAction` (Bool, Direction1D/2D/3D, ViewportPosition) → `InputBinding`. Listen to `Pressed`, `Released` or `StateChanged`, or call `GetState()`.
- Since 24 Feb 2026, one InputBinding listens to **one** input source. Split multi-key bindings.
- Default player scripts on IAS: opt in with `Workspace.PlayerScriptsUseInputActionSystem`. It becomes the default in **early 2027** and the property goes away mid-2027. Audit forked PlayerModules and `GetControls()` calls now.
- **Input Action Manager** (Window → Input) went to full release 29 Oct 2026. It flags missing per-platform bindings and duplicate key codes ([DevForum](https://devforum.roblox.com/t/full-release-input-action-manager/4965021/1)).
- Give every action a keyboard/mouse, gamepad and touch binding. `InputActionLabel` (auto prompt glyphs) status is **unverified**.

## 9. Accessibility checklist

From [accessibility](https://create.roblox.com/docs/production/publishing/accessibility):

- Over 26% of people have a disability and over 5% are colour-blind. Never use colour alone or sound alone.
- `GuiService.PreferredTransparency` (1 = default, 0 = opaque): multiply each background's transparency by it.
- `GuiService.ReducedMotionEnabled`: set tween time to 0 or swap motion for a fade.
- Honour PreferredTextSize: no TextScaled on body text.

## What changed / what's new in 2025–2026

| Date | Change |
|---|---|
| 4 Dec 2025 | UIStroke: StrokeSizingMode, BorderStrokePosition, BorderOffset, multiple border strokes |
| 20 Jan 2026 | UI Styling (StyleSheets + Style Editor) full release, publishable live |
| 24 Feb 2026 | IAS: one input source per binding |
| 11 May 2026 | StyleQuery full release; multiple and nested pseudo-instances |
| 11 Jun 2026 | Input Action System full release; IAS player scripts opt-in |
| 27 Jul 2026 | Styling Transitions full release |
| 29 Oct 2026 | UIGradient Radial, Elliptical, Conical, TileMode, Scale full release; Input Action Manager full release |
| early 2027 | IAS player scripts become the default (planned) |

UIShadow is documented, but its release status is unverified. No new fonts or rich-text tags were found for 2025–2026 (unverified). UIFlexItem and flex were already live before 2025 ([DevForum](https://devforum.roblox.com/t/flex-features-for-uilistlayout-client-release/3096190)).

## Where the older notes disagreed

| Topic | Older notes | Right answer |
|---|---|---|
| What CanvasGroup is for | [[ui-ux-designer]]: "fades only" | Too strict. It is also the built-in way to clip children to rounded corners ([[CanvasGroup Clipping Fades and Cost]]). Keep it small, static and un-nested. |
| UIGradient Radial/Conical | [[roblox-ui-reference]]: beta | Fully released 29 Oct 2026, with Elliptical added. |
| Input Action System / Manager | [[roblox-ui-reference]]: beta | IAS full release 11 Jun 2026; Manager full release 29 Oct 2026. |
| Stroke thickness on scaled UI | Pixel strokes in [[CanvasGroup Clipping Fades and Cost]] and the Stud pack | Both work. On all-Scale UI, prefer ScaledSize so outlines keep their proportion on every screen. |
| UIShadow on text | [[roblox-ui-reference]] implies it is shape-only | Docs list a Text mode (Spread, Inset and ShowBehindParent ignored there). |
| Theme tokens | [[UI Component Kit]]: "one module or style system" | Use StyleSheets with `$Token` attributes now that Styling is fully released. A Luau token module is only needed for values scripts read. |

## Go deeper

- [[CanvasGroup Clipping Fades and Cost]]
- [[UI Component Kit]]
- [[roblox-ui-reference]]
- [[ui-ux-designer]]
- [[UI Foundations and Responsive Layout]]
- [[UI Motion and Tween Recipes]]
- [[Gamepad and Console UI Navigation]]
- [[Reference Breakdown - Full Store UI]]
- [[UI Index]]
