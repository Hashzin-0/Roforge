---
tags: [roblox, ui, shop, pets, settings, reference-video]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/input/gamepad
  - https://create.roblox.com/docs/production/localization
  - https://create.roblox.com/docs/production/localization/translate-dynamic-content
  - https://create.roblox.com/docs/ui/position-and-size
  - https://create.roblox.com/docs/reference/engine/classes/ScreenGui
  - https://create.roblox.com/docs/reference/engine/enums/ScreenInsets
---
# Reference-Guided Shop Pet Index Settings Build

This guide targets a cartoon Shop, Pet Index, and Settings interface with real icons, working tabs, and saved preferences. The vault did not contain the target click-through video when this guide was written. Exact wording, screen count, layout, colors, icons, and transitions remain unknown; record them from the user-provided clip before calling this a reference match. When it arrives, duplicate [[Roblox UI Reference Capture Sheet Template]] and follow [[UI Reference Evidence and Layout Measurement]] before making source-specific screen decisions. Record any remaining implementation choices in [[Roblox Target Decision Register Template]] and follow [[Workflow - Capture Roblox Target Decisions and Evidence]]. Keep visible facts separate from inferred backend behavior.

For an original dark, playful visual first pass based on the written Test 005 build notes, see [[Dark Playful Simulator Shop and Index Recipe]]. That test-derived recipe is not evidence that the requested target clip has been reviewed or matched.

## Functional screen contracts

| Screen | Required visible state | Required behavior |
|---|---|---|
| Shop | Category, real item icon, name, price, owned/locked state, action | Tabs replace the list; card details and purchase states update; server confirms grants |
| Pet Index | Owned/discovered state, icon or 3D render, name/rarity, equipped state | Filters change the collection; equip/unequip is server-validated |
| Settings | Current value for each control; Apply/Reset only if the reference uses them | Control responds immediately or confirms Apply; saved fields load on next session |

Map the actual video with timestamped states, normalized bounds, asset provenance, and an explicit confidence/evidence label before adding categories or navigation that are not visible. Hidden data rules can be inferred for a working prototype, but label those separately from observed UI. The capture sheet is a visual evidence handoff; it does not verify runtime behavior.

## Shared component and asset rules

- Reuse a rounded panel, tab, card, primary/secondary button, toggle, slider, badge, and toast. Use the vault's [[UI Component Kit]] for starting style tokens and states.
- Every visible item/pet image should be a production icon, render, or authored visual asset with a stable asset ID. A blank square or emoji is not a real icon. Track source file, asset ID, owner, and intended background.
- For consistent original 3D item art, use [[Roblox UI Icon Production from Blender Renders]] and [[Workflow - Produce and Verify a Roblox UI Icon from Blender]]; its camera and style recipe is a candidate only until the user-provided video defines the actual reference appearance.
- Keep labels as text objects instead of baking words into icons. Use [[Roblox Localization Pipeline]] for source strings, and [[Roblox Dynamic Localization]] for changing counts, names, and prices; avoid assembling translated phrases from English-order fragments.
- Each tab has selected, hover/focus, disabled, loading, empty, and error states as applicable. Keep selection visible without relying on color alone.
- Use relative layout and safe-area handling. Check phone, desktop, and controller paths; fixed pixel positions from one recording do not scale to all devices. [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design) · [Gamepad input](https://create.roblox.com/docs/input/gamepad)

## Data and feedback

Keep the catalog separate from a player's owned pets and preferences. A stable setting record can include a schema version and explicit values such as master/music/UI volume, camera motion preference, and UI scale. Server-owned persistence must validate keys and values and handle load failure without overwriting saved data. See [[Player Data Persistence Basics]], [[Shops and Purchase Handling]], and [Data stores](https://create.roblox.com/docs/cloud-services/data-stores).

Use short UI sounds for deliberate actions, distinct purchase success/failure cues, and no repeated tab sound on every render. Balance these with game audio using [[SoundService SoundGroups and Mixing Hierarchy]] and [[Sound and Music Index]]. Transitions must honor reduced-motion settings; provide an immediate/static path so the content is still readable with motion removed. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Acceptance matrix

The broader planned regression cases are in [[Shop Pet Index Settings Test Matrix]]. They are not run and do not fill in screen-specific cases until the reference video is available.

- Every tab selects the correct content and has a visible focus state.
- Shop/pet icons match their item IDs and remain readable at phone scale.
- Purchase, equip, and saved-setting changes come from the correct authority and show pending/success/failure states.
- Settings survive a new session when persistence is requested and recover safely from a load error.
- Gamepad can reach and exit every card, tab, modal, and toggle.
- Reduced motion avoids animated camera/large UI movement while preserving state feedback.
- Supported locales preserve complete item names, counts, price text, settings labels, and controller focus under long-string expansion. See [[Workflow - Localize and Verify a Roblox UI]].
- UI audio is audible above neither dialogue nor gameplay cues and does not repeat on re-render.

Use [[Workflow - Build the Reference-Guided Shop Pet Index and Settings UI]], then compare against [[Workflow - Reconstruct UI from a Reference Video]] and verify with [[Workflow - Self-Check a Roblox Build]].

**Back:** [[UI Index]]
