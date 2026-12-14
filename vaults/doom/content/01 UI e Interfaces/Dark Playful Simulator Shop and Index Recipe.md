---
tags: [roblox, ui, simulator, shop, pet-index, vfx]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/ViewportFrame
  - https://create.roblox.com/docs/ui/viewport-frames
  - https://create.roblox.com/docs/reference/engine/classes/UIScale
  - https://create.roblox.com/docs/reference/engine/classes/UIGradient
  - https://create.roblox.com/docs/reference/engine/classes/UIStroke
  - https://create.roblox.com/docs/reference/engine/classes/ScrollingFrame
  - https://create.roblox.com/docs/reference/engine/classes/TweenService
  - https://create.roblox.com/docs/reference/engine/enums/EasingStyle
  - https://create.roblox.com/docs/reference/engine/enums/Font
  - https://create.roblox.com/docs/production/publishing/adaptive-design
---
# Dark Playful Simulator Shop and Index Recipe

This recipe distills the written build notes in Test 005 - Recreate a pro dev One-Shot Simulator UI. It does not re-analyze the reference video, transcript, or saved frames. The values labeled **Test 005 report** come from that existing note; they are not independent pixel measurements. Use them as a repeatable prototype direction, not as a verified match to another game's art.

## Visual tokens from the recorded build

