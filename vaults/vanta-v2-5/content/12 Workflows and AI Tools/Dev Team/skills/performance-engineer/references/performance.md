# Roblox performance reference (Creator Docs + staff DevForum, read 2026-10-19)

## Contents
1. Budgets
2. Tools
3. MicroProfiler
4. Script Profiler and memory
5. Luau speed
6. Parallel Luau
7. Streaming
8. Physics
9. Rendering
10. Network
11. Load time
12. Sources

## 1. Budgets (pick a baseline device first, e.g. a 2–4 GB Android phone)
| Item | Number | Source |
|---|---|---|
| Server heartbeat | 60 Hz cap, so a **16.67 ms** frame. Below 60 = server overloaded and ping rises | identify |
| Client frame | 60 FPS = 16.67 ms; 30 FPS = 33.3 ms | identify |
| Server memory | **6.25 GiB + 100 MiB × peak players**. It never shrinks. Keep usage **below 50%** | identify |
| Client crash rate | Investigate above **2–3%** | identify |
| Scene, docs example | ≤ **1,000 draw calls, 1M triangles** on the baseline device | design |
| Scene, staff article (stricter) | **500 draw calls, 500k triangles**; client memory **< 1.3 GB** (to support 2 GB phones); UI draw calls < ~150 | DevForum MrChickenRocket 2024 |
| Network receive | **< 50 KB/s per client**. Physics throttles above ~40 KB/s, and each moving assembly costs ~0.4–0.9 KB/s, so ~40–60 moving assemblies at most | same |
| Remotes | ~500 req/s per client, shared per type. Unreliable payloads ≤ 1000 B | RemoteEvent ref |
| Particles | Rate ≤ 400/s per emitter (100 on mobile); Lifetime ≤ 20 s | particle docs |
| Highlights | ≤ 255 per client. The first one costs up to 1 ms GPU on mobile | highlighting |

## 2. Tools
| Tool | Open with | Use for |
|---|---|---|
| Developer Console | F9 or `/console` | Log, Memory, LuaHeap, Network, Script Profiler, Server Stats/Jobs, server MicroProfiler |
| MicroProfiler | **Ctrl+F6** (some pages say Ctrl+Alt+F6) | Frame-by-frame CPU and GPU breakdown |
| Performance Stats | Ctrl+Alt+F7 | Memory, CPU, GPU, send/receive, ping |
| Debug Stats | Shift+F1–F5 (Ctrl+Shift+Fn in Studio) | F2 = render (draw calls, triangles), F3 = network (Shift+1 cycles to the streaming panel), F5 = summary |
| Scene Analysis | Window → Performance Summary → Scene Analysis | Treemaps of instances, triangles, script/audio/animation memory, unparented instances |
| Performance Dashboard | Creator Dashboard | Live FPS, memory, heartbeat and crashes by device |

- Scripted scene analysis: `SceneAnalysisService:GetInstanceCompositionAsync / GetScriptMemoryAsync / GetUnparentedInstancesAsync / GetTriangleCompositionAsync`.
- Join size: Studio Settings → Network → "Print Join Size Breakdown".

## 3. MicroProfiler
- **Bar colours:**
  - **Orange** = CPU/script/physics-bound.
  - **Blue** = render-bound.
  - **Red** = GPU wait over 2.5 ms (scene complexity, textures, VFX).
- **Controls:** drag to pan, scroll to zoom. Right-click a label to zoom to it. **Ctrl+F** jumps to the worst frame. **Ctrl+P** pauses.
- **Captures:**
  - Mobile: Settings → MicroProfiler On, then open `http://<phone-ip>:1338` (or `/90` for 90 frames).
  - Server: Dev Console → MicroProfiler → Server (up to 60 frames).
  - Dumps are saved to `%LOCALAPPDATA%\Roblox\logs`. The web UI has flame graphs, X-Ray (allocations) and **Combine & Compare** for regressions.
