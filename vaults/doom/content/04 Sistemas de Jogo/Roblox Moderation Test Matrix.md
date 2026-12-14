---
tags: [roblox, game-systems, moderation, testing, matrix]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Players
  - https://create.roblox.com/docs/players
  - https://create.roblox.com/docs/production/bans
---
# Roblox Moderation Test Matrix

Use this plan when a later, authorized test build is available. Every row is **Planned, not run**. Ban tests can create persistent restrictions, so use a separately published test experience and controlled test accounts; never experiment on unrelated players. `GetBanHistoryAsync()` itself is production-server-only, so that row needs an isolated production test and cannot be proven in Studio. [Players reference](https://create.roblox.com/docs/reference/engine/classes/Players)

| Case | Setup and action | Expected check | Evidence |
|---|---|---|---|
| Unauthorized client | Send a moderation request from a non-moderator client | Server rejects it before any Ban API call | Caller role, request, server Output |
| Forged identity/scope | Change target IDs, duration, reason, or scope in client arguments | Server uses only authorized server-validated fields; request rejected or normalized | Request fields and server decision |
| API disabled | Turn `Players.BanningEnabled` off in an isolated test place, then invoke a guarded test action | API failure is reported, no UI claims success, and no raw error secrets leak | Place setting, pcall result, UI state |
| Temporary ban | Apply a short test ban to a controlled test account | Correct selected scope, filtered display reason, rejoin blocked until expiry | Case record, modal capture, join result |
| Permanent duration input | Validate the `-1` path and reject zero/other negative values | Only intentional `-1` reaches the API for permanent restriction | Input validation and config snapshot without private data |
| Place/universe scope | Use controlled places in one test universe | Restriction matches chosen scope; verify the documented start-place exception | Place IDs, server result, access check |
| Alternate-account option | Compare default behavior with `ExcludeAltAccounts = true` using only controlled accounts | UI and record show the configured option; do not infer identity links from a failed test | Config and controlled-account outcomes |
| Device block and reversal | Test supported desktop with a connected account; then call `UnbanAsync()` | Device block is 24-hour behavior; API unban clears it; unsupported devices are not claimed covered | Device/OS, timestamps, unban result |
| History and appeal | On isolated production server, retrieve paginated history, unban one controlled case | Ban and unban entries remain available; API failure/paging is handled | Page counts, case ID, no raw personal data |
| Backend partial failure | Submit separate controlled IDs or a small authorized batch with a known invalid test entry | Partial errors are surfaced; UI does not report the whole batch as successful | Per-user result and reconciliation |
| Rule and message review | Try compliant, vague, personal, and direct-link message drafts without exposing them to users | Public reason stays policy-based and follows message restrictions; private reason is concise and factual | Approved copy and reviewer |

Record build revision, place/universe IDs, API setting, controlled accounts, test time, result, and unrun cases in [[Roblox Moderation Case Record Template]] or [[Roblox Playtest and Tuning Run Log Template]].

**Back:** [[Game Systems Index]]
