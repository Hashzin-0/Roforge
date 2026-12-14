---
tags: [dev-team, role, security, qa]
skill: security-qa
updated: 2026-10-19
---
# security-qa

Back to [[Dev Team]] · checks [[luau-engineer]] · reports to [[game-director]]

**Assumes every client is hostile and every build is broken until proven otherwise.**

Skill files: [[security-qa Skill|SKILL]] · [[security]] · [[qa]]

## What was studied
- **Roblox docs, security:**
  - security tactics
  - the client-server boundary
  - network ownership
  - access control
  - server-side detection
  - defensive design
  - third-party vulnerabilities
  - script capabilities
- **Roblox docs, server authority and remotes:** the server authority model and its techniques, remote events, UnreliableRemoteEvent.
- **Roblox docs, data, secrets and text:** player data and purchasing, DataStore limits, Secrets, text filtering.
- **QA:** Studio testing modes, the device simulator, test-on-hardware, Jest Lua, TestEZ (archived).

## Key lessons
1. **What exploiters control:**
   - They can fire any remote, at any rate, with any arguments. Only the `player` argument is trustworthy.
   - They can decompile any ModuleScript their client can see.
   - They can move their own character however they like.
2. **Validate in this order:**
   1. context
   2. type and shape
   3. value (`math.isfinite`, because **NaN passes every type check**)
   3. rate (token bucket)
   4. sanity (distance, time, line of sight)
3. **Prompts and detectors:** only `ProximityPrompt.Triggered` gets a server distance check, and ClickDetector gets none.
4. **Limits:** about 500 remote calls per second per client. Unreliable remote payloads over 1000 bytes are dropped.
5. **Detection:**
   - Detect on the server only. Build a suspicion score from several signals and use honeypot remotes.
   - Mitigate quietly (rubber-band) before kicking.
6. **Server Authority (beta):** `AuthorityMode = Server`, `BindToSimulation`, InputActions only, and `time()` instead of `os.clock`.
7. **Purchases:** ProcessReceipt checks the PurchaseId, grants, saves, then returns Granted. It can run on two servers at once.
8. **Text filtering is mandatory.** Unfiltered games are removed. If the filter call fails, show nothing.
9. **QA:**
   - Server & Clients (F7, up to 8 clients).
   - Network Simulator at 150 ms with 2% packet loss.
   - A 15-minute soak test on a phone.
   - Bug template with severity S1–S4 and priority P0–P3.

## Applies to Vanta's projects
- Each project's Bug Log (IdleOff, Nullwave, TIDEBREAK) should use the new bug template.
- Run the remote-validation audit on IdleOff's shop and anvil (Slices 09–10).
