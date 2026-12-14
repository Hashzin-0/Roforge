---
tags: [roblox, template, systems, integration, authority]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/client-server
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/cloud-services/data-stores
---
# Roblox Feature Contract Template

Duplicate this note for each major feature or player journey. The table is a planning convention, not a Roblox API schema. Use it to make system ownership, client requests, replicated results, presentation, persistence, and failure handling agree before separate scripts and UI are built.

Keep unresolved product choices out of the confirmed contract until their owner accepts them. Track those questions and exact source coordinates with [[Roblox Target Decision Register Template]] and [[Workflow - Capture Roblox Target Decisions and Evidence]].

## Build identity

| Field | Value |
|---|---|
| Experience / target | Replace with project and target |
| Feature / journey | One named player action or flow |
| Contract version | v1 |
| Build or source revision | Record the exact revision |
| Owner / reviewer | Record responsible person or agent |
| Status | Proposed / implemented / Studio verified |

## Event contract

| Event ID | Triggering client or system | Request fields allowed | Server validation and owner | Authoritative state/result | UI state and message | VFX/audio/animation cue | Persistence | Rejection/failure path | Test ID/evidence |
|---|---|---|---|---|---|---|---|---|---|
| EXAMPLE-01 | Client requests equip | Stable item ID only | Server checks catalog, ownership, match state | Equipped item ID changes once | Show pending, then selected or reason for rejection | Play cue only after accepted result | Persist if the item is a durable selection | Reject unknown, unowned, duplicate, or stale request | Example only; replace with a real test |
| Replace with event | Identify a specific source | Allowlist only; never accept authority the client should not own | Name the validating server system | State transition and result | Pending, success, and failure states | Cue and trigger | Yes / no / field list | Exact reject behavior | Test case and capture path |

## State and interface rules

- Name the one authoritative owner for each mutable value.
- Specify valid state transitions and which requests are accepted in each state.
- Version persistent data and define load failure, retry, and recovery behavior.
- Keep replicated results minimal and explicit; derive cosmetic UI locally from accepted state.
- Define cleanup on death, player leave, round end, or screen exit.
- Link the affected catalog IDs and files from [[Roblox Asset Manifest Template]].

## Review checklist

- Client requests describe intent; they do not declare price, damage, reward, ownership, target, or match outcome.
- Every request has type/range/state validation, rate limiting where needed, and a rejection result.
- A repeated request cannot duplicate a grant, spend, equip, state transition, or effect.
- The UI handles pending, success, rejection, timeout, and missing-data states.
- Persistence is limited to values that should survive a session.
- A test case proves each normal and failure path in the appropriate client/server mode.

**Back:** [[Templates Index]]
