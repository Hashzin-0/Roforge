---
tags: [dev-team, role, vfx, audio]
skill: vfx-audio-artist
updated: 2026-10-19
---
# vfx-audio-artist

Back to [[Dev Team]] · driven by [[animator]] markers · budget from [[performance-engineer]]

**Owns making every action look and sound like it matters, cheaply.**

Skill files: [[vfx-audio-artist Skill|SKILL]] · [[vfx-engine]] · [[audio]]

Builds with `roblox-vfx` (see Skills). Community: `roblox-suite-vfx` for emitter properties and fill-rate budgets, `roblox-skills:roblox-audio` for the Audio API (see [[Community Skills]]).

## What was studied
- **Roblox docs, VFX:** particle emitters, beams, trails, highlighting, camera.
- **Roblox docs, audio:** audio objects and effects, AudioPlayer and AudioEmitter reference, audio assets and permissions, the legacy sound objects and groups, the *Beyond the Dark* sound design, the *Duvall Drive* soundscapes.
- **Videos found:** Develuper "How to ACTUALLY Use VFX in Roblox", TrendyV2's VFX Guide, TerKungTH's aura and beam guides, and Jonas Tyroller "How To Make Sound Effects For Games".

## Key lessons
1. **Beat sheet from animation markers:**
   - anticipation glow
   - trail during the active frames
   - flash, sparks and shockwave on `Hit`
   - hit-stop
   - dust on recovery
2. **Effects are client-side.** The server sends only the event and its position. Pool emitters: set `Rate = 0` and fire them with `Emit(n)`.
3. **Particle limits:**
   - Rate: 400/s, or 100/s on mobile. Lifetime: 20 s at most.
   - Flipbooks: up to 8×8 frames at 30 fps. They're dropped on low-memory phones.
   - Overdraw is the real cost.
4. **Highlights:** at most 255. The first one costs about 1 ms of GPU on mobile. Toggle them; don't recreate them.
5. **The new Audio API:**
   - Signal chain: AudioPlayer → Wire → AudioEmitter … AudioListener → AudioDeviceOutput.
   - `Play(atTime)` against the mixer clock gives sample-accurate stingers.
   - Use `AudioInteractionGroup` for zones.
6. **Building a hit sound:** transient + body + tail, with 3–5 variants, ±5–10% pitch, and ±1–2 dB volume.
7. **Ducking:** a sidechain compressor lets dialogue and progression sounds duck music and ambience.
8. **Uploaded audio is private.** Grant the game's universe permission to use it, or it plays silently.

## Applies to Vanta's projects
- TIDEBREAK Stage 6 — VFX & Look Pass and IdleOff Slice 06 — Combat v1: add beat sheets tied to the animation markers.
