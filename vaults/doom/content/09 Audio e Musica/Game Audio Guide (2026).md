---
tags: [guide, audio]
updated: 2026-11-07
sources:
  - https://create.roblox.com/docs/audio/objects
  - https://create.roblox.com/docs/audio/effects
  - https://create.roblox.com/docs/audio/assets
  - https://create.roblox.com/docs/reference/engine/classes/AudioPlayer
  - https://create.roblox.com/docs/reference/engine/classes/AudioEmitter
  - https://create.roblox.com/docs/reference/engine/classes/AudioCompressor
  - https://create.roblox.com/docs/reference/engine/classes/AudioFader
  - https://create.roblox.com/docs/reference/engine/classes/AudioLimiter
  - https://create.roblox.com/docs/reference/engine/classes/SoundService
  - https://create.roblox.com/docs/reference/engine/classes/Sound
  - https://create.roblox.com/docs/reference/engine/enums/DistanceAttenuationMode
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/audio/add-3D-audio
  - https://devforum.roblox.com/t/roblox-audio-api-exits-beta-enhanced-sound-controls-now-available/3153454
  - https://devforum.roblox.com/t/full-release-acoustic-simulation-emit-audio-with-presence/4307121
  - https://devforum.roblox.com/t/creator-roadmap-2026-spring-update/4625473
  - "[[SoundService SoundGroups and Mixing Hierarchy]]"
  - "[[3D Sound Rolloff and Spatial Mix]]"
  - "[[Layered Music Stingers and Game-Feel Audio]]"
  - "[[FPS Port Ambient Audio Layer Recipe]]"
  - "[[audio]]"
---
# Game Audio Guide (2026)

This guide covers sound in a Roblox game as of November 2026: which audio system to use, how to wire it, how to set volume and distance falloff, how to build mix buses with ducking, how to do music layers and stingers, and the rules for uploading and licensing audio. It merges five older vault notes and checks them against current Creator Hub docs and DevForum posts. Use the new Audio API (AudioPlayer, Wire, AudioEmitter, AudioListener, AudioDeviceOutput) for new work. Use the legacy `Sound` notes only when you maintain an older game.

## 1. Which system to use

