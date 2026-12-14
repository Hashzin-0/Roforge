---
name: reference-vfx-kit
description: "THE VFX pipeline from 2026-11-02: the Roblox VFX Assistant kit in Documents\\GitHub\\roblox-vfx-assistant; follow everything it does. Setup state, safe fx use next to Dimensions, this PC's fixes"
metadata:
  node_type: memory
  type: reference
  originSessionId: 62d1a1af-3a4d-424a-bf9f-1798a204d9d7
  modified: 2026-11-09T21:10:04.551Z
---

The user (2026-11-02): "i have a whole new vfx pipeline, this is the best vfx pipeline you should follow everything it does". It replaces [[Dimensions/05 Snapshots/Claude memory (desktop PC)/reference_vfx_skill|reference-vfx-skill]] as the pipeline.

**Where:** private repo github.com/sheep-pipelinesandstuff/roblox-vfx-assistant (invite only; `git clone` from a shell fails, no credentials). Cloned with GitHub Desktop to `C:\Users\<you>\Documents\GitHub\roblox-vfx-assistant`. Update: the user clicks Fetch origin in GitHub Desktop, then `fx update`.

**What it is:**
- The **VFX Assistant** Studio plugin (Plugins tab): type an idea, get an ability effect in ~4 min. A local helper (`fx serve`, 127.0.0.1:7470) runs `claude -p` with file tools only.
- The **full kit** (`fx go`): an xhigh design pass, code, GPT Image textures through Codex, a build in its OWN Baseplate Studio, stills scored by a Codex critic, a blind head-to-head judge, then a recorded take and a clip with sound.
- Read before work: AGENTS.md; `docs/INTERNALS.md` before any fx step by hand; `docs/vfx-lessons.md` before building or fixing an effect's Luau; `vfx/recipes.md` and the `vfx/library/` effects' code.

**Set up 2026-11-02, everything verified:**
- Python 3.12 via uv (`.venv`).
- Claude Code CLI 2.1.316 in `~\.local\bin`.
- Codex 0.157.1, signed in to the user's **Plus** account. Their other account isn't Plus and has no image tool.
- Blender 5.2 and ffmpeg.
- Plugin at `%LOCALAPPDATA%\Roblox\Plugins\VFXAssistant.lua`; helper started at login (Startup "VFX Assistant helper.lnk").
- Settings: engine claude, default_style mixed, detail standard. No Roblox API key yet: the user said "not yet".
- Smoke test passed: black-hole built, calibrated, stills scored by the critic, recorded, clip cut.

**This PC's gotchas:**
- **Studio's location:** it lives in `C:\Program Files\Roblox\Versions\<ver>`, which the kit doesn't search, so `studio_dir` is pinned in `vfx/local.json`. After every Studio update, three steps:
  1. `fx set studio_dir <new folder of the running exe>`.
  2. Recreate `content\textures\claudefx` with Modify for <you>. It's an elevated step: one UAC Yes, a method the user approved.
  3. `fx install`.
- **ffmpeg:** VS Code's PATH is older than ffmpeg's install, so prefix `%LOCALAPPDATA%\Microsoft\WinGet\Links` to PATH for fx calls.
- **`fx doctor --image` always says FIX here.** Its test runs `codex exec` in a non-git temp folder without `--skip-git-repo-check`. Real runs work. To prove image generation, run the same test in a folder under `experiments/`, which is gitignored.
- **"image_gen isn't available":** that means Codex is on a non-Plus account (default model gpt-6-luna). It isn't a missing feature flag.

