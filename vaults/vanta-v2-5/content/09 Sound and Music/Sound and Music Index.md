---
tags: [index, roblox, audio]
updated: 2026-11-01
sources: []
---
# Sound and Music Index

Roblox sound inventory, SoundService, legacy SoundGroups, modular audio objects, music, and asset permissions.

## Core coverage
- [[Essential Sound List for a Complete Game Loop]]
- [[SoundService SoundGroups and Mixing Hierarchy]]
- [[3D Sound Rolloff and Spatial Mix]]
- [[Finding and Using Audio with Correct Permissions]]
- [[Layered Music Stingers and Game-Feel Audio]]
- [[Toy Room TD Enemy Audio and Spatial Mix]] — role/state cue roster, positional versus HUD routing, concurrency, permissions, and device checks
- [[Toy Room TD Tower Attack Audio Signatures and Layering]] — four tower signatures, server event timing, cadence math, and a shared voice budget
- [[Toy Room TD UI and Wave Feedback Audio]] — accepted/rejected actions, UI focus, wave/result cues, and mute-safe feedback
- [[Toy Room TD Leak and Objective Damage Feedback]] — leak alert priority and clustered, server-confirmed objective feedback
- [[Toy Room TD Objective Failure and Result Ordering]] — terminal result cue supersedes leak, wave-clear, and reward cues
- [[Toy Room TD Lobby, Ready, and Session Lifecycle]] — accepted start/return state before any transition cue
- [[FPS Port Weapon, Footstep, and Impact Audio]] — server-confirmed hit/impact cues, material-mapped footsteps, and port-map occlusion plan
- [[FPS Port Ambient Audio Layer Recipe]] — sourced looping 3D attenuation curve and proposed 2D, localized-zone, and sparse-hybrid ambience options

The baseline sound inventory, mixing, spatial audio, permissions, and music/stinger recipes are covered above. Toy Room TD enemy, tower, and UI/game-state cue plans and the FPS port audio plan are proposals only; their integration and device checks remain planned in each target's test matrix. Target builds still need measured integration; those deferred builds are listed in the backlog.

**Back:** Home
