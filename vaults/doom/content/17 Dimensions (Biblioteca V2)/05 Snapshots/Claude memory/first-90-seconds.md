---
name: first-90-seconds
description: The developer wants a frictionless first 90 seconds (Roblox discovery counts early leaves); judge every new-player change by time to first kill
metadata:
  node_type: memory
  type: project
  originSessionId: f7638e34-24a1-438c-8849-7bdeb7d773b9
  modified: 2026-10-26T03:05:32.303Z
---

The developer asked (2026-10-25) to "take onboarding into account and understand the concept of a frictionless 90
second start" for the Roblox algorithm: new players who leave in their first minute or two count against the game in
discovery, so join-to-fun must be fast, with no popups, waits or extra clicks before the first kill.

**Why:** the game lives or dies on recommendation traffic; the first session's first 90 s decides whether a player stays.

**How to apply:**
- Audit: `.ai/FIRST_90_SECONDS.md` (2026-10-25): first kill was ~70 s after clicking Play (30 s opening countdown, the
  Daily window popping over the loading screen, empty hands at wave start, START WAVE as a server-wide vote).
- Approved and built 2026-10-25 (all four the audit proposed): a 5 s first-run countdown while every player in the run
  is still in the tutorial, no Daily auto-popup during the tutorial, slot 1 drawn when a wave goes Starting (the lobby
  stays empty-handed, their earlier ask), and solo start in busy servers (first press starts; players not in the run
  are never hunted or sent mobs).
- Rebuilt 2026-10-25 to the developer's plan: 4 steps (tutorial zombies, an auto-opened free spin with a guaranteed
  THOMPSON, an auto Arsenal equip, Start Wave 1), the rest of the HUD hidden, tips by trigger, Roblox funnel logging
  (Progress/FunnelService), the "juice" moments, and an F4 admin panel (Admin/AdminService). Next: an intro cutscene
  replacing the loading screen (to brainstorm). Canvas section "Tutorial v2". Studio Script Sync has twice pulled old
  copies over disk on reconnect: back up before Studio reopens.
- For any new feature that a new player meets in their first minutes (popups, windows, tutorials, loading), ask: does it
  delay the first kill or add a click? Put it after the first run instead. Related: [[hud-remake-plan]],
  [[options-before-building]].
