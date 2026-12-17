> [!tip] Updated guide: [[Game Audio Guide (2026)]]

# Roblox audio reference (Creator Docs, read 2026-10-19)

## Contents
1. The Audio API (current)
2. The legacy Sound API
3. Mixing and ducking
4. Sound design for game feel
5. Music
6. Assets and permissions
7. Sources

## 1. Audio API (preferred; Sound/SoundGroup are now "legacy")
Audio is built by **wiring** objects together:
- **2D:** `AudioPlayer` → `Wire` → `AudioDeviceOutput`
- **3D:** `AudioPlayer` → `Wire` → `AudioEmitter` (on a part or attachment) … `AudioListener` (on the camera or character) → `Wire` → `AudioDeviceOutput`
- **Auto-creating the listener:** set `SoundService.DefaultListenerLocation = Camera` or `Character`. This creates the listener and the output for you.
- **Wire:** `SourceInstance` → `TargetInstance`. Effects go in the middle of the chain, and **order matters**.

**AudioPlayer**
- **Properties:**
  - `Asset` (ContentId)
  - `AutoPlay`, `Looping`, `LoopRegion`, `PlaybackRegion`
  - `PlaybackSpeed` (0–20; also shifts pitch)
  - `Volume` (0–10)
  - `TimePosition`, `TimeLength`, `IsReady`, `IsPlaying`
- **Sample-accurate scheduling:** `Play(atTime?)` / `Stop(atTime?)` against `SoundService:GetMixerTime()`. Each call returns an id you can pass to `Cancel(id)`.
  - Use this for beat-synced stingers, music crossfades and layered SFX that must line up.
- **Events:**
  - `Ended`: does not fire for loops or manual stops.
  - `Looped`.
  - `IsPlaying` true→false may not replicate, so listen to `Ended` as well.

**AudioEmitter**
- **Distance falloff:** `SetDistanceAttenuation({[dist]=vol, ...})`, up to 400 points. An empty table gives inverse-square.
  - Example: `{[10]=1, [100]=0.4, [300]=0}`.
  - Waterfall example: `{0:1, 20:0.8, 40:0.4, 80:0}`.
- **Directional sources:** `SetAngleAttenuation` (0–180°).
- **`AudioInteractionGroup`:** a listener only hears emitters in the same group. Use it for **zones** (inside vs outside, radio channels).
- **`AcousticSimulationEnabled`:** occlusion, diffraction and reverb. It must be on for both the emitter and the listener.

**Effects** (insert with wires)
- Tone and space: `AudioEqualizer` (underwater or muffled), `AudioReverb`.
- Dynamics: `AudioCompressor` (dynamics and ducking).
- Character: `AudioChorus`, `AudioDistortion`, `AudioEcho`, `AudioFlanger`, `AudioPitchShifter` (pitch without changing speed), `AudioTremolo`.
- Mixing and analysis: `AudioFader` (bus volume), `AudioAnalyzer` (level and spectrum, for visualisers).

**Voice and speech:** `AudioTextToSpeech` (300 characters per request), and `AudioSpeechToText` (needs `VoiceChatService.UseAudioApi`).

## 2. Legacy Sound (still common in older code)
- **Where you parent it decides how it plays:**
  - Under a block, sphere or cylinder part: volumetric, if `SoundService.VolumetricAudio` is on.
  - Under an Attachment or MeshPart: a point source.
  - Under SoundService or Workspace: 2D.
- **Volume:** `Volume` 0–10. It rarely needs to go above 2.
- **`RollOffMode`:**
  - Inverse (the default; realistic).
  - Linear.
  - InverseTapered (inverse near the source, tapering to zero at max; usually the best choice).
  - LinearSquare.
  - Use it with `RollOffMinDistance` / `MaxDistance`.
  - A short max distance with Inverse or Linear gives an abrupt cut-off.
- **`PlaybackSpeed`:** 2 = one octave up, 0.5 = one octave down.
- **SoundGroups:** volume multipliers. Sounds are *assigned* to a group, not parented under it, and groups can nest.

