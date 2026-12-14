---
tags: [roblox, template, target-decisions, evidence, provenance]
updated: 2026-11-01
sources: []
---
# Roblox Target Decision Register Template

Duplicate this register for one game target or project. Track one decision per row. This template organizes project evidence; it is not a Roblox API schema. Never copy the example as a confirmed requirement.

## Register identity

| Field | Value |
|---|---|
| Project / target | Replace with project and target |
| Register version | v1 |
| Owner / decision-maker | Name the person who can confirm project choices |
| Created / reviewed | Record dates |
| Governing brief or reference | Vault-relative path or source link |
| Build / content revision | Exact revision if a build exists; otherwise `not built` |

## Decision rows

Use exactly one status per decision:

- **Confirmed:** an authorized project source or decision explicitly selected this value. Cite the statement, timestamp, or approval record.
- **Proposed:** a recommendation that still needs acceptance. Keep it out of requirements and final art labels until accepted.
- **Unknown:** available evidence does not answer the question. Leave the implementation choice unresolved.
- **Rejected:** the decision-maker rejected this option. Preserve the reason and change record; reopen it only if the stated trigger occurs.
- **Measured:** a named test run produced this result under recorded conditions. Link the run, build revision, case, mode, and evidence.

| ID | Requirement or question | Status | Current value or `unresolved` | Evidence and exact coordinate | Owner / date | Rationale and rejected alternatives | Affected notes, systems, or assets | Acceptance case / reopen trigger |
|---|---|---|---|---|---|---|---|---|
| EXAMPLE-01 | What does “one-shot” mean for this FPS target? | Unknown | `unresolved`; request a decision between the documented interpretations | `Vault Builder Prompt.md`, Mission paragraph; cite the exact line or prompt statement | Decision-maker not recorded | Example only; do not select either interpretation here | FPS rules, workflow, HUD, weapon config, test matrix | Add a confirmed decision before finalizing the match contract |
| DECISION-ID | One atomic choice | Unknown | `unresolved` until evidence settles it | Source path/URL plus heading, line, timestamp/frame, or run/case ID | Name an owner and date | Record reason and alternatives | Link every affected artifact | Link the acceptance case or trigger that would reopen it |

## Evidence coordinate rules

- Written brief: record vault-relative file, heading, and line or quoted phrase short enough to locate.
- Video or image: record the local/reference path, timestamp or frame ID, crop/transform, and what is directly visible. Do not infer hidden server behavior from a screen.
- Official documentation: record the direct URL, relevant heading, and review date. Use it for engine/API behavior, not as proof of a game's chosen design.
- Studio result: link the [[Roblox Playtest and Tuning Run Log Template]] record, including run ID, build/config revision, case ID, test mode, device/input, network conditions, and evidence path.
- Asset: record the source file or URL, catalog key, asset ID when assigned, owner/permission, and creation or verification status.

## Change history

| Revision | Date | Decision IDs changed | Prior status/value | New status/value | Evidence or approval | Affected notes updated |
|---|---|---|---|---|---|---|
| v1 |  |  |  |  |  |  |

Do not erase an old decision when it changes. Update its status, preserve the prior value and reason, bump the register version, and update the canonical target note and linked contracts. If sources conflict, leave the decision `Unknown` or `Proposed` until the authorized owner resolves the conflict.

## Review checklist

- [ ] Each row contains one decision, one status, a named owner or an explicit unknown owner, and a source coordinate.
- [ ] Proposals and unknowns are visibly separate from confirmed target requirements.
- [ ] `Measured` rows link to reproducible test evidence; a reference image or a planned test is not a measured result.
- [ ] Rejected choices keep their reason and reopen trigger.
- [ ] Every resolved decision is reflected in its canonical target note and affected contract, UI, asset, and test guidance.
- [ ] Every unresolved decision has a next owner/action or a clear reason it must wait for missing evidence.

Use this with [[Roblox Feature Contract Template]], [[Roblox UI Reference Capture Sheet Template]], and [[Roblox Playtest and Tuning Run Log Template]]. Apply it through [[Workflow - Capture Roblox Target Decisions and Evidence]].

**Back:** [[Templates Index]]
