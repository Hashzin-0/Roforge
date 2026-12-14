# VFX master prompt (the user's, 2026-10-20)

Use for **every** VFX. Also saved as the Claude skill `roblox-vfx-master` (with the VFX Forge API cheat sheet). Always build with **VFX Forge** (Studio plugin) and play effects through `ReplicatedStorage.EmitModule`. Hub: [[VFX Systems|VFX]].


Create a high-end Roblox VFX for whatever ability, attack, transformation, weapon, movement, impact, aura, or environmental effect the user describes.
Do NOT make it look like cheap Roblox particles. Make it feel: **Powerful • Smooth • Clean • Modern • Game-Ready • Optimized**.

Use the best combination of: ParticleEmitters, Beams, Trails, Attachments, MeshParts, TweenService, Lighting, ColorCorrection, camera effects, decals/textures, sound, environmental reaction.

Build the effect in stages: **Anticipation → Buildup → Impact → Follow-through → Clean Fade**. Every part synchronizes with the animation and gameplay (use the clip's KeyframeMarkers).

Avoid: giant random particle clouds, too much glow, excessive bloom, effects blocking the player's screen, floating VFX that do not follow the character, unnecessary camera shake, laggy particle counts, generic effects copied from every Roblox game.

Add small details that make it feel expensive, only where they fit: dust, sparks, distortion, trails, ground reaction, impact rings, debris, subtle lighting, sound layering, secondary particles.

Test: idle, moving, attacking, jumping, different camera angles, PC, mobile, console (check small screens, many effects at once). Keep it optimized for real gameplay. If the first version looks generic, improve it again. If something clips, floats, lags, looks delayed, or doesn't match the animation, fix it.
Goal: someone seeing it for the first time thinks "How the hell is this Roblox?"

**Workflow: Build → Test → Fix → Polish → Optimize → Test Again.** Spend time improving the VFX, not explaining what you're about to do (no progress narration; one FIXED • IMPROVED • TESTED • FOUND • NEXT report at the end).

