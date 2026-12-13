---
tags: [vfx, flipbook, texture, particles, reference, breakdown]
updated: 2026-11-01
sources: [about 142 VFX texture/flipbook images (batch 7, ~20 black ink flipbooks, by eye) Vanta pasted in chat on 2026-11-01. Batches 1 (20), 5 (20) and 6 (20) were measured with PIL + numpy (size, alpha, grid, per-frame coverage). Batches 2 (20), 3 (22) and 4 (20) were not saved to disk, so they are described by eye only.]
---
# Reference Breakdown - Flipbook and Texture Sheets

About a hundred particle, beam and surface textures and flipbook sheets of the kind the studied VFX packs use: toon smoke, ink explosions, rings, crescents, flares, fire, wings.
- **Batch 1** is saved in the vault at `VFX/Reference Images/Flipbook Sheets Study/` (files 01–20) and was measured.
- **Batch 2** is described by eye.

**Rights:** these are other creators' textures. Study only. Don't upload or ship them; draw our own with the same rules (see [[VFX Texture Creation for Roblox Effects]] and [[Workflow - Generate a No-Upload Roblox VFX Texture]]).

## The rules these sheets teach
1. **Greyscale on purpose.** 37 of the 40 are white, grey or black, so `ParticleEmitter.Color` can tint them to any palette. The one coloured sheet (red/yellow toon fire, batch 2) can't be recoloured; its Color must stay white.
2. **Two values inside the shape, not one.** The toon sheets use a light body (opaque grey ≈ 175–196 out of 255) plus a darker shade band (≈ 100–130). After tinting, that keeps the shading.
   - Because the body isn't pure white, the tinted result is darker than the Color you pick. Raise Brightness (1.5–3) or pick a lighter Color to compensate.
3. **Ink sheets are for dark layers.** Sheets 05 and 06 are 61–62% dark pixels (opaque value 80–108). They are meant for the black "dark twin" layer at LightEmission 0 that sits behind a glow. That is the same trick measured in [[Reference Breakdown - Event VFX, Auras and Slash Packs]].
4. **Black backgrounds need LightEmission 1.** Six textures have no alpha and a black background: sheet 13 (fire) and batch 2's smoke sheet, thin ring, swirl vortex, smoke ring and smoke puff.
   - They only work additively (LightEmission = 1), where black adds nothing. At LightEmission 0 they render as black squares.
   - The alternative is converting brightness to alpha in an image tool before uploading.
5. **White-on-transparent sheets look blank in a viewer.** That's normal: 08, 12, 15, 17 and six batch-2 images look empty on white.
   - Rendered on black, 08 is a sparkle ring, 12 a glowing shockwave ring with rays, 15 a soft smoke puff (alpha max only 0.33), and 17 a 4×4 white ring burst.
   - Always preview textures on black **and** white.
6. **The burst timing is built into the sheet.**
   - Every OneShot burst peaks at frame 2–6 of 16, roughly 10–35% of its life, then spends the rest fading and breaking apart. A fast pop with a long tail is the anime hit-effect shape, and it lives in the art, not in Transparency keys.
   - In OneShot mode Roblox spreads the frames across the particle's Lifetime and ignores FlipbookFramerate. So Lifetime alone sets how fast the burst plays.
7. **Loop sheets keep the same coverage.** Sheet 02 (smoke cloud) covers 46–51% in every frame; it is a churning loop, not a burst. Use `FlipbookMode = Loop` (or PingPong) with a framerate up to 30.
8. **Blank frames still cost time.** In OneShot, empty cells play as invisible time:
   - 16 (crescent ring) uses 10 of 16 frames;
   - 14 (wings) uses 48 of 64;
   - 20 (dark smoke) uses 45 of 64.
   The particle disappears early, so the visible effect is about 60–75% of its Lifetime. Shorten Lifetime to match, or repack the sheet.
9. **Roblox only takes certain grids and sizes.** The layouts are Grid2x2, 4x4 and 8x8; a custom grid via FlipbookSizeX/Y is in the docs, but we haven't tested it. Every studied pack also carries Studio's message "Particle texture must be 1024 by 1024 to use flipbooks". Treat 1024×1024 as the required size. These sheets would need fixing first:
   - 03 is a **5×5** grid (205 px cells). Repack it to 4×4 (dropping frames) or 8×8.
   - 13 is a **6×3** grid on a 512 sheet (85 px cells). Repack it.
   - 16 and batch 2's ground spikes, crescent swoosh, white smoke and blank sheets are about **2000 px**. Resize them to 1024.
   - 19 is 512 and 4×4. Upscale it to 1024, or keep it at 512 and test in Studio.