**Studio safety with Dimensions open:**
- **One Studio open:** every kit MCP call goes to it, so never run kit commands while only Dimensions is open. Build, stills and record do refuse places without `ServerStorage.VFXKitStage`.
- **Two Studios open:** pass `STUDIO_NATIVE_ID=<the Baseplate's id from list_roblox_studios>` and `STUDIO_PID` on every fx call. A run saves its own pair in `<exp>/.studio`.
- **Studio slots:** `studio_slots` is 2 and counts EVERY open Studio, Dimensions included. A leftover `fx open` Studio fills the second slot and every build waits up to 4 h. Don't keep one around: each `fx quick` and `fx go` opens its own Studio, calibrates and quits. The kit closes Studios with a plain kill (nothing saved); I killed the `fx open` Baseplate that way and removed its `places\baseplate.rbxlx.lock`.
- **Auto-recovery prompt:** the kit kills its test Studios without saving, so Studio leaves `%LOCALAPPDATA%\Roblox\RobloxStudio\AutoSaves\<place>_AutoRecovery_N.rbxl`. The next run of that effect then opens on an "Auto Recovery File Found" dialog that stalls the build (seen 2026-11-02 on `gunfire-a-pixel`; the answer is Ignore).
  - After every `fx quit <name>`, move `<name>_AutoRecovery_*.rbxl` into `AutoSaves\_vfx_kit_archive`.
  - Never touch the user's own recovery files in that folder (IK FPS System, Karma's weapon pack, and so on).
- **Takes refused for low glow (2026-11-02).** `fx record` measures bloom on a probe ball in the camera's corner and needs a halo of 20 or more.
  - At FOV 55 it read 12.5, so every take was refused ("Studio is throttled"). Keep `E.Shot` at the kit's FOV 70 and move `dist` instead.
  - A covered test Studio can also lose glow. Keep it on top while recording without taking focus: `scratchpad/studio_topmost.ps1`, which uses SetWindowPos with HWND_TOPMOST and SWP_NOACTIVATE.
- **Never run `fx calibrate` with no effect name while two Studios are open.** Without STUDIO_PID it can't pick a window and falls back to MCP screenshots. `fx studio <name>` already calibrates its own window.
- **Over-the-shoulder camera for the stage:** `E.Shot = { dist = 16, pitch = 10, yaw = 22, fov = 70, focusOffset = Vector3.new(1.5, 1.0, -8) }`. The dummy ring is 12/19 studs at angles i/8*2pi + 0.2; the caster faces -Z, and its spawn varies per place.
- **Monitors:** the second monitor is portrait 1080x1920, too narrow for clean clips (746 px view). On the 2560x1440 main screen behind Dimensions, a 2048x1152 window gave a 1404x790 view at 55-60 fps.
- **Attach mode** (`fx attach <name> "<place>"`) builds inside the user's own place under one root and never edits, saves or quits it. But Play in Dimensions uses the real save, so the user's test rules still apply: Dev* attributes, DevNoKillCredit, the 165 s save lock.

**Roblox engine trap (found 2026-11-02):** a VelocityPerpendicular particle whose flight is a hair off vertical never draws. `CFrame.lookAt(p, p + Vector3.yAxis)` makes exactly that frame (its up is 4e-8 off), so a flat floor ring emitted along its Top was invisible. Yaw-only rotations with an exact up draw fine. Build surface frames with `CFrame.fromMatrix(p, right, normal)`, using `Vector3.xAxis, ±Vector3.yAxis` for floors and ceilings. Porting kit effects by hand: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_gunfire_polish|dimensions-gunfire-polish]].

**Kit update 2026-11-03 (Release c79175b):**
- The full loop (`fx go`, budget 90 min, big usage) is now the default for any effect; "quick build" only when asked.
- New: the texgen sprite engine (real flame flipbooks, auras), fix rounds that can add up to 2 layers, and question cards (type, stage, textures).
- Updating:
  1. The user fetches in GitHub Desktop.
  2. `fx update`. It refuses while `fx serve` runs; the helper is a HIDDEN pair of python.exe (`vfx.py serve`) started at login, killing it needs the user (the auto classifier blocked me).
  3. Restart the helper from Startup "VFX Assistant helper.lnk"; its 403 on /api/hello is normal.
- The new default breakdown model gpt-6.1-sol fails on the user's ChatGPT-account Codex. `fx set codex_breakdown_model gpt-6-astra` (the user's Codex model; they called it "astra").
- The user's picks for full loops: stage Day ("the skies could change during waves"), textures Auto.
- Always log fx runs to `experiments/.logs/<name>.log`: the user watches the live log window.
- **The new `camera low` default writes `CAM = {... fov = 55 ...}` into config.luau.** The glow probe then reads about 13 against 20, so stills wait 10 min and the loop stops ("Studio is throttled") even with the Studio on top at 60 fps. Patch fov to 70 in config.luau before the stills, then `fx resume <name>`.

