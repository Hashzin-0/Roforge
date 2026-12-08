# Rendering container selection

Choose the container by the spatial contract, not by appearance.

| Container | Where it renders | Camera behavior | Best use | Important limits |
|---|---|---|---|---|
| ScreenGui | Player's screen | Follows screen | HUD, menus, modal details | Not physically embedded in world |
| SurfaceGui | Face of a BasePart | Fixed to part face | Terminals, cockpit panels, world maps | Interactive setup has PlayerGui/Adornee and CanQuery requirements |
| BillboardGui | 3D position | Always faces camera | Nameplates, markers, contextual labels | Size scale components represent studs; input requires PlayerGui setup |
| ViewportFrame | Inside a 2D GuiObject | Uses its own Camera | Rotating item/character/pet preview | Not a world-space screen; rendering has feature limitations |
| Physical 3D geometry | Workspace | Depends on scene/camera | Buttons, levers, knobs | Requires 3D hit testing and interaction logic |

## Decision tree
1. UI attached to a world object: SurfaceGui for a fixed face, physical geometry for tactile controls.
2. UI floating at a world position and always facing camera: BillboardGui.
3. Inspect a 3D object inside inventory/shop: ViewportFrame.
4. Complex modal opened from a world interaction: ScreenGui, optionally paired with the world terminal.
5. Interaction requires depth/collision/moving controls: Parts/Attachments with raycast or ProximityPrompt.

## Hybrid patterns
- Diegetic terminal: physical casing + SurfaceGui + ProximityPrompt + ScreenGui detail modal.
- Holographic panel: anchored geometry + BillboardGui or SurfaceGui + restrained particles/Beam/Highlight.
- Floating objective marker: Attachment + BillboardGui + distance/visibility rules.
- 3D inventory viewer: ScreenGui card + ViewportFrame + isolated WorldModel + Camera.

## Do not confuse
- ViewportFrame does not place its model in Workspace.
- BillboardGui is not a SurfaceGui manually rotated toward camera.
- SurfaceGui is not automatically interactive merely because it is parented to a Workspace Part.
- Physical Parts with ClickDetectors/ProximityPrompts are not interchangeable with GuiButtons.

## Official references
- [Roblox UI overview](https://create.roblox.com/docs/ui)
- [In-experience UI containers](https://create.roblox.com/docs/ui/in-experience-containers)
- [SurfaceGui API](https://create.roblox.com/docs/reference/engine/classes/SurfaceGui)
- [BillboardGui API](https://create.roblox.com/docs/reference/engine/classes/BillboardGui)
- [ViewportFrame API](https://create.roblox.com/docs/reference/engine/classes/ViewportFrame)