## Batch 1 — measured
Coverage curve = % of each cell filled, in frame order (what the burst "does" over time).

| # | Sheet | Size, grid | Frames used | Alpha | Opaque value | Coverage curve (peak) | Use |
|---|---|---|---|---|---|---|---|
| 01 | Toon smoke puff burst | 1024, 4×4 (256 px) | 16 | yes | 196 | 1→37% at f4 → 0 | hit / landing puff, OneShot |
| 02 | Toon smoke cloud | 1024, 4×4 | 16 | yes | 181 | flat 46–51% | **Loop** churning cloud |
| 03 | Light smoke burst | 1024, **5×5** (205 px) | 25 | yes | 175 | peak 17% at f4 | burst; repack needed |
| 04 | Glossy smoke wisps (soft glow edge) | 1024, 4×4 | 15 | yes, 76% soft edge | 176 | peak 18% at f3 | magic smoke, glow edge |
| 05 | Ink fire-to-smoke (white flash → black ink) | 1024, 4×4 | 16 | yes | 80, 61% dark | peak 30% at f4 | dark-twin explosion layer |
| 06 | Starburst ink explosion | 1024, 4×4 | 15 | yes | 108, 62% dark | plateau 20–22% f4–f7 | impact; star flash then ink |
| 07 | Light smoke ring explosion | 1024, 4×4 | 16 | yes | 190 | peak 30% at f2 (fast) | ground ring / shockwave puff |
| 08 | Sparkle ring scatter | 1024, single | — | very faint (mean 0.001) | white | — | aura sparkle ring |
| 09 | Jagged crescent outline | 1024, single | — | yes | 225 | — | slash edge outline |
| 10 | Star flare glint | 390, single | — | yes, soft | 205 | — | contact star / glint |
| 11 | Dark blurred crescent slash | 863×706, single | — | yes | 45, 100% dark | — | dark slash body (dark twin) |
| 12 | Glow shockwave ring + rays | 256, single | — | yes, white | 255 | — | expanding ring, LightEmission 1 |
| 13 | Toon fire | 512, **6×3** (85 px) | 18 | **no, black bg** | 178 | peak at f8–12 | additive fire; repack |
| 14 | Angel wings appear/dissolve | 1024, 8×8 (128 px) | 48/64 | yes | 170 | rise f1–10, slow fade to f45 | wing aura, OneShot |
| 15 | Soft smoke puff | 420, single | — | yes, alpha max 0.33 | white | — | soft volume smoke |
| 16 | Crescent ring sweep | **2000**, 4×4 (500 px) | 10/16 | yes | 92, 51% dark | peak f5 | ring slash; resize |
| 17 | White ring burst (puff → broken ring) | 1024, 4×4 | ~10 | yes, white | 255 | fast | shockwave, LightEmission 1 |
| 18 | Upward energy burst | 512, single | — | yes, soft | 228 | — | launch / rise flare |
| 19 | Toon smoke plume | 512, 4×4 (128 px) | 16 | yes | 167 | flat 10–13% f3–f10 | rising plume / trail |
| 20 | Sparkly dark smoke | 1024, 8×8 | 45/64 | yes | 121, 32% dark | starts full (16%) and decays | dissipating dark aura |

## Batch 2 — by eye only (not measured)
| # | Sheet | Look | Notes |
|---|---|---|---|
| B1 | Orb → jagged ring burst | 4×4, about 11 frames; white sphere cracks into a spiky ring | shield-break / impact ring |
| B2 | Vertical spike streak | tall narrow glow (about 1:4) | wind spike / speed streak; use with Orientation or Squash |
| B3 | Ground spike splash | 4×4 grey spikes rising from a ground line, about 13 frames, about 2000 px | ground hit / water splash; resize |
| B4 | Realistic smoke | 4×4, black bg, all 16 frames full | additive smoke variation (random frame); LightEmission 1 or convert |
| B5 | Radial speed lines | single, white streaks on transparent | anime impact lines |
| B6 | Thin multi-stroke ring | single, black bg | clean shockwave ring; additive |
| B7 | Crescent swoosh | 4×4, solid light grey crescent thinning over about 8 frames, about 2000 px | slash body; resize |
| B8 | Toon explosion (wide) | 4×4, dark outline, light core, 16 frames | horizontal blast; outline gives toon read |
| B9 | Lens flare with horizontal streak | single, 1024 | anamorphic flash for hits and charges |
| B10, B14, B16–B19 | Look blank (white on transparent) | 400 / about 2000 / 512 / about 2000 / 400 / 800×500 | **not checked**: need the files to see them on black |
| B11 | Swirl vortex ring with sparkles | single, black bg | portal / charge ring; additive |
| B12 | Near-white smoke burst | 4×4, about 11 frames, about 2000 px | light smoke; resize |
| B13 | Wispy smoke ring | single, black bg, 500×512 | aura ring; additive |
| B15 | Realistic smoke puff | single, black bg, 564 | volume smoke; additive |
| B20 | Toon fire / lava blob | 4×4, **red + yellow with black outline**, on white | colour baked in, so it can't be tinted; Color stays white |

