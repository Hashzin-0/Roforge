---
tags: [roblox, genre, obby, obstacle-course, checkpoints, progression]
updated: 2026-11-01
sources:
  - https://www.roblox.com/games/1962086868/Tower-of-Hell
  - https://create.roblox.com/docs/resources/templates
  - https://create.roblox.com/docs/tutorials/curriculums/building
  - https://create.roblox.com/docs/reference/engine/classes/SpawnLocation
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/reference/engine/classes/GuiButton
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/production/analytics/retention
---
# Obbies

An obby turns movement practice into visible progress: **see the next landing → attempt one movement challenge → learn from a miss → respawn at fair progress → master or choose a harder route → finish and replay**. Teach a movement demand, vary it, combine familiar skills, then offer mastery. Don't introduce several new skills at the same time.

Roblox's Classic Obby template includes example checkpoints, fast pads, jump pads, and hazards; the Platformer template demonstrates additional character mechanics. These are starter examples, not a required feature list or a finished progression design. [Templates](https://create.roblox.com/docs/resources/templates) · [Building curriculum](https://create.roblox.com/docs/tutorials/curriculums/building)

## Player and course states

Use this proposed state map:

| State | Progress/result data | Player-facing information |
|---|---|---|
| Lobby / course select | CourseId and course revision, mode, party | Difficulty label, controls, stage count, optional modes |
| Start / briefing | Participant and start timestamp if timed | One objective, control reminder, first landmark |
| Active stage | Current stage, route branch, elapsed time, attempt count | Stage name, next safe landing, optional collectible |
| Checkpoint accepted | Per-player checkpoint ID and revision | Distinct save confirmation and stage progress |
| Fall / reset | Last accepted checkpoint, reset reason, attempt increment | Clear reason, quick retry, no misleading result |
| Finish accepted | Valid course/stage sequence, finish time if timed, one completion ID | Clear completion and score/time |
| Results / replay | Committed result, rewards, best record, next action | Continue, replay, course select, or leave |

**Join proposal:** in a casual course, a late join may enter at the start or at a validated saved checkpoint, depending on whether the course is competitive. In a time trial or race, freeze the roster at start; late arrivals wait/spectate. Rejoin restores only progress for the same CourseId and course revision. If the course changes, map saved progress through an explicit migration or return the player to a safe start.

**Result proposal:** completion is one server-accepted record tied to player, course revision, and attempt. A client timer or finish touch alone does not create a leaderboard result. A casual obby can still award a local-feeling finish quickly, while the server validates checkpoint sequence, stage gates, and completion eligibility.

## Course and checkpoint design

Use [[Obby Difficulty Curves and Checkpoint Spacing]] for the teach/repeat/combine/master/recover progression, checkpoint spacing, and multi-device collision tuning. The core rule is to measure replay cost on the actual avatar/camera/input, not choose a universal number of studs.

Recommended course pass:

1. Mark start, safe platform, hazard, intended landing, and next route cue on a greybox.
2. Test from the real camera before decoration; make hazardous and safe surfaces visually distinct and expose the full jump arc/landing silhouette.
3. Change one demand at a time: gap, timing, movement, camera, or route direction. Record attempts and completion by device.
4. Put a checkpoint after a costly skill or before a new combination. Confirm it visibly and restore the player to a safe, correctly oriented platform.
5. Validate every branch: main route reaches the finish; optional route rejoins at a deliberate stage; a hidden fall or out-of-bounds path cannot advance progress.
6. Test collision, moving platforms, rotating hazards, conveyors, and kill planes at real character scale. Remove invisible snag points and false landing surfaces.

Roblox's SpawnLocation API includes a team-based checkpoint sample using separate Teams and spawn locations; this does not create a complete per-player progress contract for every obby. A custom course can instead keep an ordered per-player checkpoint ID and respawn transform. In either case, progress changes only after the intended gate is valid, and a reset cannot award a later stage. [SpawnLocation checkpoints](https://create.roblox.com/docs/reference/engine/classes/SpawnLocation)

