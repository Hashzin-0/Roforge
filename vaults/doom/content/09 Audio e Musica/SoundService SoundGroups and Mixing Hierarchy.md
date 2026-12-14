---
tags: [roblox, audio, soundservice, soundgroups, mixing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/services
  - https://create.roblox.com/docs/reference/engine/classes/SoundService
  - https://create.roblox.com/docs/reference/engine/classes/SoundGroup
  - https://create.roblox.com/docs/audio/objects
  - https://create.roblox.com/docs/sound/groups
  - https://create.roblox.com/docs/reference/engine/classes/AudioFader
  - https://create.roblox.com/docs/reference/engine/classes/AudioChannelMixer
---
> [!tip] Updated guide: [[Game Audio Guide (2026)]]
# SoundService, SoundGroups, and Mixing Hierarchy

`SoundService` controls global audio-engine behavior. It is commonly used to organize sound objects. Roblox now discourages the legacy `Sound`, `SoundGroup`, and `SoundEffect` classes for new work in favor of the modular audio-object system; use the legacy group notes here when maintaining a project that already uses those objects. [SoundService](https://create.roblox.com/docs/reference/engine/classes/SoundService) · [Audio objects](https://create.roblox.com/docs/audio/objects)

## A simple group layout

For an existing `Sound`-based mixer, create groups under `SoundService` named for player-facing controls, for example:

- `Music` — menu and gameplay music.
- `SFX` — weapons, movement, abilities, and world interactions.
- `UI` — buttons, notifications, and menu transitions.
- `Ambience` — environmental loops and distant world texture.
- `Voice` — dialogue or character vocalizations, if used.

The categories are a starting organization, not a required Roblox hierarchy. Put a `Sound` in a group by setting its `SoundGroup` property; merely parenting a `Sound` under the group does not assign it. The group's `Volume` is a multiplier, and child sound effects apply to member sounds. [Sound groups](https://create.roblox.com/docs/sound/groups)

## Mix controls

Keep each individual sound at an authored level, then use group multipliers for category-level settings. A group volume of `0.5` multiplies a `Sound.Volume` of `0.5` to an effective `0.25`. Provide accessible player controls that can lower or mute categories without suppressing critical visual game information.

## New audio-object system

For new work, build around `AudioPlayer` sources and `Wire` connections to audio emitters or output devices. `AudioFader` exposes a `Volume` control for a routed stream; `AudioChannelMixer` combines streams. Design category routes such as music, UI, and effects explicitly, then verify the actual wires and controls in Studio. This system is not the same hierarchy as legacy `SoundGroup` assignment. [AudioFader](https://create.roblox.com/docs/reference/engine/classes/AudioFader) · [AudioChannelMixer](https://create.roblox.com/docs/reference/engine/classes/AudioChannelMixer) · [Audio objects](https://create.roblox.com/docs/audio/objects)

Use `SoundService` for global engine settings such as listener position, Doppler, or reverb behavior only when the feature fits the experience. Check the current audio-object docs for the selected implementation rather than assuming the legacy object graph behaves the same. [SoundService](https://create.roblox.com/docs/reference/engine/classes/SoundService)

See [[Essential Sound List for a Complete Game Loop]] and [[3D Sound Rolloff and Spatial Mix]].

**Back:** [[Sound and Music Index]]