## Batch 3 — by eye only (not measured)
| # | Sheet | Look | Notes |
|---|---|---|---|
| C1 | Radial starburst | single 1024, soft grey petals spraying out from the centre | impact burst core; LightEmission about 0.5–1 |
| C2, C8, C17 | Look blank | 256 / 400 / 256 | white on transparent; not checked |
| C3 (and C18, a duplicate) | Toon fire swirl | 4×4, **orange + cream with dark brown outline**, 16 frames, curls then breaks into outline scraps | colour baked in, so Color stays white; the outline-only tail frames are a nice toon "burn-out" |
| C4 | Faint jagged crescent | single 1024, very light grey outline | slash edge highlight |
| C5 | Solid black crescent slash | single (about 600×650), hard edge, white cut-lines inside | the dark slash body; pair with a white crescent at LightEmission 1 |
| C6 | Small anamorphic flare | single 390, horizontal streak plus a spiky core | hit or charge flash |
| C7, C14 | Look blank or near-white | about 2000 / 1024 | not checked |
| C9 | Vertical smoke / water column | **2×4 grid of tall cells** (2 columns × 4 rows), 7 frames used, 1024 | not 2×2/4×4/8×8, so it needs a custom grid (FlipbookSizeX 2, Y 4, untested) or a repack |
| C10 | Near-white smoke | 4×4, 1024 | invisible on white; not checked |
| C11 | Near-white swirl ring | single 1024 | not checked |
| C12 (= C13, duplicate) | Near-white sparkle sheet | 4×4, 1024 | not checked |
| C15 | Soft grey smoke puff | single 512 | volume smoke, LightEmission 0 |
| C16 | Purple/blue energy burst | 4×4, only 6 of 16 frames used, about 1400 px, **colour baked in** (blue/purple/pink glow) | orb → spiky burst → scattered shards; resize to 1024, and the 10 empty frames make it vanish after about 40% of its Lifetime |
| C19 | Grey ink wisps | 4×4, about 600 px, 15 frames | dark swirl layer; resize |
| C20 | Glowing white orb rim | single 420, soft inner glow, crisp outer edge | shield bubble / charge orb; LightEmission 1 |

**What batch 3 adds:**
- **Coloured sheets (C3, C16, B20)** are quick to use but lock the palette. Greyscale sheets are reusable for every element.
- **Non-square cells (C9)** and **mostly-empty sheets (C16, 6 of 16 frames)** are the most common faults.
- **Duplicates are common in these dumps:** C3 = C18 and C12 = C13.

