---
tags: [audio, sfx, mixing, audio-api, ai-pipeline, guide, deepwork]
verified: 2026-12-09
confidence: high
---

# Audio & SFX Engineering Playbook for AI Game Dev (2026)

> [!info] DeepWork 2.5 Verification
> Checked against official Roblox Creator Documentation (`create.roblox.com`) on 2026-12-09. Confidence: **High** (primary upload specs and Audio API node definitions).

## 1. Confirmed Roblox Audio Upload Specs
Every audio asset generated, synthesized, or exported for Roblox MUST meet these constraints:
- **Formats:** `.mp3`, `.ogg`, `.wav`, or `.flac` (single track/stream)
- **Max file size:** **20 MB**
- **Max duration:** **7 minutes**
- **Max sample rate:** **<= 48 kHz**
- **Channels:** Mono or Stereo (`2.0`, `3.0`, or `5.1` surround). Use **Mono** for 3D spatialized `AudioEmitter` SFX so distance attenuation and panning behave predictably.
- **Compliance:** Must have legal rights and pass Roblox Community Standards moderation.

## 2. Modern Audio Bus Architecture (AI Mixing Template)
Route all game audio through distinct sub-mix `AudioFader` buses instead of tweaking individual sound volumes ad-hoc:

```text
[Music AudioPlayer]  ──> AudioFader (MusicBus)  ──┐
[Combat AudioPlayer] ──> AudioPitchShifter ──> AudioCompressor ──> AudioFader (SFXBus) ──┼──> AudioDeviceOutput
[World AudioPlayer]  ──> AudioReverb (Zone) ──> AudioEmitter (3D) ──> AudioListener ─────┘
```

### Core Effect Nodes
- **`AudioFader`**: Programmatic bus volume/gain control (Settings menu sliders: Master / Music / SFX / UI).
- **`AudioCompressor`**: Controls dynamic range on Combat/SFX buses so overlapping hits/explosions never clip.
- **`AudioPitchShifter`**: Shifts pitch without changing playback duration — essential for eliminating listener fatigue on footsteps, sword swings, and UI clicks.
- **`AudioReverb`**: Environmental reflections/decay for caves, halls, and interiors.
- **`AudioEqualizer`**: Low/Mid/High frequency shaping (underwater muffling, low-HP heartbeat filter, radio voice).

## 3. Anti-Fatigue & Game-Feel Rules for AI Agents
1. **Never play identical dry SFX on rapid loops**: vary pitch by `±5%–10%` and volume slightly (`±1.5 dB`) or round-robin across 3–5 variations.
2. **Layer impacts (3-layer formula)**:
   - *Transient* (sharp high-mid crack/click for immediate hit readability)
   - *Body* (midrange character: metal ring, wood thud, magic whoosh)
   - *Sub/Tail* (low-end weight + short decay/reverb)
3. **Duck music on stingers**: drop `MusicBus` `AudioFader` gain briefly on level-up, boss spawn, or defeat stingers so key moments read clearly.
4. **Local Audio Skills in This Vault**:
   - `12 Workflows and AI Tools/AI Game Dev Skills/fwjelaa-skills/fwjelaa-sfx`
   - `12 Workflows and AI Tools/AI Game Dev Skills/SkillsSLOP/GambiarraAudio-SKILL.md`

## Related Notes
- [[Sound and Music Index]]
- [[Game Audio Guide (2026)]]
- [[Roblox Audio API Wire Graph Guide (2026)]]
- [[AI Game Dev Skills Index]]
