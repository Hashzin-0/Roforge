---
tags: [workflow, research, sound, audio, roblox]
updated: 2026-11-03
sources:
  - https://create.roblox.com/docs/audio/assets
  - https://create.roblox.com/docs/reference/engine/classes/AssetService
  - https://create.roblox.com/docs/reference/engine/classes/AudioSearchParams
  - https://create.roblox.com/docs/cloud/reference/features/assets
  - [[Reference Breakdown - Christmas Shop With Cookie Tap Reveal]]
---
# Workflow - Match Roblox Sound by Measurement and Synthesis

**Goal:** find or create a Roblox-usable sound using measured pitch, brightness and decay. Roblox source facts are **doc-checked**; the local ding recipe below was **tested** with Python 3.11 and FFprobe. No upload was made.

## Match the sound

1. Measure source peak frequency, decay length and brightness (energy above 3 kHz); record the hit timestamp and picture cue. The linked clip's taps measured near `624 Hz`, with `0.23–0.64s` rings and a shared pitch.
2. In Studio Toolbox → Creator Store → Audio, search `bell`, `ding`, `chime`, `pop`, `whoosh`, or `impact`; use keyword, quick and advanced filters, preview several candidates, then compare their pitch/decay/brightness. Creator Store assets are free-to-use under Roblox's terms, but check the asset's details and intended permissions.
3. In code, `AssetService:SearchAudioAsync(AudioSearchParams)` searches by `SearchKeyword`, exact `Title`/`Artist`/`Tag`, `MinDuration`, `MaxDuration`, `AudioSubType` and `SortType`; result pages expose title, creator, duration and asset ID. `MaxPageSize` is capped at `100`. This queries metadata, not a measured waveform.
4. If no Creator Store result matches, synthesize a simple mono bell. Tested recipe: fundamental `624 Hz`, second partial `1248 Hz` at lower amplitude, 5 ms attack, exponential decay constants `0.12 s` and `0.09 s`, final `10 ms` fade; output `44,100 Hz`, signed 16-bit mono PCM, exactly `0.5 s`.

```python
import math, struct, wave
sr, duration = 44100, 0.5
with wave.open("ding.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    frames = bytearray()
    for i in range(int(sr * duration)):
        t = i / sr
        a = min(t / 0.005, 1.0)
        x = 0.65*a*math.exp(-t/0.12)*math.sin(2*math.pi*624*t)
        x += 0.18*a*math.exp(-t/0.09)*math.sin(2*math.pi*1248*t)
        x *= min((duration-t)/0.01, 1.0)
        frames.extend(struct.pack("<h", round(max(-1,min(1,x))*32767)))
    w.writeframes(frames)
```

**Test result:** `22050` samples = `0.500s`; FFT peak `624.0 Hz`; peak sample `0.696`; FFprobe reported `44100 Hz`, mono, 16-bit, `0.500000s`. The scratch WAV was removed after validation. Recipe values are tested as a file, not auditioned for perceptual match.

## Edit, import and use

- Edit by aligning onset and tail to the measured event, trimming leading/trailing silence, and adjusting gain, pitch or decay only while rechecking the same three measured features. No editor-specific values were tested here.
- Import path: Studio **Asset Manager → Import**, Creator Dashboard, or Open Cloud Assets API. Asset Manager steps: Import → select local file → confirm → wait for completed status. Roblox transcodes audio; assign the returned audio asset ID in your audio object.
- Eligibility: creator must have legal rights; one stream `.mp3`, `.ogg`, `.wav` or `.flac`; `<20 MB`, `<7 min`, sample rate `<=48 kHz`; mono or stereo 2.0, 3.0 or 5.1 channels. The tested ding fits these limits.
- Current docs state monthly free import limits of `2,000` per 30 days for ID-verified creators and `100` for unverified creators. Assets are moderated; imported audio is private initially and must be permissioned to each experience that uses it.
- Licensing rule: self-made synthesis is owned by its maker; for any library sound, retain the source/license and verify rights before import. Do not upload audio you cannot legally use.

**Quality checks:** measure waveform peak/decay again after edits; audition in context at the same playback point; test permission before diagnosing a silent asset.

**Pitfalls:** pitch match alone misses decay and brightness; a 624 Hz measured peak is not proof the original was a pure sine. Upload limits, moderation and privacy can prevent playback.

**Lessons from tests:** generated file metadata and frequency checked; no Roblox upload or in-game audition.

**Back:** [[Workflow Index]]
