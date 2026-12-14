---
tags: [roblox, luau, types, debugging]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/luau/type-checking
  - https://create.roblox.com/docs/studio/debugging
  - https://create.roblox.com/docs/studio/script-editor
  - https://create.roblox.com/docs/reference/engine/globals/LuaGlobals
---
# Luau Types and Studio Debugging

Luau has gradual type checking. Add `--!strict` at the top of a script to have the analyzer check inferred and annotated types; `--!nonstrict` checks explicit annotations, while `--!nocheck` disables type checking for that script. Studio reports type problems in the Script Editor and Script Analysis. Type checking helps catch mistakes before playtest, but it does not replace runtime validation of player input. [Type checking](https://create.roblox.com/docs/luau/type-checking) · [Script Editor](https://create.roblox.com/docs/studio/script-editor)

## Type the boundaries first

Annotate functions that receive remote arguments, loaded data, catalog definitions, and service results. Define record types for data that crosses module boundaries. Use optional types such as `string?` when `nil` is a valid state, and narrow with an explicit check before using the value. Avoid `any` casts as a way to silence warnings; they give up the check that would catch incompatible values. [Type checking](https://create.roblox.com/docs/luau/type-checking)

```lua
--!strict

type ItemDefinition = {
	price: number,
	category: string,
}

local function canAfford(balance: number, item: ItemDefinition): boolean
	return balance >= item.price
end
```

## Debug with context

1. Read the first useful error and its script/line context in Output or Script Analysis.
2. Confirm whether the failure is on the client or server; Studio debugging supports context-specific breakpoints.
3. Add a breakpoint before the failing state change. Inspect Variables, Watch, and Call Stack; step into or over the relevant function.
4. For runtime-only issues, use the Developer Console to inspect logs, memory, and network information.
5. Fix the cause, remove temporary logging, then replay the same reproduction steps.

Studio documents breakpoints, watch values, call stacks, stepping, Output, Script Analysis, and the Developer Console as debugging tools. [Debugging](https://create.roblox.com/docs/studio/debugging) · [Developer Console](https://create.roblox.com/docs/studio/developer-console)

Use `pcall()` around operations expected to fail, such as data-store network requests. It returns a success boolean and either results or an error value; do not blanket-wrap ordinary logic just to hide programming mistakes. [Luau globals](https://create.roblox.com/docs/reference/engine/globals/LuaGlobals) · [Data stores](https://create.roblox.com/docs/cloud-services/data-stores)

See [[Workflow - Diagnose a Luau Script]] and [[Secure Client-Server Actions]].

**Back:** [[Roblox Engine and Luau Index]]
