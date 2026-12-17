---
tags: [roblox, workflow, fps, networking, hit-feedback, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# Workflow - Reconcile FPS Shot Feedback

## Goal

Show responsive local FPS effects while reconciling hit confirmation, ammo, and rejection state from the server. This is a future-use workflow for an authorized target build; it does not provide evidence until tested.

## Tools

- [[FPS Shot Acknowledgments and Feedback Reconciliation]]
- [[FPS Reticle and Shot Feedback]] and [[FPS Recoil Spread and Shot Contracts]]
- [[Workflow - Build a Server-Validated Hitscan Weapon]] and [[Workflow - Define and Test a Combat Remote Budget]]
- [[FPS Port Test Matrix]] and [[Roblox Playtest and Tuning Run Log Template]]
- Studio multi-client mode and Network Simulator

## Steps

1. **Define the shot context.** Identify server-owned match/round, life, and weapon state for each accepted shot. **Done when:** the decision register names the active context and the server's rule for stale requests.
2. **Define the response envelope.** Specify bounded `ShotId`, context IDs, server weapon ID, accepted/rejected decision, optional reason, server impact/no-hit result, and needed ammo state. **Done when:** every response field is server-owned or used only to correlate a request; no client target becomes confirmed impact. [Remote events](https://create.roblox.com/docs/scripting/events/remote)
3. **Add local provisional effects.** Trigger recoil, muzzle flash, and tracer locally without changing health, score, confirmed-hit UI, or authoritative ammo. **Done when:** a server rejection can retire/correct the local effect without undoing a gameplay outcome.
4. **Send a bounded request.** Use the selected reliable RemoteEvent and include one shot identity for that trigger. **Done when:** the request passes the controls in [[Workflow - Validate a Client-Proposed Hitscan Ray]] or the approved server-raycast workflow; a client cannot choose the result.
5. **Return one server result.** After validation, send the decision and server-computed state to the firing client, and publish any shared match update through the approved server path. **Done when:** only the server response can confirm hit, ammo, damage, score, or elimination. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)
6. **Correlate the result.** Match `ShotId` to the pending shot and apply the result once. **Done when:** a duplicate response cannot replay a hit marker or state update, and an unrelated response cannot confirm the shot.
7. **Keep accepted miss distinct from hit.** Show hit confirmation only when the server reports an impact; define the display for rejected, blocked, and no-hit shots. **Done when:** local camera intersection alone never produces confirmed-hit UI.
8. **Reconcile weapon changes.** Preserve the original shot's weapon context if the player switches weapons before its response arrives. **Done when:** a delayed old-weapon response cannot overwrite current weapon selection, ADS, recoil, or ammo display.
9. **Retire stale contexts.** On death, respawn, round transition, or disconnect, clear transient pending UI and ignore results that no longer belong to the current life/round. **Done when:** no old-life response displays on the new life, and no missing response is treated as proof of a miss.
10. **Run paired response cases.** Exercise accepted hit, accepted miss, rejection, late response, duplicate response, weapon switch, and respawn. **Done when:** the matrix records each `ShotId`, context, server decision, client display, ammo state, delay, and build revision. [[FPS Port Test Matrix]]

## Quality checks

- Local recoil and tracer effects remain provisional until the server responds.
- A confirmed hit marker requires a server-computed impact; accepted miss is not a hit.
- Response correlation uses the original shot and life/round context; weapon switch does not misapply stale HUD state.
- Old-life and duplicate responses cannot create new UI or gameplay transitions.
- A response timeout retires pending presentation only; it does not retry a damaging action.

## Pitfalls

- Using a RemoteFunction for every rapid shot and making the input loop wait for the server.
- Treating a client-supplied target or `ShotId` as proof of a valid hit.
- Showing a hit marker for a valid shot request that did not hit a target.
- Applying a previous weapon's ammo or ADS state after a weapon switch.
- Showing an old-life result after respawn or turning no response into a confirmed miss.
- Using an unreliable event for confirmed damage or ammo state.

## Lessons from tests

**Back:** [[Workflow Index]]
