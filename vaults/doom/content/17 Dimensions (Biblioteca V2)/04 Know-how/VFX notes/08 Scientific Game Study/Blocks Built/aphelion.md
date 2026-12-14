---
tags: [roblox, blocks, built]
map: void
rarity: 1/150M
place: block rate 99 (PiotrHaka's Place 11072026_2)
built: 2026-11-08
status: installed; head not final
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Blocks Built/aphelion.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# aphelion (void, 1/150M), the star-dragon

Location: `ReplicatedStorage.Assets.Blocks.aphelion`. BlockConfig: `odds = 150000000`, `cash = 75000000000`, `spawnHeight = 25`, `maps = { "Void" }`. Recipes: `ServerStorage.AphelionRecipes` plus the Noctiflora, Chrysalith, Void and Overworld kits. Model attributes: `IndexRadius = 137`, `HeadScale = 1.6`, `AccentColor = #ffc24a`.

**Concept:** a black-and-gold star-dragon about 220 studs long flies around a blazing violet cube in a tilted gold wire cage. **Pure loop, no event** (the user removed the bite/breath climax).

Totals: 933 beams, 73 emitters. 180 FPS in Studio. Music: APM "Hell Ride (Light No Choir)" **1838626086**.

## How it's built
- `Rig` ModuleScript inside the model is shared by the template and `Motion`, so Edit and Play match.
- **Path:** closed 3-lobe curve, resampled to even arc length so nodes stay evenly spaced. Body = 48 nodes sliding along it with a small sideways wave.
- **Per-frame:** 7 attachments per node (336 sets). Smooth because Axis = tangent and CurveSize = segment ÷ 3.
- **Body layers per segment:** solid near-black crossed sheets (`1195495135`, LE 0), soft glow `14878902953`, star scales, gold top and side lines, violet belly line, alternating-width dorsal fin (`125488210374229`).
- **Head:** shaded faceted plates built as beam quads, gold edge lines, spikes, horns, teeth, frills, hinged jaw.
- **Flight:** speed surges, coil breathes (swoops in and out), banking with a roll wave along the body, head lifts and glances at the cube, jaw follows the music.

## User feedback, in order
1. Beaded body: `1512913149` glow tile fades at each end, so chained segments look like beads. Use a texture that's uniform along its length.
2. Body too slim to feel colossal: width up 60%.
3. Black nebula blobs: rejected three times across blocks. Stopped using `nebDarkB` here.
4. Dragon only read once the body got a **solid black silhouette with bright gold rims**. Translucent layers alone looked like a thin ribbon.
5. Head v1 (floppy lines): "looks like a sea creature".
6. Head v2 (faceted quads): "flat paper look". Kept for now because v3 was worse.
7. Head v3 (115 overlapping sphere-mesh parts in dark Metal with a Highlight outline): "ewww revert". **Don't build creature heads from blobs.**
8. Removed the bite/breath event: "make this a dynamic loop block where the dragons is flying around the block".
9. More cinematic and better haze: added swooping flight, a gold-lit cloud at the heart, and light shafts.

## Lessons
- **Test under the map's real lighting.** Copy `workspace.Maps.<Map>.Lighting` children and attributes into `Lighting` on the server in Play. The default Play lighting is Overworld, and Void looks completely different.
- Map rock pillars can block test cameras. (24006, 262, 190) is clear for the Void platform.
- Measure clearance numerically over the whole flight before setting `spawnHeight`. Here: lowest point -29.2, so lift 25.

## Not verified
- Config checks passed and a real-height spawn was created at Base y 234 over platform top 202, but the visual check of that spawn was interrupted.
- Head still has the flat-plate look the user disliked.
