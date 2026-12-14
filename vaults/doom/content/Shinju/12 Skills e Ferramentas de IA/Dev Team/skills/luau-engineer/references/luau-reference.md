# Luau language and toolchain reference (luau.org + Creator Docs, read 2026-10-19)

> For architecture patterns (bootstrap, registries, validated remotes, state machines, idle systems), see the `roblox-scripting-advanced` skill. The `roblox-dev:*` skills cover architecture, security, datastores, performance and strict typing. This file holds the language facts.

## Contents
1. Types
2. Native codegen and speed
3. Libraries
4. Scheduling: the task library, deferred events, coroutines
5. Parallel Luau
6. Signals and leaks
7. Toolchain
8. Sources

## 1. Types
- **Modes:** `--!strict`, `--!nonstrict` (the default), `--!nocheck`. `Workspace.LuauTypeCheckMode` sets the default for the whole place. **Use strict for new modules.**
- **Syntax:**
  - Type aliases: `type Item = {id: string, qty: number}`.
  - Optional: `string?`. Literal types: `"Sword"`, `true`.
  - Union `|`, intersection `&`.
  - Arrays: `{T}`. Maps: `{[K]: V}`.
  - Functions: `(x: number) -> number`.
  - Variadics: `...: number`, with the type `(...number) -> ()`.
  - Casts with `::`. A cast must go to a sub- or supertype, or to `any`.
- **Generics:** `type Map<K, V> = {[K]: V}` and `local function first<T>(t: {T}): T?`.
- **Exporting types:** `export type Profile = {...}`, then `local Types = require(path)` and `Types.Profile`.
- **Typed class:**
  ```lua
  --!strict
  local Account = {}
  Account.__index = Account
  type AccountData = {balance: number, owner: Player}
  export type Account = typeof(setmetatable({} :: AccountData, Account))
  function Account.new(owner: Player): Account
      return setmetatable({balance = 0, owner = owner}, Account)
  end
  function Account.deposit(self: Account, n: number)
      assert(math.isfinite(n) and n > 0, "bad amount")
      self.balance += n
  end
  return Account
  ```
- **Tables:**
  - Literals are *unsealed* (adding fields extends the type) until they leave scope.
  - Annotated or returned tables are *sealed* and inexact.
- **User-defined type functions:**
  - `type function` runs at analysis time and uses the `types` library: `types.singleton`, `unionof`, `newtable`, `:issubtypeof`, `setreadproperty`/`setwriteproperty` (read-only and write-only properties), and others.
  - Use them sparingly, for typed registries and remote schemas.
- **New type solver:** luau.org mentions it, but its rollout status in Studio was not confirmed. Check the current DevForum or Studio beta settings before relying on solver-specific behaviour.
- **Requires:** require paths must resolve statically. Break require cycles with a `:: any` cast or by restructuring. Require-by-string (`require("./Module")`) is supported by luau-lsp and Studio.

