---
tags: [prompts, vfx, particles, combat, shaders, deepwork]
updated: 2026-12-09
---

# Prompt Pack: VFX, Flipbooks & Combat Readability (P50–P54)

Aligned with `02 VFX/VFX Engine Guide (2026).md`, `02 VFX/Anime Combat VFX Guide (2026).md`, `15 Local Libraries/VFXMith Library/`, and `16 Prompts/AI_QUALITY_GATES.md`.

---

### P50 · Build a 3–5 Layer Combat Impact / Slash VFX
```
GOAL     Build ONE readable, punchy combat VFX (slash, punch, projectile hit, parry) using 3-5 deliberate layers.
INPUTS   Ability & element: [ABILITY]
         Palette (primary / accent / dark core hex): [PALETTE]
         Locked game art style: [STYLE]
         Reference clip/image or NONE: [REFERENCE]
STEPS    1. Read 02 VFX/VFX Engine Guide (2026).md and 15 Local Libraries/VFXMith Library/catalog/ for proven patterns.
         2. Plan 3-5 layers with exact beat timing (0.00s flash/impact frame, 0.02s core arc/mesh or flipbook, 0.04s directional sparks/specks, short PointLight pop, synced 3-layer AudioPoolManager SFX).
         3. Configure LightInfluence, ZOffset, Squashes, and custom flipbook/drawn textures (never default Roblox sparkles).
         4. Wrap spawning in a pooled/self-cleaning Luau module (zero leftover attachments or parts).
         5. Stress-test 5 simultaneous casts in Studio and verify FPS stability and silhouette readability.
PROOF    Beat timeline table, emitter property dump, and Studio screenshots at peak impact (single + 5x overlap).
NEVER    Use 15+ weak noisy emitters, leave default placeholder textures, or leak instances after playback.
REPORT   Module path, layer table, particle count peak, and tuning knobs.
```

### P51 · Design & Wire a Custom Flipbook Particle Sheet
```
GOAL     Configure a crisp custom flipbook ParticleEmitter (smoke puff, fire burst, impact ring, shockwave) in Studio.
INPUTS   Effect type: [EFFECT_TYPE]
         Grid layout (2x2 / 4x4 / 8x8): [GRID]
         Texture AssetId or generation brief: [TEXTURE]
STEPS    1. Verify grid dimensions match FlipbookLayout (2x2, 4x4, or 8x8) and choose FlipbookMode (OneShot / Loop / PingPong / Random).
         2. Tune FlipbookFramerate and Lifetime so the full sequence completes cleanly without abrupt cutoff.
         3. Calibrate Brightness, ColorSequence (bright core -> saturated mid -> dark/faded tail), and Transparency curve.
         4. Test against both bright sky and dark indoor lighting.
PROOF    Exact ParticleEmitter properties table and 2 Studio captures (bright + dark background).
NEVER    Let a OneShot flipbook freeze on frame 1 or clip before the dissolve frame.
REPORT   Configured emitter properties and texture requirements.
```

### P52 · Build a Boss Arena Telegraph & Ground Indicator
```
GOAL     Create unmistakable, fair boss attack telegraphs (cone, ring, line, meteor zone) that read cleanly in chaotic combat.
INPUTS   Attack shape & radius/length in studs: [SHAPE_AND_SIZE]
         Wind-up duration in seconds: [WINDUP_SEC]
         Danger palette (hex): [COLORS]
STEPS    1. Build an outer boundary ring/border + an inner fill gauge that expands smoothly from 0% to 100% over exact Wind-up duration.
         2. Align telegraph ground placement via Raycast so it never floats or clips underground on slopes.
         3. Pair the final 0.15s with a high-contrast flash + rising audio cue so players can react by sight OR sound.
         4. Ensure client visual timing derives strictly from server attack timestamp (never desynced from real hitbox).
PROOF    Screenshots at 25%, 80%, and 100% (impact) plus confirmation of server-synced hit window.
NEVER    Let a telegraph disappear before the actual damage frame or obscure player feet/terrain completely.
REPORT   Telegraph module API, sync mechanism, and readability notes.
```

### P53 · Build a Stylized Weapon Trail & Aura System
```
GOAL     Attach a responsive weapon swing Trail and toggleable character Aura that scale cleanly across graphics levels.
INPUTS   Weapon/character rig: [RIG]
         Trail attachments & lifetime: [TRAIL_SPECS]
         Aura trigger (idle / buff / awakening): [AURA_TRIGGER]
STEPS    1. Place Trail Attachment0/Attachment1 cleanly along the blade edge; enable Trail ONLY during active swing animation markers.
         2. Use WidthScale + Transparency NumberSequences so the trail tapers into a razor tip instead of a blunt ribbon.
         3. Keep Aura particle emit rates lean and scale emission automatically when GraphicsQualityLevel is low.
         4. Verify zero trail streaks during teleports or respawns (disable Trail before CFrame jumps).
PROOF    Mid-swing screenshot, idle aura screenshot, and confirmation of zero teleport-streak artifacts.
NEVER    Leave weapon Trails enabled permanently during idle/walk or blind the camera with bloom.
REPORT   Attachment offsets, NumberSequence values, and toggle API.
```

### P54 · VFX Performance & Overdraw Audit Pass
```
GOAL     Audit all ParticleEmitters, Beams, Trails, and PointLights in a place to eliminate mobile GPU frame drops.
INPUTS   Target folder / Workspace: [TARGET]
STEPS    1. Scan all ParticleEmitters, Beams, Trails, and Lights; flag high Rate (>60), excessive Lifetime (>4s), oversized Size (>20 studs overlapping), and shadow-casting dynamic PointLights inside rapid VFX.
         2. Disable Light.Shadows on transient combat flash lights and cap max concurrent pooled VFX instances.
         3. Verify every VFX cleans up 100% of its attachments/parts after Lifetime expires.
PROOF    Before/after VFX audit summary table and MicroProfiler GPU frame check.
NEVER    Delete hero VFX without logging or break combat hit readability.
REPORT   Optimized emitters list and remaining GPU hotspots.
```
