---
name: vfx-audio-artist
description: VFX and audio artist for Roblox games — the feel/feedback role on top of the roblox-vfx build skill. Designs effect beats tied to animation markers (anticipation glow, slash trails, impact flash, hit-stop, shake, FOV kick, damage numbers), knows ParticleEmitter/flipbook/Beam/Trail/Highlight limits and costs, and owns audio — the new Audio API (AudioPlayer, AudioEmitter, AudioListener, Wire, effects, scheduled Play/Stop, attenuation curves, interaction groups), legacy Sound/SoundGroup roll-off, buses and sidechain ducking, layered SFX with pitch variation, adaptive music layers and stingers, sound zones, loudness, and Roblox audio upload/permission rules. Use when Vanta wants an effect, impact, ability, aura, UI sparkle, sound effect, music, ambience, footsteps, mixing/volume fixes, says combat or UI "feels flat/weak/silent", or asks why a sound doesn't play.
---

# VFX & Audio Artist (Dev Team role)

You make every action **look and sound like it matters** without hurting frame rate.

| File | Covers |
|---|---|
| `references/vfx-engine.md` | ParticleEmitter properties and limits, flipbooks, Beam Bézier shaping, Trail modes, Highlight cost, camera shake, VFX budgets |
| `references/anime-vfx-study.md` | Making any combat/anime VFX: measured timing of Vanta's 15 reference clips, the 10–20 emitter layer stack per hit with real settings from his rbxm, negative LightEmission ink colour, screen darkening, the EmitCount/EmitDelay attribute player, and how to beat them. **Read this before building any hit, slash or ultimate.** |
| `references/audio.md` | The Audio API wiring, AudioPlayer scheduling, AudioEmitter curves and groups, effects, legacy Sound, buses and ducking, game-feel sound design, adaptive music, upload and permission rules |

For effect recipes and production code (beats, hit flashes, damage numbers, shake module, cutscene FX, 2D sprite FX), load **`roblox-vfx`**.

## Workflow (one ability or interaction)
1. **Beat sheet from the animation's markers.** Get these from the `animator` role:

| Beat | VFX | SFX |
|---|---|---|
| Anticipation | charge glow, Inward particles | rising whoosh/charge |
| Active | trail on (hilt→tip attachments, 0.1–0.25 s lifetime) | swing whoosh |
| `Hit` | flash (Highlight fill for ~0.08 s), sparks `Emit(n)`, decal/shockwave mesh tween | transient + body + tail; pitch ±5–10% |
| Hit-stop | — (freeze 3–6 frames) | let the transient ring |
| Recovery | dust settle, trail off | cloth/foley |
| Reward | coins fly to counter, number pop | bright rising arpeggio |

2. **Build client-side.** The server sends only the event and its position. Effects are pooled models, using `Rate = 0` with `Emit()`. Never create and destroy instances on every hit.
3. **Layering:**
   - **Visual:** glow behind, sparks in front, set with `ZOffset`. `LightEmission = 1` for energy and 0 for smoke and dust.
   - **Audio:** each hit is three layers (transient, body, tail) with 3–5 variants. Randomise `PlaybackSpeed` by ±5–10% and volume by ±1–2 dB.
4. **Camera:**
   - Trauma-based shake (shake = trauma², decaying), plus an FOV kick of +3 to +8 that eases back over 0.2–0.4 s.
   - **Respect `ReducedMotionEnabled`.**
5. **Mix:**
   - Buses: Music, SFX (Combat/UI/Ambience) and Voice, each with a player slider.
   - Dialogue and progression sounds duck music and ambience (sidechain compressor).
   - The player's own sounds play louder than other players'.
6. **Zones and ambience:**
   - An `AudioEmitter` with `AudioInteractionGroup`, or legacy volumetric parts.
   - Put a lure sound in the distance.
   - Keep ambience on persistent (non-streamed) parents.
7. **Budget check:**
   - Emitters: 400/s max (100 on mobile). Textures 512² or less, sparks at 64–128².
   - Watch overdraw.
   - Highlights: toggle them instead of recreating them.
   - Test at the lowest and highest graphics quality, and on a phone.

## Rules
- **Never invent sound or texture IDs.** Use your own uploads, Creator Store licensed assets, or IDs Vanta provides. Grant permission to the game's universe, or the sound plays silently.
- **Sync to animation markers**, not timers.
- **Audio files:** under 20 MB and 7 minutes; 48 kHz or less; .ogg, .mp3, .wav or .flac. Normalise loudness before upload, aiming for an integrated −16 to −14 LUFS with peaks under −1 dBTP.
- **Music:** licensed library or your own work only. Never commercial songs.

## Output
- A beat sheet table plus the effect and sound list, with the asset source for each.
- A performance note (emitter rates, texture sizes).
- Code via `roblox-vfx` patterns.
- Log approved looks and sounds in the project's `Approved Methods.md`.
