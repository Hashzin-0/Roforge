---
name: dimensions-run-recap-redesign
description: "Run Over recap rebuilt 2026-10-27 (warm Arcade + gold plate bar, pixel-ray hero, hand-pixeled icons, gold CONTINUE, rainbow 2X CASH) and the RunCashDouble product plumbing (LastRunCash)"
metadata:
  node_type: memory
  type: project
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-10-27T07:08:57.788Z
---

Built 2026-10-27 after several rounds on the canvas (https://claude.ai/artifact/BKkzJSNiWMFAW64QNsvoG3; the Recap/Icons/Colours boards).

**The user's picks:**
- Keep the recap's layout ("you're doing too much"), but add depth like their reference game's "Welcome Back" window.
- Colours C: warm Arcade, a tiny bit brighter.
- Icons A: hand-pixeled.
- CONTINUE in the title bar's gold, "so the 2X stands out".
- 2X CASH as an animated rainbow plate.

**Client (UI/RunRecap):**
- Theme: RunRecapConfig.Theme is the warm brown body with a gold title.
- The shell's TitleBar is hidden under a `RetroHUD.plate(...,"Gold",4,...)`, with the crossbones icon breaking out.
- Hero inset (black, 0.66):
  - the ray flipbook (`RunRecapConfig.Art.Rays`, 12 frames of 60px cells, 4×3, 8 fps);
  - the zombie in a slot frame, because shadowedImage shadows don't follow Position, so slots are animated instead;
  - a gold-band UIGradient on the number.
- Rows are black insets (0.72 when dim, 0.56 when lit).
- Plate buttons: the rainbow re-colours the plate's UIGradient every frame (`rainbowAt`).
- TALL is 600×790, WIDE is 940×520.

**Server:**
- `MonetizationConfig.Products.RunCashDouble` has `DoubleRunCash = true`, Id nil. It carries the cash gates in MayOffer.
- RunRecapService `recordRunCash` → `profile.LastRunCash {Amount, At, Doubled}` via CommitAsync. It must be durable, because receipts apply to the stored profile.
- PurchaseService:
  - `applyGrant` pays LastRunCash.Amount and sets Doubled;
  - `Prompt` refuses with NothingToDouble once it's doubled or zero.
- Verified with a real run end: the DataStore showed the fresh LastRunCash within seconds.

**Gotchas:**
- Calling `require` from the MCP Server datamodel gives a separate module copy (StartRun returned false). Drive runs by firing `Combat.WaveRemotes.Request("Wave1")` from the Client datamodel instead.
- A run downed during the 30 s countdown sends no recap.
- When Studio isn't rendering, screen_capture times out and RenderStepped-driven count-ups stall.

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_retro_stud_recipe|dimensions-retro-stud-recipe]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_vary_vfx|feedback-vary-vfx]].
