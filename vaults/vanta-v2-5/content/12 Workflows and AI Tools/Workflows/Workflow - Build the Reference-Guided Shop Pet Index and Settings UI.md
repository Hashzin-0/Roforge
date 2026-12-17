---
tags: [workflow, roblox, ui, shop, pets, settings]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/input/gamepad
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/production/localization
  - https://create.roblox.com/docs/production/localization/translate-dynamic-content
  - https://create.roblox.com/docs/ui/position-and-size
  - https://create.roblox.com/docs/reference/engine/classes/ScreenGui
  - https://create.roblox.com/docs/reference/engine/enums/ScreenInsets
  - https://create.roblox.com/docs/reference/engine/classes/ViewportFrame
  - https://create.roblox.com/docs/reference/engine/classes/UIScale
  - https://create.roblox.com/docs/reference/engine/classes/UIGradient
---
# Workflow - Build the Reference-Guided Shop Pet Index and Settings UI

## Goal

Build a functional cartoon Shop, Pet Index, and Settings screen set from a user-provided click-through video, with real icons, responsive tabs, saved preferences, controller focus, accessible motion, and state-driven verification.

## Tools

- User-provided local reference clip and [[Workflow - Study a User-Provided Video with FFmpeg]]
- A copy of [[Roblox UI Reference Capture Sheet Template]] and [[UI Reference Evidence and Layout Measurement]]
- Planned cases in [[Shop Pet Index Settings Test Matrix]]
- [[Reference-Guided Shop Pet Index Settings Build]] and [[UI Component Kit]]
- [[Dark Playful Simulator Shop and Index Recipe]] for an original Test 005-derived visual starting point when no source-specific art has been reviewed; it is not a claim of reference match.
- [[Workflow - Localize and Verify a Roblox UI]]
- Item/pet catalog, server purchase/equip/persistence services, and authored icon assets
- Studio device/gamepad simulation, Output, and [[Workflow - Self-Check a Roblox Build]]

## Steps

1. **Obtain the reference.** Confirm the local, user-provided click-through video is available. If it is missing, record this as a source blocker and do not invent screen-specific details. **Done when:** the source file and permitted reference scope are identified.
2. **Create timestamped observations.** Duplicate the capture-sheet template and follow the muted video workflow. Record each state, transition, viewport, crop, selected/focused control, and evidence label. **Done when:** observed, measured, inferred, decided, and unknown details are separate and each visible state has a timestamp.
3. **Measure and inventory the reference.** Use the evidence and layout note to record normalized bounds against a named content rectangle; fill the asset inventory with visible description, catalog key, source, owner, and status. **Done when:** major layout relationships are implementable and every visible image is traceable or has a new-asset brief.
4. **Define the data contracts.** Specify catalog entries, owned/discovered/equipped state, purchase states, and versioned settings fields. Keep purchase and equip validation on the server and preferences behind safe persistence handling. **Done when:** each UI state has a data source and each client request has a server result.
5. **Build the shared component kit.** Match the observed shape, outline, spacing, color, type scale, and motion only after those details are recorded from an approved reference. Without that source work, use a clearly labeled original style recipe such as [[Dark Playful Simulator Shop and Index Recipe]]; implement reusable tabs, cards, controls, and toasts. After the screen is cloned into `PlayerGui`, rebind every `ViewportFrame.CurrentCamera` from its child `Camera`. **Done when:** the three screens use the same component rules, source-specific tokens are documented or labeled as original proposals, and every visible viewport has a non-nil client camera.
6. **Wire shop and index tabs.** Implement selection, list filtering, details, empty/loading states, owned state, purchase/equip pending, success, and failure paths. **Done when:** every observed tab and card action changes the correct state and no button is decorative-only.
7. **Wire settings.** Connect each observed control to a real preference, apply it immediately or by the observed confirmation path, and persist only the fields meant to survive sessions. **Done when:** changes take effect, reload correctly, and recover from load/save errors without resetting unrelated data.
8. **Add accessibility and audio.** Provide visible gamepad focus, return paths, text scaling, reduced-motion behavior, and deliberate UI sound events. **Done when:** each control works with mouse/touch and gamepad and motion/audio states remain understandable.
9. **Prepare localized copy.** Keep UI text separate from icon art, make full translatable messages, and use parameterized entries for item counts or changing values. **Done when:** every user-facing string has a source or an explicit non-localized reason.
10. **Compare layouts.** Recreate the source viewport first, then check phone, desktop, safe areas, and long translated text with Studio device simulation and the localization workflow. For captures that include a world and `ViewportFrame` models, use explicit `camera_position` and `look_at_position` in the Studio capture tool; record that as a test-specific capture method. **Done when:** observed screens match the reference at its known resolution and remain usable at target device sizes and supported locales.
11. **Run state-driven tests.** Execute [[Shop Pet Index Settings Test Matrix]] and add a row for each source-specific state found in the reference sheet. Exercise tabs, cards, ownership, purchase results, equip changes, setting persistence, load failure, locale, input modes, and modal exits. **Done when:** each applicable row has a result, build/test context, screenshot or Output evidence, and pass/fail status; unrun cases remain marked Not run.
12. **Report provenance and uncertainty.** Complete the capture sheet's open-questions and build-comparison sections. List which details came from the clip, which are implementation decisions, which icons are final, and which behaviors remain untested. **Done when:** the sheet preserves frame/crop provenance, no inferred screen or hidden rule is presented as directly observed, and each Verified label points to runtime evidence.

