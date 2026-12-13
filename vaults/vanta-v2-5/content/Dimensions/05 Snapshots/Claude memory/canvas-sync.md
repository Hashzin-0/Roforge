---
name: canvas-sync
description: "Every UI change or edit must also be added to the \"Dimensions HUD remake\" canvas artifact"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 6f86ea1b-75c1-443a-802b-90d5f4776364
  modified: 2026-10-23T12:13:19.540Z
---

After any change or edit to the game's UI, add it to the Dimensions HUD remake canvas
(https://claude.ai/artifact/TaSKqxRoHSzwmaE2SYHYCo) as part of the same task - not only when asked. The developer
said (2026-10-22): "make sure to add change or edit of the UI in the dimensions HUD remake artifact".

**Why:** the canvas is where they see and share the whole UI; a change that only lives in Studio is invisible there.

**How to apply:** after building or changing a screen, put in-game captures (or an updated mock) on the canvas: boards
live under `project/` (publish with root = the artifact-files folder, file_path `project/canvas.json`; uploading
images as assets gives `/_blob/<id>` urls; read any board you haven't read this session before overwriting it).
Retitle or note boards a change makes outdated. Related: [[hud-remake-plan]], [[ui-redesign-feedback]].

Its layout since 2026-10-23 (the developer asked for it organized, with indicators of what they picked, not all black):
- **ONE canvas, no pages.** Splitting it into pages hid every board behind a page switcher; the developer saw "one
  image" and was angry (2026-10-23). Everything stays on the single canvas, in sections stacked top to bottom, each
  under a `title1` note: the cover first (Main.dc.html: title, legend, Built / Next checklists - tick items off
  there), then Lobby HUD, During a wave, the Roll button, Roll screen options, Roll screen in game, Downed + prompts,
  Maps screen. A new screen gets a new section at the bottom (scratchpad `maps/canvas.js` adds one without touching the
  rest; never re-run `roll-screen/organize.js`, it rebuilds pages).
- **Captures when the Studio viewport is narrow or the play view is dark:** render the screen module in Edit mode into
  a ScreenGui with a 4:3 root band, hide the other StarterGui ScreenGuis, build the map island (UI/MapPreview.Show) and
  apply its LookConfig dimension look, `screen_capture` with camera_position, crop the band; restore everything before
  the next playtest (it copies the Edit place).
- **Badges** on every board (retro plate, pixel icon, Press Start 2P): Picked (gold, plus a gold frame), Not picked
  (grey, board dimmed), Built in game (blue), Mock (purple), Reference (orange), Kept as it was (teal), Before (red),
  Assets (green). Board titles carry the same symbols: ★ picked, ✕ not picked, ◆ built, ✎ mock, ◉ reference, ⟲ before.
- **In-game captures** go in as cards (1600x1380): the lobby sky blurred behind, a title, the Built badge, the capture
  in a white-rimmed frame, a one-line caption in VT323.
