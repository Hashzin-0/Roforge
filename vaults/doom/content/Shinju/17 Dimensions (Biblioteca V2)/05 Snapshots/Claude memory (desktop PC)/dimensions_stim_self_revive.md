---
name: dimensions-stim-self-revive
description: Self revive is a 1.6 s HOLD that plays a first-person Octane-style stim (FPS/StimAnimator) with detailed foley; server-validated; View_Toggle V clash fixed; user loved it (2026-10-26)
metadata:
  node_type: memory
  type: project
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-10-26T22:11:03.992Z
---

Built 2026-10-26. The user said "this is really fucking good".

**Flow**
- UI/DownedHUD: holding [V] / gamepad Y / pressing the button on touch fills the SELF REVIVE plate over `DownedConfig.SelfReviveHoldTime` (1.6 s). It sends "SelfReviveStart", then "SelfRevive" when full, or "SelfReviveCancel" if released early.
- DownedService only accepts the revive if it comes at least hold − 0.25 s after an accepted start. While the hold is under way it publishes `SelfReviveDoneAt`, and the bleed-out waits for it.
- A Studio-only `ServerScriptService` attribute `DevSelfRevive=true` gives free tokens without touching the save (set it from a Play-mode server script so it never ships).

**FPS/StimAnimator**
- API: Begin, Finish, Cancel, Stop, plus Seek/SetTimeScale for frozen checks.
- Uses the real view-model right arm via `VMH_Both.Set_Hand_Target` (the Grenade_Animator pattern). The pistol is hidden through part Transparency.
- The injector is studded orange with a lime Neon liquid, scaled 1.5×.
- The belly is a camera-space block wearing the shirt template's torso-front crop (231, 74, 128, 128).
- The view tips down by pitch deltas. The stab comes in SIDE-ON from the right; along the view, the stim's back end sits in your eye.
- Poses must stay ≥2.1 studs out and low-right, or the IK sleeve fills the screen.
- Downed: the stim sets Humanoid `StimLift` (added in Weapon_Movement's Camera_Drop) to sit you 80% up. Otherwise the belly ends up under the floor.
- It hides the real body via LocalTransparencyModifier (restored exactly afterwards) and forces LockFirstPerson for its duration.
- Foley: HOLD_CUES/FINISH_CUES list 25 sounds, all checked to load (mostly ProSoundEffects).

**View_Toggle (place-only, not synced)**
- Its TOGGLE_KEY is also V, so holding V flipped you to third person.
- Patched to return early while the player's `Downed` attribute is true. It needs the place saved.

**Test gotchas**
- A hot-swapped module copy keeps running unless it is Stopped explicitly. Destroying the test LocalScript kills its cleanup hook, so the stims stack.
- Never hand-write a camera CFrame from a flattened look vector: a NaN camera blacks out 3D for the whole session.
- Studio's resync can revert recent disk edits. Grep for them afterwards.
- Real input: `user_keyboard_input` keyDown/keyUp works for holds.
- See [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_fps_gotchas|dimensions-fps-gotchas]] and [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_coop_health_onboarding|dimensions-coop-health-onboarding]].

**Immunity (2026-10-26):**
- `DamageService.GrantImmunity(player, seconds)` / `IsImmune` gives no damage at all, checked first in the player damage modifiers, published as `ImmuneUntil` (server time).
- Self revive grants `DownedConfig.SelfReviveImmunity` (5 s). A teammate revive keeps ReviveProtection (2 s).
- Getting out of SCP-999's hug grants `HugConfig.EscapeImmunity` (5 s, plus no re-grab for that long). It applies to the `EscapeKinds` Escape/Shot/Timeout/Broke, not Death/Hold/Other.
- Shown by UI/ImmunityHUD (see below).

**Immunity look (UI/ImmunityHUD, 2026-10-26):**
- The user rejected flat mock galleries ("look ass, actually try"). Options were then built over the LIVE game with the real HUD art and picked: **A Shield for the SCP-999 hug escape, C Rush for self revive**.
- Server: `GrantImmunity(player, s, style)` sets `ImmuneStyle`. Each soaked hit sets `ImmuneBlockedAt` (throttled to 0.3 s).
- Shield: a Blue studded strip over HealthStrip with the Shield icon and 5 cells that drain one per second, plus a cyan edge glow. A hit pops BLOCKED! (ice→cyan) with shards.
- Rush: lime speed lines sliding inward, a Lime ">> RUSH n" chip under the crosshair, and a Green "IMMUNE" strip. A hit pops NO DAMAGE! with droplets.
- Live-tested: two 25-damage hits, health stayed 100, both pops fired.
- Lesson: show visual options as real in-game renders with the game's own art, never flat boxes on fake backgrounds.

**Bug pass + phone scaling (2026-10-26, Sonnet review subagent + fixes; all live-tested):**
- The stim's get-up rush plays only on the server's `Revived` event with `by == you`. A rejected hold Cancels after 2.5 s while still downed. A new hold resets the old wait.
- Touch: the press InputObject is tracked, so lifting anywhere or an OS-cancelled touch ends the hold. A V release doesn't end a touch hold.
- Server: one live hold at a time (no Start spam to stall the bleed-out); SelfRevive valid within [hold−0.5, hold+2.5] s of the start; protectedUntil and immunity cleared on CharacterRemoving; a shorter grant doesn't restyle the immunity.
- Stim: gun/body parts scanned once, not per frame; Stop on CharacterRemoving; watchdog cancels a stuck hold; FOV restored only if still ours.
- Difficulty: the unlock banner compares against the published unlocked list. The picker re-checks on InRun and sits under UI.HUD.WaveGui.MobRoster's real bottom (+ GuiService inset; AbsolutePosition excludes the inset). Touch tiles are ≥64 px.
- ImmunityHUD: touch centre scale ≥0.42; edge pieces scale with height; teammates who are immune get a local Highlight in the style colour.
- NOT fixed (design call): AFK/late joiners get unlock credit. (Who picks: fixed, starter only.)

- Admin panel (F4) Cash tab has **Give Stims** (2026-10-28): AdminService `COMMANDS.Stims` adds 1-99 (default 5) ReviveTokens to the REAL save via DataService:Update, then DownedService.RefreshTokens. Never press it to test (it writes the save); DevSelfRevive is the free test switch.
