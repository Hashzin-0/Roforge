---
tags: [roblox, audio, spatial, rolloff]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/sound/objects
  - https://create.roblox.com/docs/reference/engine/classes/Sound
  - https://create.roblox.com/docs/audio/objects
---
> [!tip] Updated guide: [[Game Audio Guide (2026)]]
# 3D Sound, Rolloff, and Spatial Mix

Use positional audio when the source belongs to a place or moving object: machinery, doors, footsteps, weapons, or distant warnings. Keep UI confirmation and menu music non-positional so they remain steady as the camera moves. [Sound objects](https://create.roblox.com/docs/sound/objects)

## Sound instances

A `Sound` parented to a `BasePart` or `Attachment` emits from that position and its volume depends on distance to the listener (by default, the camera). `RollOffMinDistance`, `RollOffMaxDistance`, and `RollOffMode` determine the audible range and attenuation curve. Available rolloff modes include `Inverse`, `Linear`, `InverseTapered`, and `LinearSquare`. Choose the curve by listening while moving through the map; a very short maximum distance can make audio cut off abruptly. [Sound object properties](https://create.roblox.com/docs/sound/objects) · [Sound API](https://create.roblox.com/docs/reference/engine/classes/Sound)

Use attachments when the audible point is a muzzle, wheel, mouth, or other specific part of a model. Parent global music and UI sounds outside positional world parts. Avoid duplicating many always-playing instances for a single loop; use a sound inventory and lifecycle that matches the game state.

## Newer audio object graph

Roblox also documents 3D audio through `AudioPlayer`, `AudioEmitter`, `AudioListener`, `Wire`, and an output device. The emitter's parent position anchors the source, and `AudioEmitter.DistanceAttenuation` defines a volume-over-distance curve. This graph is distinct from configuring a legacy `Sound` instance; follow one object model consistently for each implementation. [Audio objects](https://create.roblox.com/docs/audio/objects)

Creator Hub currently discourages the legacy `Sound`/`SoundGroup` classes for new work in favor of modular audio objects. Prefer the documented `AudioPlayer`/emitter/listener graph for a new positional-audio system, and use legacy `Sound` guidance for an existing experience that already depends on it. [Audio objects](https://create.roblox.com/docs/audio/objects)

## Spatial mix checks

- Walk toward and away from the source; confirm volume changes gradually and stops at the intended distance.
- Check whether competing sources mask the important cue.
- Test a moving source and listener with headphones for direction and Doppler artifacts.
- Confirm sounds remain useful on phone speakers and at lower volume.
- Use non-audio UI or visual feedback for critical state changes.

See [[SoundService SoundGroups and Mixing Hierarchy]] and [[Essential Sound List for a Complete Game Loop]].

**Back:** [[Sound and Music Index]]
