---
tags: [roblox, tower-defense, toy-room, support-aura, ui, vfx, target-build]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/reference/engine/classes/Highlight
  - https://create.roblox.com/docs/scripting/attributes
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Toy Room TD Toy Train Aura Membership and Feedback

This is a proposed visual and data contract for the Toy Train support aura in [[Toy Room Tower Defense Target]]. The target proposes 16-stud aura range and 15% faster attack cadence at Level 1; [[Toy Room TD Tower Upgrade Progression and Data Contract]] adds untested Level 2/3 candidates of 18/20 studs and 1.20/1.25 rate multipliers. None is balanced or measured. This note defines how a future build can keep its visible range, affected-tower feedback, and server membership in sync. No VFX/UI assets or Studio changes were made.

## Server-owned membership snapshot

Use one eligibility rule for both the actual cadence buff and all displays:

1. An active Train includes other, non-Train towers from the proposed recipient set: Button Popper, Block Lobber, and Bubble Blower. Whether ownership/team filters recipients is unresolved; record the choice before implementation.
2. Compare the tower's canonical buff-origin point with each eligible tower's canonical support-origin point in the board's horizontal X/Z plane. Proposed boundary rule: `distanceSquaredXZ <= AuraRadius * AuraRadius`, so a tower exactly on the ring edge is included. Use the same origin and rule for gameplay and feedback.
3. Store a deterministic `TrainInstanceId -> affected TowerInstanceId[]` set and a monotonically increasing `MembershipRevision`. Derive each recipient's effective cadence from base stats and all active Trains. Under the proposed strongest-only overlap rule, expose the source Train and multiplier that actually wins.
4. Recompute after a Train or recipient is placed, upgraded, removed, ownership/team eligibility changes, or an explicit server movement. Do not poll every frame without a measured need. `Touched` is not a reliable membership detector for explicit CFrame movement: Roblox documents that it fires from physical movement, not a position/CFrame change that intersects another part. [BasePart collision behavior](https://create.roblox.com/docs/reference/engine/classes/BasePart)

Publish one membership snapshot or delta from the server with `TrainInstanceId`, `MembershipRevision`, `AuraLevel`, `Radius`, `RateMultiplier`, and stable affected tower IDs. Keep the raw effect and membership server-owned. The client can present the snapshot, but cannot declare a buff or attack interval. When a client receives a membership event before the corresponding tower properties/attributes, compare revisions and wait for or re-read the latest state; Roblox does not guarantee property/attribute replication order relative to remotes. [Attributes and replication](https://create.roblox.com/docs/scripting/attributes) · [Remote events](https://create.roblox.com/docs/scripting/events/remote) · [Client-server security](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Visual feedback proposal

| State | Board feedback | Selected Train panel |
|---|---|---|
| Train not selected | No persistent ring or recipient highlight; retain the normal tower model and the small world buff marker only if gameplay already needs it | Closed |
| Train selected | Show one faint ground-plane radius disc and an outlined/dashed boundary, centered on the server Train origin and sized to its current level. Show a simple non-color-only badge on affected towers while this Train is selected. | Show current level, aura radius, cadence multiplier, affected tower count, and a short list of affected tower names/IDs. |
| No eligible towers | Keep the radius boundary visible so the player can inspect coverage; do not draw buff badges | Show `No towers in range` and the next upgrade's actual proposed range/effect only after the server supplies that state |
| Pending/rejected change | Keep the currently accepted membership/range visible; do not preview a new accepted buff locally | Show pending or a short rejection reason, then restore the authoritative count/revision |
| Overlapping Trains | A selected Train's ring shows its own radius. Recipient badge shows one clear effective-support marker, not one stacked color per source. | Identify the selected Train and its own member set; if another Train supplies the stronger effect, label the winning source separately. |

The ground ring can be one reusable, transparent flat ring mesh centered slightly above the playmat to avoid z-fighting. Keep it visual-only: anchor it to the canonical world origin and set its BasePart collision/touch/query participation off so it cannot block placement rays, enemy movement, or other range tests. Roblox documents `CanCollide`, `CanTouch`, and `CanQuery`; `CanQuery` takes effect when collision is disabled. [BasePart](https://create.roblox.com/docs/reference/engine/classes/BasePart)

For affected tower outlines, a local `Highlight` on the selected Train's current member set is one candidate; use a fully transparent fill and a clear outline plus a small icon/shape, not color alone. Only create or enable highlights for the active selection, then remove them when selection or membership changes. Roblox documents a client limit of 255 simultaneous Highlight instances; this target's proposed 12-tower cap is below that limit, but device cost and legibility still need testing. [Highlight](https://create.roblox.com/docs/reference/engine/classes/Highlight) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

Both the mesh ring and Highlight are implementation candidates, not requirements. Compare a simple circle outline, a low-opacity filled disc, and a projected UI range indicator in the real camera. Keep the road, enemies, range, tower pad, and panel readable under low graphics quality and color-vision settings.

## Membership feedback timing and inputs

- Selecting a Train requests its current server snapshot. If the panel opens before the snapshot arrives, show loading or the last revision with a timestamp/state cue; do not invent an affected count.
- On accepted Train placement, upgrade, recipient placement/removal, or a relevant team/eligibility change, send the new membership revision. Update the ring diameter and affected set from that accepted revision.
- Do not generate a notification for every tower scan or attack tick. Coalesce the member-set change into one `SupportMembershipChanged` result per Train revision. The existing [[Toy Room TD Tower Attack Audio Signatures and Layering]] can opt into one restrained support cue after the accepted state; the current target does not require a sound.
- Mouse, touch, and gamepad selection use the same Train panel data. Focus/highlight is local navigation state; it does not imply an accepted support buff. The panel must still show affected count/text if color or highlights are disabled.
- Clicking a listed tower may select that tower locally, but must not move it, change its mode, or commit another gameplay action. Keep this as a view action unless a later target decision adds behavior.

## Planned verification

Use `TD-AURAUI-01..10` in [[Toy Room TD Test Matrix]] with [[Workflow - Build and Verify Toy Room TD Toy Train Aura Feedback]]. The member boundary, overlap behavior, show/hide rules, visual values, and list layout remain proposed and unrun.

**Back:** [[Genres Index]]
