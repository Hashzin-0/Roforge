# Spatial composition and visual language

## Establish the physical contract
Define panel dimensions in studs and aspect ratio; mounting surface, pivot and front-face direction; player approach vector and viewing distance; viewing cone; camera movement and occlusion; fixed-face vs camera-facing vs Attachment-following behavior; and whether state is shared or player-specific.

- SurfaceGui composition: the display plane is fixed to the selected BasePart face. Design its physical front and intended approach direction.
- BillboardGui composition: the UI remains anchored to its world target but turns toward the viewer's camera. Design its scale, offsets and screen-space readability for changing viewing angles.
- Camera framing is a separate presentation decision. If the player should be moved into a fixed/cinematic view, specify the camera controller independently from the GUI type.
- Character facing or movement restrictions are also separate decisions; do not infer them from the GUI container.

Greybox with a simple Part first. Confirm angle, reach and readable scale before textures, bevels, glows or particles.

## Visual hierarchy
1. Primary action or critical status.
2. Main title / current context.
3. Current value or selected item.
4. Secondary options.
5. Decorative telemetry, grid, particles and glow.

Never let glow, scanlines or particles obscure text.

## Visual families
- **Diegetic industrial console:** physical housing, bevels, vents, emissive indicators and SurfaceGui aligned to screen plane.
- **Anime hologram:** floating plates, angular frame, accent shards, high-contrast title; choose SurfaceGui for a fixed plane or BillboardGui for a camera-facing holographic plate.
- **Sci-fi cockpit:** fixed SurfaceGui, physical knobs, ScreenGui overlay for deep settings; optionally add an independent scripted camera mode.
- **Fantasy rune interface:** world-mounted altar, rune plate or floating glyph ring; text/buttons remain clear.
- **Floating companion info:** Attachment + BillboardGui for name, level, health or contextual action.

## Camera and readability
Test minimum/maximum distances and oblique angles. Consider MaxDistance, AlwaysOnTop, LightInfluence, Brightness and offsets intentionally. AlwaysOnTop controls occlusion, not orientation. Avoid AlwaysOnTop when world occlusion is part of the design. Keep UI away from aim/reticle and inside likely field of view.

## Composition checklist
One focal point, consistent spacing, safe margins, adequate touch targets, no decorative overlap with hitboxes, stable text baselines, and explicit empty/loading/error states.
