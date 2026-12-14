---
tags: [roblox, game-systems, tower-defense, projectile, trajectory, aiming]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Workspace
  - https://create.roblox.com/docs/reference/engine/datatypes/Vector3
  - https://create.roblox.com/docs/reference/engine/classes/WorldRoot
  - https://create.roblox.com/docs/reference/engine/datatypes/RaycastResult
  - https://create.roblox.com/docs/performance-optimization/microprofiler/task-scheduler
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# Tower Defense Projectile Arc and Aiming Recipes

Use a ballistic arc when travel time, blockers, or splash location should affect tower play. Roblox exposes `Workspace.Gravity`, vector math, and world casts; it does not provide a built-in helper that aims a projectile at a target. The equations and code below are derived constant-acceleration math using those Roblox APIs. A drawn arc can still be cosmetic if the game resolves the hit instantly; decide that first in [[Server-Owned Projectile Simulation and Client Presentation]].

## Choose what the arc means

| Rule | Server behavior | Gameplay consequence |
|---|---|---|
| Cosmetic arc over instant attack | Select and resolve the target at launch; play an arc that ends at the server result | Travel art does not give the enemy time to escape. Good for quick visual flavor. |
| Fixed ballistic launch | Calculate velocity toward one launch-time aim point; sweep the path; resolve its first eligible collision | Enemies can move before impact. The shot may miss or hit a blocker. Use when travel time is a real counterplay window. |
| Recomputed intercept | Use the server's known target motion to aim at a predicted future point for the selected flight time | Can make a lob feel accurate against authored paths. This is still an estimate; retest when path timing or target movement changes. |
| Guided projectile | Server adjusts direction toward the current eligible target under authored steering limits | Creates a homing attack, not a fixed ballistic arc. Define turn/retarget policy and keep collision server-owned. |

Don't mix rules accidentally. A fixed shot can be visually arcing but behave like a hitscan if the server applies damage at launch. A homing visual cannot steer client-authoritative damage.

## Solve a constant-gravity launch for chosen flight time

For constant acceleration, position after time `T` is:

```text
P(T) = P0 + V0*T + 0.5*A*T^2
V0 = (TargetAtImpact - P0 - 0.5*A*T^2) / T
```

