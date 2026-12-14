---
name: project-mcp-flakiness
description: "Roblox Studio MCP quirks: start_stop_play works in Dimensions but not in the chicken-obby place; Server execute_luau gets its own require() copies; upload_image is images-only; cross-call watchers miss events; timed-out camera captures lock the Edit camera"
metadata:
  node_type: memory
  type: project
  originSessionId: f4cec519-754e-4a13-b401-fc0c5fab7456
  modified: 2026-11-13T21:20:58.895Z
---

Learned across the chicken-obby game (2026-08) and Dimensions (2026-08-24 onward). Condensed 2026-10-27.

**Play and Stop**
- **Dimensions:** `start_stop_play` works; use it yourself ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_self_drive_play|feedback-self-drive-play]]). Check each start or stop really happened with a cheap Edit-datamodel call, which errors "not available in Play mode" while Play runs. With `user_mouse_input` and `screen_capture` that gives fully self-driven tests.
- **Chicken-obby place:** `start_stop_play` never worked there. It returned "Start play hasn't finished yet" in both directions, and the user rejected calls to it twice. Don't call it there, and don't poll `get_studio_state` to double-check the user: they say "play" when Play is running.
- If the Play state looks stale while every other tool works, treat it as Studio's own reporting lag, not a broken connection.

**Server `execute_luau` and `require`**
- It reaches the real running server: `print`, `RemoteEvent:FireClient`, `Players` and `workspace` are all live.
- But `require()` from it returns a FRESH module copy with empty state (DataService says "not loaded", MobRegistry is empty). Never read or change a service's in-memory state that way, and don't trust a "nil / not loaded" result from it.
- What works: fire the real remotes, read the client's view, or inject a real `Script` into ServerScriptService that requires the services. It runs with game permissions ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_live_play_hotswap|dimensions-live-play-hotswap]]).

**Other traps**
- `upload_image` hard-CRASHED Studio when given a .wav (2026-08-27), and unsaved instance edits were lost. Images only. There is no audio upload: the user imports audio and hands over the id.
- A `task.spawn` watcher armed in one `execute_luau` call almost never catches an event triggered in a later call, because round trips take seconds. Add temporary `print`s to the real script and read `get_console_output` instead.
- **Locked Edit camera after a timed-out `screen_capture` with camera_position (2026-10-06):** it left `CameraType = Scriptable`, and the plugin re-applied that after every call. Fix: end the call with `task.delay(1, function() workspace.CurrentCamera.CameraType = Enum.CameraType.Fixed end)`. Prefer captures without camera_position. A Scriptable camera saved into the place also froze the editor across restarts. **Happened again 2026-11-10** (storyboard stills with camera_position; one timed out, the user asked "can you unlock my camera" after a restart). Don't use camera_position captures in Edit for previs; if one times out, apply the fix in the same turn.
- **`screen_capture` skips AlwaysOnTop BillboardGuis (2026-11-09).** A non-AlwaysOnTop probe showed in the same shot.
  To capture a card like the altar's prompt, set its `AlwaysOnTop = false` briefly (`task.delay` it back). Players see
  it normally.
- **PromptShown doesn't fire on a server PivotTo into range (2026-11-09).** To test a ProximityPrompt, move the
  character out of range and back in from the client.
- **`screen_capture` and `user_mouse_input` time out while `execute_luau` works = Studio's window is minimized
  (2026-11-09).** A client probe read RenderStepped 0/s (Heartbeat 240/s) and camera ViewportSize 1x1: a minimized
  Studio draws no frames, so nothing can be captured or clicked, and the loading screen never leaves. Run that probe
  before retrying or blaming the plugin. Only the user can restore the window; never use desktop tooling for it
  ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_no_desktop_capture|feedback-no-desktop-capture]]). Do code-only checks meanwhile, e.g. the server's start-up log lines in
  `get_console_output`.
- **A playtest started while an agent is mid-edit runs the half-written file** (a NewsTicker nil error). Check the
  file's mtime against the Play start before blaming the final code.
- After long instance (non-script) edits, remind the user to save. Only scripts are protected by Script Sync ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_script_sync_conflict_dialog|project-script-sync-conflict-dialog]]).

**Unfocused Studio draws nothing (2026-11-13 afternoon, the Studio the user reopened):** with the window visible, NOT minimized and NOT covered (VS Code on the right third of the primary monitor, Studio the left two thirds), Play read ViewportSize 1x1 / RenderStepped 0 and `screen_capture` timed out in Play AND Edit, until Studio was the FOREGROUND window. Fix used: `scratchpad/polish2/focus.ps1 studio` (Alt tap + SetForegroundWindow; saves the previous foreground window) before a Play test, `focus.ps1 back` after. Tell the user once: while Studio has focus their typing lands in Studio. Only focus for Play tests (keys in Edit could hit shortcuts). No setting found under settings().Studio / Rendering.

**Network drop closes the place (2026-11-13 02:56):** Dimensions is a Team Create place; when the internet drops, Studio logs "Lost connection to the game server (277)" and closes the place itself (MCP then lists the Studio as "Place is not open"). TC keeps every edit made before the drop. Reopen with `Start-Process "roblox-studio:1+launchmode:edit+task:EditPlace+placeId:109457111256227+universeId:10760126773"` (opens a new Studio window with a NEW MCP studio id), then verify the Studio-only changes by searching sources. Studio's auto-recovery file: `%LOCALAPPDATA%\Roblox\RobloxStudio\AutoSaves\109457111256227_AutoRecovery_0.rbxl` - copy it somewhere safe first.
