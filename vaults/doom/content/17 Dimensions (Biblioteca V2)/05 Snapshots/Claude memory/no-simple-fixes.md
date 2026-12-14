---
name: no-simple-fixes
description: "Never ship a minimal patch: every fix must be meaningful, look good and hold up for players, whatever it costs in usage (2026-11-13)"
metadata:
  node_type: memory
  type: feedback
  originSessionId: f7638e34-24a1-438c-8849-7bdeb7d773b9
  modified: 2026-11-13T13:29:53.979Z
---

2026-11-13, after I made the intro's shockwave rings merely translucent and just raised/lowered two sound volumes:
"please please, never ever ... just do simple fixes do fixes that are meaningful and benefit the game and actually look
good, no matter how much usage you have to do, as long as it makes the game better i dont care. simple fixes are gonna
have problems with users later on". Earlier the same day: "i dont care if we have to rebuild the warden".

**Why:** the developer judges by what players see and hear; a tweak that technically answers the words ("add
transparency", "louder") but leaves the thing looking or sounding cheap fails them, and cheap-looking parts cost players.

**How to apply:** treat each request as "make this genuinely good": find the root cause and rebuild properly (a real
layered VFX instead of tinting blocks; a mix that makes the roar dominate - layers, ducking, measured peaks - instead
of a bigger number; a rebuilt model if the old one can't read). Usage/token cost is not a reason to cut scope. Still
show A/B/C for visual changes ([[options-before-building]]) and keep old ids/values to undo ([[sfx-keep-what-works]]).
Related: [[vfx-feedback]], [[juice-every-feature]].
