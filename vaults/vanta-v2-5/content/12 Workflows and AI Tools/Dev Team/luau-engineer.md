---
tags: [dev-team, role, engineering, luau]
skill: luau-engineer
updated: 2026-10-19
---
# luau-engineer

Back to [[Dev Team]] · builds specs from [[game-designer]] · checked by [[security-qa]] and [[performance-engineer]]

**Owns code that is correct, server-authoritative, typed, leak-free and fast enough.**

Skill files: [[luau-engineer Skill|SKILL]] · [[luau-reference]]

Builds with the `roblox-scripting-advanced` skill (see Skills) and the installed `roblox-dev` plugin skills.

## What was studied
- **luau.org:** types, tables, OOP types, type functions and the types library, attributes, the standard library, the performance guide, and the 2025 runtime recap.
- **Roblox docs:** native code generation, type checking, Parallel Luau, the task library, deferred events, bindable events, the vector library, improving performance, third-party tools.

## Key lessons
1. **Typed class:** `export type X = typeof(setmetatable({} :: Data, Class))`, with `self: X` on methods. Use `--!strict` for new modules.
2. **Native codegen** (`--!native` or `@native`) is for server scripts with numeric hot loops. Annotate `Vector3` parameters. It costs memory and startup time, so don't put it everywhere.
3. **Performance traps:**
   - Any `getfenv`, `setfenv` or `loadstring` deoptimises the whole environment.
   - Call builtins directly: `string.byte(s)` is faster than `s:byte()`.
   - Point `__index` at a table.
   - Preallocate with `table.create(n)`.
4. **`math.isfinite`** on every number that comes from a remote (NaN passes type checks).
5. **Deferred signals are becoming the default.** Don't fire an event and check a flag in the same breath; use `:Once()`.
6. **Parallel Luau:** use many Actors. `require` isn't allowed in the parallel phase, and most writes must happen in the serial phase.
7. **Leaks:**
   - Connections live until disconnected.
   - Players and characters aren't auto-destroyed, so turn on `PlayerCharacterDestroyBehavior`.
   - Clear player-keyed tables on leave.
8. **Toolchain** (only where a project allows it): Rokit, Rojo, Wally, selene, StyLua, luau-lsp, Lune, Jest Lua. TestEZ was archived in 2024.

## Applies to Vanta's projects
- IdleOff and TIDEBREAK are **"code in Studio only"**, so edit through the Studio MCP.
- IdleOff already uses registries, pure rule modules and `selfTest` (see ARCHITECTURE). The new review checklist adds deferred-safety and leak checks on top.
