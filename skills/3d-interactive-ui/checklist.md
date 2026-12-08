# 3D Interactive UI — QA checklist

## Architecture
- [ ] Container selected by spatial behavior, not appearance.
- [ ] Hierarchy and script placement documented.
- [ ] Existing project conventions, remotes and data services reused.
- [ ] Client/server ownership documented.

## Spatial behavior
- [ ] Panel scale tested in studs and at expected distances.
- [ ] Front face, orientation, pivot and approach direction are correct.
- [ ] Oblique camera angles and occlusion tested.
- [ ] MaxDistance, AlwaysOnTop, LightInfluence, Brightness and offsets intentional.
- [ ] Text and controls remain readable.

## Interaction
- [ ] SurfaceGui interactive input uses documented PlayerGui/Adornee setup.
- [ ] SurfaceGui target BasePart CanQuery is enabled.
- [ ] BillboardGui and GuiButton Active are enabled when required.
- [ ] Touch and gamepad paths implemented where supported.
- [ ] No action relies exclusively on hover.
- [ ] Pending, disabled, success and error states exist.
- [ ] Server validates distance, ownership, permissions, cooldown and value.

## ViewportFrame
- [ ] CurrentCamera assigned.
- [ ] WorldModel and preview clone scoped to the viewer.
- [ ] Camera frames model bounds, accessories and proportions.
- [ ] Materials and lighting limitations tested.
- [ ] Rotation/zoom bounded and controllable.
- [ ] Model, camera, tracks and connections cleaned up.

## Performance and lifecycle
- [ ] No per-element RenderStepped connections.
- [ ] Static content is event-driven.
- [ ] Hidden/out-of-range effects paused.
- [ ] Temporary instances destroyed.
- [ ] Camera and input state restored.
- [ ] Multiplayer and device tests completed or explicitly marked pending.

## Delivery
- [ ] Inspiration sources and licenses documented.
- [ ] No third-party artwork/code copied without permission.
- [ ] Generated Luau reviewed and Studio-tested.
- [ ] Preview limitations and unverified behaviors disclosed.
