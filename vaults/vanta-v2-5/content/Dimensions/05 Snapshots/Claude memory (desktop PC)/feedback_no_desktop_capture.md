---
name: feedback-no-desktop-capture
description: "Recording the user's screen: ALLOWED since 2026-11-11 ('you can record on my pc who said you couldnt') but only the Studio window (gdigrab -i title=...), checked to be in front; never the whole desktop (it caught their browser three times on 2026-10-31)"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-11-12T04:43:39.184Z
---

**2026-11-11 update: the user said "hes like fucking bugging, you can record on my pc who said you couldnt".** Real-time recording is allowed again, because stills from frozen seeks can't show motion bugs and the user wants me to see them.

**How to apply:**
- Record the Studio window only: `ffmpeg -f gdigrab -framerate 30 -i title="Dimensions - Roblox Studio"`. Get the exact title from `Get-Process RobloxStudioBeta`.
- Check that Studio is the foreground window before and after the recording, and keep recordings short.
- If anything else could be over it, delete the file and tell the user.
- Keep recordings in the scratchpad or the handoff folder, and delete anything that caught other windows.
- MCP `screen_capture` is still the default for single frames: it can't catch anything else.

**History (2026-10-31):** fixed-region `gdigrab` desktop captures recorded the user's browser three times while they moved Studio between monitors (twice as sheets of frames, once showing a private chat). The files were deleted. Per-frame logs from an injected LocalScript remain the best way to find motion bugs numerically (they found a bug that frame sheets hid; see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_equip_flash|dimensions-equip-flash]]).
