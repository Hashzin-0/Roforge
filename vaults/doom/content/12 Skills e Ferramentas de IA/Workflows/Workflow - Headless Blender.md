---
tags: [roblox, workflow, blender, headless, modeling]
updated: 2026-11-02
sources:
  - Tested on Vanta's PC 2026-11-02 (Blender 5.2.2 LTS)
  - Tests/Test 004 - FPS Port Map Greybox and Theme.md (the same method, in use)
---
# Workflow - Headless Blender

**Rule (Vanta, 2026-11-02): run Blender headless from the shell, not through the open Blender window.** A friend told him it is better, and the FPS Port Map already used it (Test 004 - FPS Port Map Greybox and Theme). The Blender MCP session ([[Workflow - Model and Verify a Roblox Asset Through Blender MCP]]) is still fine for looking at a scene Vanta has open, but builds, exports and renders run headless.

## Command

```bash
"/c/Program Files/Blender Foundation/Blender 5.2/blender.exe" -b --factory-startup --python script.py -- <args>
```

- `-b` = background, no window. `--factory-startup` = no add-ons or saved settings, so a run behaves the same each time.
- Open a saved scene with `blender.exe -b file.blend --python script.py -- <args>`.
- The script reads its own arguments from `sys.argv[-1]` and later (everything after `--`).
- Start a script with `bpy.ops.wm.read_factory_settings(use_empty=True)` when you want an empty scene.
- `roblox-vfx-animation/scripts/blender_job.py` already wraps this for textures and meshes: `blender -b --factory-startup --python blender_job.py -- <job.py> <output_dir> [--export]`.

## Tested (2026-11-02)

| Check | Result |
|---|---|
| Blender version | 5.2.2 LTS (`C:\Program Files\Blender Foundation\Blender 5.2\blender.exe`) |
| Cube built and exported to FBX | worked, 11.8 KB file, 19 s on the first run (startup) |
| Cube + sphere + camera + sun, Workbench render 256 px to PNG, FBX export, FBX re-import into an empty scene | worked, 32 KB PNG, all 4 objects came back (`Cam`, `Cube`, `Sphere`, `Sun`), 4.6 s |
| Vanta's open Blender window | untouched |
| Monkey mesh, `.blend` saved, EEVEE render and Cycles render (8 samples, CPU) at 128 px, then the `.blend` reopened | all worked, 10.9 KB and 14.3 KB PNGs, all 3 objects back after reopening, 6.7 s |

Not tested: a large `.blend` kit, importing the FBX into Roblox Studio (it needs his open Studio session), and the Blender MCP `execute_blender_code_for_cli` tools.

**Agents:** `map-builder` and `vfx-builder` no longer have the Blender MCP edit tools (`execute_blender_code`, `jump_to_view3d_object_by_name`). They get a method line telling them to run `blender -b` through Bash. They keep the look-only Blender tools. Changed in `vault-router/agents/build_agents.py` (backup: `vault-router/backups/build_agents.py.pre-headless`). The agents load that change after a restart.

## Why use it
- Nothing depends on a window being open or the MCP add-on being started.
- Repeatable: same script, same result, and the script is a file you can keep next to the .blend.
- It doesn't disturb a scene Vanta is working on by hand (R07).
- Test 004 built the whole port kit this way: scripts and the .blend are in `Documents\FPS Port Map\`.

## How to use it
1. Keep each build as a script file (one script per kit: container, crane, ground...) and a saved `.blend`. Re-run the script to change it.
2. Make a preview render in the same run (`BLENDER_WORKBENCH`, small size) and look at the PNG before exporting.
3. Export FBX and check scale on the first import of a new pipeline (see the `blender-to-studio-asset` skill, section 2).
4. Keep outputs in a scratch or project folder, not the vault, unless Vanta asks.

Related: [[Workflow - Create and Validate a Roblox Blender Asset]], [[Workflow Index]]

**Back:** Home
