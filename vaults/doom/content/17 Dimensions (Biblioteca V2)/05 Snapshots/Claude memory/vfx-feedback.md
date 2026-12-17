---
name: vfx-feedback
description: "VFX quality bar — the developer wants top-quality studio VFX, not generic \"AI slop\"; mediocre first passes are rejected"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 6f86ea1b-75c1-443a-802b-90d5f4776364
  modified: 2026-10-15T18:16:58.968Z
---

The developer paid $20 for Qwinkle's Particles 2 and expects top-quality, studio-grade VFX. A "works but looks weak" first pass (pink haze, unreadable rings) was called "ass results" / "AI slop" (2026-10-15).

**Why:** They are investing money and time teaching me; mediocre generic effects waste both.

**How to apply:** Ground every effect in real VFX craft (timing: anticipation → impact → dissipation; shape language; value contrast; layering with purpose), study before building, review every effect at several moments of its life with screenshots, and iterate critically myself before showing it. Never present a rough result as done.

The developer considers the Qwinkle website's method THE outline of all good VFX: build one particle → Transform → When (Emit/Delay/Duration, Rate/Lifetime) → Where (Speed, Drag, Spread, Acceleration) → Look over life (Transparency/Size/Color graphs) → fire, look, adjust in a loop. Build every layer this way; outside research adds to it, never replaces it.

Build effects FROM THE QP2 INVENTORY (ServerStorage.QP2_Library: meshes, MeshFlipbooks, textures), not from plain Parts. The Rift Slam with neon balls / plastic domes / cube rubble / block sparks was called "pretty ass, made too much from scratch" (2026-10-15). Plain primitives only where no library piece fits; look at the library first for every layer.

The developer's reference for "proper and clean VFX" is `C:\Users\xxx\Downloads\2026-06-03 19-01-22.mp4` (frames: scratchpad ffmpeg). What it shows: 3-6 thin tapered crescent strokes per effect, one hue each (bright core, darker tips), curved arcing motion (blue crown bursts up from a ring of dots, curls, collapses to a point), strokes BREAK UP into jagged pieces as they die rather than fading, tight bloom glow, dark ground. No smoke, domes, blobs, rubble or clutter. The v5 Rift Slam (eruption flipbook + clouds + splash + dome + rings + rubble) was "so fucking ass" — too many layers and blobby shapes. Restraint and stroke quality over layer count.

When the developer reports a visual bug, believe it and reproduce it the way they see it (plugin Emit, recorded from the click instant) before claiming it's gone. Twice I said "can't reproduce / it's fixed" while the black blob was still there; they were right both times. Notes: [[qwinkle-particles-vfx]].
