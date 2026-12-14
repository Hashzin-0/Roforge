---
tags: [workflow, recreation, video, skill]
updated: 2026-11-03
sources: [Vanta's request 2026-11-02 to 2026-11-03: send a video, Claude recreates it 1 to 1]
---
# Workflow - Recreate a Video 1 to 1

Skill: `/recreate` (`~/.claude/skills/recreate/SKILL.md`). Vanta sends a video; Claude studies it frame by frame with sound, writes a measured spec, builds it in Studio, captures the result, compares by numbers, loops, then runs the blind test (R05).

## Stages
1 study (`frames.sh`: every frame, moments, sound; `check_timeline.py` until it exits 0) > 2 spec (measured values only) > 3 assets (codex-ui-image COPY, synthesized sound, Blender) > 4 build in Studio (ui-builder, VFX, map, model skills) > 5 capture (30 fps) > 6 compare (`compare_videos.py`) > 7 fix, at most 3 rounds > 8 blind test > 9 short report.

## Tools and what was tested (2026-11-03)
| Tool | Does | Status |
|---|---|---|
| `digest/scripts/frames.sh`, `everyframe.py`, `moments.py`, `check_timeline.py`, `listen.py`, `hear.py` | study a clip, check the write-up | tested on dx7zy.mov |
| `digest/scripts/compare_videos.py` | offset, per-frame SSIM and colour difference, moment matching, worst-frame sheet | tested: a delayed and desaturated copy gave +0.27 s offset (true 0.30) and SSIM 0.957; self-compare gave 1.000 |
| `recreate/scripts/synth_ding.py` | synthesize a bell ding to a measured pitch, ring and brightness | tested: 624 Hz, decay 0.42 s, centroid 2443 Hz against the clip's 2137 to 2377 |
| `recreate/scripts/capture.sh` | 30 fps screen-region capture (ffmpeg gdigrab, constant frame rate) | tested on the desktop (91 frames in 3 s); **Studio not tested** |

## Research notes (Codex, doc-checked, not run in Studio)
[[Workflow - Map Measured UI Motion to Roblox Tweens (Recreation Research)]], [[Workflow - Map Measured Particles to Roblox Effects (Recreation Research)]], [[Workflow - Capture a 30 FPS Roblox Reference Comparison Clip (Recreation Research)]], [[Workflow - Match Roblox Sound by Measurement and Synthesis (Recreation Research)]], [[Workflow - Match Measured Text Styling to Roblox Fonts (Recreation Research)]], [[Workflow - Estimate Roblox Lighting and Screen Effects from a Frame (Recreation Research)]], [[Workflow - Map and Building from Gameplay Video (Recreation Research)]], [[Workflow - Estimate Character Poses from Video for Roblox (Recreation Research)]], [[Workflow - Compare Reference and Recreation Frames Locally (Recreation Research)]], [[Workflow - Preflight a 1 to 1 Recreation Before Review (Recreation Research)]] (a 31-item failure checklist from Tests 007, 008, 009 and the Christmas shop study).

## Honest status
Ready to try, **not proven**. It was never run end to end: no Studio capture test, no readiness run on `dx7zy.mov`, no blind test. Weak spots: matching fonts and exact art, character pose accuracy (rough input only), Studio frame drops during capture. Codex's sound recipe matches pitch only; mine also matches brightness. The first real video is the test.

**Back:** [[Workflow Index]]
