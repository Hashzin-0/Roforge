---
name: feedback-no-focus-steal
description: "Don't pull Studio to the front (focus.ps1) while the user is at the PC; 2026-11-13 their left click died with the middle mouse button stuck \"down\" at the OS level"
metadata:
  node_type: memory
  type: feedback
  originSessionId: f0813ac6-9976-4110-9255-2ce221f5ceb6
  modified: 2026-11-14T02:29:55.870Z
---

On 2026-11-13 at night, the user came back and asked, angry: "what did u do to my left click it doesnt work". GetAsyncKeyState showed **MButton held down** system-wide. Nothing else was stuck: no keys, no button swap, ClickLock off. One `mouse_event(MOUSEEVENTF_MIDDLEUP = 0x0040)` cleared it. I had been running `scratchpad/polish2/focus.ps1 studio` before every Play test. It taps Alt and SetForegroundWindow's Studio, because Studio only renders when focused. Switching the foreground window mid-click can lose a button release.

**Why:** stealing focus while the user works disrupts their input and can leave a button logically held.

**How to apply:**
- Only pull Studio to the front for Play tests when the user has said they're away. Otherwise ask first, or batch the tests for when they leave.
- To diagnose "my click/keys don't work": read GetAsyncKeyState for 0x01/0x02/0x04/0x10/0x11/0x12/0x5B, GetSystemMetrics(23) (button swap) and SPI_GETMOUSECLICKLOCK. Then release whatever is stuck with mouse_event/keybd_event key-up.
- Telling the user "one click of the scroll wheel clears it" also works.

Related: [[feedback_self_drive_play]], [[feedback_no_desktop_capture]].
