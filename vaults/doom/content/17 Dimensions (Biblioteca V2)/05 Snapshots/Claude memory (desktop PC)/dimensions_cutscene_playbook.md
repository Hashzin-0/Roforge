---
name: dimensions-cutscene-playbook
description: "HOW the Dimensions intro cutscene is built and polished - architecture, the measuring setup (truth recorder, tempo meter, J13), the clip/stem pipelines, every mistake made and its fix; read before any cutscene work"
metadata:
  node_type: memory
  type: project
  originSessionId: f0813ac6-9976-4110-9255-2ce221f5ceb6
  modified: 2026-11-14T04:46:46.695Z
---

The playbook distilled from the 2026-11-12/13 intro work. Detail is in [[dimensions_intro_polish2]] and [[dimensions_intro_cutscene]]. The vault holds Open items and History.

**Architecture**
- **Engine:** `StarterPlayerScripts/UI/IntroCutscene.luau`, about 8.6k lines, on disk via Script Sync. Everything is posed as a pure function of story time t.
  - The clock is `t += dt * rateAt(t)`, with dt capped at 1/20. A frame rate under 20 fps slows the story.
  - The module's top level is at Luau's 200-local limit. Put new helpers in do-blocks.
- **Config:** `ReplicatedStorage.Intro.IntroConfig` exists in Studio ONLY, not on disk.
  - It is built from ordered blocks, and later blocks patch earlier ones. THE CAMERA PASS must stay last.
  - Edit it through `cfg.Source` in Edit mode, backing up to ServerStorage.IntroBackups first.
  - Check every edit by requiring a clone.
  - A `require` from the MCP gets its own copy, so live patches never reach a running intro: edit the config, then restart Play.