## Batch 4 — by eye only (not measured)
| # | Sheet | Look | Notes |
|---|---|---|---|
| D1, D2, D7, D11 | Look blank or near-white | 1024 / 1024 / 1024 / 512 | not checked |
| D3 (= D4, duplicate) | Ice / crystal cluster | 4×4, about 630 px, 16 frames, white with grey facets, shape stays steady | **Loop** frost aura or ice impact core; resize to 1024 |
| D5 | Toon shattered crescent | single 1024, white shards with black outline and grey shade | slash breaking apart (the second beat after the slash) |
| D6 | Blue water ribbon | 720×1280 tall strip, **coloured** (light/dark blue, black outline) | a **Beam/Trail** texture, not a particle: tall strips wrap along a Beam; colour is baked in |
| D8 | Glossy white crescent with a dark drop shadow | single 420 | slash with its dark twin baked into one image; LightEmission 0 so the shadow shows |
| D9 | Radial impact burst | single 512, **black bg** | additive (LightEmission 1) |
| D10 | Ground / glass crack web | single, about 860 px, grey stone fill inside the cracks | ground-hit crack decal (Decal on the floor or a flat particle with Orientation VelocityPerpendicular) |
| D12 | Four-petal sigil / butterfly emblem | single 1028, **black bg**, white with a soft glow | magic sigil; additive; resize to 1024 |
| D13 | Blurred grey flame / claw shape | single 512 | soft fire lick or claw mark |
| D14 | Starfield nebula | 512, opaque | tiling space texture for a Beam, galaxy aura or sky card, not a particle shape |
| D15 | Soft grey nebula smoke | single 512 | volume smoke / galaxy dust |
| D16 | Blurred starburst | single, about 2000 px | impact flash; resize |
| D17 | Cracked shield | single 1024, grey shield with white cracks | shield-break moment (BillboardGui or flat particle) |
| D18 | Ink claw slash with light rim | single 1024, black core, light grey edge | dark-twin slash that already has its own rim |
| D19 | Pink six-petal flower with caustic shading | single 1024, **coloured** | sakura / flower burst; colour baked in |
| D20 | Hexagon dot pattern | about 1200×1250, black on white, tiling | force-field or hex-shield **surface texture** (Texture on a part or a Highlight-style overlay), not a particle |

**What batch 4 adds:**
- Some of these **aren't particle textures at all**: D6 is a Beam strip, D14 a tiling sky, D20 a surface pattern, D10 a decal. Pick the instance type first (ParticleEmitter, Beam, Trail, Decal or Texture), then the art.
- **Baked dark twins** (D8 shadow, D18 rim) save a layer but lock the look.

## Batch 5 — measured (saved as files 21–39)
All single textures, no flipbooks. Coverage = mean alpha over the image. 139 and 140 were byte-identical, so only one is kept.

| # | Texture | Size | Alpha | Opaque value | Coverage | Notes |
|---|---|---|---|---|---|---|
| 21 | Pixelated ring | 1024 | yes, max 0.60 | 225 | 8% | **an upscaled tiny image**: blocks of about 54 px mean the source was about 19 px. It looks blocky up close. Draw at the real size instead |
| 22 | Soft cloud | 128 | max 0.71 | 238 | 18% | cheap soft puff; 128 is enough for small, fast particles |
| 23 | Scribble swirl ring | 128 | max 0.87 | 189 | 10% | energy ring / charge swirl |
| 24 | Bubble rim (edges only) | 256 | max 0.99 | 189 | 3% | shield / bubble: bright rim, empty centre |
| 25 | Diagonal smoke streak | 800 | max 0.96 | 252 | 20% | wind smear / dash smoke |
| 26 | Soft smoke ring | 128 | max 0.60 | 255 | 10% | ground shock ring |
| 27 | Starburst flare in a cloud | 512 | yes | 221 | 31% | hit flash core (white rays + ring + soft halo in one) |
| 28 | Spark streaks | 256×512 | **black bg** | 212 | 8% | **not square**: particles draw square, so it gets squashed. Use Squash about −0.5 (or pad to 512²) to keep 1:2. Additive |
| 29 | S swirl smoke | 256 | max 0.80 | 173 | 11% | spin / whirlwind |
| 30 | Chromatic star flare | 256 | **black bg**, colour 80% | 184 | 4% | rainbow edges baked in, so Color can't fix it; additive |
| 31 | Light-ray star | **1048** | **black bg** | 185 | 4% | god-ray burst; additive; 1048 is not a power of two |
| 32 | Dark crack vortex | 256 | yes | **37 (dark)** | 29% | dark-twin spiral / curse mark |
| 33 | Soft glow swirl | 512 | **black bg** | 192 | 18% | magic swirl; additive |
| 34 | Galaxy spiral | 512 | **black bg** | 163 | 26% | portal / vortex floor; additive; spin with RotSpeed |
| 35 | "???%" text graphic | 1280×720 | yes | 57 | 30% | **UI art, not VFX** (black glyphs with a white outline): a BillboardGui or ImageLabel image |
| 36 | Vertical spike flame | 1024 | max 0.83, white | 255 | 4% | flame lick / speed spike |
| 37 | Spiky radial ring | 1024 | max 0.87, white | 255 | 9% | impact ring with spikes; Size 0 → big, fast |
| 38 | Liquid splash burst | **2000** | yes | 183 | 8% | glossy splash; resize to 1024 |
| 39 | Green/black spiky burst | 931×886 | yes, colour 70% | 55 | 20% | colour baked; not square and not 1024; poison/acid impact |