## 2. Native code generation and speed
- **Enabling it:** `--!native` for a whole script, or `@native function f()` for one function (nested functions aren't covered). It is for **server scripts**.
- **Where it helps:** numeric loops, `buffer`, and vector maths. **Annotate `v: Vector3`** so the code is vector-specialised.
- **What deoptimises it:**
  - `getfenv`/`setfenv`
  - calling a typed function with the wrong types
  - breakpoints
- **Costs:** startup time and memory, under a game-wide cap.
  - Check usage with `debug.dumpcodesize()` from the Command Bar on the server.
  - Limits: 64K instructions per block, 32K blocks per function, 1M instructions per module.
- **2025 runtime changes:**
  - Native codegen on Android.
  - `vector.dot`, `vector.lerp` and `math.lerp` compile to fused operations.
  - Type checks like `type(x)=="number"` compile to tag checks.
  - Annotated, unmodified parameters skip tag checks.
- **luau.org performance rules:**
  - Call builtins directly (`math.max`, `string.byte(s)` rather than `s:byte()`); these are fastcalls. Imports like `math.max` are resolved at load, so localising them is unnecessary.
  - **Any `getfenv`, `setfenv` or `loadstring` deoptimises the whole environment.**
  - `__index` should point at a table, and object shapes should be uniform. Don't cache methods in locals.
  - Use generalised `for k, v in t`. `#t` is effectively O(1).
  - Use table literals with every field present. `table.create(n)` preallocates. `table.insert` is fine for unknown sizes.
  - Closures without upvalues are cached (function identity can be shared).
  - Avoid temporary tables, strings and closures in hot paths, because they create GC pressure.

## 3. Libraries
- **`table`:**
  - `table.freeze` is shallow and in place. Use it for registries and constants. Pair with `table.isfrozen`.
  - `table.clone` is shallow and returns an unfrozen copy.
  - Also `table.create(n, v?)`, `table.find`, `table.clear` (keeps capacity) and `table.move`.
- **`math`:**
  - `math.lerp(a, b, t)` is exact at t=1.
  - `math.map(x, inMin, inMax, outMin, outMax)`.
  - `math.isfinite`, `math.isnan`, `math.isinf`. **Use `isfinite` on every remote number.**
- **`buffer`:**
  - Size up to 1 GiB.
  - `read`/`write` for i8 … f64 (little-endian), `readbits`/`writebits` (0–32 bits), `readstring`/`writestring`, `copy`, `fill`.
  - Remotes compress buffers, so use them for packed network data and big grids.
- **`vector`:**
  - `vector.create(x, y, z)` (z defaults to 0 on Roblox).
  - Functions: `magnitude`, `normalize`, `cross`, `dot`, `angle`, `lerp`, `clamp`, `floor`, and others. Constants `vector.zero` and `vector.one`.
  - Vectors are immutable and fast.
- **Coroutines:**
  - You **can't yield inside metamethods** or C callbacks (pcall/xpcall are fine). Check with `coroutine.isyieldable()`.
  - Since 2025, `pcall` is stackless in yieldable contexts.

## 4. Scheduling
- **`task` library:**
  - `task.spawn(f, ...)` runs immediately.
  - `task.defer(f, ...)` runs at the end of the current resumption cycle.
  - `task.delay(t, f, ...)` runs on the first Heartbeat after t.
  - `task.wait(t?)` returns the actual elapsed time, with no throttling.
  - `task.cancel(thread)`.
  - **Never use the legacy `wait`, `spawn` or `delay`.**
- **Deferred events:** `Workspace.SignalBehavior = Deferred` is recommended, and server-authority templates force it.
  - Handlers run at the next resumption point, with a re-entrancy depth of 10.
  - **What breaks:**
    - Code that fires an event and reads a flag in the same breath.
    - "Disconnect inside the handler" once-patterns. Use `:Once()` instead.
    - `Destroying` handlers, which run after the children are gone.
- **`Disconnect()`** drops pending invocations.

## 5. Parallel Luau
- **Setup:** scripts go under **Actors**. Use many Actors; scripts inside one Actor run serially.
- **Phases:** `task.desynchronize()` / `task.synchronize()`, or `signal:ConnectParallel(fn)`.
  - **`require` is not allowed in the parallel phase.** Require everything serially first.
  - Most instance writes must happen in the serial phase. Check each API's thread-safety tag: Unsafe, Read Parallel, Local Safe or Safe.
- **Messaging:** `Actor:SendMessage(topic, ...)` with `BindToMessage` / `BindToMessageParallel`, or share state through `SharedTable`.

## 6. Signals and leaks
- **BindableEvent:**
  - Arguments are **copied**: table identity and metatables are lost, and non-string keys are stringified.
  - Handler order isn't guaranteed.
  - Within one Luau VM, prefer a pure-Luau signal (GoodSignal-style), or call module functions directly.
- **Connections** keep their closures alive until disconnected. Use a Trove or Janitor per object or lifetime.
- **Players and characters are not destroyed automatically.** Turn on `Workspace.PlayerCharacterDestroyBehavior`, or use `task.defer(p.Destroy, p)` in PlayerRemoving.
- **Player-keyed tables:** clear them on `PlayerRemoving`.
- **Profiling:** `debug.profilebegin(name)` / `debug.profileend()` labels your code in the MicroProfiler. `debug.setmemorycategory(name)` tags memory.

## 7. Toolchain
Vanta's IdleOff and TIDEBREAK projects are "code in Studio only". Use this external toolchain only when a project allows it.
- **Rokit** pins tool versions in `rokit.toml`:
  - `rojo = "rojo-rbx/rojo@7.6.1"`
  - `wally = "upliftgames/wally@0.3.2"`
  - `lune = "lune-org/lune@0.10.4"`
  - Then run `rokit install`.
- **Rojo:** `rojo init` / `rojo serve` / `rojo build -o place.rbxl`. Generate a sourcemap with `rojo sourcemap --watch default.project.json -o sourcemap.json`.
- **Wally:** `wally.toml` (registry UpliftGames/wally-index); `wally install` creates `Packages/`.
- **Quality tools:**
  - **selene** lints.
  - **StyLua** formats.
  - **luau-lsp** checks types; run `luau-lsp analyze` in CI. Configure with `.luaurc`.
- **Lune** runs standalone Luau scripts, for build steps and data generation.
- **Testing:** Jest Lua (`jsdotlua/jest-globals@3.10.0`). TestEZ is archived. In-Studio `selfTest()` assertions are the low-cost option.
- **Popular packages** (check their current docs before adopting):
  - ProfileStore (data)
  - Trove / Janitor (cleanup)
  - GoodSignal (signals)
  - Promise (evaera)
  - React-lua / Fusion / Vide (UI)
- **Luau RFCs:** github.com/luau-lang/rfcs, with at least 2 weeks of review. "Implemented" means shipped.

## 8. Sources
- luau.org (B), /types (B), /types/tables (I), /types/object-oriented-programs (I), /types/type-functions and /types-library (A), /types/considerations (I), /attributes (I), /library (I/A), /performance (A), /news/2025-12-19-luau-recap-runtime-2025 (A)
- create.roblox.com/docs/en-us/luau/native-code-gen (A), /luau/type-checking (B/I), /scripting/multithreading (A), reference libraries/task (I), /scripting/events/deferred (I), /scripting/events/bindable (B), reference libraries/vector (I), /performance-optimization/improve (I), /projects/external-tools (I)
- github.com/luau-lang/luau, github.com/luau-lang/rfcs, github.com/JohnnyMorganz/luau-lsp
- Linked, not fetched: rojo.space/docs/v7, github.com/rojo-rbx/rokit, wally.run, github.com/Kampfkarren/selene, github.com/JohnnyMorganz/StyLua
