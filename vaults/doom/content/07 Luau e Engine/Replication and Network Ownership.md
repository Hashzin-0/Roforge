---
tags: [roblox, networking, replication, physics]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/client-server
  - https://create.roblox.com/docs/scripting/security/access-control
  - https://create.roblox.com/docs/physics/network-ownership
---
# Replication and Network Ownership

Replication synchronizes selected data-model changes and physics between the server and connected clients. Server-created Instances in replication containers are sent to clients; client-only changes generally do not become authoritative server state. Do not assume that a local edit is shared. [Client-server runtime](https://create.roblox.com/docs/projects/client-server) · [Access control and confidentiality](https://create.roblox.com/docs/scripting/security/access-control)

## Ownership of physics

Roblox distributes physics simulation for unanchored parts. The engine can automatically assign nearby assemblies to clients. A client that owns an assembly gets responsive local physics, but the server cannot verify the client's physics calculations. Anchored parts remain server-owned. [Network ownership](https://create.roblox.com/docs/physics/network-ownership)

For a gameplay-critical unanchored assembly, a server script can call `BasePart:SetNetworkOwner(nil)` to assign ownership to the server. Use this selectively: server ownership can make physics appear jittery to players. Confirm ownership with Studio's network-owner visualization when debugging. [Network ownership](https://create.roblox.com/docs/physics/network-ownership)

```lua
-- Server-side only; use on a gameplay-critical unanchored assembly.
local rootPart = vehicle.PrimaryPart
if rootPart and not rootPart.Anchored then
	rootPart:SetNetworkOwner(nil)
end
```

Network ownership is also a security boundary. A client-owned part can be manipulated, and a client can report touch events for an owned part. Validate hits, pickups, and proximity on the server; never treat `Touched` alone as proof of a legitimate hit. [Network ownership security notes](https://create.roblox.com/docs/physics/network-ownership) · [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Streaming

With `Workspace.StreamingEnabled`, the server initially sends only a subset of nearby Workspace content. Design client logic to tolerate distant Instances not being present yet, and use documented streaming patterns for references that may load later. Streaming changes client availability, not server authority. [Client-server runtime](https://create.roblox.com/docs/projects/client-server)

See [[Client-Server Runtime and Authority]] and [[Secure Client-Server Actions]].

**Back:** [[Roblox Engine and Luau Index]]