Choose a positive, bounded flight time from game feel and target motion, then derive the launch velocity from actual server muzzle position and the selected aim point. Roblox measures `Workspace.Gravity` in studs per second squared; its current documented default is 196.2. Read the configured value at runtime instead of copying the default into projectile code. For normal Roblox gravity, `A = Vector3.new(0, -Workspace.Gravity, 0)`. The default is reference information, not a recommended Block Lobber setting. [Workspace.Gravity](https://create.roblox.com/docs/reference/engine/classes/Workspace) · [Vector3](https://create.roblox.com/docs/reference/engine/datatypes/Vector3)

```lua
local Workspace = game:GetService("Workspace")

local function launchVelocityForTime(origin: Vector3, aimPoint: Vector3, flightTime: number): Vector3?
	if not math.isfinite(flightTime) or flightTime <= 0 then
		return nil
	end
	local acceleration = Vector3.new(0, -Workspace.Gravity, 0)
	return (aimPoint - origin - 0.5 * acceleration * flightTime * flightTime) / flightTime
end
```

This helper returns a candidate velocity, not a valid shot guarantee. The caller must bound configuration values, reject a velocity above the server's authored maximum, validate the launch point and target, and sweep for earlier collisions. For zero or near-zero gravity, use a straight travel rule or a separately chosen arc instead of relying on a large launch component to manufacture height.

For a same-height target, a chosen `T` yields horizontal speed `range/T` and initial vertical speed `g*T/2`; its apex is `g*T^2/8` above launch. This provides a simple way to tune visual clearance: select the intended flight time/apex from the map and art, derive velocity, then measure actual impacts. For targets at different heights, use the vector equation above. If the design instead fixes launch speed or a max arc, search only a bounded set of authored times and choose a feasible solution deterministically; handle no-solution and blocked-path cases explicitly.

For a moving enemy, a simple constant-velocity intercept point is `serverPosition + serverVelocity*T`. For the toy room's waypoint enemies, route progress and the server path schedule are better inputs than a client-provided position or unverified physics velocity. The lead formula assumes unchanged velocity for all `T`; if an enemy turns, slows, stops, or changes waypoint, it can be wrong. Choose launch-lock miss, server-guided steering, retarget, or miss-on-ineligibility as a design policy. Do not silently switch between them. [Client-server security](https://create.roblox.com/docs/scripting/security/client-server-boundary) · [[Enemy AI and Pathfinding]] · [[Wave Scheduling and Spawning]]

## Sweep the curved path on the server

For each bounded update interval, compute exact start/end positions under the selected constant acceleration and sweep the projectile shape between them. With a round projectile, `Workspace:Spherecast(start, radius, end - start, params)` returns the first surface collision along the segment. `RaycastResult.Distance` is travel from cast origin to collision; `Position` is the world point of contact, usually on the surface. Choose whether splash centers on that contact point, the projectile center at impact, the locked target's aim point, or another named location. Do not assume these centers are interchangeable. [WorldRoot](https://create.roblox.com/docs/reference/engine/classes/WorldRoot) · [RaycastResult](https://create.roblox.com/docs/reference/engine/datatypes/RaycastResult)

A constant-gravity trajectory curves between cast endpoints. A straight spherecast follows a chord, so long time steps can clip the inside of an arc and miss a thin obstacle near the curve. For constant acceleration, the maximum distance from the parabolic segment to its straight chord over interval `dt` is `|A| * dt^2 / 8`. This is a derived geometry bound: choose an authored tolerable deviation, then make `dt` small enough or subdivide that path so the cast error fits the collision design. Smaller steps cost more queries, so profile under a full wave. The scheduler and Creator Hub performance docs warn against unnecessary high-frequency work. [Task scheduler](https://create.roblox.com/docs/performance-optimization/microprofiler/task-scheduler)

```lua
local acceleration = Vector3.new(0, -Workspace.Gravity, 0)

local function advanceProjectile(position: Vector3, velocity: Vector3, dt: number, radius: number, params: RaycastParams)
	local nextPosition = position + velocity * dt + 0.5 * acceleration * dt * dt
	local delta = nextPosition - position
	local result = nil
	if delta.Magnitude > 0 then
		result = Workspace:Spherecast(position, radius, delta, params)
	end
	local nextVelocity = velocity + acceleration * dt
	return result, nextPosition, nextVelocity
end
```

Call this on the server for gameplay. If a result is returned, resolve its first collision under the attack policy before storing the next state. Handle initial overlap separately because `Spherecast()` does not detect parts already intersecting its starting sphere. Apply explicit `RaycastParams` filters so the muzzle, source tower, and irrelevant effects do not block a shot; keep walls and target hitboxes included as the design requires. Use the same server path data for client cosmetics, but never accept client collision results as impact authority. [WorldRoot](https://create.roblox.com/docs/reference/engine/classes/WorldRoot) · [[Server-Owned Projectile Simulation and Client Presentation]]

## Keep the target policy explicit

For the Block Lobber, choose one of these before tuning its existing untested 20-stud range seed:

1. **Lock at launch:** derive velocity toward the selected enemy's launch-time aim point. If it leaves range or dies, the projectile can miss, continue to the old point, or cancel; choose one rule.
2. **Predict an authored path:** solve toward the server-estimated future waypoint position for the chosen `T`. Revalidate the enemy and collision at impact. If the path estimate becomes stale, follow the written miss/retarget policy.
3. **Guide while flying:** recompute a server steering direction toward the valid target each update. Define maximum turn or acceleration, target reacquisition cadence, and what happens when no target is eligible. This can make all shots hit, so include the counterplay and splash implications in the balance test.
4. **Cosmetic flight:** let the server choose the target and impact result at its attack deadline, then draw an arc to that result. This is the simplest option when the arc should not change tower DPS or give enemies an escape window.

On impact, check the server attack ID, target alive/leaked state, and hit budget; then apply [[Tower Defense Attack Effects and Status Rules]]. Use [[Workflow - Build and Verify a Server-Owned Projectile]] for ownership, collision, replication, profiling, and cleanup. `Workspace.Gravity` is a global world property: changing it affects falling parts too, so use a custom kinematic acceleration for one projectile rather than changing world gravity to tune a single tower.

The current TD range, damage, cadence, splash, arc, and target-following choices are not measured. Record each in [[Roblox Target Decision Register Template]] and use the unrun TD-PROJ/TD-ARC cases in [[Toy Room TD Test Matrix]] before making a balance claim.

**Back:** [[Game Systems Index]]
