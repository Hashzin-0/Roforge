---
area: "20 Add-ons"
title: "Official Roblox Docs - Add-on"
tags: [add-on, official-docs, roblox, reference]
cssclasses: [magnus-a20]
---
# Official Roblox Docs

> [!magnus-addon] Optional add-on: separate download coming to the website
> The offline docs pack (every guide page, the full Engine API reference and the Luau language docs, converted for Obsidian with images) is a separate download, coming to the [AI Maxing website](https://aimaxing.netlify.app). Until then, everything below links to the live docs.

Magnus notes teach **how to build**. The official docs are the source of truth for **exact API names, limits and policies**. When a note and the docs disagree, the docs win.

| | |
|---|---|
| Live docs | [create.roblox.com/docs](https://create.roblox.com/docs) |
| Engine API reference | [create.roblox.com/docs/reference/engine](https://create.roblox.com/docs/reference/engine) |
| Luau language | [luau.org](https://luau.org) |
| Source repository | [github.com/Roblox/creator-docs](https://github.com/Roblox/creator-docs) |
| License | CC BY 4.0 (text and images), MIT (code samples), © Roblox Corporation |

## Get an offline copy yourself
```text
git clone --depth 1 https://github.com/Roblox/creator-docs.git
```
The guides are Markdown files under `content/en-us`. Point your AI assistant at that folder next to Magnus so it can check API names instead of guessing (see [[00 Welcome to Magnus#Feed it to your AI]]).

## The 30 pages game devs open most
| Page | Why |
|---|---|
| [Scripting](https://create.roblox.com/docs/scripting) | Scripting overview: scripts, LocalScripts, ModuleScripts |
| [Client-server runtime](https://create.roblox.com/docs/projects/client-server) | How server and client code split |
| [Remote events and callbacks](https://create.roblox.com/docs/scripting/events/remote) | RemoteEvents / RemoteFunctions across the network |
| [Reuse code](https://create.roblox.com/docs/scripting/module) | Reusable code with ModuleScripts |
| [Services](https://create.roblox.com/docs/scripting/services) | Engine services (Players, ReplicatedStorage, ...) |
| [Script types and locations](https://create.roblox.com/docs/scripting/locations) | Where each script type runs |
| [Properties and attributes](https://create.roblox.com/docs/scripting/attributes) | Attributes for custom data on instances |
| [Parallel Luau](https://create.roblox.com/docs/scripting/multithreading) | Parallel Luau and Actors |
| [Security and cheat mitigation tactics](https://create.roblox.com/docs/scripting/security/security-tactics) | Anti-exploit and server validation |
| [Data stores](https://create.roblox.com/docs/cloud-services/data-stores) | Saving player data |
| [Best practices for data stores](https://create.roblox.com/docs/cloud-services/data-stores/best-practices) | Data store design that scales |
| [Data store error codes and limits](https://create.roblox.com/docs/cloud-services/data-stores/error-codes-and-limits) | Data store limits and errors |
| [Memory stores](https://create.roblox.com/docs/cloud-services/memory-stores) | Fast cross-server state (queues, sorted maps) |
| [Cross-server messaging](https://create.roblox.com/docs/cloud-services/cross-server-messaging) | MessagingService between servers |
| [Leaderboards](https://create.roblox.com/docs/players/leaderboards) | Built-in leaderstats |
| [In-game tools](https://create.roblox.com/docs/players/tools) | Tools players can equip |
| [Pathfinding](https://create.roblox.com/docs/characters/pathfinding) | NPC pathfinding |
| [Use animations](https://create.roblox.com/docs/animation/using) | Playing animations from scripts |
| [Raycasting](https://create.roblox.com/docs/workspace/raycasting) | Raycasting for hits and line of sight |
| [CFrames](https://create.roblox.com/docs/workspace/cframes) | CFrames: position and rotation math |
| [Collisions](https://create.roblox.com/docs/workspace/collisions) | Collision groups and filtering |
| [Instance streaming](https://create.roblox.com/docs/workspace/streaming) | Instance streaming for big maps |
| [Network ownership](https://create.roblox.com/docs/physics/network-ownership) | Physics network ownership |
| [User interface](https://create.roblox.com/docs/ui) | Building user interfaces |
| [Input Action System](https://create.roblox.com/docs/input/input-action-system) | Cross-device input actions |
| [Improve performance](https://create.roblox.com/docs/performance-optimization/improve) | Fixing common performance problems |
| [Developer Products](https://create.roblox.com/docs/production/monetization/developer-products) | Developer products (repeatable purchases) |
| [Passes](https://create.roblox.com/docs/production/monetization/passes) | Passes (one-time purchases) |
| [Teleport between places](https://create.roblox.com/docs/projects/teleport) | Teleporting between places |
| [Type checking](https://create.roblox.com/docs/luau/type-checking) | Luau type checking |

## Most used API classes
[Classes](https://create.roblox.com/docs/reference/engine/classes) · [Datatypes](https://create.roblox.com/docs/reference/engine/datatypes) · [Libraries](https://create.roblox.com/docs/reference/engine/libraries) · [Players](https://create.roblox.com/docs/reference/engine/classes/Players) · [Player](https://create.roblox.com/docs/reference/engine/classes/Player) · [Humanoid](https://create.roblox.com/docs/reference/engine/classes/Humanoid) · [Workspace](https://create.roblox.com/docs/reference/engine/classes/Workspace) · [BasePart](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [Model](https://create.roblox.com/docs/reference/engine/classes/Model) · [RemoteEvent](https://create.roblox.com/docs/reference/engine/classes/RemoteEvent) · [DataStoreService](https://create.roblox.com/docs/reference/engine/classes/DataStoreService) · [TweenService](https://create.roblox.com/docs/reference/engine/classes/TweenService) · [RunService](https://create.roblox.com/docs/reference/engine/classes/RunService) · [UserInputService](https://create.roblox.com/docs/reference/engine/classes/UserInputService) · [ReplicatedStorage](https://create.roblox.com/docs/reference/engine/classes/ReplicatedStorage) · [Instance](https://create.roblox.com/docs/reference/engine/classes/Instance) · [CFrame](https://create.roblox.com/docs/reference/engine/datatypes/CFrame) · [Vector3](https://create.roblox.com/docs/reference/engine/datatypes/Vector3) · [task](https://create.roblox.com/docs/reference/engine/libraries/task) · [math](https://create.roblox.com/docs/reference/engine/libraries/math)

---
Back to [[Add-ons - Area Hub]]