**Anti-skip proposal:** assign stable StageIds and ordered gate IDs. The server validates course revision, participant, expected next gate, route branch, and finish eligibility. Do not accept client-authored stage number, completion time, or reward. If a jump falls through a gap or a physics touch is disputed, keep the last accepted checkpoint and record a recoverable failure, not a false completion. Roblox security guidance says to assume client-submitted data can be manipulated; validate actions that affect progress or rewards on the server. [Security tactics](https://create.roblox.com/docs/scripting/security/security-tactics)

## Screens and input

| Screen | Essential information | Check |
|---|---|---|
| Course select | Theme, difficulty intent, mode, stage count, course revision | Labels describe the experience, not an unmeasured rating |
| Start / controls | Objective, move/jump/action controls, first route cue | New player can begin without a long dialog |
| Active HUD | Stage/checkpoint, collectible count if used, timer only if relevant | Does not cover next landing or hazard |
| Checkpoint / fall | Accepted progress, reset, attempt, retry action | Success and failure distinguish by text/icon plus visual change |
| Pause / exit | Resume, controls, course leave/return rule | Keyboard, touch, controller focus and safe area |
| Results | Completion, verified time/stage, optional route, next course/replay | No sound, color, or animation required to understand outcome |
| Spectator / co-op | Current participant progress, help/view limits | Spectator cannot alter another player's checkpoint |

Use Roblox's Input Action System to bind movement/jump/actions across devices and adapt prompts to preferred input. Use multi-platform GuiButton activation for UI actions where appropriate. Test touch button placement, camera sensitivity, keyboard, and gamepad at the same obstacle. [Input](https://create.roblox.com/docs/input) · [GuiButton](https://create.roblox.com/docs/reference/engine/classes/GuiButton)

Keep hazard contrast strong, state meaning redundant with labels or symbols, and text readable. Don't rely on sound alone for a checkpoint or hazard, and avoid an intense reset effect that disorients the camera. Test preferred text size, transparency, contrast, color non-reliance, and reduced motion. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Formats and pacing hypotheses

- **Linear stage course:** one route and steadily introduced skills; easiest for the first experience.
- **Branching course:** a safe main path plus optional harder route, shortcut, or collectible; label reward and rejoin point.
- **Tower climb:** vertical sections with visible rest/checkpoint landings; check camera and fall recovery from below.
- **Time trial:** same course with start/finish timing and personal best; validate ordered gates and store one best result per course revision.
- **Co-op course:** paired actions or rescue opportunities; define whether one player can advance alone and how disconnected partners are handled.

Treat stage count and time as hypotheses. For a first course, build a short set of stages sufficient to teach and combine two or three movement demands; measure completion and retry before extending. Roblox onboarding defines FTUE as the first few minutes and recommends funnel measurement; use drop-off points to identify unclear controls or unfair replay, then test one change at a time. [Onboarding](https://create.roblox.com/docs/production/game-design/onboarding) · [Retention](https://create.roblox.com/docs/production/analytics/retention)

## Progression, monetization, analytics, and feel

Reward completion with visible progress, cosmetics, titles, trail/finish effects, optional collectibles, or access to a new course. A paid stage skip, if offered, should be clear and must not count as an earned course completion or verified time-trial record. This is a competitive-integrity recommendation, not a platform requirement. Avoid a pressure offer after each death; show a normal retry path first. See [[Retention and Ethical Progression Design]] and [[Passes Developer Products Subscriptions and Creator Rewards]].

Potential server-confirmed analytics: course start, checkpoint reached, fall/reset, optional route taken, course finish, verified time, replay, and quit stage. Use stable course IDs/revisions and bounded fields for device/mode. Custom analytics events are sent only by the server in published experiences, not from Studio or the client; a future test matrix cannot claim those dashboards passed without a published review. [Custom events](https://create.roblox.com/docs/production/analytics/custom-events)

Make progress feel good with a visible checkpoint confirmation, small landing squash or sound, and a quick readable reset. Give each cue a non-color visual or text alternative. Do not make the jump easier only by hiding collision or letting the server advance a player who missed the route.

## Build links

- Difficulty and checkpoint plan: [[Obby Difficulty Curves and Checkpoint Spacing]]
- Course blockout and collision: [[Workflow - Greybox and Validate a Roblox Map]], [[Roblox Scale Collision and Interaction Readability]]
- First session and controls: [[Tutorials and Onboarding]], [[Gamepad and Console UI Navigation]], [[Workflow - Verify Gamepad UI Navigation]]
- Progress and products: [[Analytics Events and Decision Loops]], [[Retention and Ethical Progression Design]]
- Implementation sequence: [[Workflow - Build and Verify a Roblox Obby]]
- Planned cases: [[Obby Test Matrix]]

## Public game-page example

The creator-authored [Tower of Hell Roblox page](https://www.roblox.com/games/1962086868/Tower-of-Hell), checked 2026-11-01, describes a randomly generated climb with no checkpoints and a race to the top; its page also mentions private-server controls for round skip, tower size, and shop access. This page description highlights a high-stakes run where repeated attempts face changing stage sequences. **Design inference:** no-checkpoint play makes each run's failure cost part of the challenge, so readers should compare that choice with their own audience's desired retry friction rather than copying it by default.

**Back:** [[Genres Index]]

