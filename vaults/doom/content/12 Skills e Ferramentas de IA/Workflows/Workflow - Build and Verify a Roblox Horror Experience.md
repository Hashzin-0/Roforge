---
tags: [roblox, workflow, horror, threat-design, accessibility, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/promotion/content-maturity
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Build and Verify a Roblox Horror Experience

## Goal

Build one short horror slice with a clear objective, readable threat rule, fair escape/recovery, and an understandable result. Treat genre structures and all timing values as hypotheses until they are tested. Start with [[Horror]] and [[Horror Test Matrix]].

## Tools

- Roblox Studio server/client, multi-client, device-emulator, and controller testing modes
- [[Horror]], [[Horror Test Matrix]], [[Enemy AI and Pathfinding]]
- [[Night and Horror Lighting Preset]], [[3D Sound Rolloff and Spatial Mix]], [[Lighting Performance and Device Checks]]
- [[Workflow - Greybox and Validate a Roblox Map]], [[Workflow - Verify Gamepad UI Navigation]], [[Workflow - Self-Check a Roblox Build]]
- Build revision, SessionId, phase/threat logs, screenshots/video evidence, playtest notes, and decision register

## Steps

1. **Choose the format and audience.** Pick investigation, chase/escape, horde, co-op, atmospheric, or episodic play; state the intended player fantasy and content maturity target. **Done when:** one sentence describes the goal, player count, fear intensity assumption, and what evidence could change the choice.
2. **Write session and loss contracts.** Define lobby, briefing, explore, threat, recovery, exit, failure, results, cleanup, late join, disconnect, rejoin, and retained/lost progress. **Done when:** every phase has an entry condition, server-owned state, player action, exit condition, and visible consequence.
3. **Greybox a small route.** Place objective, landmark, clue/puzzle, valid hiding place, invalid decoy, recovery point, and exit. **Done when:** an unfamiliar player can identify the next goal and route from the target camera without relying on darkness or lore.
4. **Specify threat behavior.** Define sensing/line of sight, notice and warning cues, chase/attack, hiding validity, search, target loss, safe zones, damage, retreat, and reset. **Done when:** each state transition and attack response has a trigger, server rule, player-facing cue, and recovery path.
5. **Secure interactions and outcomes.** Use stable session/object/action IDs; validate phase, range, eligibility, puzzle prerequisites, item ownership, damage, death, spectating, extraction, and reward on the server. **Done when:** duplicate, stale, out-of-phase, spoofed, or out-of-range requests cannot alter committed state.
6. **Build objective and threat screens.** Create briefing, objective, clue/inventory, warning, chase/hide, down/death, and results surfaces. **Done when:** every state presents the goal, relevant response, loss or rescue rule, and next action without exposing hidden threat data that breaks the design.
7. **Add accessible cues and input.** Bind movement, interact, hide/crouch, item use, menu, and recovery across touch, desktop, and gamepad; pair important audio with visual or text information. **Done when:** muted audio, larger text, contrast/color, reduced-motion, transparency, and focus checks still permit the first route and required actions.
8. **Tune light, audio, camera, and pacing.** Make landmarks, safe areas, interactables, and exits readable; vary one pacing factor per playtest. **Done when:** screenshots and player notes show which cue was observed, understood, and acted on, and no effect blocks control or required information.
9. **Run HORROR cases and review data.** Execute [[Horror Test Matrix]] with build revision, server/client mode, device, party, state logs, and evidence; inspect custom events only in an eligible published experience. **Done when:** each case is marked planned, blocked, failed, or passed only with an evidence path and recorded result.
10. **Review release and iterate.** Compare observed fear/violence intensity and frequency with the current Roblox Maturity & Compliance Questionnaire, review offer descriptions and continue/revive effects, then update the decision register. **Done when:** disclosures match the actual final build, open defects have owners, and the next build changes one evidenced decision.

## Quality checks

- Match, session, roster, player, threat, objective, puzzle, item, and result identities cannot be confused across reconnects or map revisions.
- Threat warning, attack, valid hiding, safe-zone, death, rescue, and retry behavior are consistent and learnable.
- A complete route exists from spawn to objective to exit, including a fair recovery path.
- The server owns consequential interactions, damage, progression, results, and rewards.
- Sound is not the only way to receive required threat or objective information.
- Touch, desktop, and controller can complete the first route; effects and HUD do not hide cues or escape paths.
- Fear pacing, match length, cue timing, and puzzle count are playtest questions rather than universal genre rules.
- Content disclosures are checked against the current published experience and platform questionnaire.
- Planned tests remain unrun until evidence is produced; published analytics limitations are recorded.

## Pitfalls

- Making a dark corridor or loud sound carry the entire objective cue.
- Attacking without a teachable warning or hiding rule.
- Letting a client decide whether a puzzle opened, damage landed, a player died, or a reward was earned.
- Failing to define what a teammate sees after death, disconnect, or a committed team result.
- Keeping all long-term progress in a transient match record or restoring it from an untrusted client claim.
- Using camera shake, flashing, or overlays that obscure a needed prompt or route.
- Treating one successful desktop run as proof of cross-device readability or accessibility.
- Publishing fear descriptors that do not match actual intensity and frequency.

## Lessons from tests

**Back:** [[Workflow Index]]
