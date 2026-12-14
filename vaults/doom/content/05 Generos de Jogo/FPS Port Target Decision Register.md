---
tags: [roblox, fps, target-decisions, evidence, provenance]
updated: 2026-11-01
sources: []
---
# FPS Port Target Decision Register

This register separates the build-scope meaning of “one-shot” from game-design options. Vanta confirmed that “one-shot” means a **one-pass build**: the target should be buildable from one AI pass. It does not select any combat rules. This is research for Claude's later implementation; Vanta chooses game-design options. Do not present a provisional rule as an approved requirement.

## Register identity

| Field | Value |
|---|---|
| Target | Themed port FPS in [[FPS Port Match Vertical Slice]] |
| Register version | v2 |
| Roles | Codex researches; Claude builds; Vanta chooses design |
| Governing brief | Vault Builder Prompt |
| Build revision | Not built end to end; Test 004 v3 is a map-only result |
| Reviewed | 2026-11-01 |

## One-shot meaning

| ID | Interpretation | Meaning if chosen | Existing impact | Status |
|---|---|---|---|---|
| FPS-MEANING-A | One-hit elimination | One accepted hit removes one life. This alone does not decide whether players respawn between rounds, whether body/head damage differs, or what ends a round. | Remains a separate possible game-design rule; [[FPS One-Shot Match Rules and Death Flow]] records it as a provisional option, not a consequence of the mission phrase. | Not selected |
| FPS-MEANING-B | Single-shot weapon | A trigger or loaded round fires one projectile before a reload or chamber cycle. It does not imply that the hit kills. | Remains a separate weapon-design option. Ammo, reload, cadence, and damage need their own choices. | Not selected |
| FPS-MEANING-C | One-pass build | “One-shot” describes making the target in one AI pass, not a lethality mode. | Vanta selected this meaning on 2026-11-01. Do not infer one-hit damage, one-ammo magazines, or no-respawn rules from it. | Confirmed interpretation |

**Recorded interpretation:** “one-shot” means one-pass build. One-hit elimination, single-shot weapons, lives, respawns, and match scoring remain independent design options.

## Operator policy

| ID | Option | Gameplay effect | Benefits | Tradeoffs / added work | Status |
|---|---|---|---|---|---|
| FPS-OP-POLICY-A | Cosmetic-only identity | Appearance, portrait, animation, and voice may differ; no damage, movement, information, cooldown, or ability advantage. | Lower balancing and server-authority scope; selection stays visually expressive. | Less playstyle differentiation; catalog, ownership, and asset validation still need server rules. | Option; not selected |
| FPS-OP-POLICY-B | Ability-bearing roles | Operators grant one or more explicit active/passive effects. | Adds role strategy, team composition, and distinct playstyles. | Requires ability IDs, phase/life gates, server validation, cooldown/resource rules, counterplay, balance cases, readable UI, and a larger regression matrix. | Option; not selected |

See [[FPS Operator Selection and Identity Contract]] for implementation implications. This research register preserves both options and their tradeoffs; it does not select one or ask for a choice during the research phase.

## Decision rows

| ID | Question | Status | Current value | Evidence | Owner / next action | Affected records |
|---|---|---|---|---|---|---|
| FPS-TARGET-01 | What does “one-shot” mean? | Resolved | One-pass build; no combat rule is implied. | Vault Builder Prompt; Vanta's recorded choice on 2026-11-01 | Preserve this as build scope; Claude chooses/implements game rules with Vanta's design direction. | [[FPS One-Shot Match Rules and Death Flow]], [[FPS Port Match Vertical Slice]], [[Workflow - Build the FPS Port Match Vertical Slice]], [[FPS Port Test Matrix]] |
| FPS-TARGET-02 | Which operator policy should the game use? | Design option set documented | Cosmetic-only and ability-bearing choices remain available with tradeoffs; neither is selected here. | [[FPS Operator Selection and Identity Contract]]; this register | Vanta chooses during game design; Claude implements the selected policy. No research-phase question is required. | [[FPS Operator Selection and Identity Contract]], [[FPS Port Match Vertical Slice]], [[Workflow - Build the FPS Port Match Vertical Slice]], [[FPS Port Test Matrix]] |

## Safe work before decisions

- Treat one-pass build as the confirmed scope meaning. Keep one-hit rules, single-shot weapon behavior, life/respawn rules, scoring, and operator abilities as separate design choices.
- Keep both operator configurations available as options with their tradeoffs; do not silently use either as a confirmed requirement.
- Do not run the deferred target build using the Version A match contract as if it were approved.
- During game design, record Vanta's choice and update the affected contract, UI state, workflow, asset requirement, and test case. Preserve provisional alternatives and their tradeoffs.

## Change history

| Revision | Date | Change | Status |
|---|---|---|---|
| v1 | 2026-11-01 | Separated the three plausible meanings of “one-shot” and the two operator policies. | Both target decisions remain Unknown. |
| v2 | 2026-11-01 | Recorded Vanta's one-pass build meaning; clarified that it sets build scope, not combat; retained operator options with tradeoffs and no selection. | One-shot meaning resolved; operator policy intentionally open for game design. |

**Back:** [[Genres Index]]
