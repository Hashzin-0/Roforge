---
tags: [roblox, animation, markers, vfx, sound]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/animation/events
  - https://create.roblox.com/docs/reference/engine/classes/AnimationTrack
  - https://create.roblox.com/docs/animation/using
---
# Animation Events for VFX and Sound

Animation event markers align code-driven sounds and visual effects to a chosen timeline frame. Create named markers in Animation Editor, then connect a listener to `AnimationTrack:GetMarkerReachedSignal(name)`. A marker can carry a string parameter. [Animation events](https://create.roblox.com/docs/animation/events)

## Useful marker names

| Marker | Use |
| --- | --- |
| `Footstep` | Play a footstep sound; optional parameter can name left or right. |
| `Impact` | Show a hit flash, particles, or a sound cue. |
| `Release` | Emit a projectile or trigger a cosmetic spell release. |
| `Open` / `Close` | Align a prop sound or effect with a door, chest, or weapon part. |
| `Recover` | End a temporary visual window or transition to idle. |
| `Muzzle` | Trigger a local cosmetic muzzle flash and shot sound on the weapon animation frame. |
| `MagOut` / `MagIn` | Trigger magazine prop/sound cues during reload. Server ammo and reload completion still follow the weapon state machine, not these cosmetic markers. |
| `Bolt` | Trigger a cosmetic bolt/slide motion cue where the rig needs it. |

## Listen in a LocalScript

```lua
track:GetMarkerReachedSignal("Impact"):Connect(function(parameter)
	-- Play local cosmetic feedback; do not award damage from this callback.
	playImpactEffect(parameter)
end)
```

The event signal is useful for timing, but a client marker is not proof that a hit should deal damage. Use server-authoritative hit checks or a validated action state for gameplay. See [[Secure Client-Server Actions]], [[Hit Slash and Melee Impact Recipes]], and [[Sound and Music Index]].

For FPS weapons, marker names such as `Muzzle`, `MagOut`, `MagIn`, and `Bolt` are an asset convention, not reserved engine names. Connect them to local presentation only. The server accepts a shot, consumes ammo, and completes reload based on validated weapon state; if a track is interrupted by death, unequip, or a weapon swap, stop/disconnect cosmetic listeners and let the server decide whether the action was cancelled. See [[FPS Recoil Spread and Shot Contracts]] and [[Workflow - Build and Verify FPS Camera and Weapon Feel]].

## Keep timing stable

1. Put the marker on the exact contact or foot-plant frame.
2. Name markers consistently across the animation set.
3. Listen only for markers required by the current gameplay state.
4. Test playback at normal speed, with animation blending and interruption.
5. Verify that sounds and VFX still make sense if a track is stopped before its final marker.

The event signal works for markers in an AnimationTrack; it does not automatically sequence arbitrary game state. Keep state changes in the system that owns that gameplay behavior. [Animation events](https://create.roblox.com/docs/animation/events) · [Using animations](https://create.roblox.com/docs/animation/using)

For the FPS port's proposed weapon/reload marker sounds, grounded footfall markers, and server-confirmed hit/impact audio, see [[FPS Port Weapon, Footstep, and Impact Audio]]. All target cue choices remain untested.

**Back:** [[Animation Index]]
