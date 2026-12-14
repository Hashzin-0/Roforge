---
tags: [workflow, roblox, decisions, evidence, provenance]
updated: 2026-11-01
sources: []
---
# Workflow - Capture Roblox Target Decisions and Evidence

## Goal

Keep target requirements, proposals, unknowns, rejected choices, and measured results separate while decisions are resolved and propagated into a Roblox game plan.

## Tools

- [[Roblox Target Decision Register Template]]
- [[Roblox Feature Contract Template]]
- [[Roblox UI Reference Capture Sheet Template]]
- [[Roblox Playtest and Tuning Run Log Template]]
- The target brief, user-provided references, relevant Creator Hub/Blender documentation, and project-local test evidence

## Steps

1. **Name the target and decision owner.** Copy the decision register and record its target, owner, current brief/reference, and revision. **Done when:** someone can tell whose choices the register represents and which target version it covers.
2. **Extract atomic decisions.** Turn each unresolved design or implementation choice into one question; separate game requirements from engine/API behavior. **Done when:** no row combines separate choices such as match rules, operator abilities, map measurements, or visual reference states.
3. **Assign a status.** Use Confirmed, Proposed, Unknown, Rejected, or Measured exactly as defined in the register. **Done when:** every row has one status and a proposal or absent detail cannot be mistaken for an approved requirement.
4. **Record source coordinates.** Link the exact brief section, reference timestamp/frame, documentation heading, asset provenance, or test run/case. **Done when:** another builder can locate the evidence without guessing which part supports the row.
5. **Resolve conflicts explicitly.** Compare source authority, scope, date, and directness; record disagreements and the owner who must settle them. **Done when:** conflicting sources remain visibly unresolved until an authorized decision is recorded.
6. **Record the decision and change history.** Preserve prior values, status, rationale, owner/date, and the reason for reopening or rejecting an option. **Done when:** the register shows what changed and why without silently rewriting the project's history.
7. **Propagate accepted choices.** Update the canonical target note, affected feature/data contracts, UI and asset plans, and relevant workflow. **Done when:** each affected artifact points to one authoritative choice and no stale proposal reads as current.
8. **Derive verification cases.** Add acceptance and rejection cases for the resolved behavior; mark them Not run until a named build supplies results. **Done when:** each decision has a measurable acceptance path or an explicit reason it cannot be tested yet.
9. **Review evidence and links.** Check source coordinates, statuses, metadata, backlinks, internal links, duplicate claims, and workflow format. **Done when:** every fact is supported by the appropriate evidence class and every internal link resolves.
10. **Publish readiness and next action.** Update the target indexes, Home, AI Index, and backlog; state which choices are ready, blocked on an owner/reference, or awaiting a test build. **Done when:** a new builder can see what is safe to implement and what still requires a decision or evidence.

## Quality checks

- A user or approved brief can confirm a project choice; official engine documentation supports API behavior, not a target's game-design intent.
- A video proves only visible states and actions. Hidden server, ownership, persistence, or reward logic remains inferred until documented or tested.
- A proposal stays a proposal until its owner accepts it; blank source fields remain unknown.
- Measured results include a build/config revision, Studio mode, device/input profile, test case, and linked evidence.
- Decisions with wide effects are checked against every linked screen, catalog, asset, server contract, and test matrix.

## Pitfalls

- Treating a recommendation as a confirmed target requirement.
- Filling missing video states with an imagined UI because a reference clip is incomplete.
- Using an official Roblox API page as proof that a target's game should have a particular mechanic.
- Replacing an old decision without preserving its prior value, owner, evidence, or reason for change.
- Calling a planned test or a screenshot a measured result.
- Updating a target note while leaving its data contract, asset list, or test matrix stale.

## Lessons from tests

**Back:** [[Workflow Index]]
