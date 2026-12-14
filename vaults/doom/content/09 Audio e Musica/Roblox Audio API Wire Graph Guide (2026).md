---
tags: [audio, sound, audio-api, guide, deepwork]
verified: 2026-12-09
confidence: high
---

# Roblox Audio API Wire Graph Guide (2026)

> [!info] DeepWork Verification
> Checked against official Roblox Creator Documentation (`create.roblox.com`) on 2026-12-09. Confidence: **High** (primary engine documentation).

## Overview
Roblox's modern **Audio API** replaces legacy `Sound` + `SoundEffect` hierarchies with a modular, node-based routing graph modeled on hardware audio patching. Nodes are silent until explicitly connected via `Wire` instances.

## Core Graph Nodes
| Instance | Role | Notes |
|---|---|---|
| `AudioPlayer` | Source generator | Plays an audio asset (`AssetId`) into output pins. |
| `AudioEmitter` | Virtual 3D speaker | Parent to `BasePart` or `Attachment`; handles 3D spatialization, rolloff/attenuation, and acoustics (occlusion/reverb when enabled). |
| `AudioListener` | Virtual microphone | Parent to `Camera` or character attachment to capture 3D emitters. |
| `Wire` | Patch cable | Connects `SourceInstance` -> `TargetInstance`. |
| `AudioCompressor` | Dynamic range control | Tames loud peaks, prevents clipping, evens out combat/SFX bus loudness. |
| `AudioEqualizer` | Frequency shaping | Low/Mid/High gain + crossover controls (useful for underwater, occlusion muffling, radio filters). |

## Typical Combat / World SFX Bus
`AudioPlayer` -> `AudioEqualizer` -> `AudioCompressor` -> `AudioEmitter`

```luau
local function wireNodes(src: Instance, dst: Instance): Wire
	local w = Instance.new("Wire")
	w.SourceInstance = src
	w.TargetInstance = dst
	w.Parent = dst
	return w
end

local player = Instance.new("AudioPlayer")
player.AssetId = "rbxassetid://0" -- replace with verified audio asset ID
player.Parent = part

local eq = Instance.new("AudioEqualizer")
eq.Parent = part

local comp = Instance.new("AudioCompressor")
comp.Parent = part

local emitter = Instance.new("AudioEmitter")
emitter.Parent = part

wireNodes(player, eq)
wireNodes(eq, comp)
wireNodes(comp, emitter)

player:Play()
```

## Caveats
- Always ensure an active `AudioListener` is wired to `AudioDeviceOutput` (or default listener setup is enabled) so emitted audio reaches the player's speakers.
- Do not mix legacy `SoundGroup` assumptions with wire-routed `AudioEmitter` buses; keep one consistent mixing bus per game.

## Related Notes
- [[Sound and Music Index]]
- [[Game Audio Guide (2026)]]
