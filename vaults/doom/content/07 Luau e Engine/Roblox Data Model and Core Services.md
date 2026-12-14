---
tags: [roblox, engine, services, architecture]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/data-model
  - https://create.roblox.com/docs/scripting/services
---
# Roblox Data Model and Core Services

Roblox experiences run as a tree of Instances called the data model. The root is `game` (the `DataModel`); its direct children include services such as `Workspace`, `Players`, and `ReplicatedStorage`. Put objects in the service that matches how they should behave and who should be able to see them. [Data model](https://create.roblox.com/docs/projects/data-model) · [Services](https://create.roblox.com/docs/scripting/services)

## Core containers

| Service | Use it for |
|---|---|
| `Workspace` | The live 3D world: terrain, characters, and interactive world objects. |
| `ReplicatedStorage` | Shared modules and assets that both server and clients need. Anything replicated here should be treated as visible to clients. |
| `ServerScriptService` | Server scripts and server-only code. Its contents are not replicated to clients. |
| `ServerStorage` | Server-only assets that scripts clone into the world when needed. Scripts placed here do not run by themselves. |
| `ReplicatedFirst` | Client content that should replicate early, such as a loading screen. |
| `StarterGui` | GUI templates copied into each player's `PlayerGui`. |
| `StarterPlayer` | Client scripts that run for a player or their character. |
| `Lighting` | Global lighting and atmosphere objects. |

Check exact runtime and replication behavior in the [data model guide](https://create.roblox.com/docs/projects/data-model); the container name alone does not tell the whole story because Script `RunContext` also affects execution.

## Service access pattern

Use `GetService()` for engine services instead of searching the tree by name:

```lua
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
```

This makes dependencies visible at the top of a script and retrieves the service instance directly. Services such as `DataStoreService` are cloud-facing APIs and must be used from server code. [Services](https://create.roblox.com/docs/scripting/services) · [Data stores](https://create.roblox.com/docs/cloud-services/data-stores)

## Practical layout rule

Before adding an object, answer: does it need to exist in the 3D world, should clients receive it, and which side owns its logic? Keep authoritative game logic and secret assets on the server. Put only shared code and client-needed content in replicated containers. See [[Script Types and Execution Locations]] and [[Client-Server Runtime and Authority]].

**Back:** [[Roblox Engine and Luau Index]]
