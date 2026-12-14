---
name: feedback-self-drive-play
description: "In Dimensions the user wants Claude to start/stop Play itself via start_stop_play (asked 2026-10-16), and keeps Studio on a 2nd monitor so captures render"
metadata:
  node_type: memory
  type: feedback
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-10-17T02:28:54.581Z
---

On 2026-10-16 the user asked "can you just press play and edit and stop by yourself?". In the Dimensions place, start and stop Play with `start_stop_play` yourself; don't ask the user to press Play or Stop. This supersedes the old "never call start_stop_play" rule in [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_mcp_flakiness|project-mcp-flakiness]], which came from the chicken-obby place.

**Why:** the user is working on their PC at the same time. Studio sits on their second monitor, because Studio renders a gray 3D view when its window is covered, though not when it's merely unfocused.

**How to apply:**
- Check that each start/stop really happened with a cheap Edit-datamodel call; it errors while Play is running.
- Click past the loading screen's PLAY with user_mouse_input.
- Saving the place is still the user's job; there's no MCP save. Remind them after instance edits.
