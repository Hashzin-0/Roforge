---
tags: [roblox, physics, collision, constraints]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/physics
  - https://create.roblox.com/docs/physics/mover-constraints
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/reference/engine/classes/WorldRoot
  - https://create.roblox.com/docs/reference/engine/classes/PhysicsService
  - https://create.roblox.com/docs/reference/engine/datatypes/RaycastParams
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/performance-optimization/improve
---
# Physics, Assemblies, and Collision Filtering

Roblox physics simulates unanchored `BasePart` assemblies. An assembly is one part or a group connected by rigid joints or constraints; constraints use attachments to connect or move assemblies. Anchor parts that should not move, such as static map geometry, to avoid unnecessary simulation. [Physics](https://create.roblox.com/docs/physics) · [Improve performance](https://create.roblox.com/docs/performance-optimization/improve)

## Choose the right constraint

- `WeldConstraint` or a rigid joint: keep parts together as one assembly.
- `HingeConstraint`, `SpringConstraint`, or `RopeConstraint`: model mechanical connections.
- `AlignPosition` and `AlignOrientation`: apply force/torque to move attachments toward a target.
- `LinearVelocity` and `AngularVelocity`: maintain a target velocity.
- `VectorForce` and `Torque`: apply explicit force or torque.

Use Studio's constraint visualization to inspect attachment direction and mechanism connections before tuning behavior. Constraints are physical forces; if a prop only needs to appear attached, use a rigid connection rather than a stack of active mover constraints. [Physics](https://create.roblox.com/docs/physics) · [Mover constraints](https://create.roblox.com/docs/physics/mover-constraints)

## Separate collision behavior

`CanCollide` controls physical blocking. `CanTouch` controls whether touch events fire. `CanQuery` controls spatial-query participation only when `CanCollide` is disabled; a collidable part with `CanQuery = false` can still be included in queries. `Touched` fires from physical simulation, not simply because a script teleported a part with `CFrame`; it can also fire repeatedly during contact. Use debounces and validate gameplay effects on the server. [Collisions](https://create.roblox.com/docs/workspace/collisions) · [BasePart](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [Network ownership](https://create.roblox.com/docs/physics/network-ownership)

Collision groups define which classes of parts collide. Register and configure groups in Studio's Collision Groups editor or on the server with `Workspace:RegisterCollisionGroup()` and `Workspace:CollisionGroupSetCollidable()`, then assign `BasePart.CollisionGroup`. The current `WorldRoot` API owns these methods; older `PhysicsService` collision-group methods are marked deprecated. For one-off pairs, use a `NoCollisionConstraint`. [Collisions](https://create.roblox.com/docs/workspace/collisions) · [WorldRoot API](https://create.roblox.com/docs/reference/engine/classes/WorldRoot) · [PhysicsService API](https://create.roblox.com/docs/reference/engine/classes/PhysicsService)

For query-specific filtering, `RaycastParams.CollisionGroup` sets the collision group used by a raycast; parts in groups configured not to collide with that group are ignored. This can separate a camera or weapon ray policy from character collision while the boundary remains physical. Use `RaycastParams.ExcludeInstances` for specific excluded subtrees when that is simpler, and keep the weapon's playable-bounds check explicit. [Raycasting](https://create.roblox.com/docs/workspace/raycasting) · [RaycastParams](https://create.roblox.com/docs/reference/engine/datatypes/RaycastParams)

```lua
-- Server startup example: players pass through one another.
workspace:RegisterCollisionGroup("Characters")
workspace:CollisionGroupSetCollidable("Characters", "Characters", false)
```

Do not use collision groups as an authorization system. A collision says what physics resolves, not whether a hit, pickup, or reward is legitimate. See [[Replication and Network Ownership]] and [[Secure Client-Server Actions]].

**Back:** [[Roblox Engine and Luau Index]]
