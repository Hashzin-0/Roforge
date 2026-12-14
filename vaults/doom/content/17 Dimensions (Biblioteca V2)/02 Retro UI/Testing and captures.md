# Testing and captures

## Playtests
1. `start_stop_play` to start, then wait for the game to load.
2. Click the loading screen's PLAY: `user_mouse_input` on
   `Players.LocalPlayer.PlayerGui.LoadingScreen.Backdrop.Style.Armory.Stage.Play`.
3. Open screens by clicking their buttons by path (for example
   `Players.LocalPlayer.PlayerGui.UI.HUD.HUDGui.HUDGroup.SideStack.MapsButton`), or press keys with
   `user_keyboard_input`.
4. Look with `screen_capture`, and read errors with `get_console_output`.
5. Stop it, and wait about 150 s before the next playtest.

Watch out:
- **The save is real.** Never grant anything. On the Roll screen, set `DevMachinePreview` before pressing Spin. On the
  Maps screen, only confirm a Buy if you mean it: it spends real cash.
- Studio's 3D view only renders while its window has focus; the UI always renders.

## Edit-mode captures (looks without a playtest)
Use these when a playtest's view is dark or narrow, or when you need exact framing:
1. Make a preview ScreenGui in StarterGui (IgnoreGuiInset, with a 4:3 root band), and render the module into it with a
   made-up context. Require clones of the modules ([[2. How Claude works on Dimensions]]).
2. Hide the other StarterGui ScreenGuis, and note which ones were visible.
3. For a 3D backdrop, build a map island (`UI/MapPreview.Show`) and apply its LookConfig dimension look. Aim the camera
   with `screen_capture`'s `camera_position` and `look_at_position`.
4. Capture, then crop the band (`tools/crop.ps1`).
5. **Restore everything before the next playtest**, because a playtest copies the Edit place. Delete the preview,
   unhide the ScreenGuis, restore Lighting and the camera, and re-run the bake if you touched the HUD templates.

### Zooming in on one HUD piece
For example, to judge an icon's colours on its tile:
```lua
-- Edit mode. Undo it by re-running .ai/bake-retro-hud.luau.
local group = game.StarterGui.UI.HUD.HUDGui.HUDGroup
local strips = group:FindFirstChild("RetroStrips", true)
if strips then strips.Visible = false end
local rail = group.SideStack
rail.FitScale.Scale = 1.9
rail.AnchorPoint = Vector2.zero
rail.Position = UDim2.fromOffset(40, 75)
rail.StoreButton.Icon.Image = "rbxassetid://<candidate>"
```
To restore it, set `RetroStrips.Visible = true` and run the bake, which resets the rail's scale, position and icons.

## Reading colours
Captures are JPEGs, and JPEG dulls small saturated reds. Zoom in first (above), then sample pixels from the saved
capture (PowerShell's System.Drawing `GetPixel`) and compare them with the source art. A capture's size depends on the
display scaling: on the 175% laptop, a capture was 1920 px wide for 1343 logical px.

## What to check on every screen
- **Every state:** idle, busy, refused (with its message), each tab or mode, wins and their variants.
- **Window sizes:** a narrow window, a short one, and the 175% laptop's scale (crisp edges, no smeared text).
- **Other inputs:** gamepad (focus and keys) and phones (touch, the Device emulator at 801×392), when the phase covers
  them.
- **Layout:** nothing overlaps Roblox's top bar, and nothing important sits under the thumbstick on phones.
- **Edit viewport:** how it looks after a bake.

**Not seen yet:** the Roll screen's refused-spin message, gamepad and phones; the Maps screen on gamepad and phones.
