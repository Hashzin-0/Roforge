---
name: intro-mock-videos
description: "Queued 2026-11-10 after the intro animation/camera/sound passes: mock videos of the intro with different avatars, audio and endings"
metadata:
  node_type: memory
  type: project
  originSessionId: f7638e34-24a1-438c-8849-7bdeb7d773b9
  modified: 2026-11-11T01:26:26.577Z
---

The developer asked (2026-11-10) for mock videos of the intro cutscene, AFTER the animation agent, the camera+sound
pass and the reviewer:
- Different avatars/bodies: Roblox's own free body presets (blocky R6 classic, default R15, tall Rthro-style,
  slender) plus the developer's own avatar. Not other users' avatars.
- A couple of mocks with different audio / background music.
- Different endings/transitions in place of the "DIMENSIONS" title: the developer isn't sure about the name yet.
- Recording: permission given to record ONLY the Roblox Studio window (cropped to the game view) with the portable
  ffmpeg (gdigrab), ~30 s per take, Studio kept visible. Nothing else on screen.
- Needs Studio-only switches in UI/IntroCutscene: an avatar preset, a music choice and an ending choice (like
  IntroFrom / IntroRate), so each take is a normal run.

DONE 2026-11-10: https://claude.ai/artifact/Noj4Sb8VFxY8jdwiqZcsgo (takes A-E + 3 endings). Recorder scripts in the
session scratchpad naudio/ (record_take.ps1 = gdigrab "title=Dimensions - Roblox Studio" with -t BEFORE -i and
wallclock stamps + NAudio 2.2.1 WasapiLoopbackCapture; mux_take.sh aligns by wall clock). Takes must be ~40 s: slow
motion makes the intro ~36 s real. Awaiting the developer's picks (bodies, music, ending).

**Why:** the developer wants to judge the intro across body types, music and endings before committing (and the
game's name may change). **How to apply:** build the switches, record each variant, publish the clips on one page
for side-by-side viewing, then ask which to keep. Related: [[intro-cutscene]].
