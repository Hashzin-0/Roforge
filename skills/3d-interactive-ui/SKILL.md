---
name: 3d-interactive-ui
version: 1.0.0
description: Design, build and validate immersive interactive Roblox interfaces that live in 3D space or display 3D models, including diegetic terminals, holographic panels, SurfaceGui and BillboardGui controls, ViewportFrame previews, animated showcases and spatial menus. Use when a player interacts with a world-mounted screen, floating UI, 3D inventory/model viewer, hologram, character/item showcase or spatial interface.
license: MIT
compatibility:
  - Roblox Studio
  - Luau
  - Roforge UI document schema 1.0 (partial preview support)
tags:
  - roblox
  - ui
  - 3d
  - interactive
  - diegetic-ui
  - surfacegui
  - billboardgui
  - viewportframe
  - hologram
entrypoint: SKILL.md
references:
  - references/container-selection.md
  - references/spatial-composition.md
  - references/interaction-and-input.md
  - references/viewportframe-workflows.md
  - references/animation-performance.md
  - references/security-and-networking.md
  - references/reference-library.md
  - examples/README.md
  - checklist.md
  - SOURCES.md
  - evals/README.md
---

# 3D Interactive UI — Roblox Skill

## Purpose

Create interfaces that feel physically integrated into the Roblox experience or present real 3D content as part of a 2D interface. The deliverable is a working, editable Roblox instance hierarchy with deliberate spatial composition, input behavior, state transitions, responsive handling and documented client/server boundaries.

This skill covers two distinct families:

1. **Spatial / diegetic UI:** a screen, control panel, hologram, floating label, world terminal, cockpit display, map table or interaction surface placed in the 3D world.
2. **3D content inside UI:** item previews, rotating characters, pet showcases, equipment inspection, summon/reveal stages and model viewers built with \`ViewportFrame\`.

Do not confuse a 3D model displayed inside a \`ViewportFrame\` with a UI object physically placed in the world. They have different rendering, input, camera and performance constraints.

## Activation

Activate for requests involving:
- 3D UI, spatial UI, diegetic UI, holographic interface, floating 3D menu or world-space panel;
- interactive screens, terminals, control consoles, cockpit dashboards, map tables, kiosks or panels attached to Parts;
- BillboardGui labels, markers, contextual prompts or floating buttons;
- SurfaceGui buttons, screens, switches or controls;
- ViewportFrame inventory, pet/item/character viewer, 3D preview, rotation, zoom, reveal or showcase;
- animated 3D cards, inspect/preview scenes, selection pedestals or hologram projections.

Do not activate merely because a conventional ScreenGui contains a decorative 3D-looking illustration. For ordinary flat anime panels, use [Anime Panels](../anime-panels/SKILL.md). When a project needs both, combine them: Anime Panels governs graphic language; this skill governs spatial rendering, 3D content and input architecture.

## Non-negotiable principles

1. **Choose the correct rendering container first.** Decide between ScreenGui, SurfaceGui, BillboardGui, ViewportFrame and physical 3D geometry based on where the content exists and how it should behave.
2. **Specify the interaction path.** Every visible control needs an input route, an owner (client/server), feedback and a failure state.
3. **Separate presentation from authority.** Client-side UI can preview and request actions; the server validates distance, permissions, ownership, cooldowns, costs and rewards.
4. **Treat world-space scale as physical design.** Check viewing distance, angle, occlusion, readability, interaction reach and safe approach direction in the actual 3D scene.
5. **Use a real 3D scene for 3D content.** A ViewportFrame needs an explicit camera and curated model scene; do not fake it with a static image when rotation or animation is required.
6. **Keep controls accessible.** Mouse, touch, gamepad and keyboard behavior must be intentional. Never rely only on hover.
7. **Bound animation and rendering work.** Avoid per-frame loops for static panels, uncontrolled cloned models, excessive transparent layers and unbounded connections.
8. **Make lifecycle cleanup explicit.** Disconnect events, stop tracks, restore camera/input state, destroy temporary models and release references when panels close or targets disappear.
9. **Preserve existing project architecture.** Inspect current modules, remotes, state/data flow, conventions and local rules before implementation.
10. **Verify in Roblox Studio and a client session.** A browser preview or generated Luau is not proof of engine behavior.

## Required workflow

1. Classify purpose, primary action, rendering location, devices, input modes, player distance, multiplayer visibility, authority and UI states.
2. Select the correct container using [container-selection.md](references/container-selection.md). Mixed designs may combine physical Parts, SurfaceGui, BillboardGui, ViewportFrame and ScreenGui.
3. Define panel plane, physical frame, scale in studs, orientation, camera-facing behavior, viewing cone, interaction distance, lighting response, occlusion and content hierarchy. See [spatial-composition.md](references/spatial-composition.md).
4. Build the instance hierarchy and input route. For interactive SurfaceGui/BillboardGui, follow PlayerGui/Adornee requirements and BasePart query/input settings. See [interaction-and-input.md](references/interaction-and-input.md).
5. For ViewportFrame, create an isolated WorldModel where appropriate, clone only the necessary model, set CurrentCamera, frame the model, configure lighting and provide bounded rotation/zoom/animation. See [viewportframe-workflows.md](references/viewportframe-workflows.md).
6. Use motion to communicate state, not as continuous decoration. Prefer TweenService for finite transitions and one managed update loop only when continuous motion is essential. See [animation-performance.md](references/animation-performance.md).
7. Keep game-critical actions server-authoritative. Validate target, distance, permissions, ownership, cooldown, cost and request bounds. See [security-and-networking.md](references/security-and-networking.md).
8. Run the checklist and evaluation cases. Test desktop and mobile; include gamepad and multiplayer when supported.

## Roforge-specific implementation notes

- Use the existing versioned UI document and registry; do not introduce a parallel document schema.
- The current Roforge registry, schema and browser preview are partial. Check exact class/property support before representing a feature as editor-supported.
- A ViewportFrame's 3D content is not equivalent to ordinary nested GuiObjects; the preview renderer may not emulate it.
- Do not claim the editor preview reproduces Roblox world-space depth, occlusion, lighting, physics, camera behavior, input hit-testing or engine rendering.
- Exported Luau must be reviewed and tested in Roblox Studio. Never execute untrusted uploaded scripts as part of design or validation.

## Progressive disclosure

- [Container selection](references/container-selection.md)
- [Spatial composition](references/spatial-composition.md)
- [Interaction and lifecycle](references/interaction-and-input.md)
- [ViewportFrame workflow](references/viewportframe-workflows.md)
- [Animation and performance](references/animation-performance.md)
- [Security and networking](references/security-and-networking.md)
- [Inspirations and official docs](references/reference-library.md)
- [Examples](examples/README.md)
- [QA checklist](checklist.md)
- [Sources and credits](SOURCES.md)
- [Evaluation suite](evals/README.md)

## Acceptance criteria

- [ ] Rendering container matches intended spatial behavior.
- [ ] Hierarchy and script placement are documented.
- [ ] Every control has a tested input route and visible state feedback.
- [ ] Server-authoritative actions are validated on the server.
- [ ] Scale, readability, camera angle, occlusion and interaction range are tested in 3D.
- [ ] 3D previews have correct camera framing and cleanup.
- [ ] Animations and event connections have explicit lifecycles.
- [ ] Performance and device behavior are checked.
- [ ] Limitations and unverified behavior are reported honestly.
