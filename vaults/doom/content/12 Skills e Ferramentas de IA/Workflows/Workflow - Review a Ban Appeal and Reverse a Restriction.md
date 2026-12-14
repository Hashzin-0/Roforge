---
tags: [workflow, roblox, moderation, appeals, bans]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/players
  - https://create.roblox.com/docs/production/bans
  - https://create.roblox.com/docs/reference/engine/classes/Players
---
# Workflow - Review a Ban Appeal and Reverse a Restriction

## Goal

Review a player appeal consistently, correct an unsupported restriction, and preserve an understandable review trail.

## Tools

- Published experience rules and the stated appeal route
- Authorized Creator Hub Bans dashboard or server moderation operator path
- [[Roblox Ban API and Moderation Lifecycle]], [[Ban Policy, User Messages, and Appeals]]
- [[Roblox Moderation Case Record Template]]

## Steps

1. **Receive and identify the case.** Accept the appeal through the published channel. Match it to a case and numeric user ID using only the information needed. **Done when:** the appeal is linked to the correct experience, user, and restriction.
2. **Check reviewer access.** Confirm the reviewer has the required dashboard/group permission or server role. Keep the original moderator from being the sole reviewer when another qualified reviewer is available. **Done when:** the reviewer's authorization is recorded.
3. **Reconstruct the decision.** Read the published rule version, case summary, evidence pointer, action date, scope, duration, and previous review outcome. Do not rely on a handle or user-submitted claim as proof. **Done when:** the decision can be compared to the rule and evidence without exposing unrelated information.
4. **Reassess proportionately.** Decide whether the evidence supports the rule, whether the penalty matched the behavior, and whether the scope or duration exceeded the policy. **Done when:** the record states uphold, reduce, reverse, or pending and gives a concise reason.
5. **Reverse through the correct scope if needed.** Use an authorized dashboard action or `Players:UnbanAsync()` with the correct user and place/universe scope. If a device block was used, use `Players:UnbanAsync()` to clear the active block too. Ban history remains after unban. **Done when:** the unban result and remaining restriction scope are confirmed.
6. **Reply through the stated route.** Explain the outcome in plain language. Do not disclose private evidence, staff details, or another user's information. **Done when:** the appeal response matches the recorded outcome and contains no unnecessary personal data.
7. **Record process corrections.** Note whether a rule, detector, staff instruction, or appeal message needs correction. **Done when:** the follow-up has an owner and review date, or the record says no policy change is needed.

## Quality checks

- The review matches the case to the correct account and experience.
- A separate reviewer checked the case when practical.
- Unban scope and any device-block reversal are explicit.
- A correction does not erase the history of the original decision.
- Player communication follows the published appeal policy.

## Pitfalls

- Deleting or rewriting the original case instead of recording its correction.
- Unbanning one place when the appeal concerns a universe-wide restriction.
- Assuming an unban through any tool clears a device block.
- Promising review or appeal rights that the published rules do not support.
- Revealing private notes or unrelated player information in the response.

## Lessons from tests


**Back:** [[Workflow Index]]