- **Your own labels:** `debug.profilebegin("Combat.Hitbox") … debug.profileend()`.
- **Tags worth knowing:**
  - **Scripts:** `Heartbeat`, `RunService.Stepped`, `RenderStepped`, `WaitingHybridScriptJob` (wait/WaitForChild resumes), `GC` (temporary tables).
  - **Physics:** `worldStep`, `stepContacts`, `stepWorldThrottled` (overloaded), `interpolateNetworkedAssemblies`.
  - **Humanoids:** `stepHumanoid`, `stepAnimation`, `updateInvalidatedFastClusters` (over 4 ms means avatar or scale churn).
  - **Network:** `Replicator/ProcessPackets`, `Allocate Bandwidth and Run Senders`, `deserializePacket`, `Dispatch StreamJob`.
  - **Render:**
    - `Prepare/updateInvalidParts`, `updateDynamicParts`
    - `computeLightingPerform` (LightGrid, ShadowMap)
    - `Id_Opaque` / `Id_Transparent` / `Id_Decals`
    - `Present/waitUntilCompleted` means GPU-bound
  - **UI:** `UpdateUILayouts`, `Rebuild Z-order list`, `fillGuiVertices`, `TweenService`.

## 4. Script Profiler and memory
- **Script Profiler** (Dev Console tab):
  - Client or Server, sampled at 1 kHz or 10 kHz.
  - Callgraph or Functions view. Export to JSON.
  - `<native>` marks natively compiled functions.
- **Memory categories** to watch: **LuaHeap**, **InstanceCount**, **PlaceScriptMemory** (per script), Signals, GraphicsTexture, Sounds, Animation, PhysicsParts.
- **LuauHeap snapshots:** compare two snapshots over time. Tag memory with `debug.setmemorycategory("Inventory")`.
- **Leak fixes:**
  - Disconnect connections; clean up with a Trove or Janitor.
  - Clear player-keyed tables on `PlayerRemoving`.
  - **Players and characters are not destroyed automatically.** Turn on `Workspace.PlayerCharacterDestroyBehavior`, or `task.defer(player.Destroy, player)` in PlayerRemoving and `task.defer(char.Destroy, char)` in CharacterRemoving.
- Servers run for days, so a slow leak on the server is a crash later.

## 5. Luau speed (luau.org/performance + native codegen docs)
- **Native code generation:**
  - Turn it on with `--!native` for a whole script, or `@native` on one function (this does not apply to nested functions). **Server scripts only.**
  - It speeds up numeric loops over tables and `buffer`s.
  - **Annotate `v: Vector3` parameters**, so the compiler emits vector-specialised code.
  - It is deoptimised by `getfenv`/`setfenv`, wrongly typed arguments, and breakpoints.
  - **Costs:** slower server startup and more memory, under a game-wide code-size cap. Check usage with `debug.dumpcodesize()`.
  - **Don't put it on every script.**
- **Fastcalls:**
  - `math.*`, `bit32.*`, `type`, `typeof`, `rawget` and similar run fast when called directly.
  - `string.byte(s)` is faster than `s:byte()`.
  - Any use of `getfenv`/`setfenv`/`loadstring` deoptimises the whole environment.
- **Tables:**
  - Write literals with every field set up front.
  - Preallocate with `table.create(n)`.
  - Keep object shapes uniform.
  - Set `__index` to a table, not a function.
- **Loops and allocation:**
  - Generalised iteration (`for k, v in t`) is fastest; `#t` is effectively O(1).
  - Avoid temporary tables, closures and string building in hot loops, because they feed `GC`.
  - Use `vector`, `buffer` and `math.lerp`. Since 2025, `vector.dot` and `lerp` compile to fused instructions.
- **Spreading work:**
  - Prefer event-driven code over per-frame polling.
  - Split long jobs to about 5 ms per frame, with `task.wait()` between chunks.

## 6. Parallel Luau (scripting/multithreading)
- Put scripts under **Actors**. Scripts inside one Actor run one after another, so **use many Actors** (64+ is fine).
- Switch phases with `task.desynchronize()` / `task.synchronize()`, or use `:ConnectParallel`.
- `require` is not allowed in the parallel phase, and most instance writes must happen in the serial phase.
- Communicate with `Actor:SendMessage` plus `BindToMessage(Parallel)`, or share state through `SharedTable`.
- Good fits: raycast batches, pathfinding prep, procedural generation and hit validation.

## 7. Streaming (workspace/streaming)
- **Recommended Workspace settings:**
  - `StreamingEnabled` on (the default).
  - `ModelStreamingBehavior = Improved`.
  - `StreamingIntegrityMode = PauseOutsideLoadedArea`.
  - `StreamingMinRadius = 64`, `StreamingTargetRadius = 1024`. Target must be greater than min.
  - `StreamOutBehavior = Opportunistic`.
  - `PredictiveStreamingMode = Enabled`.
  - `EnableSLIMAvatars`.