## 3. Mixing and ducking
- **Buses:** Master → Music, SFX (Combat, UI, Ambience) and Voice. **Give players volume sliders for each bus** (an accessibility requirement).
- **Ducking:**
  - Put a compressor on the low-priority bus, side-chained from the high-priority bus.
  - Legacy version: `CompressorSoundEffect.SideChain`. Ranges: Threshold −80 to 0 dB, Attack and Release 0.001–1 s, Ratio 1–50.
  - Examples: dialogue ducks music by about 6–10 dB. Progression sounds duck ambience (Duvall Drive).
- **Beyond the Dark mix:**
  - Layers: a 2D omnipresent bed, about 50 3D spot ambiences, plus dialogue, music and scripted events.
  - Nested buses with 2 sidechain compressors.
  - Layered loops of different lengths (6 s and 5 s) stay unique for 30 s (their least common multiple).
- **Loudness** (industry practice, not from Roblox docs):
  - Aim for an integrated level of about −16 to −14 LUFS with peaks under −1 dBTP.
  - Normalise every SFX to a consistent loudness before import, then balance in-engine with buses.

## 4. Sound design for game feel (craft)
- **Layer each important sound:**
  - **transient**: a click or crack, under 50 ms
  - **body**: a whoosh or thud
  - **tail**: debris or reverb
- **Pitch and volume variation:** randomise `PlaybackSpeed` by **±5–10%** and volume by ±1–2 dB per play, so repeated hits don't machine-gun.
  - Keep a pool of 3–5 variants for footsteps and hits.
- **Sync sound to animation events:** use the `FootL`/`FootR`/`Hit` markers, not timers.
- **Priority:**
  - Player-caused sounds are louder and closer than other players' sounds.
  - UI clicks are short and quiet.
  - Rewards are bright and rising (a major arpeggio).
  - Errors are low and short.
- **Seamless loops:** cut at zero crossings in Reaper or Audacity. See the DevForum post "Creating Perfect Audio Loops".
- **"The grass is always greener":** put intriguing sounds in the distance to pull exploration.
- **Performance:**
  - Audio memory is a real cost, so don't preload everything.
  - Sounds parented to streamed-out parts stop. Put ambience on persistent parents.

## 5. Music
- **Adaptive layers:** start all stems together with scheduled `Play(atTime)` and crossfade layer volumes with `AudioFader` (explore → combat intensity).
- **Stingers:** schedule them on the next bar: `nextBar = start + ceil((now − start)/barLen) × barLen`.
- **Licensed music:** use only tracks from the Creator Store's licensed library or your own uploads. **Never commercial songs.**

## 6. Assets and permissions
- **Upload limits:**
  - Formats: .mp3, .ogg, .wav or .flac.
  - Under **20 MB** and **7 minutes**, at 48 kHz or less.
  - Channels: mono, stereo, 3.0 or 5.1.
- **Upload quota:** 2,000 per 30 days if ID-verified, 100 if not.
- **Permissions:**
  - **Uploaded audio is private to you.** Grant use to games (by universe ID), groups or friends under Creator Dashboard → asset → Permissions.
  - Game grants can't be revoked.
  - A game without permission plays the sound **silently** and logs an error.
- **Licensed library:** the Creator Store has 100k+ licensed SFX and music tracks.
- **Toolbox gotcha:** inserting from the Toolbox creates a legacy `Sound`. Copy its ID into an AudioPlayer instead.
- **Never invent asset IDs** (Vanta's rule).

## 7. Sources
- create.roblox.com/docs/en-us/audio/objects (B/I), /audio/effects (B), reference AudioPlayer (I/A), reference AudioEmitter (A), /audio/assets (B), /projects/assets/privacy (I)
- …/sound/objects (B), /sound/groups (I), …/tutorials/use-case-tutorials/audio/add-3D-audio (B)
- …/resources/beyond-the-dark/sound-design (I), …/resources/the-mystery-of-duvall-drive/design-dark-soundscapes (I)
- devforum.roblox.com/t/creating-perfect-audio-loops/2849057 (I)
