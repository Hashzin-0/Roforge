---
tags: [roblox, networking, server, client]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/client-server
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# Client-Server Runtime and Authority

Roblox experiences use a client-server runtime. The server keeps the shared game state and coordinates connected clients. Each player receives a client copy of runtime content, runs local scripts, and renders the world. The server is the source of truth for important outcomes such as currency, inventory, damage, purchases, and round results. [Client-server runtime](https://create.roblox.com/docs/projects/client-server) · [Secure the client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

This server-authority principle is not the same as Roblox's optional **Server Authority** simulation model. In that engine mode, the server owns core simulation while clients predict inputs and roll back/resimulate corrections. It requires a different simulation and input architecture. Keep the standard server-validation design unless a target-specific evaluation justifies the engine mode. See [[Server Authority Model and Prediction]] and [[Workflow - Evaluate Server Authority for a Roblox FPS]].

## Split the work

- **Client:** input, camera, UI, local prediction, and cosmetic feedback that should feel immediate.
- **Server:** validate requests, decide game outcomes, mutate shared state, persist data, and replicate accepted changes.
- **Both:** deterministic or display-only helpers may be shared as ModuleScripts, but shared code is not secret and does not make client decisions trustworthy.

For example, when the player presses an attack button, the client can play a responsive wind-up and send an attack request. The server checks equipped weapon, cooldown, range, target, and current state before applying damage. A client message is a request, not proof that the requested action was valid. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Studio network testing

Studio's default playtest can hide timing problems because it commonly starts with no simulated latency. Use Studio's network simulation settings and test with representative inbound and outbound delay. The Creator Hub suggests 50–150 ms in each direction as a useful simulation range; this is a test setting, not a promise that every player has that latency. [Client-server runtime](https://create.roblox.com/docs/projects/client-server)

## Build checklist

1. Mark each state field as client-only, server-only, or replicated.
2. Put the authoritative write on the server.
3. Treat every client-supplied number, Instance, target, and action as untrusted.
4. Send only the minimum data needed for the action.
5. Test with multiple clients and simulated latency.

See [[Replication and Network Ownership]], [[Remote Communication Patterns]], [[Secure Client-Server Actions]], and [[Server Authority Model and Prediction]].

**Back:** [[Roblox Engine and Luau Index]]
