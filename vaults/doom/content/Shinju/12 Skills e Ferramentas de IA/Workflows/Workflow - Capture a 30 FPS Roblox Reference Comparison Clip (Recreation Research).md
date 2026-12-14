---
tags: [workflow, research, capture, video, roblox]
updated: 2026-11-03
sources:
  - https://create.roblox.com/docs/reference/engine/classes/StudioCaptureService
  - https://create.roblox.com/docs/reference/engine/classes/CaptureService
  - https://create.roblox.com/docs/reference/engine/classes/RunService
  - https://create.roblox.com/docs/performance-optimization/microprofiler/task-scheduler
  - https://obsproject.com/kb/OBS-Studio-Overview
  - https://obsproject.com/kb/sources-guide
  - https://obsproject.com/kb/game-capture-source
  - https://obsproject.com/kb/encoding-performance-troubleshooting
  - [[Workflow - Digest]]
---
# Workflow - Capture a 30 FPS Roblox Reference Comparison Clip

**Goal:** capture repeatable UI/effect footage at the reference frame size and compare corresponding moments. This recipe is **doc-checked but untested**; this queue forbids Studio use.

## Capture route and constraints

- Roblox `StudioCaptureService` is a Studio-only **plugin** API for viewport screenshots; it requests permission and captures a requested region/size, but it does not record video.
- Roblox `CaptureService:StartVideoCaptureAsync()` records gameplay until stopped or its `30s` time limit; capture parameters are currently non-operational, so it does not set a specific FPS or resolution. It is not a Studio editor recorder.
- For a controlled local clip, use OBS screen capture on the Studio Play client. Set **Settings → Video → Base (Canvas) Resolution** and **Output (Scaled) Resolution** to the reference dimensions; set **Common FPS Values = 30**. Example: for the linked 854×480 source, use 854×480 for both. OBS docs say output resolution controls recording size and common FPS should match the desired output rate.

## Recipe (untested)

1. Open the same Studio place in Play mode, reproduce one UI/effect sequence from a fixed initial state, and set the client window to the reference aspect ratio. Keep the same camera, graphics quality and lighting on every take.
2. In OBS add a Display Capture source; turn **Capture Cursor** off. Crop away Studio ribbon, toolbars and desktop chrome so the canvas contains only the game view; set an exact crop in **Edit Transform** or crop with Alt-drag, then fit to canvas.
3. Set both OBS resolutions to the measured reference dimensions and **Common FPS Values** to `30`; select a recording encoder and local recording path in Output. Start recording before triggering the sequence and keep the cursor outside the action area.
4. Start each take from the same clean state. Record a short pre-roll, trigger the event at a visible cue, and record through the settle. Align the reference and new clip on that cue, not on recorder start time.
5. Inspect OBS status for rendering/encoding lag. If frames are missed, reduce output resolution or scene load, close other GPU-heavy apps, or retry at 30 rather than raising FPS. Do not claim fixed visual timing when the client dropped frames.
6. Compare extracted frames at the same timestamps using the digest frame workflow; keep source resolution and aspect unchanged, and record the alignment offset plus any dropped/duplicated frames.

## Determinism and frame checks

- `RunService:BindToSimulation(fn, Enum.StepFrequency.Hz30)` is a fixed-frequency simulation callback independent of render rate, but it is only available when `Workspace.UseFixedSimulation` is enabled. It does **not** lock the renderer or OBS capture to 30 unique frames/s; Roblox targets 60 FPS by default and can fall below it.
- `PreRender` fires before rendering and is client-only; do not perform expensive work there because rendering waits for it. `Heartbeat`/`PreRender` timing can vary with client load. A recorded file set to 30 FPS may therefore repeat/drop images if the client misses frames.
- For deterministic stills, a Studio plugin can call `StudioCaptureService:CaptureScreenshot()` with explicit `Position`, `CaptureSize`, `OutputSize`, `Format` and `UICaptureMode`; the image is available asynchronously and can fail if the requested region is unavailable.
- Mark run data `untested` until checked: output width/height, encoded FPS and duration; frame count vs duration×30; OBS render/encode lag counters; and frames at event start, peak and settle.

**Quality checks:** viewport-only crop; cursor hidden; same size/aspect; compare on the same event cue; use screenshots for exact stills.

**Pitfalls:** a 30 FPS encoder setting does not force Roblox to render at 30 FPS. Studio screenshot API requires a plugin and permission. Roblox video capture exposes no FPS/resolution setting.

**Lessons from tests:** none run; recipe untested.

**Back:** [[Workflow Index]]
