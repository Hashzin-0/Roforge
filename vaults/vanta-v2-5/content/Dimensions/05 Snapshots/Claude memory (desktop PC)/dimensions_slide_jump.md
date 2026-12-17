---
name: dimensions-slide-jump
description: "Slide-jump keeps its speed until landing with no run or W needed; a slide pressed in the air becomes a faster jump slide on landing; server lags the client's floor state; the owner's save has AutoSprint on, which invalidates naive no-run tests"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-11-01T01:13:50.488Z
---

The user, 2026-10-31: "you should be able to jump during the slide and still keep the momentum without running it, make it where you can also do a jump into a slide and make that faster then a regular slide". Tuning is in `Combat/SlideConfig`.

**How it works:**
- `FPS/SlideController`: after a jump out, the drive holds the speed to landing (`AirDrag`, `AirSteer`), then `LandBleed` fades it to whatever the Humanoid would do. Pushing back against it (dot < -0.5) hands control straight back.
- `Action_Handler`: a press in the air waits for landing (`Update_Air_Slide`, every Heartbeat) and starts with `SlideFromAir`, peak `JumpBoost` x run speed. `SlideRunSpeed` is published because a carried jump's WalkSpeed can be a walk's.
- The cooldown still applies, so slide, jump, land can't immediately slide again.

**Why the odd parts exist:**
- The server's copy of a character leaves the floor and lands late. Trusting its `FloorMaterial` alone, a press 0.2 s into a jump started a regular slide in mid-air (`Extra.Grounded == false` now counts as in the air), and a jump slide started 0.16 s after landing (the client now sends `Landed`, believed only of a press already waiting: 0.02 s).
- `Extra.Grounded` comes from the place-only `StarterCharacterScripts.Controls.Input_Sender` and only means "not Freefall". The Jumping state lasts about 0.01 s, so it's fine in practice.

**Testing traps:**
- **The owner's save has AutoSprint on.** Holding only W runs, and releasing Shift does nothing, so "walking" tests are invalid. `Player:SetAttribute("AutoSprint", false)` from the Server MCP thread for the session, and restore it. `run off` in a log arriving only after the character stops is the giveaway.
- Check the user isn't moving before stopping Play (position over a few seconds). They may be playing.
- Never send a sleep alongside a Stop and a Start in one parallel batch: when `Start-Sleep` was blocked, Play restarted without the 150 s lock. No kick and no data loss that time (stored cash matched the HUD), but don't rely on that. Start a background `sleep`, poll its output, then Start.

**Measured 2026-10-31** (speeds in studs/s, flat lobby, 0.54 s airtime): regular slide peak 42 then 28, unchanged. Slide, jump, release everything: 36 to 34 through the air, then 0 over 0.3 s. Release Shift only: settles at 16. Jump slide peak 53. Out of a jump slide: 40 to 38 through the air. Really walking: refused. S in the air: reverses at once. No errors.

**Not tested:** the touch button in the air (compiled only), landing a jump slide without running (needs `JumpMinSpeed` and the cooldown over, so a long fall), sliding off a ledge since the change, other players seeing it. The bigger dust and FOV on a jump slide haven't been looked at.
Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_fps_gotchas|dimensions-fps-gotchas]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_coop_health_onboarding|dimensions-coop-health-onboarding]].
