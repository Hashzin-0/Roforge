---
tags: [roblox, streaming, replication, performance]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/workspace/streaming
  - https://create.roblox.com/docs/workspace/streaming/techniques
  - https://create.roblox.com/docs/reference/engine/classes/Workspace
---
# Streaming and Large-World Replication

Instance streaming dynamically loads and unloads `Workspace` content on each client. It reduces how much world content must be present at once, but client scripts must expect distant instances to be missing. `Workspace.StreamingEnabled` is configured in Studio and is not scriptable. Check the place's actual settings instead of assuming they match new-place defaults. [Instance streaming](https://create.roblox.com/docs/workspace/streaming) · [Workspace reference](https://create.roblox.com/docs/reference/engine/classes/Workspace)

## Model structure choices

- Keep models grouped by spatially close or logically related objects; avoid one giant model containing an entire map.
- Use `ModelStreamingMode = Atomic` when a client needs the initial descendants together. Still wait for the model itself, and handle descendants added later because dynamic additions are not part of the original atomic guarantee.
- Use `Persistent` only for rare, small objects that must remain available. Persistent content consumes memory and is never streamed out.
- `PersistentPerPlayer` is useful only when the model should stay present for selected players.
- Review `Workspace.ModelStreamingBehavior`; current Creator Hub guidance recommends `Improved` for efficient model behavior, but validate the experience before changing an existing game's configuration.

These behaviors and limitations are documented in the [streaming guide](https://create.roblox.com/docs/workspace/streaming) and [streaming techniques](https://create.roblox.com/docs/workspace/streaming/techniques).

## Script safely around missing instances

Direct indexing can fail when any ancestor has not streamed in. `FindFirstChild()` can return `nil`; use `WaitForChild()` only when the code truly cannot proceed without that child. For world references that may leave and re-enter the client, respond to stream-in/stream-out and character lifecycle rather than caching an Instance forever. [Streaming techniques](https://create.roblox.com/docs/workspace/streaming/techniques)

For distant server-simulated objects, add a replication focus only when needed. `Player:RequestStreamAroundAsync()` can request a region before a planned teleport, but streaming is not a guarantee that every asset is instantly ready; keep a fallback if the content is still absent. [Instance streaming](https://create.roblox.com/docs/workspace/streaming)

## Validation route

Test with a small target radius (the documented minimum test value is 64 studs), traverse the entire map, teleport between distant areas, leave and revisit locations, and exercise tools and character respawns. Watch the streaming overlay and Output for nil indexing. Do not validate only at spawn. [Streaming techniques](https://create.roblox.com/docs/workspace/streaming/techniques)

See [[Replication and Network Ownership]] and [[Workflow - Test Instance Streaming]].

**Back:** [[Roblox Engine and Luau Index]]
