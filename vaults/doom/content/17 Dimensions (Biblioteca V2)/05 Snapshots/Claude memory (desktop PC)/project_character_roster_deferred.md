---
name: project-animal-roster-status
description: "The multi-animal playable roster (previously deferred) was fully built this session -- 20 animals live, data-driven via AnimalRegistry.Category, with a proven AI-mesh-generation-and-rig pipeline and known operational quirks worth knowing before touching it again."
metadata: 
  node_type: memory
  type: project
  originSessionId: f4cec519-754e-4a13-b401-fc0c5fab7456
  modified: 2026-08-19T06:04:36.324Z
---

Superseded the old "deferred" plan -- the roster was actually built. `ReplicatedStorage/Shared/Animals/AnimalRegistry.luau` now lists 20 animals (Chicken, Cow, Dog, Cat, Pig, Bunny, Duck, Platypus, Fox, Sheep, Horse, Frog, Owl, Penguin, Deer, Raccoon, Squirrel, Goat, Llama, Panda), each with a `Category` field (Chickens/Cows/Dogs/Cats/Pigs/Bunnies/Birds/Farm/Wild) plus a top-level `CategoryOrder` list -- fully data-driven, adding a new animal needs only a new registry entry with a `Category` string, no UI changes.

**Rig pipeline that worked** (see chat history for full blow-by-blow, this is the distilled version): `generate_mesh` with `segmentation="explicit"`, a SIMPLE/plain prompt (elaborate technical-sounding prompts full of anatomical constraints produced worse, more malformed results than short plain-language ones), `partNames` = `body, head, front left leg, front right leg, back left leg, back right leg` for quadrupeds or `body, head, left wing, right wing, left foot, right foot` for birds. Assembly: compute each part's offset via `bodyCFrame:VectorToObjectSpace(part.Position - bodyCFrame.Position)`, Motor6D per part with `Part0 = HumanoidRootPart` (flat rig, never chained), verify facing via `screen_capture` and apply `CFrame.Angles(0, math.pi, 0) * CFrame.new(offset)` if backwards (very common). Collision convention: `HumanoidRootPart.CanCollide = false`, every visual MeshPart `CanCollide = true, Massless = false`.

**Two systemic bugs found and fixed after the initial per-animal pass, both worth knowing before adding animal #21:**
1. Every rig had gotten the exact same `HipHeight = 0.79` copied from Chicken regardless of actual leg length -- some animals floated visibly above the ground. Fix: `HipHeight = -lowestVisualPartBottomY - root.Size.Y/2`, computed per-rig from real geometry (validated against Chicken's own tuned 0.79, predicted 0.787 -- matched). `HumanoidRootPart.Size` also needs to scale with the animal's own visual scale, not stay fixed at (2,2,1), or small animals get a nonsensically oversized invisible root relative to their body.
2. `ChickenAnimationController`'s procedural jump/fall/walk motion used fixed absolute-stud distances (foot lift, wing hinge offset, etc.) tuned only for Chicken's own proportions -- looked like legs detaching on very differently-sized animals (Panda's stubby legs especially). Fixed by adding a per-character `motionScale` (character's own `Body.Size.Magnitude` / Chicken's `Body.Size.Magnitude`), multiplied into every LINEAR distance in the step functions (not into angles -- rotating by the same angle already looks right regardless of size).

**Operational quirks specific to this project's MCP/Studio setup (still true, re-confirmed this session):**
- Granting a player ownership/animals/coins via a `Server`-datamodel `execute_luau` script does NOT reliably reach the same live service instances the actual running game (`AnimalOwnershipRelay`, `MorphService`, etc.) use -- almost certainly Parallel Luau/Actor isolation between the tool's injected script and the real server script tree. Proven fix: don't try to write service state directly: re-register the actual `OnServerInvoke`/`OnServerEvent` handlers on the real Remote instances themselves (that DOES reach the live client, confirmed by overriding `GetOwnedAnimals` and seeing it reflected client-side) with self-consistent module copies, or drive it entirely through calling `ChickenCharacterService.SetCurrentAnimalId` + `RespawnAsCurrentAnimal` directly (proven to work since it mutates a real Instance property, not Lua-only state). This needs re-doing after every fresh Play session.
- See [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_script_sync_conflict_dialog|project-script-sync-conflict-dialog]] for a separate, unrelated Studio sync gotcha hit while building the sprint system afterward.

See also [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_mcp_flakiness|project-mcp-flakiness]] and [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_roadmap|project-roadmap]].
