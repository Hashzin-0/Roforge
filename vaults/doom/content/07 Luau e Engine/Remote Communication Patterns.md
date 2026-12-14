---
tags: [roblox, remotes, networking, architecture]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/performance-optimization/improve
---
# Remote Communication Patterns

Remote objects communicate across the client-server boundary. Put remote instances somewhere both participants can access, commonly a structured folder under `ReplicatedStorage`. Choose the remote based on whether the message needs a response and whether delivery/order matters. [Remote events and callbacks](https://create.roblox.com/docs/scripting/events/remote)

| Type | Direction/purpose | Use it for |
|---|---|---|
| `RemoteEvent` | One-way, reliable event | Player action requests, accepted state updates, discrete notifications. |
| `UnreliableRemoteEvent` | One-way, unreliable and unordered | Frequent cosmetic or continuously changing data where newer data makes older data irrelevant. Never use it for purchases or critical state. |
| `RemoteFunction` | Request/response; caller yields | Infrequent queries that truly need a return value. Avoid long waits or cyclic client/server calls. |

```lua
-- Client: request an action. The server receives the Player automatically.
AttackRequest:FireServer(targetModel)

-- Server: validate before applying gameplay effects.
AttackRequest.OnServerEvent:Connect(function(player, targetModel)
	-- Validate player state, target, range, and cooldown here.
end)
```

The server receives the firing `Player` as the first `OnServerEvent` argument; do not accept a client-provided Player identity. Remote arguments cross a serialization boundary: tables are copied, metatables are lost, and Instances not replicated to the receiver arrive as `nil`. [Remote events and callbacks](https://create.roblox.com/docs/scripting/events/remote)

## Keep traffic small

Send compact changes rather than entire inventories or world snapshots. Avoid firing every frame unless the protocol requires it; throttle input-driven messages and use local visuals for details that do not affect shared outcomes. Excessive or oversized remote traffic costs processing time and network capacity. [Improve performance](https://create.roblox.com/docs/performance-optimization/improve)

See [[Secure Client-Server Actions]] for validation and [[Client-Server Runtime and Authority]] for the authority split.

**Back:** [[Roblox Engine and Luau Index]]
