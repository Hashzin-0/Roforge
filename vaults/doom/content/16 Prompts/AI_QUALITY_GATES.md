---
tags: [prompts, qa, quality-gates, anti-slop, deepwork]
updated: 2026-12-09
---

# AI Quality Gates (Binary PASS / FAIL Checklist)

An AI agent may ONLY declare a task finished when every applicable gate below is **PASS** with concrete proof (printed output, audit log, or screenshot).

## Gate 1 — 3D Models & Blender → Roblox
- [ ] Locked style matches project Visual Style Bible (`universal-3d-art-styles`).
- [ ] `<= 20,000` triangles per `MeshPart` (`<= 4,000` for rigid UGC accessories; `<= 60,000 verts / 20,000 tris` for `EditableMesh`).
- [ ] Zero N-gons, watertight geometry, outward normals (`Shift+N`), `Ctrl+A -> All Transforms` applied.
- [ ] Skinned meshes: max **4 bone influences per vertex** (`Limit Total = 4` + `Normalize All`), root bone at `(0,0,0)` with zero weights, FBX `Add Leaf Bones = OFF`, `FBX Unit Scale`.
- [ ] Single clean UV layer on export; OpenGL `+Y` NormalMap; `AlphaMode.Transparency` uses `MeshPart.Transparency = 0` for hard cutouts.
- [ ] `CollisionFidelity` = `Box`/`Hull` (no `PreciseConvexDecomposition` on clutter); `CastShadow = false` on tiny clutter (`< 4 studs`).

## Gate 2 — Audio & Spatial DSP
- [ ] Upload specs valid: `.ogg`/`.mp3`/`.wav`/`.flac`, `<= 20 MB`, `<= 7 min`, `<= 48 kHz`, **Mono** for 3D `AudioEmitter` SFX.
- [ ] Modern Audio API nodes explicitly connected via `Wire` (no silent unwired nodes); Master bus protected by `AudioLimiter`.
- [ ] Environmental reverb uses wired `AudioReverb` (NOT legacy `SoundService.AmbientReverb`, which ignores Audio API graphs).
- [ ] High-frequency combat/footstep SFX use pooled voices (`AudioPoolManager`) + pitch jitter (`±5%–8%`) — zero per-shot `Instance.new` / `:Destroy()`.
- [ ] `AudioAnalyzer` reads run strictly on the Client.

## Gate 3 — VFX & Combat Readability
- [ ] 3–5 strong deliberate layers (flash, core shape, secondary specks/trails, light pop, synced SFX) — never 20 muddy emitters.
- [ ] Zero default placeholder particle textures; intentional `LightInfluence` and `ZOffset`.
- [ ] Stress-tested 5× overlapping casts: silhouette/target remains readable and zero orphan instances remain after cleanup.

## Gate 4 — UI & Mobile Ergonomics
- [ ] Tested at phone viewport aspect ratio (readable text, touch targets >= 44×44 px equivalent, zero clipped buttons).
- [ ] Uses `Scale` + `UIAspectRatioConstraint` / `UISizeConstraint` (no hardcoded offset-only layouts).
- [ ] Dynamic input prompts read from `InputAction.PreferredBinding` when IAS is enabled.

## Gate 5 — Luau, DataStore & Anti-Exploit
- [ ] `--!strict` typing enabled; hot math/buffer loops use `--!native` + `buffer` where profiled.
- [ ] Parallel Luau (`Actor`) never mutates DataModel during `task.desynchronize()`.
- [ ] DataStore uses `UpdateAsync` + `pcall` + exponential backoff with random jitter + static `"User_" .. UserId` keys + `BindToClose` flush.
- [ ] Server owns all currency, damage, cooldowns, purchases, and inventory mutations; every Remote validates `typeof`, `NaN`/`Inf`, range, cooldown, and ownership.
