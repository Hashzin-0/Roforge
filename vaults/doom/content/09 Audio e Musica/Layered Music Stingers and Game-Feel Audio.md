---
tags: [roblox, audio, music, stingers, game-feel]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/audio/objects
  - https://create.roblox.com/docs/reference/engine/classes/AudioPlayer
  - https://create.roblox.com/docs/reference/engine/classes/AudioFader
  - https://create.roblox.com/docs/reference/engine/classes/TweenService
  - https://create.roblox.com/docs/reference/engine/classes/Sound
---
> [!tip] Updated guide: [[Game Audio Guide (2026)]]
# Layered Music, Stingers, and Game-Feel Audio

Music should reflect game state without covering the action sounds or repeating a loud transition every time a state property changes. Build a cue sheet that names the gameplay event, music bed, optional layer, stinger, transition, and player control. Roblox's audio-object system uses `AudioPlayer` sources, wires, and output or emitter objects; Roblox currently discourages legacy `Sound`/`SoundGroup`/`SoundEffect` objects for new work. [Audio objects](https://create.roblox.com/docs/audio/objects)

## State-based cue plan

| State | Music bed or layer | Stinger |
|---|---|---|
| Menu / lobby | Calm, low-density loop | Join, ready, or deploy confirmation |
| Exploration / setup | Light loop or ambience | New area or objective discovery |
| Combat / active round | More rhythmic bed; preserve room for weapon and warning cues | Round start, boss arrival, or objective warning |
| Reward / victory / defeat | Resolve, reward, or short end-state cue | One clear result cue; avoid repeating on every UI redraw |

These are arrangement suggestions, not required Roblox behavior. Trigger cues from authoritative game-state transitions or validated local UI actions. Keep a state ID or event guard so a repeated update does not restart the same cue. Do not use a sound as the sole notice that damage, a purchase, or a reward succeeded.

## Transition patterns

- **Fade between beds:** keep outgoing and incoming tracks on distinct playback/fader paths, fade one down while the other rises, then stop or reuse the old source. A new-audio setup can control a routed stream with `AudioFader.Volume`; the legacy route can tween `Sound.Volume`. `TweenService` interpolates compatible numeric properties. [AudioFader](https://create.roblox.com/docs/reference/engine/classes/AudioFader) · [TweenService](https://create.roblox.com/docs/reference/engine/classes/TweenService)
- **Layer a state:** start related stems at a deliberate common point, then raise or lower a layer when the game state changes. Confirm the asset loops align; misaligned stems can drift or click at boundaries.
- **Play a stinger:** use a short one-shot cue for a discrete event, leaving the bed running when appropriate. Keep the stinger's purpose and trigger explicit.
- **Ducking:** lower a low-priority bed briefly when a critical cue needs room. For an existing SoundGroup system, Creator Hub documents compressor sidechain ducking; treat that as a legacy-system technique because SoundGroups are discouraged for new work. [Sound groups](https://create.roblox.com/docs/sound/groups)

For a crossfade, wait until the incoming source is ready before fading it up. `AudioPlayer.IsReady` indicates a source is loaded, buffered, and ready to play; the legacy `Sound` class exposes `IsLoaded` and a `Loaded` event. [AudioPlayer](https://create.roblox.com/docs/reference/engine/classes/AudioPlayer) · [Sound](https://create.roblox.com/docs/reference/engine/classes/Sound)

## Mix and accessibility checks

- Keep music, effects, and UI levels independently adjustable in the chosen audio architecture.
- Test the quietest and busiest moment on phone speakers and headphones.
- Preserve critical warnings and dialogue above music, without clipping or sudden peaks.
- Let players lower or mute music while retaining visual feedback for critical events.
- Check repeat transitions, player rejoin, respawn, pause, and round-end behavior for stuck or duplicated tracks.

See [[Essential Sound List for a Complete Game Loop]], [[SoundService SoundGroups and Mixing Hierarchy]], and [[Finding and Using Audio with Correct Permissions]].

**Back:** [[Sound and Music Index]]