| Situation | Use | Why |
|---|---|---|
| New game, new system | Audio API | Roblox says `Sound`, `SoundGroup` and `SoundEffect` "are now discouraged" ([Audio objects](https://create.roblox.com/docs/audio/objects)) |
| Need occlusion, reverb, diffraction | Audio API | Acoustic simulation only works through Audio API emitters (2026-09 full release, [DevForum](https://devforum.roblox.com/t/full-release-acoustic-simulation-emit-audio-with-presence/4307121)) |
| Beat-synced music or stingers | Audio API | `Play(atTime)` is sample-accurate ([AudioPlayer](https://create.roblox.com/docs/reference/engine/classes/AudioPlayer)) |
| Old game already built on `Sound` + `SoundGroup` | Keep legacy | Still works; `Sound` class has no deprecation note ([Sound](https://create.roblox.com/docs/reference/engine/classes/Sound)) |
| Quick one-off UI click in old code | `SoundService:PlayLocalSound(sound)` | Still listed on SoundService ([SoundService](https://create.roblox.com/docs/reference/engine/classes/SoundService)) |

Do not mix both systems for the same job. Pick one per feature.

## 2. Wiring basics (Audio API)

Every object passes a stream through `Wire` objects. A Wire has `SourceInstance` (from) and `TargetInstance` (to). Pins are named; set `TargetName` to pick a non-default input such as `"Sidechain"`. ([Audio objects](https://create.roblox.com/docs/audio/objects), [AudioCompressor](https://create.roblox.com/docs/reference/engine/classes/AudioCompressor))

| Chain | Wiring |
|---|---|
| 2D (music, UI) | `AudioPlayer` → Wire → effects / `AudioFader` → Wire → `AudioDeviceOutput` |
| 3D (world sound) | `AudioPlayer` → Wire → `AudioEmitter` (under a part or attachment). Separately: `AudioListener` → Wire → `AudioDeviceOutput` |
| Auto listener | Set `SoundService.DefaultListenerLocation` to `Camera` or `Character`; Roblox makes the listener and output for you |

Effects sit in the middle of a chain. Order changes the sound (chorus then distortion differs from distortion then chorus). One effect can take many players. ([Audio effects](https://create.roblox.com/docs/audio/effects))

### Recipe: 2D music bus

```lua
local SoundService = game:GetService("SoundService")
local function wire(a, b, targetPin)
	local w = Instance.new("Wire")
	w.SourceInstance, w.TargetInstance = a, b
	if targetPin then w.TargetName = targetPin end
	w.Parent = b
	return w
end

local out = Instance.new("AudioDeviceOutput", SoundService)
local musicBus = Instance.new("AudioFader", SoundService); musicBus.Name = "MusicBus"
local track = Instance.new("AudioPlayer", SoundService)
track.Asset = "rbxassetid://0" -- your own or Creator Store ID; never invent one
track.Looping = true
track.Volume = 0.5
wire(track, musicBus); wire(musicBus, out)
track:Play()
```

## 3. Volume numbers

| Property | Range | Notes / source |
|---|---|---|
| `AudioPlayer.Volume` | 0–10 | Multiplier on the stream ([AudioPlayer](https://create.roblox.com/docs/reference/engine/classes/AudioPlayer)) |
| `AudioPlayer.PlaybackSpeed` | 0–20 | Also shifts pitch. 2 = one octave up, 0.5 = one octave down |
| `AudioFader.Volume` | 0–10 | Bus volume. Default not listed ([AudioFader](https://create.roblox.com/docs/reference/engine/classes/AudioFader)) |
| `Sound.Volume` (legacy) | 0–10, default 0.5 | A SoundGroup volume multiplies it ([Sound](https://create.roblox.com/docs/reference/engine/classes/Sound)) |
| `AudioLimiter.MaxLevel` | −12 to 0 dB | Hard ceiling on a bus ([AudioLimiter](https://create.roblox.com/docs/reference/engine/classes/AudioLimiter)) |
| `AudioLimiter.Release` | 0.001–1 s | |

Starting gains from the older notes (untested design values, not Roblox defaults):

| Layer | Start |
|---|---|
| 2D ambient bed alone | player `Volume 0.15`, fader `1` |
| Hybrid: 2D bed + few 3D spots | bed `0.08`, each 3D spot `0.12` |
| Legacy `Sound` | rarely above 2 |

Rule: author each sound at its own level. Do category control with buses (faders). A bus at 0.5 on a source at 0.5 gives 0.25.

## 4. 3D distance falloff

### Audio API (`AudioEmitter`)

Two ways, chosen by `DistanceAttenuationMode` (default `Custom`). ([AudioEmitter](https://create.roblox.com/docs/reference/engine/classes/AudioEmitter), [enum](https://create.roblox.com/docs/reference/engine/enums/DistanceAttenuationMode))

| Mode | How it works |
|---|---|
| `Custom` (0) | Uses `SetDistanceAttenuation({[studs] = volume})`. Up to 400 points, values 0–1, linear between points. Empty table = inverse-square |
| `InverseTapered` (1), `Linear` (2), `LinearSquared` (3), `Inverse` (4) | Ignores the custom curve. Uses `DistanceAttenuationBounds` (NumberRange, default `[4, 10000]`): full volume inside min, silent at max |

Tested-in-docs curves you can copy:

| Use | Curve | Source |
|---|---|---|
| Waterfall / big loop | `{[0]=1, [20]=0.8, [40]=0.4, [80]=0}` | [Add 3D audio](https://create.roblox.com/docs/tutorials/use-case-tutorials/audio/add-3D-audio) |
| Long-range source | `{[10]=1, [100]=0.4, [300]=0}` | [AudioEmitter sample](https://create.roblox.com/docs/reference/engine/classes/AudioEmitter) |
| Short source | half at 50 studs, zero at 70 | [Audio objects](https://create.roblox.com/docs/audio/objects) |

Directional sources: `SetAngleAttenuation({[deg]=vol})`, keys 0–180, up to 400 points. Empty = constant volume 1.

Zones: `AudioInteractionGroup` (string) on emitter and listener. A listener only hears emitters in the same group. Use it for inside vs outside, or radio channels.

### Legacy `Sound`

- Parent decides behaviour: under a `BasePart` or `Attachment` = 3D; anywhere else = 2D. ([Sound](https://create.roblox.com/docs/reference/engine/classes/Sound))
- `RollOffMode`: `Inverse`, `InverseTapered`, `Linear`, `LinearSquared`, with `RollOffMinDistance` / `RollOffMaxDistance` in studs.
- Studio defaults commonly seen: `Inverse`, min 10, max 10000. **Unverified** (not on the docs page).
- `InverseTapered` is usually the safest pick. A short max with `Inverse` or `Linear` cuts off abruptly.
- `EmitterSize`, `MinDistance`, `MaxDistance`, `Pitch` are deprecated. Use `RollOffMin/MaxDistance` and `PlaybackSpeed`.

## 5. Acoustic simulation (new in 2026)

Occlusion (muffled through walls), diffraction (bends round corners) and reverb. Full release 2026-09-22. ([DevForum](https://devforum.roblox.com/t/full-release-acoustic-simulation-emit-audio-with-presence/4307121))

| Switch | Default | Source |
|---|---|---|
| `SoundService.AcousticSimulationEnabled` | **off** | release post |
| `AudioEmitter.AcousticSimulationEnabled` | on | release post |
| `AudioListener.AcousticSimulationEnabled` | on | release post |
| `SoundService.CharacterSoundsUseNewApi` | rollout setting | swaps default character Sounds for AudioPlayers + emitters |
| `VoiceChatService.UseAudioApi` | set `Enabled` | lets voice chat use it |

Limits:
- Audio API only. Legacy `Sound` support was "planned", not confirmed shipped.
- The quality system can lower or turn off reverb, occlusion and diffraction to keep frame rate.
- It costs some CPU (physics queries). Not every player hears the same thing, so never hide a gameplay-critical cue behind occlusion.

## 6. Buses and ducking

Layout (a starting point, not required by Roblox):

`Master` → `Music`, `SFX` (Combat, UI, Ambience), `Voice`. Give players a slider per bus. Never route a hit-confirm or warning through the ambience bus.

### Recipe: duck music under combat (Audio API)

1. Music player → Wire → `AudioCompressor` (Input pin).
2. Combat bus fader → Wire with `TargetName = "Sidechain"` → same compressor.
3. Compressor → Wire → Music fader → output.

`AudioCompressor` ranges ([docs](https://create.roblox.com/docs/reference/engine/classes/AudioCompressor)):

| Property | Range | Start value (design) |
|---|---|---|
| `Threshold` | −60 to 0 dB | −30 |
| `Ratio` | 1–50 | 4 |
| `Attack` | 0.0001–0.5 s | 0.01 |
| `Release` | 0.01–5 s | 0.3 |
| `MakeupGain` | −30 to 30 dB | 0 |

Aim: dialogue ducks music about 6–10 dB (craft guide, not a Roblox number). End the master chain with an `AudioLimiter` at `MaxLevel −1`.

Legacy version: `CompressorSoundEffect` on the low bus with `SideChain` set to the high bus's SoundGroup. Sounds join a group by the `SoundGroup` property, not by parenting.

## 7. Music: layers, crossfades, stingers

| State | Bed | Stinger |
|---|---|---|
| Menu / lobby | calm loop | join / ready |
| Explore | light loop or ambience | new area |
| Combat | rhythmic bed, leave room for SFX | round start, boss |
| Result | resolve cue | one result cue, guarded so it can't repeat |

Recipes:
- **Synced stems:** start all stems with the same `Play(atTime)` using `SoundService:GetMixerTime() + 0.1`. Fade layers with their `AudioFader.Volume`.
- **Stinger on the next bar:** `nextBar = start + math.ceil((now - start) / barLen) * barLen`, then `stinger:Play(nextBar)`. Keep the returned id; `Cancel(id)` stops a scheduled play.
- **Crossfade:** wait for `IsReady` on the incoming player, then tween faders over 1–2 s. `IsReady` can go false under memory pressure.
- **Events:** `Ended` does not fire for loops or early stops. Watch `IsPlaying` via `GetPropertyChangedSignal`. `Looped` fires on each loop. `AutoPlay` does not apply to replicated players.
- **Guard:** keep a state id so a repeated update never restarts the same cue.

## 8. Game-feel recipes (craft)

- Layer key sounds: transient (<50 ms click/crack) + body (whoosh/thud) + tail (debris/reverb).
- Randomise `PlaybackSpeed` ±5–10% and volume ±1–2 dB per play. Keep 3–5 variants for footsteps and hits.
- Trigger from animation markers (`FootL`, `FootR`, `Hit`), not timers.
- Your own sounds louder than other players'. UI clicks short and quiet. Rewards bright and rising. Errors low and short.
- Loops: cut at zero crossings. Two loops of 6 s and 5 s only repeat together every 30 s.
- Ambience on parts that stay loaded. Sounds on streamed-out parts stop.
- Loudness: normalise SFX before upload; about −16 to −14 LUFS integrated, peaks under −1 dBTP (industry practice, not Roblox).
- Never make audio the only signal for damage, purchase or reward. Add a visual cue.

## 9. Assets, upload and permissions

From [Audio assets](https://create.roblox.com/docs/audio/assets):

| Rule | Value |
|---|---|
| Formats | .mp3, .ogg, .wav, .flac |
| Size / length | under 20 MB, under 7 minutes |
| Sample rate | ≤ 48 kHz |
| Channels | mono, stereo, 3.0, 5.1 |
| Free imports | 2,000 per 30 days (ID verified), 100 (not verified) |
| Privacy | uploads start private; grant use to experiences or friends |
| Licensed library | Creator Store: 100,000+ free SFX and music tracks |

- Clicking a Creator Store asset inserts a legacy `Sound`. Copy the ID into an `AudioPlayer.Asset` instead.
- `AudioPlayer.AssetId` is deprecated; use `Asset`.
- Never use commercial songs you have no rights to. Never invent asset IDs.
- **Unverified this pass:** that game grants cannot be revoked, and that an unpermitted asset plays silently with an error. Both come from older notes.

## 10. Spatial mix checklist

- Walk to and from each source. Volume must change smoothly and stop where intended.
- Check that ambience does not mask footsteps or weapon cues.
- Test on phone speakers and on headphones, at normal, low and muted ambience.
- With acoustic simulation on, compare open space, behind cover, interior, doorway.
- Check respawn, rejoin, pause and round end for stuck or doubled tracks.

## What changed / what's new in 2025-2026

- **Acoustic simulation shipped.** Studio beta Jan 2026, full release 2026-09-22. Needs `SoundService.AcousticSimulationEnabled = true`. ([DevForum](https://devforum.roblox.com/t/full-release-acoustic-simulation-emit-audio-with-presence/4307121))
- **Preset falloff modes on `AudioEmitter`:** `DistanceAttenuationMode` and `DistanceAttenuationBounds` (default `[4, 10000]`). Before, only the custom curve was documented in the vault. ([AudioEmitter](https://create.roblox.com/docs/reference/engine/classes/AudioEmitter))
- **`SimulationFidelity` is deprecated.** Replaced by `AcousticSimulationEnabled` on emitter and listener.
- **Speech:** Speech-to-text API and multilingual text-to-speech shipped by the Spring 2026 roadmap. TTS is 300 characters per request. ([Roadmap](https://devforum.roblox.com/t/creator-roadmap-2026-spring-update/4625473), [Audio objects](https://create.roblox.com/docs/audio/objects))
- **Voice chat** supports servers up to 100 users (Spring 2026 roadmap).
- **Background (2024):** Audio API left beta on 2024-09-10 and added `AudioFilter`, `Volume` on `AudioPlayer`, and `AudioAnalyzer.SpectrumEnabled`. ([DevForum](https://devforum.roblox.com/t/roblox-audio-api-exits-beta-enhanced-sound-controls-now-available/3153454))

## Where the older notes disagreed

- **`AudioFader.Volume` range.** One note said 0–3. Current docs say **0–10**. Docs win.
- **Compressor ranges.** One note gave −80 to 0 dB and attack 0.001–1 s. Those match the legacy `CompressorSoundEffect`. The new `AudioCompressor` is −60 to 0 dB, attack 0.0001–0.5 s, release 0.01–5 s. Use the range for the class you use.
- **Listener property name.** The Audio objects guide says `ListenerLocation`. The SoundService reference lists `DefaultListenerLocation` (type `Enum.ListenerLocation`). The reference wins; it is the real property name.
- **Turning on acoustic simulation.** Older notes said "enable it on emitter and listener". That is no longer enough. The global SoundService switch is off by default and must be on.
- **Falloff.** Older notes said the custom curve is the only option. Preset modes now exist.

## Go deeper

- [[SoundService SoundGroups and Mixing Hierarchy]]
- [[3D Sound Rolloff and Spatial Mix]]
- [[Layered Music Stingers and Game-Feel Audio]]
- [[FPS Port Ambient Audio Layer Recipe]]
- [[audio]]
- [[Essential Sound List for a Complete Game Loop]]
- [[Finding and Using Audio with Correct Permissions]]

**Back:** [[Sound and Music Index]]
