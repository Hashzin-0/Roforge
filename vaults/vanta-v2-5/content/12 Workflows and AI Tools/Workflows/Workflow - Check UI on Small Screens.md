---
tags: [roblox, workflow, ui, mobile, small-screens, testing]
updated: 2026-11-02
sources:
  - A friend's "check my game's UI on smaller screens" prompt, given by Vanta 2026-11-02 (kept as given at the bottom)
  - Run live on the jet shop (JetShopUI) in a Play session, 2026-11-02
---
# Workflow - Check UI on Small Screens

Open the real game UI at small sizes, check what a player would hit (overlap, clipped content, unreadable text, controls they cannot reach), test the interactions as well as the look, fix in the existing UI system, recheck after each fix, capture the final layouts, and say plainly which checks were emulated and which used a real device. Skill: `/ui-screen-check`. It is wired into `ui-builder` (method line) and `ui-qa` (attack item R14/R27). The audit script is `~/.claude/vault-router/audits/screen_audit.luau`.

## Steps
| # | Step | Evidence |
|---|---|---|
| 1 | List every ScreenGui, popup, scroll list and tooltip; mark which open by click and which only by script | the screen list |
| 2 | Pick sizes and say why (default: 667x375, 844x390, 390x844, 1024x768, 1920x1080) | the size list |
| 3 | Run the audit in a Play session (client) | first line `LEDGER_AUDIT screens: inspected=N`, N > 0 |
| 4 | Click, drag, scroll and open/close each control at the real window; record the outcome per control by name | per-control list |
| 5 | Fix in the existing system; rerun after **each** fix; watch untouched screens | before/after audit lines |
| 6 | Capture the final layout per size per important screen | captures |
| 7 | Label every check **emulated** or **physical device** | the report |
| 8 | List screens and interactions not checked; never say "all devices" | the report |

## What the audit checks
`offscreen` (an interactive control mostly outside the screen), `unreachable` (clipped by an ancestor and no scrolling reaches it), `textOverflow` (text bigger than its box, not truncated), `textSmall` (under 12 px), `tinyTap` (button smaller side under 44 px: a common touch guideline, not a Roblox rule, change it with `MIN_TAP`), `overlap` (one control covers 25% or more of another), `unemulatedScale` (see below). Identical findings are listed once with `xN`.

**Method = emulation.** The audit clones each ScreenGui into a frame of the target size with all scripts removed and measures that. It does not check touch, safe-area cutouts, a real phone's text rendering or GPU, keyboards or rotation. Studio's own device emulator is also emulation. Only a real phone or tablet is a physical-device check, and only Vanta can supply that.

**Script-driven scale.** Many games set a `UIScale` from a script to fit the window. The clone has no script, so it keeps the value made for the real window and the UI looks far too big at phone sizes. The audit reports `unemulatedScale`; add the game's fit rule to `FIT` (`["Gui.Parent"] = {designWidth, designHeight}`, scale = min(w/dw, h/dh)) after checking it against the game's script, then rerun. The first live run (before this safeguard existed) reported 9 false "offscreen" results for exactly this reason.

## Live run, jet shop (2026-11-02, emulated, Play session at 1914x793)
- Screens measured: `JetShopUI` (its Shop panel is visible), `Freecam`, `TEST_SkyBackdrop`; 2,555 objects inspected over 5 sizes; the temporary frames were removed afterwards (checked: none left).
- With the game's fit rule reproduced (`JetShopUI.Stage` design 1080x548, scale 1.447 at the real window = 793/548, which matches a min(w/dw, h/dh) rule): 0 offscreen, 0 unreachable, 0 text overflow, 0 small text, 0 overlap. **106 `tinyTap`** findings. The output list was capped at 60 lines and showed only the two smallest sizes, so the per-size counts for portrait, tablet and desktop were not captured; the grouping (`xN`) was added afterwards. Seen: list buttons 118x38, 38x38, 93x35 and 35x35 at 667x375, 107x40 and 41x40 at 844x390, and the close button 39x39 at 667x375. Full record: Test 009 - Jet Shop Small-Screen Check. Against a 44 px guideline they are small; whether that matters is Vanta's call.
- **Not checked:** the fit rule was assumed from the numbers (the script was not read); popups other than the open Shop panel; scrolling lists to their ends by real input; touch, safe areas, rotation; any physical device; the other guis' own screens. This was not a fix run: nothing in the game was changed.

## Where things are
- Skill `~/.claude/skills/ui-screen-check/SKILL.md`; audit `~/.claude/vault-router/audits/screen_audit.luau` (compiles in Lune; run live in Studio).
- `build_agents.py` adds the small-screen line to `ui-builder`/`ui-qa` (backup `vault-router/backups/build_agents.py.pre-screencheck`; agents folder backup `vault-router/backups/agents-pre-screencheck/`). They load the change after a restart.
- Related: [[UI Index]], [[Workflow - Verify Gamepad UI Navigation]], [[Workflow - Self-Check a Roblox Build]], [[Workflow - Use CanvasGroup for Rounded UI Clipping and Fades]].

## The friend's prompt, as given
```
Check my game's UI on smaller screens.

Open the important screens using the real game UI.
Check text, buttons, scroll areas, popups, and screen edges.
Look for overlap, clipped content, unreadable text, and unreachable controls.
Test interactions as well as appearance.
Fix the problems in the existing UI system.
Recheck the affected screens after each fix.
Capture evidence of the final layouts.
Say which checks used emulation and which used a physical device.
Emulation means software imitates a device size or behavior.
Do not claim every device is supported based on one size.
List any screens or interactions you could not check.
```

**Back:** Home