**What batch 5 adds:**
- **Non-square single textures get squashed.** A particle always draws its texture square, so 28 (1:2), 35 (16:9) and 39 need Squash or padding.
- **Upscaling doesn't add detail** (21).
- **Small textures are fine for small particles.** 128 px soft clouds and rings (22, 23, 26) cost almost nothing to use.
- **Half of this batch is black-background, additive-only art** (28, 30, 31, 33, 34).

## Batch 6 — measured (saved as files 40–58)
173 was byte-identical to 166, so it's dropped. Most of these look blank on white; rendered on black, they're mostly **rings**.

| # | Texture | Size | Alpha | Opaque value | Coverage | Notes |
|---|---|---|---|---|---|---|
| 40 | Streaked ring | 1024 | **black bg**, max 0.70 | 138 | 10% | spinning energy ring; additive; RotSpeed sells the streaks |
| 41 | Smoke swirl ring (one dark side) | 512 | yes | **84 (dark)** | 10% | whirlwind ring with a shadow side |
| 42 | Toon flame "3" shape | **2000** | yes, **colour 60%** | 87 | 14% | orange/yellow with black outline and a pink glow halo; colour baked in; resize |
| 43, 44 | Wispy ring / soft wispy ring | 1024 / 420 | max 0.98 / 0.83, white | 252–255 | 16% / 9% | soft aura rings |
| 45 | Smoke cloud | 800 | max 0.91 | 253 | 16% | white volume smoke; not 1024 |
| 46 | Burst smoke flipbook | **614**, 4×4 | yes | 171 | 3% | 15 frames: tight burst → soft spread → fade; 614 isn't 1024, so resize before using it as a flipbook |
| 47 | Radial-blur ring | 564 | **black bg** | 180 | 6% | shockwave with motion blur; additive |
| 48–52 | **Spiky ring set (5 variants)** | 1024 | max 0.98–1.0, white | 165–254 | 9–10% | five versions of one ring (clean, dark flecks ×2, glitchy, clean). **A texture set:** pick one at random per burst so repeated hits don't look identical |
| 53, 54 | Cracked wispy ring A/B | 1024 | max 0.99, white | 253 | 5% / 3% | thin cracked aura rings; a pair for random pick |
| 55 | Ink splotch flipbook | **1429×2000, 5×7** grid | yes | **71 (dark)** | 6% | 32 of 35 frames: faint cracks grow into a dark blob with holes, then shrink back to cracks. Dark-twin curse / corruption. **Needs a repack** (5×7 and 1429×2000 aren't supported) |
| 56, 57 | Light-ray fan A/B | 1024 | max 1.0 / 0.43 | 134 / faint | 5–6% | god rays from one point; B is the faint version, so stack A + B for depth |
| 58 | Ink crescent breakup flipbook | 1024, 4×4 | yes | black | 5% | about 13 frames: a solid black crescent breaks into specks. The dark-twin slash dissolve, already in a supported grid |

**What batch 6 adds:**
- **Texture sets** (48–52, 53–54, 56–57). Pros ship 2–5 variants of the same shape so hits don't repeat. Use one emitter per variant with small EmitCounts, or swap the texture per emit.
- **Rings are the most common shape** across all batches. A ring set (clean, spiky, cracked, streaked, blurred) covers most shockwaves.
- **Dark flipbooks that grow and shrink** (55, 58) are the corruption and slash-dissolve layers, drawn black so they stay dark at LightEmission 0.

## Batch 7 — by eye only (black ink toon flipbooks)
About 20 images, all **solid black ink shapes on transparent** that grow, tear and break into specks. This is the toon "dark twin" library. Several are repeats: the crescent breakup (file 58) appears 3 more times, the "r" blob twice, and the diagonal shard sheet twice. That leaves about 13 unique sheets.

| # | Sheet | Look | Notes |
|---|---|---|---|
| E1 | Small splat → four-point blob → specks | 4×4, about 512, about 14 frames | dark hit pop |
| E2, E3 | Diagonal slash shard → torn hook → crumbs | 4×4, about 512, 16 frames (two variants) | ink slash dissolve; a variant pair for random pick |
| E4 | Four ink spikes with a white outline | 2×2, 1024 | 4 random single shapes (start a random frame); the white outline reads on dark scenes |
| E5, E6 | Soft-edged ink blobs scattering | 4×4, 512 and 256 | blurry edges = smoky ink; the 256 one is cheap |
| E7 | Grey blob bloom → split | 4×4, about 530 | grey (not black) mid-value ink |
| E8 | Ink "claw" arch with a white rim | 4×4, 1024, about 11 frames | claw / fang mark that drips apart |
| E9 | Pointed ink petals scattering | 4×4, 1024 | dark leaf / feather burst |
| E10 | Ink "r" blob growing then tearing | 4×4, 512, 16 frames, soft drop shadow | the classic toon dark-explosion core |
| E11 | Diagonal shard burst | 4×4, 512, about 12 frames used | fast dark slash pop |
| E12 | Ink flame column | 4×4, 512, 15 frames, white highlight on top | dark fire / curse flame rising |
| E13 | **Glossy ink blob with a white rim light** | 4×4, 1024, 20 frames (**4×5 grid**) | liquid / slime look from a soft inner bevel. 4×5 isn't supported, so repack to 4×4 |
| E14 | Blurred ink blob grow/tear | 4×4, 512 | soft dark smoke version of E10 |
| E15 | Smoky ink wisps | 4×4, 1024, JPEG-like softness | black smoke swirl |
| E16 | Big hard ink blob tearing apart | 4×4, 1024, 16 frames | large dark explosion core |

**What batch 7 adds:**
- **One shape language, many variants.** Every sheet follows grow (frames 1–4), tear (5–10), specks (11–16). That's the toon impact rhythm, the same timing rule as rule 6 above.
- **Pure black ink works at LightEmission 0** with Color left white (or tinted very dark), so it stays black on any background.
- **Rim lights inside the ink** (E8, E12, E13) give a glossy or liquid feel without a second layer.
- **Ship variants and pick one at random:** E2/E3 and E5/E6 are pairs, like the ring sets in batch 6.

## Starting setups (proposals — test in Studio)
| Sheet type | FlipbookLayout / Mode | Lifetime | LightEmission | LightInfluence | Notes |
|---|---|---|---|---|---|
| Toon burst (01, 03, 07, B8) | 4×4 / OneShot | 0.5–0.9 s | 0 | 0 | Size grows about 1.5× over life; tint with Color + Brightness 1.5–2 |
| Ink dark twin (05, 06, 11) | 4×4 / OneShot | same as the glow layer + 0.05 s | 0 | 0 | ZOffset just behind the glow layer |
| Loop cloud (02) | 4×4 / Loop, 12–20 fps | 1–3 s | 0 | 0 | random Rotation to hide repeats |
| White ring / shockwave (12, 17, B6) | single or 4×4 OneShot | 0.2–0.4 s | 1 | 0 | Size 0 → large, fast |
| Black-bg fire/smoke (13, B4, B15) | as drawn | 0.6–1.2 s | **1** | 0 | black only disappears when additive |
| Wings / long reveal (14) | 8×8 / OneShot | trim: about 75% used | 0.5–1 | 0 | Lifetime × 0.75 is the visible part |

## How to use this in our games
- **Draw sheets greyscale with two values** (light body plus a darker shade band) on transparent backgrounds at 1024×1024, in a 4×4 or 8×8 grid. Let Color do the palette.
- **Put the timing in the art.** Peak at about 20–30% of the frames, then a long break-up tail. Then Lifetime is the only speed knob.
- **Every glow burst gets an ink twin** at LightEmission 0.
- **Preview on black and white** before upload, and check for wasted blank frames.
- **Repacking or resizing (5×5, 6×3, 2000 px) is a quick image-tool step.** Uploads need Vanta's OK.
- **Batch 2's six "blank" sheets are still unchecked.** Drop the files (or their folder path) to measure them like batch 1.

## Lessons from tests
Test 006 - Sky Dive Ultimate VFX proved these rules the hard way.
- **Round 2 failed:** its textures were drawn with numpy (a 100%-soft gaussian glow, a perfect soft ring, a symmetric 4-point star, a 256 px blurry arc, a single tapered ink line). Vanta called it "low AI quality".
- **Round 3 was accepted:**
  - Codex drew each key shape as toon art (DESIGN mode, white and grey on black, hard cel edges, no text).
  - `sheets.py` turned them into 1024 Grid4x4 grow → tear → specks flipbooks and converted brightness to alpha.
  - The bolt was repacked 2×2 with Random frames.
- **The prompts and scripts are reusable:** see [[Sky Dive Ultimate - Build Files]] (`texture-source/`).
- **Cost:** about 9k tokens and 40 s per Codex image at medium quality; 7 key shapes for the whole move.

**Back:** [[VFX Index]]
