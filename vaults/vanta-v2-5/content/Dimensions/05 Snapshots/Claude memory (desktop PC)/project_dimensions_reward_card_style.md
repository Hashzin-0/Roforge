---
name: project-dimensions-reward-card-style
description: "Dimensions rewards window went retro pixel (Sweetie 16, Press Start 2P, black outlines, hard shadows) after the user called the glossy glow version \"AI\"; asset ids + Edit-mode preview harness"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-09-17T02:39:13.693Z
---

History (2026-09-16): the user first picked a glossy reference (glowing tall cards, frosted glass, gradients) for the daily rewards. Once it was built they asked to "remove the tile background, and try to make it look more retro and less AI". The rewards window in `StarterPlayerScripts/UI/RewardsController.luau` is now an old console menu.

**Why:** soft glows, gradients, glassmorphism and light sweeps read as generic "AI" UI to this user (the smooth motion itself was fine, see Animation below). The game's HUD icons are pixel art from the 16x16 pack, so a retro look fits the game.

**Shared module (2026-09-16):** `StarterPlayerScripts/UI/RetroKit.luau` holds the palette, art ids, text/image/chunky-button/segment-bar/sparkle helpers, and `RetroKit.Shell` (the window with a Modal backdrop, smooth pop, B-to-close and viewport rescale) plus `bindHudButton` (HUD pip). RewardsController and RebirthController are both built on it, and RebirthCelebration uses it for its pixel banner. The user asked for the Rebirth window to be redone "like the last one" after calling the old Gotham/texture version ugly. **Build any new window on RetroKit.**

**How to apply:** for new windows and reward screens, default to the retro language unless the user asks otherwise (the HUD button formula in [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_dimensions_ui_style|project-dimensions-ui-style]] still stands for the HUD itself):
- **Palette:** Sweetie 16 only (`Color3.fromHex`): ink 1a1c2c, steel 333c57, slate 566c86, silver 94b0c2, yellow ffcd75, orange ef7d57, red b13e53, purple 5d275d, green 38b764, lime a7f070, sky 41a6f6, cyan 73eff7.
- **Font:** `Font.fromEnum(Enum.Font.Arcade)` (= Press Start 2P). It renders about 0.55 em wide (size 16 = 9px per glyph; measure with `TextService:GetTextSize(..., Enum.Font.Arcade, ...)`). The user asked for bigger text ("looks small to the eye"), so the floor is 12 for notes, 14-18 for values and labels, 20-24 for buttons and card headers, and 32 for window titles. After any size change, check `TextLabel.TextFits` on every label on desktop and on the device-simulator phones.
- **Studs:** the user wanted the HUD stud texture "over all this". `RetroKit.studs(surface)` uses 75126840153671, tiled at 44 px, with transparency 0.7 on dark surfaces and 0.8 (`STUD_TRANSPARENCY_BRIGHT`) on coloured bands and buttons. It goes on every panel, card, band, row, tile and chunky button, under the content.
- **Shapes:** square corners, with the UIStroke `LineJoinMode = Miter` (otherwise the corners round off). Black outlines, and a solid black offset block behind as the shadow.
- **Buttons:** "chunky": a flat face on a darker lip, pressed by shifting the face down 3px.
- **Pixel art:** `ResampleMode = Pixelated`, displayed at multiples of 16.
- **Animation: SMOOTH, not retro.** The user said stepped "retro" animation "just seems the game is laggy" (2026-09-16). Keep the pixel LOOK, but make every motion smooth: tweens (Back/Quad/Quart), sine pulses (`RetroKit.pulse`) for glowing edges and bobbing, per-frame easing for hover. For small looping moves use `RetroKit.nudge` (it shifts AnchorPoint), because UDim2 offsets are whole pixels and a 3px bob written through Position visibly ticks.
- **Uploaded pixel icons (32x32 from the 16x16 pack):** coins 134558816707728, potion 78630591279783, key 83113171927592, star 138088700161128, shield 95717419762254, bomb 87904327605227, chest 76940741293960 (the same asset as the LOOT button — uploads dedupe identical files), clock 72188786984795, checkmark 99864711311962, lock 112602383605615. The kill feed's pixel sparkle is 96579939262352.
- **Retired assets from the glossy version** (still uploaded, unused): white knockout glyphs, the soft glow 115193092214618, the ray burst.

**Responsive + input rules** (the user asked for "your Roblox UI skills" to be used — the project `roblox-gui` skill plus the Studio MCP skills `rbx-device-simulator-lua` and `rbx-docs-search`):
- **Layout:** lay the window out in design pixels, pick the arrangement that shows biggest (daily cards 4+3, 7 in a row, or 3 per row), and scale with a UIScale. Never go below 0.7 (the pixel font becomes unreadable); scroll with a ScrollingFrame instead. On consoles (`GuiService:IsTenFootInterface()`) allow up to 1.4.
- **Mouse lock:** the FPS CameraController re-asserts `MouseBehavior.LockCenter` every frame. A visible `GuiButton.Modal = true` overrides that (UserInputService docs), so put `Modal` on the window backdrop.
- **Input:** use `.Activated`, not `MouseButton1Click`. Grow small buttons with invisible hit areas (about 42pt at 0.7 scale). For gamepads: set `GuiService.SelectedObject` to the claimable item, bind ButtonB to close, and give buttons a scale-sized custom `SelectionImageObject`.
- **ScrollingFrame:** `CanvasPosition` is in on-screen (post-UIScale) pixels, so convert from design units using AbsoluteSize ÷ Size.Offset. Set it only after the open animation, because the engine clamps it against the smaller canvas mid-animation.
- **Device simulator:** `SetOrientationAsync` errors unless a phone or tablet is already active, so set the device first. The game's ScreenOrientation is Sensor, so test portrait too. Always call `StopSimulationAsync()` afterwards.
- **Existing HUD issue (reported 2026-09-16, not fixed):** on phones the fixed-size HUD button column overlaps the wave bar and the Start Wave buttons.

**Preview without Play:** in Edit mode, `loadstring` the controller source with text patches:
- use StarterGui as the PlayerGui and rename the copy RewardsPreview;
- drop the HUD binding and the FireServer calls;
- turn each `X.OnClientEvent:Connect(function` into `__preview.x = (function`;
- stub UISfx.

Then call Init, feed it fake state, set the window's UIScale to about 1.4 and take a `screen_capture`. Slow the `task.wait` inside an animation to catch it mid-flight. Destroy `StarterGui.RewardsPreview` afterwards. `_G` was nil in the MCP thread then; probe it first ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_edit_mode_verification|dimensions-edit-mode-verification]]). To get a fresh disk file into a running Play session, use the server-datamodel HttpGet route in [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_live_play_hotswap|dimensions-live-play-hotswap]].
