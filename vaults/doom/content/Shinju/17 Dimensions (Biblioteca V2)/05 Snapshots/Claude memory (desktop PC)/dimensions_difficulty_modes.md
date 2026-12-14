---
name: dimensions-difficulty-modes
description: Easy/Medium/Hard (2026-10-26) - picked during the run-start countdown (picker C, pixel icons), unlock by clearing wave 10 on the mode below, mob health/damage multipliers (cash follows health)
metadata:
  type: project
---

**Ask (2026-10-26):** "add a easy, medium, hard mode, you can go onto medium if you beat wave 10 of easy". The user picked:
- Hard unlocks the same way, from Medium.
- "Tougher mobs, more cash".
- Pick during the 30 s countdown after Start Wave 1. If nobody picks or they Skip, it's Easy.
- Picker look **C** (square tiles, names under them) "with icons".

**Files:**
- `ReplicatedStorage/Combat/DifficultyConfig`:
  - Easy is 1x. Medium is 1.5 HP / 1.25 dmg. Hard is 2.25 / 1.6.
  - UnlockWave 10.
  - Run attribute `RunDifficulty` on ReplicatedStorage; player attribute `DifficultyUnlocked` ("Easy,Medium").
- `ServerScriptService/Combat/DifficultyService` (Bootstrap list):
  - Remote `WaveRemotes.Difficulty`. It accepts a pick only during Intermission "run starting", from someone in the run, for a mode they've unlocked.
  - Resets to Easy on Waiting.
  - WaveCompleted writes `Profile.Difficulty.Cleared[mode]`. An old save's Stats.HighestWave counts as Easy.
  - Sets `DifficultyJustUnlocked`.
- `ScalingService` freezes the mode into each wave snapshot and multiplies health and damage. Kill cash = maxHealth/divisor, so cash scales on its own.
- `ProfileSchema` gets `Difficulty = { Cleared = {} }`, additive.
- `WaveManager.GetHUDState` gains `RunStarting`.
- `StarterPlayerScripts/UI/DifficultyPicker` (UI Init guarded list):
  - Tiles: Teal / Gold / Red plates with code-drawn 12x12 pixel icons (sprout, sword, horned skull).
  - White outline on the run mode; dim + Art.Lock.Padlock + "Beat wave 10 on X" when locked.
  - Unlock banner.
  - LIFT 395.

**Gotcha:** set a label's Size/Position BEFORE `RetroHUD.letter`. Its drop-shadow twin copies them when it's created; afterwards the shadows strand at the top-left.

**Tested:** countdown pick → server accepted Medium. The unlock-on-clear path and a real Medium run haven't been played.

**Picker placement + VFX (2026-10-26):** the user asked for it "kinda below the wave starter icon". `TOP = 245` (offset from the screen top x `RetroHUD.scaleFor`) puts "Choose difficulty" right under the NEXT/00:xx timer; 175 covers the timer, and 465 sat mid-screen. Picking a tile (after "be ambitious, would a little kid like it") plays an elastic pop with a sunburst of rays (pivot 2.7x tile), a glow, a shine sweep, confetti and sparkles. Each mode has its own moment: Easy = chime + leaves, Medium = whoosh + slash, Hard = boom + shake + red flash. Tiles also drop in one after another and float. Locked tiles shake and play the error sound. The Hard moment hasn't been captured yet (Hard is locked on the dev account).

**Kid-readability pass (2026-10-26, /be-ambitious):**
- Each open tile shows what it pays: Easy shows "Normal", the others show `x{Health} Cash!` in gold.
- Locked tiles show "Beat wave 10 on X" plus a progress bar ("0/10") filled in the colour of the mode below. The server publishes the `DifficultyCleared` player attribute ("Easy:14,Medium:0,Hard:0", `D.ClearedAttribute`) from DifficultyService.publishUnlocked.
- The picker waits for the wave HUD's `MobRosterBanner` (GET READY / WAVE 1, about 2.3 s) to hide before the tiles drop in. Without that wait they overlap at TOP 245.
- Captured and checked for all three modes. Test trick: an injected server script polls `workspace.__Pick`, and setting it to "UNLOCK" sets DifficultyUnlocked to Easy,Medium,Hard (an attribute only, not saved).
- Restarting Play needs the FULL 150 s save lock to clear. A quicker restart gets kicked, and the profile shows "Getting Ready..." forever.

**Who picks (2026-10-26, user: "only the party host / whoever pressed Start Wave"):** WaveManager sets ReplicatedStorage `RunStarter` (UserId) when a player's Wave1/Retry press starts the run; cleared on Waiting. `DifficultyService.MayPick` allows only them (anyone if unset or they left). The picker titles "<Name> is choosing" for others; their taps shake and flash "<Name> picks the difficulty". Live-tested solo only (starter path); the other-player path is untested.
