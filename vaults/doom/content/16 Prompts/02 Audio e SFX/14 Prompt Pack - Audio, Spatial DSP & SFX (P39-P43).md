---
tags: [prompts, audio, sfx, spatial-audio, dsp, audio-api, deepwork]
updated: 2026-12-09
---

# Prompt Pack: Audio, Spatial DSP & SFX (P39–P43)

DeepWork 2.5–backed prompts built on Roblox's modern **Audio API** (`AudioPlayer`, `AudioEmitter`, `AudioListener`, `Wire`, `AudioFader`, `AudioCompressor`, `AudioLimiter`, `AudioEqualizer`, `AudioFilter`, `AudioReverb`, `AudioPitchShifter`, `AudioAnalyzer`).
References: [[Roblox Audio API Wire Graph Guide (2026)]] · [[Audio & SFX Engineering Playbook for AI Game Dev (2026)]] · [[Spatial Audio, Acoustic Simulation & DSP Graph Deep Dive (2026)]] · [[Audio Pooling, Preloading & Production Luau SoundManager (2026)]]
Skills: `Skills/fwjelaa-core/fwjelaa-sfx`, `Skills/SkillsSLOP/GambiarraAudio-SKILL.md`.

---

### P39 · Architect the Game's Modern Audio API Sub-Mix Bus System
```
GOAL     Build a clean, node-based Audio API mixer (Master / Music / SFX / UI / Ambience) with player settings sliders.
INPUTS   Bus list & default volumes: [BUSES]
         Settings UI hook or NONE: [UI_HOOK]
STEPS    1. Read References/Audio & SFX Engineering Playbook for AI Game Dev (2026).md and References/Spatial Audio, Acoustic Simulation & DSP Graph Deep Dive (2026).md.
         2. Create AudioFader buses (MusicBus, SFXBus, UIBus, AmbienceBus) wired into a Master AudioLimiter -> AudioDeviceOutput.
         3. Wire an AudioCompressor on SFXBus so stacked combat impacts stay punchy without clipping.
         4. Expose a --!strict Luau AudioMixer module with SetBusVolume(bus, 0..1) and DuckBus(bus, targetGain, duration) for stingers.
         5. Verify every node has explicit Wire connections and test playback in Studio.
PROOF    Wire graph hierarchy printout, test script playing on each bus, and confirmation of zero clipping or silent unwired nodes.
NEVER    Mix legacy SoundGroup assumptions with Audio API wire graphs, or leave AudioLimiter off the master bus.
REPORT   Bus hierarchy, module API, and how UI settings bind to it.
```

### P40 · Set Up 3D Spatial Acoustics, Occlusion & Zone Reverb
```
GOAL     Configure physical 3D spatial audio with custom DistanceAttenuation and AcousticSimulationEnabled across map zones.
INPUTS   Map zones (e.g., outdoor plaza, cave, metal hall): [ZONES]
         Max audible range in studs per zone: [RANGES]
STEPS    1. Read References/Spatial Audio, Acoustic Simulation & DSP Graph Deep Dive (2026).md.
         2. Enable AcousticSimulationEnabled on SoundService, player AudioListener, and key world AudioEmitters.
         3. Configure custom DistanceAttenuation curves via :SetDistanceAttenuation() per emitter class (ambience vs combat vs footsteps).
         4. Wire dedicated AudioReverb nodes per acoustic zone (do NOT rely on legacy SoundService.AmbientReverb, which ignores AudioPlayer/AudioEmitter).
         5. Walk behind a wall and between zones in Studio Playtest to verify occlusion muffling and reverb transitions.
PROOF    Distance attenuation curve table, zone reverb parameters, and playtest log confirming wall occlusion works.
NEVER    Use stereo assets for 3D point-source AudioEmitters without checking spatial panning, or assume AmbientReverb affects Audio API nodes.
REPORT   Configured zones, attenuation curves, and any acoustic artifacts found.
```

### P41 · Implement Zero-GC Pooled 3D AudioManager + Preloader
```
GOAL     Install a production --!strict Luau AudioPoolManager that recycles AudioPlayer/AudioEmitter voices and preloads critical SFX.
INPUTS   Pool size (e.g., 24 or 32 voices): [POOL_SIZE]
         Critical SFX folder to preload: [SFX_FOLDER]
STEPS    1. Read References/Audio Pooling, Preloading & Production Luau SoundManager (2026).md.
         2. Implement AudioPoolManager with pre-allocated AudioPlayer -> AudioPitchShifter -> AudioEmitter voices.
         3. Preload critical SFX instances via ContentProvider:PreloadAsync(instanceArray) (never raw string IDs) and set AudioPlayer.AutoLoad deliberately.
         4. Add built-in pitch jitter (±5% to ±8%) and clean voice return on player.Ended.
         5. Stress-test firing 50 rapid sounds in 2 seconds in Studio; verify zero Instance leaks and stable frame time.
PROOF    Stress-test log (voice count before/after = constant, 0 errors) and module path.
NEVER    Create/Destroy AudioPlayer+Wire+Emitter per shot inside combat loops.
REPORT   Module API, pool size chosen, and preload time measured.
```

### P42 · Design & Wire a 3-Layer Combat Impact SFX System
```
GOAL     Build a punchy, anti-fatigue combat sound system using 3-layer impacts (Transient + Body + Sub/Tail) with pitch variation.
INPUTS   Weapon/ability type: [ABILITY]
         Audio asset IDs (or placeholder slots to fill): [ASSET_IDS]
STEPS    1. Read References/Audio & SFX Engineering Playbook for AI Game Dev (2026).md and Skills/fwjelaa-core/fwjelaa-sfx.
         2. Validate all uploaded audio files meet Roblox specs (.ogg/.mp3/.wav/.flac, <= 20 MB, <= 7 min, <= 48 kHz, Mono for 3D).
         3. Wire 3 synchronized layers per hit: Transient (high-mid crack), Body (material tone), Sub/Tail (low weight + subtle AudioDistortion/Reverb).
         4. Add AudioPitchShifter jitter (±6%) and brief MusicBus ducking on heavy crits/finishers.
         5. Sync trigger timestamps to animation markers / hit-stop frames.
PROOF    Layer timing table, DSP values, and playtest verification of 10 consecutive hits with zero ear fatigue or clipping.
NEVER    Fire identical dry sounds back-to-back on fast combo loops.
REPORT   Layer specs, asset slots, and tuning knobs exposed.
```

### P43 · Build Client-Side `AudioAnalyzer` Beat-Synced VFX/UI Driver
```
GOAL     Drive reactive UI pulses, lights, or VFX intensity from live music/audio amplitude using AudioAnalyzer.
INPUTS   Source AudioPlayer (music/boss theme): [SOURCE]
         Target visual elements (lights / UI / particles): [TARGETS]
STEPS    1. Read References/Spatial Audio, Acoustic Simulation & DSP Graph Deep Dive (2026).md.
         2. Wire AudioAnalyzer strictly on the CLIENT (server returns 0 by design).
         3. Smooth RMS / peak readings with exponential decay so visuals pulse cleanly without jitter.
         4. Add an accessibility toggle in settings to disable flashing/reactive intensity.
PROOF    Client LocalScript path, smoothed telemetry sample, and Studio playtest screenshot showing reactive pulse.
NEVER    Run AudioAnalyzer reads on the server or bind raw unsmoothed spikes directly to full-screen flashes.
REPORT   Wiring diagram, smoothing constants, and performance impact.
```
