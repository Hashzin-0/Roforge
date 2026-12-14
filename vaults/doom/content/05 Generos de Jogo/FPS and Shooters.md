---
tags: [roblox, genre, fps, shooters]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/implement-blasters
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment
  - https://www.roblox.com/spotlight/first-person-shooters
  - https://www.roblox.com/games/17625359962/RIVALS
  - https://create.roblox.com/docs/projects/client-server
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/projects/cross-platform
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/production/game-design/monetization-foundations
  - https://create.roblox.com/docs/production/promotion/content-maturity
---
# FPS and Shooters

A compact shooter loop should make the objective and next action legible from the camera. A useful match shell is **menu → choose loadout/operator → deploy → fight → death/respawn → result → return**. The core loop is the minute-to-minute action repeated during play plus the progression system that gives it a longer-term goal. [Core loops](https://create.roblox.com/docs/production/game-design/core-loops)

## Implementation map

- Keep the server authoritative for accepted shots, hit validation, damage, ammo state, rewards, and round results. Give the client immediate cosmetic feedback only where it cannot claim an unconfirmed outcome.
- Build a greybox with fair spawns, route choices, cover, combat sightlines, and objective landmarks. Roblox's three-lane laser-tag map is an example layout, not a rule for all shooters. [Greybox your environment](https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment)
- Keep the HUD focused on reticle, ammo, health, objective, teammate/enemy information, and minimap only when it helps decision making.
- Match input bindings and prompts across keyboard, touch, and controller; Roblox's blaster tutorial demonstrates multiple device input paths and client/server checks. [Implement blaster behavior](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/implement-blasters)

## Build in order

1. Verify one weapon and one target in a test room.
2. Add round states and respawn flow.
3. Block the map and compare travel times from each spawn.
4. Add loadout and deploy screens, HUD, and results.
5. Tune weapon feel, VFX/audio, camera effects, and map lighting at target graphics quality.

## Public format examples and evidence limits

Roblox's FPS spotlight lists RIVALS, Arsenal, and Phantom Forces among competitive FPS examples. It also points to tactical/military, wave-survival, sniper, and co-op forms. A public RIVALS detail page describes 1v1 to 5v5 duels, first-to-five wins, keys, contracts, leaderboards, and desktop/phone/tablet/Xbox/PlayStation support. These are official-platform and creator-page descriptions checked 2026-11-01; they show current format examples, not independently verified match balance, hidden rules, or success causes. Use them to inspire questions, not as a formula or permission to copy game assets. [Roblox FPS spotlight](https://www.roblox.com/spotlight/first-person-shooters) · [RIVALS public page](https://www.roblox.com/games/17625359962/RIVALS)

## Match phases and player outcomes

This proposed match map works for an arena/objective shooter; adapt it to the selected mode:

| Phase | Server-owned state | Player-facing action |
|---|---|---|
| Menu / party | Mode, party membership, eligibility, queue intent | Choose a mode, invite/join, or enter practice |
| Lobby / briefing | MatchId, map revision, roster, team, rule set | See objective, controls, teams, and round structure |
| Loadout / operator | Catalog revision, eligible weapon/operator IDs | Review equipment and any gameplay effects before selection |
| Deploy / countdown | Roster lock, spawn assignment, initial protection | Spawn once and read objective/teammate status |
| Active round | Phase, score, objective, health/lives, ammo and validated combat state | Fight, move, use objective, defend, or retreat |
| Death / down / respawn | LifeId, death reason, respawn or elimination eligibility | See correct rule; wait, spectate, or rejoin if allowed |
| Round / match result | One result revision, winner/tie rule, score, reward | Review reason and score; choose rematch or return |
| Cleanup / return | Retired MatchId, released roster and round-scoped objects | Return to lobby with no stale HUD, camera, or weapon state |

Lock the active roster at a documented point. Define late join, party split, queue cancellation, disconnect, reconnect, spectator, draw, and server shutdown before adding progression. A rejoin must not create another life, replay a committed result, or restore stale ammo/objective state. Keep MatchId, round revision, and LifeId distinct so delayed shot or death messages cannot apply to a new life.

## Combat contracts and fairness

The client can read input, aim, predict responsive visuals, and show provisional effects. The server validates state changes that affect another player, hit, score, ammo, round, objective, progression, or reward. Roblox's blaster tutorial demonstrates touch/gamepad/mouse input, client cooldown feedback, server checks, validated blast data, health changes, and replication. Use it as a teaching sample; it does not settle the target's exact weapon architecture or hit-time policy. [Implement blaster behavior](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/implement-blasters) · [Client-server model](https://create.roblox.com/docs/projects/client-server) · [Client-server security](https://create.roblox.com/docs/scripting/security/client-server-boundary)

Before choosing a weapon set, state each role: intended range, cadence, ammo/reload rule, movement interaction, target role, counterplay, and readable audio/visual cue. Measure time-to-hit/result and compare it with the intended mode. Do not call a weapon fair because its damage number matches another game. Keep server cadence, equipped weapon, life, ammo, shot/action ID, target validation, and result ordering in a consistent contract. The detailed shot, hitbox, aim, feedback, and authority patterns live in [[Combat, Hitboxes, and Guns]], [[FPS Recoil Spread and Shot Contracts]], [[FPS Shot Acknowledgments and Feedback Reconciliation]], and [[Rounds, Intermissions, and Match State]].

For map fairness, compare each spawn's safe route, time to objective/cover, open sightlines, flank options, and recovery after a bad spawn. Avoid long direct lines from spawn to the opposing spawn. If the mode uses spawn protection, define its duration and valid actions; ensure the protection cannot be held to gain invulnerability while attacking. Test the actual avatar scale, first-person camera, collision, lighting, and device. A three-lane laser-tag sample is one greybox teaching example, not a required map shape. [Greybox your environment](https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment)

## Modes and pacing hypotheses

- **Duel / arena:** fast re-engagement and direct skill comparison; define set size, tie and disconnect outcomes.
- **Objective round:** capture/plant/hold goals make route choice and team roles matter; clarify the objective timer and overtime rule.
- **Respawn team mode:** frequent returns keep action moving; protect spawns from immediate unavoidable fire and define score credit.
- **Round elimination / tactical:** lives and slower commitment raise the cost of each action; teach spectator, rejoin, and round-end behavior.
- **Wave survival / PvE:** teamwork and resource management replace some player-versus-player pressure; telegraph threats and preserve objective readability.
- **Sniper / long-range:** sightline and exposure choices dominate; test camera scale, target visibility, counterroutes, and damage time.
- **Co-op / extraction:** a team shares risk and objective progress; specify carried item, rescue, disconnect, and result rules.

Compare these as formats, not as one universal FPS rule. Test one roster size, map layout, weapon mix, round length, and respawn rule at a time. Measure first-match comprehension, spawn-to-objective time, time to first engagement, death/respawn rate, objective participation, quit phase, rematch choice, and return. Do not import a pro-game time-to-kill, map size, or match duration without device and player evidence.

## Screens, input, and accessibility

| Screen / cue | Essential information |
|---|---|
| Mode / party / lobby | Party members, mode, queue or practice action, map/mode rules |
| Loadout / operator | Owned and eligible choices, team, weapon role, gameplay effect if any |
| Deploy / countdown | Spawn status, starting objective, controls, current team |
| Combat HUD | Reticle, health/lives, ammo/reload, objective, team/score, only authorized minimap markers |
| Hit / elimination | Provisional local feedback versus server-confirmed result is distinguishable |
| Death / spectate | Death/respawn rule, wait, target camera, return or reconnect choice |
| Scoreboard / results | Server result, round score, contribution rule, reward, rematch/return |

Keep the reticle and interaction space clear. Make minimap markers mode-authorized; never reveal enemies just because a client can display a marker. Bind primary fire, aim, reload, switch, interact, scoreboard, and menu through device-appropriate actions. The Creator Hub laser-tag curriculum shows mouse, controller, and touch paths, and the cross-platform guidelines cover screens/resolutions and text scaling. Respect contrast, color and sound non-reliance, text size, safe areas, and reduced motion. [Input](https://create.roblox.com/docs/input) · [Cross-platform development](https://create.roblox.com/docs/projects/cross-platform) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Progression, monetization, and analytics

Candidate progression includes cosmetic weapon skins, reticles, emotes, profile cards, seasonal challenges, practice goals, and clearly disclosed access or utility items. Separate expression items from combat advantages in the catalog. If an offer affects aim, damage, ammunition, movement, respawn, or team information, measure its competitive effect and explain it before purchase. Roblox's monetization guidance recommends truthful descriptions and clear item purpose; it does not promise that any offer will perform well. [Monetization foundations](https://create.roblox.com/docs/production/game-design/monetization-foundations)

Before publishing, answer the current Maturity & Compliance Questionnaire for the actual game's violence, blood, fear, and other applicable content. Recheck after major content changes and use [[Content Maturity and Release Eligibility]] and [[Workflow - Review Roblox Content Maturity and Release Eligibility]].

Potential server-confirmed signals: queue and match start, deploy, first engagement, accepted shot, confirmed hit/elimination, death/respawn, objective action, round end, quit phase, rematch, and return. Keep fields bounded to mode, map revision, weapon class, party size, device, and outcome; do not log voice/chat or raw aim/movement. Custom events are sent from servers in published games, not from clients or Studio, and charts are aggregated with delay. Use them only in a future eligible published test. [Custom events](https://create.roblox.com/docs/production/analytics/custom-events)

The FPS port target in this vault is a research plan for a themed port map, loadout/operator screens, HUD/minimap, and complete match path. “One-shot” means one-pass build scope; the operator policy remains a game-design option, and the target has no integrated Studio/device verification. Use [[FPS Port Match Vertical Slice]], [[FPS Port Test Matrix]], and [[Workflow - Build the FPS Port Match Vertical Slice]] for that specific target; this guide does not approve its provisional rules.

Read [[Combat, Hitboxes, and Guns]], [[Rounds, Intermissions, and Match State]], [[Menu, Lobby, Loadout, and Deploy Screens]], [[HUD Layout Recipes]], [[Arena and FPS Map Flow]], and [[Workflow - Build a Server-Validated Hitscan Weapon]].

For generic shooter verification use [[FPS and Shooters Test Matrix]] and [[Workflow - Build and Verify a Roblox Shooter Match]].

**Back:** [[Genres Index]]