- **`ModelStreamingMode` per model:**
  - **Atomic** for anything a script needs whole. Still `WaitForChild` the model itself.
  - **Persistent** only when necessary; wait for `Workspace.PersistentLoaded`.
  - `Model.LevelOfDetail = SLIM` for static models.
- **Teleports and focus:**
  - Before a CFrame teleport, call `player:RequestStreamAroundAsync(pos)`.
  - Use `AddReplicationFocus` sparingly; each one costs about as much as another player.
- **Gotchas:**
  - Streamed-out instances are parented to nil.
  - Prompts, detectors, GUIs and sounds on streamed-out parts stop working.
  - Client raycasts only see streamed-in parts.

## 8. Physics
- **Anchor everything that doesn't move.**
- **Collision fidelity:**
  - Box is cheapest; PreciseConvexDecomposition is the most expensive. Find offenders by filtering the Explorer on `CollisionFidelity=PreciseConvexDecomposition`.
  - Give big decorative meshes invisible box colliders.
- **Decor parts:** set `CanCollide`, `CanTouch` and `CanQuery` to false.
- **Sleep:** assemblies sleep below about 0.33 studs/s and 0.42 rad/s, with acceleration under 0.24. Visualise with Visualization → Awake parts.
- **Humanoids:**
  - Disable unused states with `SetStateEnabled`.
  - Static NPCs should use **AnimationController**.
  - Animate NPCs on the client, pool them, and spawn them only near players.
  - Avoid runtime scale changes.

## 9. Rendering
- **Batching:** identical MeshId + material/SurfaceAppearance = **one instanced draw call**.
  - Upload each mesh once and duplicate it; use Packages.
  - Decals, textures and particles batch poorly.
- **LOD:** `RenderFidelity = Automatic` or `Performance`, and `Model.LevelOfDetail = SLIM`.
- **Shadows:** turn off `CastShadow` on small or moving parts, turn off `Light.Shadows`, and use fewer lights with shorter range. Shadows switch off below quality level 4.
- **Transparency:** keep it at 0 or 1. Partial layers cause overdraw.
- **Textures:**
  - Memory depends on pixel count: 1024² costs 4× as much as 512².
  - Use **512² or less** unless the texture is large on screen, and 256² for minor ones.
  - Use trim sheets and UI sprite sheets (`ImageRectOffset`/`ImageRectSize`). Tint with SurfaceAppearance.Color.
- **Culling:**
  - Frustum and occlusion culling are automatic.
  - Indoors, cull rooms manually.
  - Client-side distance culling of detail props works well (e.g. over 300 studs, checking at most 50 per frame).
- **CanvasGroup:** each one adds texture memory and renders blank above the memory cap. Use it only for fades.

## 10. Network
- **What goes wrong:**
  - Replicating every frame.
  - Unthrottled input → remote.
  - Sending a whole inventory instead of a delta.
  - Big runtime instance trees.
  - Server-side tweens, which replicate every frame.
- **Fixes:**
  - Send on state change, and only the delta.
  - Run tweens, VFX and viewmodels on the client.
  - Use UnreliableRemoteEvent for continuous data.
  - Use `workspace:BulkMoveTo` for many client-side parts.
  - Pack data with `buffer`; remotes compress buffers.
- **Diagnosis:** if *data ping* is much higher than *network ping*, replication is backed up. Profile the network in the MicroProfiler.

## 11. Load time
- Keep ReplicatedFirst to the loading UI. Keep ReplicatedStorage lean and move assets to ServerStorage.
- `ContentProvider:PreloadAsync` only what the loading screen needs, and add a Skip button.
- Measure with `game.Loaded` and `os.clock()`.

## 12. Sources
- create.roblox.com/docs/performance-optimization/design (B), /identify (B), /improve (I), /microprofiler (I), /microprofiler/tag-table (A), /microprofiler/network (A), /scene-analysis (I), /test-on-hardware (B)
- …/studio/optimization/scriptprofiler (I), /memory-usage (I), …/studio/developer-console (B)
- …/luau/native-code-gen (A), …/scripting/multithreading (A), reference libraries/buffer (A)
- …/workspace/streaming (I), …/physics/sleep-system (A)
- luau.org/performance (A)
- devforum.roblox.com/t/real-world-building-and-scripting-optimization-for-roblox/3127146 (I/A, Roblox staff guest post 2024)
