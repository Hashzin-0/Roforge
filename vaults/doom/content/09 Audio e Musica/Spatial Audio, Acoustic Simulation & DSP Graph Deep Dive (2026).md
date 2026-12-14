---
tags: [audio, spatial-audio, dsp, acoustics, audio-api, deepwork, guide]
verified: 2026-12-09
confidence: high
---

# Spatial Audio, Acoustic Simulation & DSP Graph Deep Dive (2026)

> [!info] DeepWork 2.5 Verification
> Verified against official Roblox Creator Documentation (`create.roblox.com`) on 2026-12-09. Confidence: **High** (primary Audio API classes, properties, and engine constraints).

## 1. Spatial Emission & Acoustic Simulation
- **`AudioEmitter`**: Parent to a `BasePart`, `Attachment`, or `PVInstance`. Receives wired audio on its Input pin and broadcasts spatially to `AudioListener`s.
- **Distance Rolloff (`DistanceAttenuation` / `:SetDistanceAttenuation()`)**: Configure custom attenuation curves (distance -> gain pairs) or preset modes instead of relying on flat linear falloff.
- **Real-Time Acoustics (`AcousticSimulationEnabled`)**:
  - Governed globally via `SoundService.AcousticSimulationEnabled` and per-node on `AudioEmitter` / `AudioListener`.
  - Enables physical **occlusion** (muffling behind walls), **diffraction** (sound bending around corners), and **reverberation** (room/cave reflections).
- **Critical Legacy Trap**: `SoundService.AmbientReverb` ONLY affects legacy `Sound` instances — it does **NOT** affect `AudioPlayer` / `AudioEmitter` wire graphs. Always wire an `AudioReverb` node into your modern audio graph for environmental reverb.

## 2. Complete DSP Node Reference (Wire In-Line)
| Node | Core Parameters / Role | Game-Dev Use Case |
|---|---|---|
| `AudioFilter` | Filter type (LowPass / HighPass / BandPass), `Frequency`, `Gain`, `Q` | Underwater muffling, stun/flashbang low-pass sweep, radio comms band-pass. |
| `AudioLimiter` | Hard ceiling threshold | Master bus safety net so stacked explosions/abilities never clip. |
| `AudioCompressor` | Dynamic range smoothing | Keeps combat SFX punchy without drowning UI/dialogue. |
| `AudioEqualizer` | Low / Mid / High gains & crossovers | Carve frequency space (cut mud on music so combat transients cut through). |
| `AudioPitchShifter` | Pitch shift independent of playback speed | Randomize footsteps/sword swings without changing animation sync timing. |
| `AudioEcho` | Delayed signal repeats | Cave shouts, magic casts, sci-fi arena PA announcements. |
| `AudioDistortion` | Intentional overdrive/clipping | Boss roars, broken radios, heavy melee crunch. |
| `AudioReverb` | Room decay & reflections | Interior/dungeon ambience bus. |
| `AudioFader` | Programmatic gain control | Master / Music / SFX / UI settings sliders & smooth ducking. |

## 3. Real-Time Audio Analysis (`AudioAnalyzer`)
- Wire an `AudioAnalyzer` to any `AudioPlayer` or bus to read live amplitude/frequency spectrum data for **beat-synced VFX, pulsing UI, or boss aura scaling**.
- **Client-Only Rule**: Audio analysis runs strictly on the client; reading `AudioAnalyzer` on the server returns zero/empty values by design.

## Related Notes
- [[Roblox Audio API Wire Graph Guide (2026)]]
- [[Audio & SFX Engineering Playbook for AI Game Dev (2026)]]
- [[Audio Pooling, Preloading & Production Luau SoundManager (2026)]]
- [[Sound and Music Index]]
