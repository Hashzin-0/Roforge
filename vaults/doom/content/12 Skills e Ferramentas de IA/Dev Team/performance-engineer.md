---
tags: [dev-team, role, performance]
skill: performance-engineer
updated: 2026-10-19
---
# performance-engineer

Back to [[Dev Team]] · checks [[luau-engineer]], [[world-builder]] and [[vfx-audio-artist]]

**Makes the game run on the weakest phone our players actually own.**

Skill files: [[performance-engineer Skill|SKILL]] · [[performance]]

## What was studied
- Roblox docs:
  - Performance optimization: design, identify, improve, MicroProfiler (plus its tag table and network capture), Scene Analysis, testing on hardware.
  - Studio tools: Script Profiler, memory usage, the Developer Console.
  - Scripting: native code generation, multithreading.
  - Engine: streaming, the sleep system.
- Roblox staff DevForum article: "Real world building and scripting optimization" (2024).
- luau.org performance guide.

## Key lessons
1. **Budget for a 2–4 GB Android phone.** About 65% of players are on Android, and about 60% of those have 2–4 GB of RAM.
   - Scene: 500–1,000 draw calls and 0.5–1M triangles.
   - Client memory under 1.3 GB.
   - Network receive under 50 KB/s.
2. **Server limits:** the heartbeat caps at 60 Hz (16.67 ms per frame). Memory is 6.25 GiB + 100 MiB per player, and should stay under 50%.
3. **MicroProfiler (Ctrl+F6):**
   - Bar colour tells you the bottleneck: orange = CPU, blue = render, red = GPU wait.
   - Ctrl+F jumps to the worst frame.
   - On a phone, open `ip:1338` in a browser.
   - Use Combine & Compare to catch regressions.
4. **Leaks:**
   - Watch LuaHeap, InstanceCount and PlaceScriptMemory.
   - Players and characters aren't destroyed automatically.
5. **Batching:** identical meshes and materials draw as one instanced call. Upload a mesh once and duplicate it.
6. **Cheap wins:**
   - Anchor static parts.
   - Use Box collision on decorations, with CanTouch and CanQuery off.
   - Keep transparency at exactly 0 or 1.
   - Keep textures at 512² or smaller.
7. **Network:** send deltas only, on change. Run tweens and VFX on the client. Use UnreliableRemoteEvent for continuous data, and `buffer` to pack it.

## Applies to Vanta's projects
- Nullwave's dense forests (Keeper's Forest, Tundra) are the biggest risk. Run a Scene Analysis and draw-call capture on an entry-level phone, and log the numbers in the Dev Log.
