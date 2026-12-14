---
tags: [roblox, luau, modules, architecture]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/module
  - https://create.roblox.com/docs/scripting/locations
---
# ModuleScripts and Startup Architecture

A ModuleScript runs when another script calls `require()` and returns one value. Roblox caches the result per execution environment: later `require()` calls on that side return the same reference. If the same shared ModuleScript is required on both server and client, each side has its own module instance and returned state. A shared module therefore does not synchronize mutable tables between server and clients. [Reuse code](https://create.roblox.com/docs/scripting/module)

## Place modules by trust boundary

- Keep authoritative modules in `ServerScriptService` or `ServerStorage`.
- Put modules in `ReplicatedStorage` only when both sides need them; clients can inspect their contents.
- Keep client-only view/controller modules in client locations.
- Avoid storing secrets, prices that must be authoritative, or anti-cheat logic in shared modules.

These placements follow Roblox's script-location and replication behavior. [Script types and locations](https://create.roblox.com/docs/scripting/locations) · [Data model](https://create.roblox.com/docs/projects/data-model)

## Keep module responsibilities narrow

Use modules for a clear job, such as `InventoryService`, `RoundService`, or `ShopCatalog`. Prefer explicit functions and returned tables over hidden global state. One entry script can require modules in a deliberate order and call each module's `start()` after dependencies load. [Script types and locations](https://create.roblox.com/docs/scripting/locations)

```lua
local InventoryService = {}

function InventoryService.start()
	-- Connect events after required dependencies are ready.
end

function InventoryService.getSnapshot(player)
	-- Return a safe view for the caller; keep authority server-side.
end

return InventoryService
```

Use dependency injection or explicit initialization when modules depend on each other. Circular `require()` chains and event connections created during module load make initialization hard to reason about. This is a maintainability recommendation; the exact module boundaries depend on the game. See [[Script Types and Execution Locations]].

**Back:** [[Roblox Engine and Luau Index]]