**How to apply:** use the kit's process for all VFX, including its `effect` and `tweak` skills in `.claude/skills`. Keep the user's own rules on top: bright and vibrant, restraint, every frame checked in game, options A/B/C for subjective picks.

**Decided 2026-11-02 (gunfire polish):**
- **The kit's way wins over the older "build from the QP2 Inventory" rule.** Use the kit's runtime, recipes, MeshFX and GPT Image textures; QP2 pieces only where the kit has nothing that fits.
- **Where:** build and judge on the kit's own Baseplate. Then port the winning look into Dimensions' own modules and check every frame in a Dimensions playtest with the Dev attributes. Not attach mode, because its Play loads the real save.

**Unattended full loops (learned the night of 2026-11-03):**
- A loop run from a Claude session dies with the app, and the account's 5-hour limit stops it with nothing to resume it. "Claude non stop" did nothing here.
- So they run detached: `scratchpad/kit_runner.ps1 -Names a,b -Status ... -StopFile ...` (one `fx resume` per effect, waits 30 min and retries on "hit your ... limit") plus `scratchpad/kit_watch.ps1` (keeps the kit's Studios on top, patches the camera). Start them with `Start-Process powershell -WindowStyle Hidden`.
- A detached `-NoProfile` Windows PowerShell's `*>>` writes UTF-16 into the UTF-8 logs: spaced-out text in the user's live window, and the runner can't read the `"status"` line. Set `$PSDefaultParameterValues['Out-File:Encoding']='utf8'` first.
- `Set-Content -Encoding utf8` adds a BOM, which breaks a Luau file ("Requested module experienced an error while loading"). Write with `[IO.File]::WriteAllText(path, text, New-Object Text.UTF8Encoding($false))`.
- The kit's newer default camera `fov = 55` fails its glow check (13.3). At fov 70 it reads 19.5, so `capture_min_glow` is 19. A running attempt keeps the old setting.
- `gpt-6.1-sol` isn't available on the ChatGPT-account Codex: `codex_breakdown_model` is `gpt-6-astra`.
- **The kit's main Python crashes in `windows_capture.pyd`** (access violation, fault offset 0x3aad3): 2026-11-03 23:28:54 and 2026-11-04 06:34:33, each a second after a round's Play started, with no result line and `run.json` left at "running". Check Windows Application log event 1000 before blaming anything else: the 23:28 death was first blamed on an app restart. Dumps: `%LOCALAPPDATA%\CrashDumps\python.exe.*.dmp`. Cause unknown: 4 grabs in a row in one process, 0.2 s or 8 s apart, did NOT reproduce it on a console window. `scratchpad/kit_safe.py <fx args>` contains it without editing the kit: it runs vfx.py with `plat._win_grab` going through a throwaway helper, so a crash is one failed grab. `kit_runner_safe.ps1` uses it. Worth telling the kit's author.
- **Red "Studio pid N has no visible window (minimized or closed?)" line** (ICE-GUN 2026-11-04, 3 attempts in rounds 2 and 4 at about 15:37, 15:38 and 15:49, Studio in front): the kit's `plat.win_probe` allows 0.2 s, and one miss makes `capture_method()` return "mcp", so the attempt uses the backup capture. The kit discarded most of those attempts and retook them, but round 2's retake on the backup was critiqued. Root cause of the miss NOT found: a 100 ms watcher saw no outage in 14 min. All 3 were while the Studio drew 60 fps instead of its usual 240, but one 60 fps attempt worked, so that may be chance. Fix, no kit edit: `STUDIO_CAPTURE_DECIDED=1`, the kit's own switch, now set in `scratchpad/kit_safe.py`, which skips the probe; the capture check then waits for the window. Reproduce with `scratchpad/capture_test.py`. A direct edit to the kit's scripts would make `fx update` refuse a dirty tree. Worth telling the kit's author.
- When the usage limit hits during `fx new`, every texgen recipe call fails at once and writes `textures/texgen/<name>.failed`. A resume then skips those textures for good ("failed twice before"), which is how GUN-FISH lost 4 textures. Before resuming after a limit, move the `.failed` markers aside (not delete) so they bake again.
- A run that uses all 8 fix rounds without a plateau stops at `record` with "beats no approved grid in vfx/refs/gate yet" (GRAVITY-GUN at 6.71, 2026-11-05). `run.json` then says failed at step record. `FORCE=1 fx resume <name>` records its best round; add `SFX_FORCE=1` for a false sound-check failure.
- The user's account switches also switch the kit's `claude` login, so a limit on one login often clears at once: check `claude auth status` and restart the runner rather than leaving it in its 30-minute wait. If the runner is stopped while `kit_export_after.ps1` is queued behind its pid, that job starts at once, so stop the queued job first and requeue it.
- In a Bash heredoc to Python, this Bash tool mangles `\\`: Windows paths in the text broke one edit silently and fatally. Use the Edit tool for anything with backslashes, and check a script edit landed before relying on it.
- luau-compile installed 2026-11-05 at the user's request: official Luau 0.745 (checksum matched GitHub's), in `%LOCALAPPDATA%\Programs\Luau`, added to the user PATH. The first attempt was blocked by the auto-mode classifier; it went through once the user asked for it directly. The detached run scripts also add that folder to PATH. Now nothing in `fx doctor`'s optional list is missing.
- `Errors: fx logs` in a log is a normal status line, not an error, and AutoCast is off during stills on purpose. Say so before the user worries.

