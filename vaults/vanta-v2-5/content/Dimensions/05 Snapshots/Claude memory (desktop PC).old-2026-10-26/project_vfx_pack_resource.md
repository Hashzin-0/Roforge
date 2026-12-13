---
name: project_vfx_pack_resource
description: "The user's pre-made VFX asset pack (particle effects: sparkles, fire, smoke, explosion, portal/vortex, water splash, etc.) lives at Workspace['VFX Pack'] in the CHICKEN-OBBY place (a full search of the Dimensions place on 2026-09-25 found no such pack) -- but it's all ParticleEmitter-based, which Roblox ViewportFrames cannot render at all, so it can only be used as real 3D world-space effects, never embedded in a 2D UI panel."
metadata: 
  node_type: memory
  type: reference
  originSessionId: f4cec519-754e-4a13-b401-fc0c5fab7456
  modified: 2026-09-26T00:32:26.279Z
---

User has a pre-made VFX asset pack sitting in `Workspace["VFX Pack"]` (a Folder created this session by moving ~120 loose top-level Workspace items -- individual effect Parts like `Water-01`, `pentagon`, `smoke flipbook`, `lightning ring`, etc., plus a few grouping Models: `Particle Storage`, `Big`, `Anime`, `Heads`, `Beams`, `Auras`). Each effect Part typically holds an `Attachment` (often named `Main`) containing a `ParticleEmitter` -- e.g. `Water-01.Main.Water1`, texture `rbxassetid://16664715772`, a 4x4 flipbook grid.

**Critical limitation learned the hard way:** Roblox `ViewportFrame`s do **not** render `ParticleEmitter`s at all -- confirmed both empirically (cloned `Water-01` into a ViewportFrame+WorldModel, forced `Enabled=true` + `:Emit()`, screenshotted, saw nothing) and via web search (a still-open Roblox engine feature request as of August 2026, devforum thread "Add support for particle emitters in ViewportFrames"). This means **none of this VFX pack's effects can be embedded in a 2D UI panel** (stamina bars, inventory previews, etc.) using the ViewportFrame technique that works fine for static meshes elsewhere in this project (see `project_animal_roster_status`'s AnimalCollectionView/VendingMachineView orbiting-viewport pattern -- that pattern only works because it shows plain MeshParts, not particles).

**What does work:**
- Attaching an effect directly in real 3D world space (on the character, a pickup, a portal, etc.) -- full fidelity, exactly as designed.
- Extracting just the emitter's own `Texture` asset id and hand-building a 2D flipbook sprite animation (manually stepping `ImageRectOffset` across the texture's grid) in an `ImageLabel` -- reuses the real art, but loses the actual multi-particle simulation/burst look. This was tried for the stamina bar's "regen surge" and then explicitly removed at the user's request (they didn't want an approximation, they wanted the real effect or nothing) -- see chat history around 2026-08-19 for the full back-and-forth if revisiting.

**How to apply:** before proposing any of this pack's effects for a UI element, tell the user up front that only a real-3D-world placement gets the actual particle system; a 2D UI panel can at best get a flat animated sprite of the same texture. Don't default to building the flipbook-sprite workaround without asking first -- confirm it's wanted, since the user rejected it as a stand-in once already.
