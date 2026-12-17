> [!tip] Updated guide: [[Roblox UI Engineering Guide (2026)]]
# Roblox UI/UX reference (Creator Docs, read 2026-10-19)

> To build the screens, see the `roblox-ui-ux` skill (tokens, kit, 1280×720 design root, screen patterns). This file holds the engine facts and the UX rules.

## Contents
1. Containers and safe areas
2. Size, position and constraints
3. Layouts (list, flex, grid)
4. Appearance modifiers
5. Style Editor (tokens and themes)
6. Input: Input Action System, gamepad, touch
7. Accessibility
8. UX principles, flows, onboarding
9. Motion
10. Sources

## 1. Containers and safe areas
- **ScreenGui basics:**
  - A ScreenGui in StarterGui is cloned into PlayerGui on the first spawn.
  - Use several ScreenGuis and toggle `Enabled`. A disabled ScreenGui doesn't render, take input or update.
  - `DisplayOrder` layers ScreenGuis; modals get the highest value.
- **Respawn:** a ScreenGui survives respawn only when `ResetOnSpawn=false` **and** it is a direct child of StarterGui. Inside a Folder, it still resets.
- **`ScreenGui.ScreenInsets`:**
  - **CoreUISafeInsets** (default): use it for anything interactive.
  - DeviceSafeInsets: avoids notches only.
  - TopbarSafeInsets: the strip beside the top-bar buttons.
  - None: full screen, for backgrounds only.
- **Insets API:** `GuiService:GetInsetArea(insets)` returns a Rect. `GuiService.TopbarInset` is dynamic, so listen for changes.
- **Hiding Roblox UI:**
  - `StarterGui:SetCoreGuiEnabled(Enum.CoreGuiType.Backpack, false)` and similarly for PlayerList, Health, Chat, EmotesMenu and SelfView.
  - `GuiService.TouchControlsEnabled = false` hides the thumbstick and jump button. Do this only if you replace them.
- **Native notifications:** `GuiService:SendNotification({Title, Text, Icon, Buttons, ...})`.
- **Console detection:** don't use `IsTenFootInterface()`. Use `ViewportDisplaySize` and `UserInputService.PreferredInput`.

## 2. Size, position, constraints
- **UDim2:** Scale + Offset. Prefer Scale, but cap it so a panel isn't huge on a 4K TV (`UISizeConstraint`).
- **AnchorPoint:** (0.5, 0.5) centres the element, and size grows out from the anchor.
- **ZIndex:** with `ZIndexBehavior = Sibling`, children draw above parents and siblings sort by ZIndex.
- **Reserved zones:** on mobile, the **bottom-left (thumbstick) and bottom-right (jump)** are taken. Don't put critical UI there.
  - Place custom action buttons beside the JumpButton: find it in PlayerGui and size them at about 0.8× its size, about 20 px to its left.
- **Thumb zones:** a button 40% down the screen is easy on a phone and nearly unreachable on a tablet. Test both.
- **Context-based UI:** use ProximityPrompts instead of permanent "Open" buttons.
- **Constraints:**
  - `UIScale` multiplies everything inside, including strokes and corners. Use it for hover pops and zoom.
  - `AutomaticSize`: Size becomes the minimum, and the element grows to fit content. Use `AutomaticCanvasSize` for ScrollingFrames.
  - `UISizeConstraint` and `UIAspectRatioConstraint` **override layouts**.
  - `UITextSizeConstraint`: don't set MinTextSize below **9**.
- **TextScaled trap:**
  - TextScaled ignores the player's `PreferredTextSize`, and UITextSizeConstraint clamps it.
  - **Prefer a fixed TextSize from tokens, plus AutomaticSize and TextWrapped.** This also helps localisation (Spanish runs about 30% longer).
- **Touch targets:** use at least 44 pt (Apple HIG) or 48 dp (Material). Roblox gives no number, so these are external guidance.

## 3. Layouts
- **UIListLayout:**
  - Properties: FillDirection, SortOrder = LayoutOrder (negate it to reverse), alignment, `Wraps`, `Padding` (between items only; use UIPadding for the outer edges).
  - **Flex:** `HorizontalFlex` / `VerticalFlex` make equal-width tabs; `ItemLineAlignment = Stretch`.
  - Flex costs a little performance on resize. Add it only where it's needed.
- **UIFlexItem** (on a child): FlexMode Fill, Grow, Shrink or Custom. Example: a slider bar between fixed labels.
- **UIGridLayout:**
  - Properties: CellSize, CellPadding, FillDirectionMaxCells. Use it for shop and inventory grids.
  - A child with a larger MinSize spans several cells.
- **Other layouts:** UITableLayout for stats tables; UIPageLayout for carousels.

## 4. Appearance
- **UIStroke:**
  - Properties: Thickness, `ApplyStrokeMode` (Contextual/Border), `BorderStrokePosition` (Center/Inner/Outer), `LineJoinMode`.
  - **Don't tween Thickness on text**: it re-rasterises the text and flickers.
- **UICorner:** Scale 0.5 or more gives a pill. Each corner has its own radius property.
- **UIGradient:** Color, Transparency, Rotation, Offset. A beta adds Radial, Conical and tiling.
- **UIShadow** (new): BlurRadius, Offset, Spread, Inset. It follows UICorner.
- **CanvasGroup:**
  - Use it for **whole-group fades** with `GroupTransparency`.
  - It costs texture memory and renders **blank above the memory cap**.
  - Keep it a fixed size and don't use it as a default container.

