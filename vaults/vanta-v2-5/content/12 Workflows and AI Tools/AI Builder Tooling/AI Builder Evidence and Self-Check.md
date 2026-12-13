---
tags: [roblox, ai-tooling, testing, evidence, quality]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/studio/output
  - https://create.roblox.com/docs/studio/debugging
---
# AI Builder Evidence and Self-Check

Before reporting a Roblox build as working, connect each claim to a specific build, test mode, action, result, and evidence. Roblox Studio provides solo Test and Test Here sessions, Run without an avatar, server-and-client simulation, device/controller simulation, and network simulation. These modes cover different behavior; no one mode proves the whole experience. [Studio testing modes](https://create.roblox.com/docs/studio/testing-modes)

## Evidence levels

- **Authored:** code, properties, assets, or a written design were created. This is not runtime verification.
- **Structurally inspected:** files, scripts, or DataModel instances were read. This does not prove runtime behavior.
- **Studio playtested:** a named action was exercised in a named Studio mode and result recorded.
- **Multi-client tested:** the named interaction was exercised across the recorded client count and server.
- **Device simulated:** the named screen/input path was checked in the recorded simulator profile.
- **Live tested:** the named behavior was tested in the specified published environment. Do not claim this from a local Studio session.

## Evidence log fields

Record a test ID; date/time; place/file and build revision; Studio state; test mode; client count; device/network profile where relevant; preconditions; exact action; expected result; actual result; pass/fail/not run; screenshot path; relevant Output excerpt and client/server context; and remaining limitations. Roblox Output can show errors, warnings, engine messages, print/warn calls, context, timestamp, and source details. [Output](https://create.roblox.com/docs/studio/output)

Keep screenshots focused on the state that supports the claim. Keep logs to the relevant interval, redact credentials or personal data, and preserve failures as evidence instead of silently rerunning until a pass.

Use [[Workflow - Self-Check a Roblox Build]] for a repeatable pass and [[Workflow - Inspect and Verify a Roblox Studio Build Through MCP]] when an MCP connector is used.

**Back:** [[AI Builder Tooling Index]]
