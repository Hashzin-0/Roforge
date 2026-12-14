---
tags: [roblox, luau, scripts, architecture]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/locations
  - https://create.roblox.com/docs/projects/data-model
---
# Script Types and Execution Locations

Roblox has three script types. A `Script` runs on the server or client depending on its `RunContext` and location. A `LocalScript` runs on a client in supported locations. A `ModuleScript` runs when another script calls `require()` and returns a value. Location and `RunContext` both matter, so verify both when a script appears not to run. [Script types and locations](https://create.roblox.com/docs/scripting/locations)

## Common placement

| Purpose | Common location | Notes |
|---|---|---|
| Server entry point and authoritative gameplay | `ServerScriptService` | Keep secret logic and server-only services here. |
| Server-only modules | `ServerScriptService` or `ServerStorage` | `ServerStorage` modules can be required by server scripts, but Scripts there do not execute automatically. |
| Shared module or client-visible asset | `ReplicatedStorage` | Clients can inspect replicated content; never put secrets here. |
| Client player logic | `StarterPlayerScripts` | Copied to the joining player's `PlayerScripts`. |
| Per-character client logic | `StarterCharacterScripts` | Copied into each spawned character; runs again after respawn. |
| UI template | `StarterGui` | Copied to `PlayerGui` for the player. |
| Early client loading UI | `ReplicatedFirst` | Replicates before most other content. |

These are standard patterns, not a guarantee that every script type runs in every container. The platform supports `Script.RunContext` configurations in addition to legacy location-based behavior; follow the [current script locations table](https://create.roblox.com/docs/scripting/locations) for the chosen type.

## Startup pattern

Use one small server entry script to require server modules, then call explicit `start()` functions. This makes initialization order clear and avoids hiding startup side effects inside scattered scripts. The Creator Hub documents this as a recommended organization pattern. [Script locations](https://create.roblox.com/docs/scripting/locations)

```lua
local ServerScriptService = game:GetService("ServerScriptService")
local Services = ServerScriptService:WaitForChild("Services")

local RoundService = require(Services:WaitForChild("RoundService"))
local DataService = require(Services:WaitForChild("DataService"))

DataService.start()
RoundService.start()
```

Client scripts should use `WaitForChild()` for replicated objects that may not have arrived yet. Shared modules belong in `ReplicatedStorage` only when both sides need the code; server-only modules should stay server-side. See [[Roblox Data Model and Core Services]] and [[ModuleScripts and Startup Architecture]].

**Back:** [[Roblox Engine and Luau Index]]
