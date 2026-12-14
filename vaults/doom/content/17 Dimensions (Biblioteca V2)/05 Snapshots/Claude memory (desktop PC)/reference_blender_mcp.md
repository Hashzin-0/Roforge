---
name: reference-blender-mcp
description: "Blender MCP setup on the user's PC (2026-10-18) - Blender 5.2, ahujasid blender-mcp addon, uvx with a pinned Python path; the user wants Blender for hero model pieces"
metadata:
  node_type: memory
  type: reference
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-10-19T00:31:24.966Z
---

**Install (2026-10-18):**
- Blender 5.2 at `C:\Program Files\Blender Foundation\Blender 5.2\blender.exe`.
- The addon (github ahujasid/blender-mcp, addon.py) is at `%APPDATA%\Blender Foundation\Blender\5.2\scripts\addons\blender_mcp_addon.py`, enabled and saved in the user prefs.
- Telemetry is OFF; the addon's default is False, so leave it.

**MCP server:**
- `blender` in `C:\Users\<you>\.claude.json` mcpServers: `C:/Users/<you>/.local/bin/uvx.exe --python C:/Users/<you>/AppData/Roaming/uv/python/cpython-3.12.15-windows-x86_64-none/python.exe blender-mcp`.
- The interpreter path is pinned because `uvx --python 3.12` failed with "Missing expected target directory for Python minor version link".
- Config backup: `.claude.json.bak-blender`.

**To connect:** Blender must be running with the addon's server started (N panel → BlenderMCP → Connect). The server talks to it on a localhost socket.

**Plan:** use Blender for organic hero pieces (682's head, 096's jaw) with stud-textured UVs. The user imports the exported mesh with Studio's 3D Importer. Rigs stay Motor6D parts (see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_modeling_rules|feedback-modeling-rules]]).

**Verified 2026-10-19:** connected. If the blender MCP tools aren't loaded in a session (it was set up mid-session), talk to the addon directly over TCP 127.0.0.1:9876. Send one JSON object `{"type","params"}` and get one JSON reply back.
- Commands: `get_scene_info`, `execute_code` {code}, `get_viewport_screenshot` {max_size, filepath, format}.
- The scratchpad helper `bl.js` sends `<type> [json | @file.py]`; recreate it if the scratchpad is gone.

**Wedge + headless fallback (2026-11-13):** a 12-min `execute_blender_code` (a previs/retarget build) timed out ("No data received"), and after that the addon accepted TCP connections but never answered (Blender idle, UI responsive) - every MCP call hung. Only the addon's Connect/Disconnect button (N panel) recovers it; don't drive the user's Blender UI, tell him. Meanwhile a SEPARATE headless Blender works fine for builds and bakes: `"C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" -b <file.blend> --factory-startup --python <script.py>` (bpy.context.window exists in -b; set `bpy.context.window.scene = bpy.data.scenes["IntroMoves"]` - the saved file opens on FightPrevis). Python files written in text mode come out CRLF: normalize before merging into Luau. Never run a script that long through the MCP.
