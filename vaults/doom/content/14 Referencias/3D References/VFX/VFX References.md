---
tags: [references, vfx]
updated: 2026-10-25
---
# VFX

Back to [[3D References]] · skills: [[vfx-audio-artist]], `roblox-vfx` · see also [[Cutscenes]]

15 VFX clips Vanta sent on 2026-10-25 to learn from, plus his `os barrage - old.rbxm` (a parry / impact effect pack with 57 particle emitters). The goal: build VFX better than these.

**Full study (timing per frame, the layer stack, real emitter settings, how to beat them):** `~/.claude/skills/vfx-audio-artist/references/anime-vfx-study.md`, copy in [[anime-vfx-study|anime-vfx-study]].

## Top lessons
- **Quiet wind-up, 1-frame peak, gone in 0.5 s.** The burst is a big flat image for 1–2 frames, then it breaks into small pieces. Only ground decals and smoke linger.
- **10–20 emitters per hit,** each with one job: impact frame (Lifetime 0.005), hit ring, slash sprites, tiny bright sparks, streak sparks, flipbook smoke, ground ring.
- **Negative LightEmission (−10 to −40) + Brightness 10–30** on dark reds and blacks gives the solid "ink" look that reads on a bright sky. 35 of 57 emitters in the rbxm use LightEmission 0 or below.
- **Black is a colour.** The best clips mix black ink crescents into the bright ones.
- **Darken the world for the peak frames,** then snap back.
- **Effects are data:** each emitter has `EmitCount` and `EmitDelay` attributes and one script plays them all.
- To beat them: add hit-stop, camera punch and sound on the peak frame. None of these clips have all three.

## The rbxm
`os-barrage-old.rbxm` (next to this note) holds "barrage moves – parry projectiles": a parry flash set (3 variants), an impact, and "impact small things". Real settings pulled from it are in the study file, section 2. Drag it into Studio to inspect.

## Clips

### Flame breathing ground slash (Rengoku)

- A sword dragged along the floor leaves a burning streak: orange-yellow flame clumps with dark red edges. Rate-based fire along a line, small and controlled.

### Lightning parry and counter

- Cyan lightning crackles on the defender, white wind arcs on the swing, a huge white-blue lightning starburst on the counter at 8.2 s.

### Wind tornado aura

- Thin white wind ribbons spiral up around the character and fade. Soft, low-opacity loop.

### Fire slash and burst (Flame breathing)

- Full-screen fireball for 1 frame with the world darkened, then a fire crescent slash that breaks into ember clumps in 0.25 s.

### Death mark status effect

- A glowing red '死' kanji circle over the head, the target flashes solid red, a dome ripple and wind rings on the floor, a red starburst.

### Blood aura

- Looping dark red blood blotches and splats around the whole body. Rate-based, locked to the limbs.

### Green cursed burst

- Huge green and black spiky burst with white core and big crescent arcs, 'GG!' text pop, a smoky dome on the ground after.

### Insect breathing thrust (Shinobu)

- Cyan and purple speed streaks, white butterfly sprites, a purple haze behind, needle-like thrust lines.

### Blue spinning slash

- Blue glowing crescent arcs spin around the body with black ink crescents mixed in. Ground dust ring.

### Ice dragon blast

- White dragon mesh off the arm, an ice beam with a blinding white-blue flash, ice spikes and a snowflake decal on the floor, the screen darkens to deep blue.

### Red blood slashes (Gyutaro)

- Red and black ink crescent mesh slashes, yellow star flashes, sparks, black splats. 4 hits in 0.75 s. The best colour lesson in the set.

### White wind spin slashes

- Clean white swirl arcs around a spinning swordsman, fading in 0.3 s. Simple but very readable.

### Fire punches

- Quiet pose, then a full-screen yellow-orange starburst in 1 frame, ground ring, sparks, glowing fire bands on the arms.

### Brute charge explosion

- 1.3 s charge: orbiting fire streaks inside a glass bubble, then a soft fireball and a hard spiky explosion, black crater and smoke.

### Brute punch impacts

- White and orange starburst impacts with white wind shells around the arms, needle lines out of the hit point.

### RELL Seas transformation auras
![[rell-transformation-auras.webp]]
- Three forms side by side: a yellow spiky flame burst, a cyan spirit form with a dome, and a purple cloud form with wings. Each power has one strong colour and one shape.