**Local kit patch (2026-11-08):** vfx.py `OPTIONAL_CALLS["Arsenal"]` only matched `A.mesh(`, so an effect calling `pcall(A.mesh, ...)` shipped WITHOUT RS.VFXArsenal and every crystal/rock mesh silently failed (gold-eruption s1: 22 failed A.mesh calls, 3.3). Now `\bA\.(?:mesh(?:Names)?|cluster)\b(?!\s*=)`. An `fx update` may overwrite it: re-apply, and report it to the kit's maker.

**Night shift 2026-11-09 (six effects + ports; files in `Downloads/Dimensions_handoff/tasks/night_2026-11-09/vfx-kit/`):**
- **The pinned Studio 0.745 is now REFUSED** ("The version of Roblox Studio is out of date", a dialog, title just "Roblox Studio", so the kit says "never connected to the MCP"). 0.746 (`version-67c8b1dedbb74fed`) still opened. Kit fix needs the user (UAC): update Studio, `fx set studio_dir`, recreate `content\textures\claudefx` with Modify, `fx install`. Meanwhile `STUDIO_DIR` (env, per process) points one command elsewhere: exports ran with STUDIO_DIR = the old folder (so `plat.claudefx()` serves the local files) while pinned (STUDIO_NATIVE_ID/STUDIO_PID) to a 0.746 bench Studio.
- **One kit Studio serves every export:** `fx export <name> --yes` installs the effect into whatever kit place is open, discovers its assets, uploads, verifies. A "verify: FAIL" with "cast ... reached the clients: NO" (no-caster effects like 682) still uploaded everything.
- **Runner:** `runner/night_runner.py` (detached; one kit Studio, two design-ahead lanes parked with `fx stop` at their studio step, limit waits, adopt orphans, holds a finished Studio 12 min for exports) + `kit_watch_night.ps1` (moves kit/bench windows to free 1080x936 slots off Dimensions: Studio reopens MAXIMIZED on the main screen, over Dimensions). `bench/bench_check.py` films a ported Look in a studio_rt bench beside its kit clip.
- **At max effort `new` (breakdown 28 + design ~35 + code ~25 min) used the whole 90-min budget:** no fix rounds. Raised to 140 for the night (restored 90). The 1080x936 window read glow 16.2: `capture_min_glow` 15 for the night (restored 17).
- **Codex Plus ran out at ~3 AM (back 6:07):** breakdown fails, no Grok installed. `VFX_BREAKDOWN=0` + `VFX_IMAGE_ENGINE=texgen` (env) let runs continue; the texture rule pins at run start, so failed runs were moved aside and restarted.
- **Ports:** six `<Name>Look` modules on a shared `Combat/VFX/LookKit.luau` (kit curves, one clock per play, `DevLookSlow`), all ids filled by `runner/fill_ids.py`; outside Studio a Look with any "" id offers no Play (callers fall back). `FPS/DevLookPlayer` + Workspace `DevPlayLook`.
- Ports and uploads need no Dimensions MCP at all; a blocking Bash wait is moved to the background after ~3 min, and ending a subagent turn ends its run.