- **Clips:** `UI/IntroMoves.luau`, baked from Blender. Splice with `p4_work/splice_clips.py` and the Blender Python, then `luau-compile --null`, then copy over the live file. Script Sync pushes it to Studio, but only when Studio is out of Play.
- **Sound:**
  - The designed stem `SfxStem.Id` is synced by `RealAt(t)`. ANY clock change means re-rendering it with `Dimensions_handoff/intro_sfx/build/rebuild_v6.py timing_vN.json`, using the sfx-designer venv python.
    - It overwrites `..._v6.ogg` at the root: copy that to `_vN` afterwards.
    - Upload it YOURSELF (2026-11-14, the user: "im tired of this importing shit, do it yourself"): `python -I Dimensions_handoff/mcpack/studify/upload_audio.py <file.ogg> <name> [description]` (Open Cloud, the VFX kit's key; audio works). Never ask the user to import.
  - `Until` hands over from the stem to the live cue list.
  - `Keep` cues and `Designed` cues play over the stem.
  - The score syncs by `Music.Hit`/`HitReal`; its big hit is at story ~20.

**The measuring setup.** Its outputs are the judge.
- **The truth recorder:**
  - Studio-only scripts: `Workspace.DEV_TruthRelay`, `ReplicatedFirst.DEV_TruthSampler` and `DEV_SoundWatch`. The label is `workspace:GetAttribute("DevTruthLabel")`.
  - They post to the node sink `truth_sink/sink.js 8762 <dir>`, because MCP returns are capped at 100 KB.
  - Each run records every Warden, hero and Ben part box plus the camera at each 1/30 story s, with the real clock, and every sound start.
  - The scripts are pre-placed in Edit, because injecting during Play raced the intro's start.
- **The tempo meter, `tempo_audit.py`:** gives degrees per REAL second per joint and beat window, oscillation in Hz, foot plants per second, and the camera's real shot list and angular speed.
  - `joint_trace.py` finds one-frame pops.
  - `j13_live.py`: lens clearance at least 3 studs from Warden boxes and at least 2.5 from people.
  - `sound_check.py`.
- **The prop checker:** distance to `IntroAssets.Hangar` part boxes in Edit, because hangar parts are CanQuery=false and raycasts miss them.

**Errors and their fixes** (the lesson is in each item)
- **The clock was the wrong lever.** Slowing it read as "slow-mo" at 0.55 (VFX, gravity and debris slow too), while the characters still looked fast. The cause was the content:
  - Ben's limbs at 600-2400 deg/s;
  - the Warden's 7.2 Hz flutter and 12 Hz jaw clicks;
  - 18 cuts in 14 s, 11 of them under 1 s real;
  - snap ease-ins of 0.04-0.08 s.

  Measure first, then fix the motion, the edit and the hand-overs. Retime the clock only for specific beats, with a stem re-render.
- **One-frame pops at layer hand-overs.** Moving from an animated beat to a hand-set pose dropped the head layers (fix: `hero.HandFrom`). The fade-out pose into a track beat was rebuilt without layers (fix: layer it). `LookBack` let go in 0.06 s; glances were eased over 0.06 s.
- **Config "Back" eases burst at 5x the mean speed.** The Warden's fist yanked the hero 10 studs in 0.33 s. Lifts are config `WardenFist` keys, not clips.
- **Sped-up audio came from live cue `Speed` 1.45-1.6** on a giant's snarls. Use 0.9 or below for big creatures.
- **Stings got masked** by the stem's reverb and gunfire. Fix it in the stem with ducks and levels. A live workaround (UpgradeKeep / Gain / SfxStem.Duck) is possible until it's imported.
- **Ben's missing face:** the SurfaceGui sat inside the classic FileMesh head. Fix: an invisible IntroFaceCard welded 0.64 in front.
- **Studio quirks:**
  - Studio renders only when focused.
  - The loading screen times out ("the intro never started") under agent CPU load: just restart Play.
  - The intro never starts if VS Code is in front.
- **I stole focus while the user was at the PC** and his middle mouse button got stuck "down", killing left click. Diagnose with GetAsyncKeyState and release it with MIDDLEUP. See [[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_no_focus_steal|feedback-no-focus-steal]].
- **Agents:**
  - They hit the 5-hour usage limit mid-workflow. Batch smaller, and install verified pieces as they land.
  - SendMessage to a workflow agent spawns a copy.
  - Give every builder exact numbers, files and constraints: Start/Frames fixed, boundaries token-identical, root within 0.5 stud, lens clearance.
- **Never** make the 20.0 camera key static (the smash shards read its points[1]).
- **Never** run `bake_all.py` / `headless_build.py`. The Blender MCP is for showing the user only; agents use `blender -b`.

**Added 2026-11-14 (fast-forward pass 2):**
- **Headless config evaluation:** agents run the live IntroConfig in the standalone `luau.exe` with a Roblox datatype shim (check: RealAt(31.5) = 46.041 on the v7 clock). Dump the Studio-only config first: `cfg.Source` in two `execute_luau` halves (each saves to a tool-results file past 100 KB), concatenated and compile-checked. Snapshot in `Dimensions_handoff/intro_fastforward_pass2/_shared/`.
- **Prop boxes:** `_shared/hangar_props.txt` = every visible IntroAssets.Hangar part as an oriented box in hangar space (chunks of 750 parts per call). A lens must be >= 0.75 stud from any box (the re-cut's shot D was 0.18 from CrashCorner/LampHead).
- **Every verifier first proves its instrument reproduces the meter on live data** (audit_v7 within a few deg/s), modelling the recorder's one-render-frame joint lag (HRP at t, joints at the previous frame). Builders' own judges were on older clocks and read 10-20% high.
- **Install by md5:** splice the verified `_lines.luau` with splice_clips.py into the CURRENT live file and check the result equals the verifier's own splice; never copy a builder's `test_splice.luau` (it predates other installs and would revert them).
- **A camera block must be a `do ... end` config block** appended after THE CAMERA PASS that rebuilds `C.Camera` in place; a standalone `return {...}` chunk pasted in breaks IntroConfig.
- **ERROR: a duplicate session relaunched the whole workflow.** Reopening/resuming this conversation in another panel (2026-11-14 00:09) re-ran the 7-agent workflow into the SAME output folders, overwriting caches. Find it: grep `~/.claude/projects/<proj>/*/subagents/workflows/*/agent-*.jsonl` for the folder name. Don't reopen the conversation while a workflow runs; accept outputs only by md5 the agent reports.
- **ERROR: a clip built on the stock R15 rig.** BaconCatch/Hold's clap and shh were judged on stock proportions; Ben's in-game rig (fitted from the truth recording: shoulder pivot 1.25 not 0.97, arm 0.65 + 0.83) put the palm 0.4 off target. Build and judge on the in-game rig fitted from a recording.
- **A per-frame joint log:** the sampler can emit `#J t clock Joint axis-angle` lines (Motor6D.Transform every rendered frame in a window); truth_lib treats `#` lines as headers, so the meter still runs.

**What worked:**
- Two editors with different philosophies, plus a measuring judge.
- Every claim backed by a live recording.
- Config-only fixes testable at once.
- Asking the user what exactly looks fast, then measuring that window in his own recorded run.