## 5. Style Editor (UI tab)
- **Setup:** "Create Design" makes ReplicatedStorage/Design. Leave BaseStyleSheet alone and edit your own StyleSheet.
- **Tokens:** attributes on a token sheet, referenced as `$Token`. Types: Color3, Font, UDim, UDim2, number, TweenInfo.
- **Rules:**
  - Selectors: Class (`Frame`), Tag (`.ButtonPrimary`), `::UICorner` modifiers, GuiState (Hover/Press), Name.
  - Queries: `@ViewportDisplaySizeSmall/Medium/Large`, `@PreferredInputTouch`.
- **Transitions:** declarative hover tweens.
- **Themes:** swap with `StyleSheet:SetDerives()`.
- This is the in-engine twin of a Figma token file. Keep the names identical in both (Vanta: Figma first, then 1:1 in Roblox).

## 6. Input
- **Input Action System:**
  - Structure: `InputContext` (Priority, Sink) → `InputAction` (Bool, Direction1D/2D/3D, ViewportPosition) → `InputBinding` (KeyCode, composite directions, `UIButton` for touch, Scale).
  - Store them in `ReplicatedStorage/Inputs`.
  - Events: `Pressed`, `Released`, `StateChanged`, or poll with `GetState()`.
  - **Every action needs a KBM, gamepad and touch binding.** The Input Action Manager (beta) flags missing bindings in yellow and duplicates in red.
  - `InputActionLabel` (beta) shows the right prompt glyph automatically.
- **Reserved keys:**
  - Always: Esc/Start, F9, F11, F12.
  - Unless you disable the feature: `/` chat, Tab player list, `` ` `` backpack, 0–9 tools.
- **Gamepad:**
  - Mapping: A accept, B back, left stick move, right stick camera, triggers primary actions, bumpers/X/Y secondary.
  - UI selection: `GuiService.SelectedObject`, `GuiService:Select(parent)`, `NextSelectionUp/Down/Left/Right`, `SelectionGroup`.
  - **Trap focus inside modals** with `AddSelectionParent`.
- **Haptics:** `HapticEffect` (UIClick, GameplayCollision...) with `:Play()`.
- **Mobile:** the majority of sessions are on mobile. `ScreenOrientation` defaults to LandscapeSensor.
- **UIDragDetector:** for sliders, dials and draggable windows.
  - Settings: DragStyle TranslateLine/Plane/Rotate, bounds, and `AddConstraintFunction` for snapping.

## 7. Accessibility
- Some 26% of people have a disability, and over 5% are colour-blind.
- **Never rely on colour alone, or on sound alone.**
- **Player settings to respect:**
  - `GuiService.PreferredTransparency`: multiply each element's background transparency by it.
  - `GuiService.PreferredTextSize`: honour it by using AutomaticSize rather than TextScaled.
  - `GuiService.ReducedMotionEnabled`: replace motion with fades, or make tweens instant.
- **Text and contrast:** use a large, high-contrast sans font; avoid thin or decorative fonts. Give volume controls per group (SFX, music, voice).

## 8. UX principles
- **Prioritisation:** an information hierarchy, with contextual UI.
- **Attention:** use colour, size, space, proximity and motion, but **sparingly**.
- **Visual language:** a consistent icon set; buttons drawn as buttons.
- **Conventions:** X closes, grey means disabled, a lock means locked, red price means unaffordable, health is green.
- **Feedback:** hover, press and release states; a sound on purchase; progress bars.
- **Flows:** write player-goal use cases and draw flow charts. Count taps on mobile.
- **Shops:** make the best-value pack larger; group items by proximity; mark premium tiers (e.g. a gold stripe).
- **Psychology (external):**
  - Fitts's law: big, near targets for frequent actions.
  - Hick's law: fewer choices per screen.
  - Gestalt: proximity and similarity group items.
  - Celia Hodent's *The Gamer's Brain*: perception, attention, memory, motivation.
- **Onboarding:** see `game-designer` → FTUE, covering visual cues, just-in-time tutorials and timed hints.
- **Testing:** A/B test UI with Experiments; toggle it live with Configs. Playtest with think-aloud.

## 9. Motion
- **Tweens:** `TweenService:Create(obj, TweenInfo.new(t, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), props):Play()`.
  - Use Back, Elastic or Bounce for overshoot.
  - `TweenPosition` and `TweenSize` are deprecated.
- **Common recipes:**
  - Hover: `UIScale` 1 → 1.05.
  - Fade: CanvasGroup `GroupTransparency`.
  - Typewriter: `MaxVisibleGraphemes`.
- **Reduced motion:** honour `ReducedMotionEnabled`.

## 10. Sources
- create.roblox.com/docs/en-us/production/game-design/ui-ux-design (B), /onboarding (B), /onboarding-techniques (I)
- …/production/publishing/accessibility (B), /adaptive-design (B), …/projects/cross-platform (I)
- …/ui/on-screen-containers (I), /position-and-size (I), /size-modifiers (I), /list-flex-layouts (I), /grid-table-layouts (I), /appearance-modifiers (I), /animation (I), /styling/editor (I), /ui-drag-detectors (I)
- …/input/input-action-system (I), /gamepad (B), /mobile (B)
- reference GuiService (A), CanvasGroup (A)
- Showcase place: Interactivity Showcase roblox.com/games/132115384567250
- Not fetched (search for them): React-lua (github.com/jsdotlua/react-lua), Fusion (github.com/dphfox/Fusion), Vide (github.com/centau/vide); Celia Hodent, *The Gamer's Brain*