## Quality checks

- Reference-video playback stays muted and the clip remains local.
- Tabs change content and state, not only color.
- Product grants and pet equips are server-confirmed.
- Saved preferences are versioned, bounded, and tested across a new session.
- Icons are real and traceable to the intended catalog item.
- Focus, reduced motion, sound, and responsive layout pass on target input modes.
- Locale and pseudolocalization passes preserve item identity, dynamic values, focus, and settings labels.

## Pitfalls

- Inventing screen-specific details when the source clip is absent.
- Treating visible purchase success as proof the server granted the item.
- Saving client values without validating or handling load failure.
- Leaving gamepad focus on a hidden tab after switching screens.
- Using one static screenshot as evidence for every state transition.
- Measuring against an unknown crop or safe-area boundary and presenting the result as exact.
- Assuming `ViewportFrame.CurrentCamera` remains assigned after StarterGui content is cloned into PlayerGui; check and rebind it on the client.
- Letting stale test ScreenGuis remain in the active startup path; Test 005 reports that a disabled old GUI reappeared in Play.
- Passing style-only keys such as `StrokeT` to a generic Instance property-copy helper; whitelist real properties.

## Lessons from tests
- 2026-11-01 Test 001 - Cartoon Shop Panel: the vault's style recipe alone gave a generic 4/10 panel. Adding rarity gradients, sun rays, corner badges, a selected tab, a scale-sized grid and a patterned inset raised it to 6/10. Never use emoji icons; use the no-upload recipes in [[Code-Only Cartoon Shop and Pet Icon Kit]] when image assets are unavailable. Test 001 observed dots leaking past the rounded well; CanvasGroup is a proposed fix, not yet captured. Follow [[Workflow - Use CanvasGroup for Rounded UI Clipping and Fades]] and verify it in a later build. Check close and press by actually clicking in a playtest, not just by reading tween state.
- 2026-11-01 Test 005 - Recreate a pro dev One-Shot Simulator UI: the written test notes report a blank pet viewport because `CurrentCamera` was nil after cloning; rebinding each viewport to its child Camera fixed that build. The report also records 1080p offsets, a 52 px header, 3 px dots at 18 px spacing, and 3 px strokes. It estimates layout 8/10 and art 5/10; the score awaits Vanta. This is build-result evidence only. The reference video and transcript were not re-reviewed; purchase, claim, and settings persistence remain unproven.


**Back:** [[Workflow Index]]
