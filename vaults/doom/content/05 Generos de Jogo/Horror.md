---
tags: [roblox, genre, horror, suspense, threat-design, accessibility]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/production/promotion/content-maturity
  - https://create.roblox.com/docs/environment/lighting
  - https://create.roblox.com/docs/audio
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/projects/client-server
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/production/analytics/retention
  - https://create.roblox.com/docs/production/game-design/monetization-foundations
  - https://www.roblox.com/spotlight/horror
  - https://www.roblox.com/games/6516141723/DOORS
---
# Horror

Horror pacing works through anticipation, uncertainty, a readable threat, and release. A starting loop is **receive a goal → explore a controlled space → notice a cue → choose to hide, evade, investigate, or act → reach a safer moment → continue, escape, or fail → learn and retry**. This is a design pattern, not a Roblox formula; players need to understand the objective and threat rule even when they do not know what happens next.

Roblox's official horror spotlight shows several subgenres: investigation, chase/escape, horde combat, and co-op. It currently lists Doors, Piggy, and Dandy's World among popular examples. Use these as format references, not proof that one scare rate, camera, or progression model fits every horror game. [Roblox horror spotlight](https://www.roblox.com/spotlight/horror)

## Session and threat phases

This phase map is a proposal for a short co-op escape:

| Phase | Server-owned state | Player-facing action |
|---|---|---|
| Lobby / briefing | Mode, roster, objective, safety settings, session generation | Review controls, audience/content note, and goal |
| Explore | SessionId, map revision, objective/puzzle state, roster | Navigate landmarks and collect required items |
| Warning / investigate | Threat state, target rules, warning cue, active area | Read the clue and choose to hide, evade, or use a tool |
| Chase / encounter | Threat phase, target, player status, damage, escape path | Use the learned response and reach cover/exit |
| Recovery / safe moment | Threat cooldown, resolved objective, temporary checkpoint | Regroup, learn what happened, choose next route |
| Extraction / finish | Exit eligibility, required objective state, result condition | Reach the goal and confirm the next action |
| Death / abandoned | One terminal outcome per player/session and loss snapshot | Explain what was lost and how retry/rejoin works |
| Results / cleanup | One result revision, rewards, retired threat/session entities | Replay, return to lobby, or join the next session |

**Join proposal:** freeze a match roster at start. Late arrivals wait or spectate unless the mode defines a safe join point outside active danger. A reconnect can resume only the same SessionId while the roster and objective remain valid; otherwise return the player to a safe lobby. A committed escape/result survives leaving Results. For co-op, decide whether one player can finish alone, rescue a downed partner, or wait at the exit before play begins.

**Threat state proposal:** use an explicit enemy state machine such as Patrol → Notice clue → Investigate → Warn → Chase/Attack → Search/Recover → Return. Specify target selection, detect radius or sensing conditions, warning lead time, attack reach, damage/reset, hide rules, interruption, and what happens when the target disconnects. A cue is part of the rule: a sound or animation that gives no actionable response is only atmosphere.

## Goal, threat, loss, and recovery contracts

Before adding several rooms, define one short route, one objective, one threat, one safe/recovery point, and one exit. Roblox's core-loop guidance separates minute-to-minute actions, repeated actions, and progression; each should have a distinct purpose. Onboarding guidance says the first few minutes should teach the game and interface, so teach controls and one threat response before using a high-pressure encounter. [Core loops](https://create.roblox.com/docs/production/game-design/core-loops) · [Onboarding](https://create.roblox.com/docs/production/game-design/onboarding)

Record for each threat: what activates it, what gives warning, what it can detect, whether hiding works, how long an attack lasts, what the player can do, what counts as escape, and how recovery starts. State all branches for a false start, missed cue, stun, teammate rescue, objective failure, or disconnected target. This is game-specific design; Roblox does not prescribe enemy awareness or a scare schedule.

**Progress/loss proposal:** separate permanent progress (unlocked chapters, cosmetics, discovered lore if saved) from session state (key items, puzzle steps, temporary objectives). On failure, choose which session state resets, what checkpoint is retained, and whether teammates can rescue or continue. Show that rule before a run and in Results. Do not make a death screen the first place that reveals the loss rule.

**Puzzle/interaction proposal:** stable ObjectId and SessionId guard each pickup, switch, clue, and exit action. The server verifies phase, eligibility, required item, interaction range, and whether the action has already been completed. The client can animate a door or show a local prompt, but only server-accepted state opens the real route or grants a reward. Roblox security guidance says to validate client-triggered actions and permissions on the server. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## World and fear pacing

Use lighting to manage attention while preserving enough route and interaction readability. Create one clear landmark for the next objective, one safe silhouette, and one visual difference between a hiding space and decoration. Keep a route to retreat or a meaningful risk choice. Test the actual exposure, player camera, mobile screen, and graphics quality before layering fog or darkness. See [[Night and Horror Lighting Preset]], [[Lighting Performance and Device Checks]], and [[Workflow - Build and Verify a Lighting Preset]]. [Lighting](https://create.roblox.com/docs/environment/lighting)

Use sound to suggest direction, distance, and state, but provide a visual alternative for important cues. Roblox accessibility guidance recommends separate volume controls for groups such as sound effects, music, and speech. Set a mute-safe visual warning for danger, keep objective text readable, and test reduced motion/contrast/text-size preferences. Don't use repeated full-screen flashes as a substitute for fear design. [Accessibility and volume controls](https://create.roblox.com/docs/production/publishing/accessibility) · [Audio](https://create.roblox.com/docs/audio)

An untested pacing pass can alternate safe exploration, a small clue, a warning, a short threat, and a recovery interval. Change one variable at a time: quiet duration, cue lead time, chase length, safe-zone distance, puzzle steps, or number of threats. Avoid chaining loud surprises so close together that players stop reading cues. No universal scare frequency or session duration is claimed.

## Screens, camera, and input

| Screen / surface | Essential information | Readability check |
|---|---|---|
| Briefing / lobby | Objective, controls, mode, content note, party, safety options | A new player can start without a long lore wall |
| Objective HUD | Current goal, progress, direction/landmark, party status | Keep enough of the dark scene visible |
| Inventory / clue | Collected key/tools, clue text/image, use condition | Separate required from optional items |
| Threat warning | Threat state, direction or relevant tell, hide/escape action | Has a visual equivalent when sound is muted |
| Chase / hiding | Remaining objective/exit, action availability, recovery status | Avoid a HUD layout that covers the escape route |
| Downed / death | Rescue time if used, loss rule, continue/retry action | Readable and actionable without an audio cue |
| Results | Escape/failure reason, objective progress, retained/lost items, next action | Matches the accepted server result |

Use shared Input Action System bindings for move, interact, crouch/hide, use item, and menu, then test touch, desktop, and gamepad layouts. Detect preferred input so prompts match the active device; avoid essential rapid multi-button combinations that only work on desktop. [Input](https://create.roblox.com/docs/input)

Camera shake, color grading, depth effects, and sudden movement can support a scare, but must not hide a required prompt or block input. Offer a reduced-motion path and make effects short enough for the player to regain control. Accessibility settings include text size, transparency, reduced motion, contrast, color non-reliance, sound non-reliance, and volume controls. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Formats and pacing hypotheses

- **Investigation:** explore clues and explain a mystery; use location details and selective audio cues.
- **Chase/escape:** learn a threat rule, choose hiding or route, reach an exit; keep warning and recovery readable.
- **Horde survival:** manage movement, resources, and combat; telegraph attacks and protect route clarity.
- **Co-op escape:** share clue/objective progress and rescue decisions; write lone-player and disconnect rules.
- **Psychological / atmospheric:** emphasize uncertainty and environmental changes; keep one clear player goal even when lore stays ambiguous.
- **Episodic run:** short map segments and results; make checkpoint/retry expectations consistent between episodes.

For a first slice, compare a short and long quiet interval, one versus two threat events, and one versus two puzzle steps. Measure whether players understand the goal, threat response, and next route; then compare completion, down/death, leave, and replay. Use funnel and retention metrics to find where players disengage, not to remove every intentional unknown.

## Progression, monetization, and analytics

Offer chapter access, lore/cosmetic collections, outfit skins, emotes, lobby decoration, or optional alternate endings. Clearly describe purchases and the effects of any consumable continue/revive. Avoid selling an invisible ability to ignore a core threat or recover an undisclosed penalty; this is a fairness recommendation, not a Roblox rule. See [[Retention and Ethical Progression Design]] and [[Passes Developer Products Subscriptions and Creator Rewards]]. Roblox's monetization guidance recommends clear purpose and truthful descriptions for purchasable items. [Monetization foundations](https://create.roblox.com/docs/production/game-design/monetization-foundations)

Before release, answer the current Roblox Maturity & Compliance Questionnaire accurately for fear-based elements, maximum intensity, and frequency, plus violence and any other applicable content descriptors. Current fear guidance includes suspense-building gameplay, jump scares, ominous music, and creepy-looking NPCs, and distinguishes occasional key moments from repeated events, including multiple scares in quick succession. Recheck the questionnaire against the actual final experience; labels do not replace accessible design. [Content maturity and compliance](https://create.roblox.com/docs/production/promotion/content-maturity)

Potential server-confirmed signals: session start, first objective, clue/puzzle complete, threat warning/chase, hide/escape, down/death, revive, extraction/escape, result, quit phase, and replay. Use bounded fields for map, mode, party size, device, threat type, and outcome. Do not log voice/chat or raw movement. Custom events are server-only and available in published experiences, not Studio; verify analytics later in an eligible published test. [Custom events](https://create.roblox.com/docs/production/analytics/custom-events) · [Retention](https://create.roblox.com/docs/production/analytics/retention)

## Build links

- Lighting and audio: [[Night and Horror Lighting Preset]], [[Lighting Performance and Device Checks]], [[3D Sound Rolloff and Spatial Mix]], [[Sound and Music Index]]
- Threats and routes: [[Enemy AI and Pathfinding]], [[Genre-Specific Map Flow Patterns]], [[Workflow - Greybox and Validate a Roblox Map]]
- Accessible presentation: [[Gamepad and Console UI Navigation]], [[Anime and Horror UI Style Recipes]], [[Screen Shake and Camera Motion with Accessibility Controls]]
- Match and security: [[Rounds, Intermissions, and Match State]], [[Secure Client-Server Actions]]
- Workflow: [[Workflow - Build and Verify a Roblox Horror Experience]]
- Planned cases: [[Horror Test Matrix]]

**Back:** [[Genres Index]]

