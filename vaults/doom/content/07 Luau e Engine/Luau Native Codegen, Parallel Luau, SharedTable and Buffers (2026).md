---
tags: [luau, performance, parallel-luau, native-codegen, buffers, guide, deepwork]
verified: 2026-12-09
confidence: high
---

# Luau Native Codegen, Parallel Luau, SharedTable and Buffers (2026)

> [!info] DeepWork Verification
> Checked against official Roblox Creator Documentation (`create.roblox.com`) on 2026-12-09. Confidence: **High** (primary engine documentation).

## Purpose
Combining **Luau Native Code Generation (`--!native` / `@native`)**, **Parallel Luau (`Actor`)**, **`SharedTable`**, and the **`buffer`** library targets four separate bottlenecks: interpreter overhead, single-thread CPU saturation, cross-thread copying, and GC/table memory overhead.

## 1. Native Code Generation (`--!native` / `@native`)
- Compiles Luau functions directly to x86-64 or AArch64 machine code instead of interpreting bytecode.
- **Where it pays off:** tight mathematical loops, spatial queries, custom solvers, and `buffer` read/write hot paths.
- **Type annotations matter:** explicit types (`number`, `vector` / `Vector3`, `buffer`) let the compiler eliminate runtime type checks and emit SIMD instructions for vector math.
- **Avoid top-level waste:** outer script scope runs once at load; annotate hot functions with `@native` or isolate compute modules with `--!native`.
- **Actor reuse:** compiled native code is shared across Parallel Luau `Actor` instances rather than recompiled per actor.

## 2. Parallel Luau (`Actor`) & `SharedTable`
- Move CPU-bound work (procedural terrain/voxel generation, custom spatial partitioning, AI batch evaluation) into `Actor` scripts and switch to parallel execution with `task.desynchronize()`.
- **Minimize cross-thread sync:** frequent reads/writes to `SharedTable` across threads incur synchronization overhead. Compute on actor-local tables/buffers, then flush batched results to `SharedTable` or send via `Actor:SendMessage()` / `BindToMessageParallel`.

## 3. `buffer` Library Patterns
- `buffer` allocates contiguous raw binary memory outside Luau's table/GC graph.
- Pair `buffer` with `--!native` for near-C throughput on fixed-stride structs (e.g., 12 bytes `Vector3` + 4 bytes flags/ID = 16-byte record).
- Ideal for voxel chunks, custom binary network packets, and serialized simulation snapshots passed across actors or remotes.

## Recommended Stack Pattern
```luau
--!strict
--!native

-- Pack N fixed-stride records (16 bytes each: f32 x, y, z + u32 flags)
local STRIDE = 16

local function writeRecord(buf: buffer, index: number, pos: Vector3, flags: number)
	local offset = index * STRIDE
	buffer.writef32(buf, offset, pos.X)
	buffer.writef32(buf, offset + 4, pos.Y)
	buffer.writef32(buf, offset + 8, pos.Z)
	buffer.writeu32(buf, offset + 12, flags)
end
```

## Caveats & Verification Limits
- Native compilation has startup/memory cost; profiling with MicroProfiler before/after is mandatory.
- Specific API methods callable during `task.desynchronize()` remain restricted to thread-safe engine properties/methods; always `task.synchronize()` before mutating the DataModel.

## Related Notes
- [[Roblox Engine and Luau Index]]
- [[Performance and Device Coverage]]
- [[Luau Types and Studio Debugging]]
