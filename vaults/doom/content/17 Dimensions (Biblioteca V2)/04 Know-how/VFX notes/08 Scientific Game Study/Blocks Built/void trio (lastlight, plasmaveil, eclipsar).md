---
tags: [roblox, blocks, built]
map: void
place: block rate 99 (PiotrHaka's Place 11072026_2)
built: 2026-11-08
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Blocks Built/void trio (lastlight, plasmaveil, eclipsar).md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# Void-only blocks: lastlight 1/5K · plasmaveil 1/30K · eclipsar 1/150K

Recipes: `ServerStorage.VoidRecipes`, exported exactly from the scientific game's void blocks moonrock, nil, desolate, plasma and nova. They are merged into the `OverworldRecipes` kit with `R.add`. Each block has a Client `Motion` script using `Shared.BlockMotion`, with a `TestClimax` hook.

## lastlight (1/5K, 6 studs): a dying star in a box
- Translucent dark core (T 0.45) so the **nova star** in its heart is visible. moonrock surface2/surface3 face stacks; nil Disc mist and inward discs; nil sparks; moonrock halo, dust and sparks; nova star field and constellations; corner glints and sparks.
- Event: the star dims to nothing while nil's dark void flipbook (LE −100, Br 1500) swallows it, holds dark, then re-ignites with a nova burst and ember spray.
- Music: APM "Mysterious Skies" 123071139071775 (no description).

## plasmaveil (1/30K, 7 studs): curtains part
- 6 bowed flat curtains, each 8 beams: plasma Beam1/Beam2/Beam3 sheets + plasma Beam2 filament + plasma Beam1 thread + **life wave/streak/light hue-shifted to violet**. The plasma sheet texture alone was too faint to carry a curtain.
- Plasma core glow, spark rain from above and below, plasma disc fog plus the dark bf1 layer, corner sparks.
- Event: the curtains swing apart to the sides (the veil parts), the core flashes, the reveal halo shows, then the curtains close.
- Music: APM "Night Time" 74760832612519 (no description).

## eclipsar (1/150K, 8 studs, spawnHeight 6): the black sun
- Spinning black sun with a violet FF shell; crossed edge pairs (plasma thread + filament, faded ends). desolate's dark nebula: centerorange/redmists/black (LE −25)/whitemistlines/redsharp/fastclouds at scale 0.32.
- **Corona:** desolate sharprings, roughinnerring, LE1InnerDetail and LE1Outer on two crossed rod hosts that spin with the core. These are normal rings, which are allowed.
- Pale Slate moon on a tilted orbit with a halo, shine and dust trail.
- Event: the moon glides to sit on top of the sun, the light drops, the darkness doubles, the corona flares and nova burst stars fire, then the moon is released.
- Music: APM "The Deep Sea Dwellers" 9038266962 (abyssal symphony orchestra, instrumental).

## Lessons
- An opaque Neon core hides inner emitters; make it translucent when the heart matters.
- Sparse plasma sheet textures need a denser, flowing body layer to read as a curtain.
- Rate multipliers above about 1.5 on stacked corona rings blow out white.