| Element | Test 005 report | How to apply it |
|---|---|---|
| Main window | Charcoal `RGB(42, 44, 52)` | Use for the body behind one large scrolling content region. |
| Background dots | White circles, 3 px, spaced 18 px, `BackgroundTransparency = 0.94` | Tile them behind content; keep labels and item art above the pattern. |
| Header bar | 52 px gradient bar | Use the same height across shop, index, and event panels. |
| Header stripes | Three diagonal white stripes, 30° rotation, `BackgroundTransparency = 0.72` | Use as a low-contrast layer behind the title; keep their size and placement consistent. |
| Title and outlines | `Enum.Font.FredokaOne`; dark strokes 2.5–3 px | Start at 3 px for panel and title hierarchy. Reduce to 2.5 px on small labels if the stroke closes letter shapes. [Font enum](https://create.roblox.com/docs/reference/engine/enums/Font) · [UIStroke](https://create.roblox.com/docs/reference/engine/classes/UIStroke) |
| Panel opening | One window at a time; scale pop from `0.75` to `1` with `Enum.EasingStyle.Back` | The range is recorded; the duration was not. The 0.18-second duration below is a new proposal. |

The test note reports a layout score near 8/10 and an art score near 5/10, both awaiting Vanta's score. It also reports code-drawn icons and voxel pets inside `ViewportFrame`s. It does not establish a production image-art pipeline or prove responsive behavior on every device. Test 005

## Screen composition

### Shop

- Use one long vertical `ScrollingFrame`. Keep the currency and close control in a fixed header outside the scroller.
- Put a right-side category rail just outside the content edge. The recorded labels were Featured, Passes, Speed, Money, and Stars; include only categories the game actually has.
- Make each category button move the scroller to its matching section by setting `CanvasPosition` in pixels. `ScrollingFrame.CanvasPosition` exposes that offset; wait for UI layout before measuring target positions. [ScrollingFrame](https://create.roblox.com/docs/reference/engine/classes/ScrollingFrame)
- Build the featured egg banner with a `New!` badge, title, limited-time label, real countdown source, pet odds, a large chase-pet view, and four price buttons. The displayed prices, countdown, and odds must come from the live catalog/configuration; a visual prototype alone must not imply a valid offer.

### Pet Index

- Divide the main scroller into area rows. Start with one tall area-art card, a 4×2 set of rarity-colored pet tiles, and a progress label such as `n/8`.
- Keep a selected-pet panel on the right, with its name and state in text. Put reward claims in a separate green panel so a collection reward is not confused with a purchase.
- Show undiscovered pets with the same 3D viewport, `ImageColor3 = Color3.new(0, 0, 0)`, and `ImageTransparency = 0.45`, with a `???` label. This is the Test 005 report; confirm that the item stays recognizable enough to read as intentionally locked.
- Keep a bottom `Unlocked: x/y` status and separate World/Limited filters. Do not use a hidden item's name or stats as a client-side reveal.

### Settings and HUD

- Build settings as simple rows: title, short helper line, then one visible control. The recorded version used yellow volume sliders and ON/OFF pill switches. Always show the current value as text/state, not color alone.
- Put Shop and Index buttons in the left-middle HUD, Slow Mode close to those buttons, and currency totals at bottom-left. Reserve consistent space for mobile touch targets and safe-area insets.
- Treat purchase, claim, equip, and saved-settings logic as separate systems. Test 005 reports that its build had no purchase or claim logic; visual buttons do not prove server actions or persistence.

## Scale and entrance motion

The recorded approach designs in 1080p offsets and sets one root `UIScale.Scale` to `viewportHeight / 1080`. `UIScale.Scale` multiplies the parent's `AbsoluteSize`, but this height-only rule is not a verified all-device layout. Check width, safe areas, text expansion, and touch sizes; use a reflowed narrow layout instead of shrinking every control on phones. [UIScale](https://create.roblox.com/docs/reference/engine/classes/UIScale) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

For a new 16:9 fit proposal, use `math.min(viewportSize.Y / 1080, viewportSize.X / 1920)` as the root scale. Reflow to a vertical category row and one-column cards when the content width falls below 620 px; those breakpoints are authored starting values, not Test 005 measurements.

The recorded pop starts at `0.75` and settles at `1`. A concrete timing proposal is:

```lua
local TweenService = game:GetService("TweenService")
local openScale = popup:FindFirstChildOfClass("UIScale")
openScale.Scale = 0.75
TweenService:Create(
    openScale,
    TweenInfo.new(0.18, Enum.EasingStyle.Back, Enum.EasingDirection.Out),
    { Scale = 1 }
):Play()
```

`Back` easing overshoots slightly before returning to its target. The 0.18-second timing and one-window-at-a-time policy are design proposals. Esc may close the topmost modal, but close it only when the UI owns that input; preserve controller Back and visible close-button behavior too. [EasingStyle](https://create.roblox.com/docs/reference/engine/enums/EasingStyle) · [TweenService](https://create.roblox.com/docs/reference/engine/classes/TweenService)

## Featured banner shimmer and event glitch proposals

Test 005 reports no shimmer or glitch treatment on its featured banner/event. These are proposed no-upload layers, not effects observed in the test:

1. Make a white overlay `Frame` the same size as a rectangular banner, set `BackgroundTransparency = 0`, and place one `UIGradient` on it. Set the gradient to 30° and use transparency keypoints `(0, 1)`, `(0.48, 1)`, `(0.5, 0.35)`, `(0.52, 1)`, `(1, 1)`. This leaves one narrow highlight band.
2. Set `Offset = Vector2.new(-1, 0)` and tween `Offset` to `Vector2.new(1, 0)` over `0.55` seconds with Linear easing. Run one sweep when the featured event opens or changes; do not continuously sweep every card. Roblox documents `Offset` as a translation scaled to the parent size and recommends animating Offset or Rotation instead of repeatedly rebuilding Color/Transparency sequences. [UIGradient](https://create.roblox.com/docs/reference/engine/classes/UIGradient)
3. For one brief glitch accent, duplicate only the event title twice behind the main title. Use cyan `#55DFFF` at `TextTransparency = 0.45`, position `(-2, 0)` px; use magenta `#FF58C8` at `TextTransparency = 0.45`, position `(2, 0)` px. Show both for `0.05` seconds, shift them to `(-4, 0)` and `(4, 0)` for `0.04` seconds, then hide them. Trigger once on event open; do not loop or use the duplicated labels as accessible text.
4. If the experience offers reduced motion, disable the glitch and leave the highlight static. Check clipping at the banner edge; rectangular clipping is sufficient for a rectangular banner. Rounded clipping with `CanvasGroup` has its own memory and device checks in [[CanvasGroup Clipping Fades and Cost]].

The shimmer and glitch timings/colors are proposals. No Studio image or animation was made for this recipe.

## ViewportFrame camera recovery after cloning

Test 005 reports pet views were blank in Play because `CurrentCamera` was `nil` after `StarterGui` cloned into `PlayerGui`. Its recorded fix was to assign each viewport its child Camera again after the clone. Creator Hub confirms `CurrentCamera` defaults to `nil` and is not replicated; `ViewportFrame` requires a camera to render. [ViewportFrame API](https://create.roblox.com/docs/reference/engine/classes/ViewportFrame) · [Viewport frames](https://create.roblox.com/docs/ui/viewport-frames)

Run a client-side rebind after the screen is in `PlayerGui`:

```lua
local function rebindViewportCameras(screenGui: ScreenGui)
    for _, object in ipairs(screenGui:GetDescendants()) do
        if object:IsA("ViewportFrame") then
            local camera = object:FindFirstChildOfClass("Camera")
            if camera then
                object.CurrentCamera = camera
            end
        end
    end
end

rebindViewportCameras(screenGui)
```

Call the helper after the screen clone and again after creating dynamic viewport cards. The test's saved result supports the rebind as a specific recovery for that build; it is not a substitute for checking the actual camera, model parent, lighting, crop, and client view in Play. `ViewportFrame` has its own lighting and does not render world shadows or post-processing, so match its look using `Ambient`, `LightColor`, and `LightDirection`, not Lighting effects.

## Evidence and verification limits

- Test 005 reports Edit-mode captures need explicit `camera_position` and `look_at_position` to show the world, GUI, and viewport models together. This is a test-tool observation, not a Creator Hub API guarantee.
- The same test reports old disabled test GUIs can reappear in Play. Remove or move stale test screens from the active startup path during a later authorized build; do not assume `Enabled = false` on an old GUI is cleanup.
- Keep helper configuration tables separate from Instance properties. Test 005 reports a custom `StrokeT` option crashed a generic property-copy helper; whitelist real properties before assigning.
- A match to the written test recipe does not show that its reference clip was matched. The reference video and transcript were not re-reviewed for this note.

**Back:** [[UI Index]]
