---
name: feedback_no_headless_browser
description: "Never launch Chrome/Edge (even --headless=new) or other windowed tools on the user's PC for previews; they flash black boxes on screen"
metadata:
  node_type: memory
  type: feedback
  originSessionId: f0813ac6-9976-4110-9255-2ce221f5ceb6
  modified: 2026-11-10T06:06:01.398Z
---

On 2026-11-10 the Store-restyle subagent ran `chrome.exe --headless=new --screenshot` (via node execFileSync) to render HTML mock-ups of the GUI. On this PC each run flashed big black rounded windows over the user's screen, and the user asked "what are these that keep open and closing on my pc".

**Why:** headless Chrome on Windows still pops a blank window per launch here; the user is using the PC (gaming, browsing) while agents work, so stray windows are disruptive and look alarming.

**How to apply:** preview Roblox UI only through Studio (screen_capture in Play, edit-mode harnesses; see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_edit_mode_verification]]). Don't launch browsers, Blender GUIs or other windowed apps for renders. Put "no headless browsers / no windowed processes" in every subagent brief. Related: [[feedback_no_desktop_capture]].
