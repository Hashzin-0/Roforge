---
tags: [roblox, workflow, tower-defense, toy-room, support-aura, ui, vfx, server-authority]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/reference/engine/classes/Highlight
  - https://create.roblox.com/docs/scripting/attributes
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Build and Verify Toy Room TD Toy Train Aura Feedback

## Goal

Implement a server-owned Train aura membership snapshot and make its ring, affected-tower markers, and inspector list reflect that snapshot across devices. This is a planned future build workflow; no aura visuals or UI have been created.

## Tools

- [[Toy Room TD Toy Train Aura Membership and Feedback]]
- [[Toy Room Tower Defense Target]], [[Toy Room TD Tower Upgrade Progression and Data Contract]], and [[Toy Room TD Targeting Mode and Priority Contract]]
- [[Toy Room TD Asset Cutlist]], [[Toy Room TD HUD and Tower Panel Layout]], and [[Toy Room TD Test Matrix]]
- Roblox Studio server/client/multi-client modes, Controller Emulator, named phone/tablet profiles, Output, Developer Console/MicroProfiler, and the target decision register

## Steps

1. **Confirm support rules.** Resolve eligible recipient tower IDs, owner/team filter, inclusive/exclusive radius edge, overlap rule, aura levels, and update phase. **Done when:** each rule is approved or logged as unresolved and the gameplay and visual calculations share one definition.
2. **Create the server membership record.** Store each Train ID, level, origin, radius, multiplier, member IDs, winning source, and revision on the server. **Done when:** the set is reproducible from canonical tower state and clients cannot write membership or effective cadence.
3. **Recompute on state changes.** Rebuild affected sets after placement, upgrade, removal, eligibility/team changes, and explicit tower movement; add scheduled refresh only if profiling warrants it. **Done when:** no CFrame movement or stale membership leaves a ghost buff and no per-frame scan runs without an evidence-based need.
4. **Publish revisioned state.** Send a snapshot/delta only when the accepted member set or Train stats change; include stable IDs and revision. **Done when:** clients ignore stale revisions and reconcile remote events with attributes/properties without order assumptions.
5. **Build the visual ring.** Compare one flat ground ring mesh/disc with a UI-projected alternative, use server origin/radius, and remove the visual from queries/physics. **Done when:** exact boundary and level-size captures match the server set and the ring never blocks rays, enemy movement, or placement.
6. **Mark affected towers.** Add an optional selected-Train-only outline and a non-color badge; remove or update these when the Train, recipient, or membership revision changes. **Done when:** no stale highlight remains and recipients are distinguishable in grayscale and at the farthest board zoom.
7. **Build the selected Train panel.** Show level, range, rate multiplier, affected count/list, pending/loading, rejection, and zero-recipient states from authoritative revisions. **Done when:** panel values equal the current server snapshot and the recipient list order is deterministic.
8. **Handle overlap and feedback.** Display the winning Train under strongest-only policy; coalesce member-set changes and connect any audio only to an accepted support transition. **Done when:** overlap never looks like additive buff and no sound/notification is emitted per scan or attack tick.
9. **Run TD-AURAUI cases.** Check radius boundaries, state changes, overlap, stale responses, accessibility, focus, and performance on named device profiles. **Done when:** each executed row captures server membership/revision, shown count/IDs, visual, device, and result; unrun rows stay marked unrun.
10. **Record the chosen version.** Update the target, cutlist, matrix, asset manifest, and decision register with measured values and remaining gaps. **Done when:** the displayed ring, server formula, Train level, member set, and test evidence all refer to one version/revision.

## Quality checks

- The server computes the exact member set and effective cadence; a local ring or Highlight never grants a buff.
- The same origin, plane, radius boundary, recipient list, and overlap policy drive the actual effect and all UI/VFX.
- The ring and badge do not block camera rays, enemy movement, placement, or other targeting queries.
- Member changes update once per relevant server state change and display revisions prevent stale count/list rollback.
- The panel distinguishes zero recipients, pending changes, rejected requests, and a stronger overlapping Train.
- Range/member state stays readable without color alone, with the Train deselected and at low graphics quality.

## Pitfalls

- Using `Touched` for membership when parts can be repositioned by CFrame/PivotTo.
- Displaying a radius from the visual mesh scale while server logic uses a different origin/range.
- Including the Train itself or an ineligible tower in its member list.
- Showing old/optimistic member IDs after a delayed event or upgrade.
- Creating one permanent Highlight per tower or leaving disabled Highlights allocated when no longer needed.
- Drawing several overlapping ring colors that imply additive support when the strongest-only proposal is active.
- Updating an aura list on every attack tick or every frame, even when membership has not changed.
- Reporting the aura as working because the ring appears, without verifying the server-applied cadence.

## Lessons from tests

**Back:** [[Workflow Index]]
