# Roblox QA reference

## Studio test modes (create.roblox.com/docs/studio/testing-modes)
- **Solo:** Test (F5), Test Here, Run (F8), Stop (Shift+F5).
  - The Client/Server toggle shows a blue border for client and green for server. Output is labelled to match.
  - Step advances 1/60 s and can target client only or server only.
- **Server & Clients (F7):** up to **8** clients; 1–2 is usually enough.
  - It is the only way to catch replication, ownership and two-player bugs.
- **Team Test:** needed for Secrets, and for realistic DataStore rate testing.
- **Network Simulator:** simulates latency, jitter and loss. Real players sit at **100–300 ms**, so test at 150 ms with jitter and 2% loss.
- **Party Simulator:** tests `PartyId` and `SocialService:GetPartyAsync()`.
- **Player Emulator:** Locale, Pseudolocalize, Elongate (Spanish runs about 30% longer), and Region for PolicyService.
- **Device Simulator (beta toolbar):**
  - Phone tiers: flagship, mid-range and entry. Custom devices are supported.
  - Alt+drag pinches; Alt+Shift+drag pans with two fingers.
  - The Controller Emulator covers gamepads, VR and TV remotes.
  - **It is not accurate for memory.** Test memory on real hardware.
- **Scripted e2e tests (Studio only):**
  - `StudioTestService`: up to 8 clients, add players mid-session, disconnect clients.
  - `StudioDeviceSimulatorService`.
  - `UserInputService:CreateVirtualInput()`.

## Real hardware (performance-optimization/test-on-hardware)
- About 65% of players are on Android. About 60% of those have 2–4 GB RAM, and over half of all players are on low-to-mid Passmark devices.
- Example Android test set: Infinix Smart 9, Moto G05, Oppo A18, Fire HD 10 (2023), Galaxy S22 Ultra.
- **Soak/thermal test:** play actively for 10–15 minutes on a phone and watch for FPS decay.
- Also test cellular data, switching input mid-session, touch target size, readability on the lowest-spec device, and join time.

## Unit testing
- **Jest Lua** (github.com/jsdotlua/jest-lua) is the current choice.
  - Install it with Wally: `JestGlobals = "jsdotlua/jest-globals@3.10.0"`.
  - Configure it in `jest.config.lua`.
  - It only runs inside Roblox (Studio, or run-in-roblox / Lune setups).
- **TestEZ** has been **archived since 2024-09-14**. Use it only for legacy suites.
- Cheaper pattern: pure rule modules with a `selfTest()` that asserts, run at server boot in Studio. See `roblox-scripting-advanced`.

## Regression checklist (run per build)
- [ ] Solo run, plus a 2–4 client run (F7).
- [ ] Join or leave mid-action. Teleport out and back. Data persists with **no duplicates**.
- [ ] Purchase with a forced DataStore failure, then rejoin. Exactly one grant.
- [ ] **Remote fuzz:**
  - wrong types
  - NaN, Inf
  - 10 KB strings
  - fake instance tables
  - 500/s spam
  - calls from the wrong state
- [ ] Streaming: walk to the edge of every area. Prompts and GUIs work after content streams back in.
- [ ] Devices: entry phone, tablet, console (gamepad only), PC. On-screen keyboard. Orientation.
- [ ] Network sim at 150 ms, with jitter and 2% loss.
- [ ] 15-minute soak: LuaHeap and InstanceCount stay flat, and server heartbeat stays at about 60.
- [ ] Every user-text surface is filtered. PolicyService branches are checked (use the emulator's region setting).
- [ ] Every input has KBM, gamepad and touch bindings. The Input Action Manager shows no yellow or red warnings.
- [ ] **No errors or warnings in Output** on client and server for a full loop.

## Bug report template
```
Title: <system> — <symptom> (<where>)
Build / place version:
Env: Studio|live · client|server · device/OS · graphics level · network sim
Steps to reproduce: 1. 2. 3.
Expected:            Actual:
Repro rate: x/10
Severity: S1 crash/data loss/dupe/exploit/moderation · S2 broken, no workaround · S3 workaround · S4 cosmetic
Priority: P0 now · P1 this build · P2 next · P3 backlog   (impact × frequency)
Attachments: F9 log, MicroProfiler dump (%LOCALAPPDATA%\Roblox\logs), Script Profiler JSON, video
Suspected system / owner:
```
Log every bug in the project's Obsidian `Bug Log.md` (cause → fix → how verified).

## Honest status words (Vanta's rule)
Use these words, in this order: designed → implemented → Studio-tested → multi-client-tested → release-ready. Never say "done" for anything below Studio-tested.
