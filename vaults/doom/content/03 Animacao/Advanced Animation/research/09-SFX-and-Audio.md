---
title: SFX and audio
date: 2026-10-15
tags: [research, audio]
---

# SFX and audio

## Facts

- **[Official]** Roblox's new audio API:
  - **AudioPlayer** is the source, **AudioEmitter** places it in 3D (its parent's position), **AudioListener** hears it (camera or character), and **Wires** connect them.
  - `AudioEmitter` has distance and angle attenuation and, in the current docs, occlusion, diffraction and reverb options.
  - Roblox now **discourages Sound, SoundGroup and SoundEffect in favour of the audio objects**.
  - Sources: [Audio objects](https://create.roblox.com/docs/audio/objects), [AudioEmitter](https://create.roblox.com/docs/en-us/reference/engine/classes/AudioEmitter).
- **[Community]** Elden Ring has no 3D audio support (Netzwelt). No FromSoftware sound-design interview was found. **Not found:** FromSoftware's audio middleware, and how it layers weapon impacts.
- **[Official/industry]** A comparable AAA case (The Witcher 3, Audiokinetic blog): combat sounds use **switches by armor type and attack type**, so each impact picks the material layer. ([Audiokinetic: Witcher 3 game audio](https://www.audiokinetic.com/ja/blog/the-witcher-3-wild-hunt-game-audio-part-2-2)) That is the same idea as our `kind` = flesh / armor / block / stone.
- **[Assumption, physics]** Aerodynamic swish noise grows steeply with speed (aeroacoustic dipole power about v⁶) and its pitch rises with speed. That is why our v3 swings are driven by the measured blade speed. Narrow, bright, fast-peaking bands with a tonal ring read as a **whip**, which was the user's complaint about v2.
- **[Measured]** Our first-play delay came from sounds loading on first use. Preloading (`ContentProvider:PreloadAsync`) fixed it: every swing was already loaded when it played (2026-10-15).

## Our game now

- **Sounds:** synthesized by us (`make_sounds.py`):
  - a wind-up (2 takes), played at attack start;
  - **v3 per-attack swings** from the blade speed (2 takes each), played on SwingStart;
  - hits Light / Flesh / Heavy with a sub-bass punch, plus Block, Armor and Stone.
- **Variation:** ±3 % pitch, ±8 % volume, round-robin takes.
- **Sync:** KeyframeMarkers; hits play on confirmed contact; the server never echoes a sound back to the attacker.
- **Engine:** classic `Sound` objects parented to the grip or a holder part, 90-stud roll-off.
- **Footsteps and foley:** `SoundLibrary` + `MovementSounds` (Creator Store PSE recordings, synced to the animations).

## What to do

- [ ] **Migrate the combat sounds to the new audio API**: one AudioPlayer per sound, an AudioEmitter on the weapon or holder, and a shared AudioListener. That gives occlusion behind walls and reverb zones for dungeons. Do it as one change in `CombatFX.play()`, since all combat audio goes through it. *Test on mobile first.*
- [ ] A **mix bus** (an AudioFader per category: combat, foley, music, UI) for the settings menu's volume sliders (game roadmap step 5).
- [ ] An **enemy vocal layer** (grunts on wind-up releases) for readability. See [[06-Enemy-Reactions-and-AI|06]].
- [ ] A stance-break sting and a riposte impact (heavier, rare).
- [ ] Keep every swing generated from its own blade curve. **Re-export `blade_speed.json` whenever an attack's keys change.**

Related: [[05-Hit-Feedback|05]], [[Combat-FX|Combat-FX]], [[Movement-Sounds|Movement sounds]]
