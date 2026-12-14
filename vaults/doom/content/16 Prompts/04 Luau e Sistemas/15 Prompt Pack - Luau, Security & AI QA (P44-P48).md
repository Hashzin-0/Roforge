---
tags: [prompts, luau, security, performance, ias, haptics, deepwork]
updated: 2026-12-09
---

# Prompt Pack: Luau Engine, Security, Input & DeepWork QA (P44–P48)

DeepWork 2.5–backed prompts covering Native Codegen, Parallel Luau, Buffers, DataStore/MemoryStore limits, Input Action System + Haptics, Anti-Exploit Red-Teaming, and DeepWork Architecture Specs.
References: [[Luau Native Codegen, Parallel Luau, SharedTable and Buffers (2026)]] · [[DataStore and MemoryStoreService Limits and Patterns (2026)]] · [[Input Action System and HapticEffect Guide (2026)]]
Skills: `Skills/deepwork`, `Skills/fazedor-de-prompts-SKILL.md`, `Skills/fwjelaa-core/fwjelaa-anti-exploit-review`, `Skills/fwjelaa-core/fwjelaa-systems`, `Skills/fwjelaa-core/quality-score`.

---

### P44 · Optimize a CPU-Heavy Loop with `--!native`, `buffer` & Parallel Luau
```
GOAL     Move a heavy compute loop (voxels, spatial grid, AI batch, physics) onto --!native + buffer + Parallel Luau Actors.
INPUTS   Target bottleneck script: [SCRIPT_PATH]
         Target frame budget in ms: [BUDGET_MS]
STEPS    1. Read References/Luau Native Codegen, Parallel Luau, SharedTable and Buffers (2026).md.
         2. Profile baseline frame time in MicroProfiler first.
         3. Pack hot numeric structs into fixed-stride Luau buffers and annotate compute functions with --!strict and --!native (explicit number/vector/buffer types).
         4. Split independent chunks across Actor scripts using task.desynchronize(); batch results back via SharedTable or Actor:SendMessage() before task.synchronize().
         5. Re-profile in MicroProfiler and verify identical gameplay output.
PROOF    Before/after frame time (ms) and confirmation of zero thread-safety errors.
NEVER    Mutate DataModel properties while desynchronized or hammer SharedTable inside inner loops.
REPORT   Buffer byte layout, actor count, speedup ratio, and rollback path.
```

### P45 · Harden Player Persistence (DataStore `UpdateAsync` + MemoryStore Lock)
```
GOAL     Build or audit a zero-data-loss player save system respecting official 2026 DataStore and MemoryStoreService limits.
INPUTS   Player schema fields: [SCHEMA]
         Cross-server features (trading/matchmaking or NONE): [CROSS_SERVER]
STEPS    1. Read References/DataStore and MemoryStoreService Limits and Patterns (2026).md.
         2. Enforce static immutable keys ("User_" .. player.UserId, <= 50 chars) and keep JSON payload well below the 4 MB key cap.
         3. Replace any SetAsync calls with UpdateAsync wrapped in pcall + exponential backoff with random jitter.
         4. Cache player state in server memory; flush on interval, PlayerRemoving, and game:BindToClose.
         5. If using MemoryStoreService, set tight TTLs, stagger polling with random jitter, and stay within 1000 + 120 * CCU units/min.
PROOF    Simulated failure retry log, schema size check, and BindToClose shutdown test pass.
NEVER    Save inside tight gameplay loops, use DisplayName as a key, or store permanent progress in MemoryStoreService.
REPORT   Key format, retry formula, lock TTL, and remaining edge cases.
```

### P46 · Migrate Controls to Input Action System (IAS) + `HapticEffect`
```
GOAL     Implement cross-platform controls (PC, Gamepad, Touch) using IAS and tactile feedback via HapticEffect.
INPUTS   Action list & types (Bool / Direction1D / Direction2D): [ACTIONS]
         Feedback moments (hit, explosion, UI click): [HAPTICS]
STEPS    1. Read References/Input Action System and HapticEffect Guide (2026).md.
         2. Enable Workspace.PlayerScriptsUseInputActionSystem = Enabled.
         3. Build InputContext containers (Gameplay, Menu) with InputAction + multi-device InputBinding children (ClampMagnitudeToOne = true on 2D movement).
         4. Drive HUD keycap prompts dynamically from InputAction.PreferredBinding.
         5. Add HapticEffect instances (UIClick, GameplayCollision, GameplayExplosion) gated behind a player accessibility toggle.
PROOF    Explorer hierarchy of InputContext/Actions/Bindings and playtest log across keyboard + gamepad/touch emulation.
NEVER    Hardcode Enum.KeyCode checks directly inside combat logic or omit an accessibility toggle for haptics.
REPORT   Contexts created, binding map, and haptic triggers wired.
```

### P47 · Red-Team Anti-Exploit & Remote Validation Audit
```
GOAL     Audit every RemoteEvent/RemoteFunction and server economy/combat handler for exploit vectors.
INPUTS   Server scripts folder: [SERVER_SCRIPTS]
         Remotes folder: [REMOTES]
STEPS    1. Read Skills/fwjelaa-core/fwjelaa-anti-exploit-review.
         2. List every RemoteEvent/RemoteFunction and inspect its server handler for: type checks (typeof), NaN/Inf/range clamps, server-side cooldowns, distance/line-of-sight checks, and ownership/currency authority.
         3. Flag any trust-the-client bugs (damage values, prices, teleport CFrames, reward amounts sent from client).
         4. Patch high-severity holes first with minimal clean diffs and verify legit gameplay still works.
PROOF    Vulnerability table (Remote | Severity | Exploit Vector | Fix Status) and playtest verification.
NEVER    Rely on client-side checks alone or obfuscation as security.
REPORT   Fixed vulnerabilities, remaining risks, and regression tests run.
```

### P48 · DeepWork 2.5 Research-Backed Mega-Prompt Generator
```
GOAL     Generate a verified 300+ line production mega-prompt for a new Roblox game or complex system using DeepWork 2.5 + Fazedor de Prompts.
INPUTS   Game/system idea: [IDEA]
         Target AI/IDE (Antigravity / Claude Code / Cursor): [TARGET_AI]
STEPS    1. Read Skills/deepwork/SKILL.md and Skills/fazedor-de-prompts-SKILL.md.
         2. Run DeepWork verification on any volatile Roblox APIs, limits, or engine features required by the idea (never rely on stale memory).
         3. Output ONE copy-pasteable 13-block mega-prompt (300+ real lines, zero fluff, zero placeholders, explicit file tree, data contracts, state machines, security invariants, and verification gates).
         4. Save the finished prompt into 16 Prompts/ (main vault) and link it from this vault.
PROOF    Line count >= 300 real lines, verified API citation list, and zero TODO/placeholder brackets.
NEVER    Invent APIs, pad with filler adjectives, or skip DeepWork checks on recent engine features.
REPORT   Saved file path, verified APIs used, and any assumptions declared.
```
