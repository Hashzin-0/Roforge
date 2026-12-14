# Modeling — start here

Lessons from the developer as they teach modelling. The method is the `roblox-stud-models` skill
(`.claude/skills/roblox-stud-models/SKILL.md`, translated from a friend's Polish skill on 2026-10-18).
Add every correction here as it happens, newest first, with the date.

## The workflow
1. **Developer**: concept image in ChatGPT (prompt 1 below; attach a screenshot of an existing stud model as the
   style reference).
2. **Developer**: turnaround sheet in the same ChatGPT chat (prompt 2), then sends both images to Claude.
3. **Claude**: builds it in stud style 1:1 in Studio, compares side by side with the reference from the same angles,
   runs the "nothing floats" test, and only then shows it.
4. **Developer** sends an animation reference video → Claude animates like it → save the result as a skill.
5. Repeat with more models; every correction goes into "Lessons" below.

## Prompts
Prompt 1 (concept):
```
Use the attached image only as a style reference (same chunky brick/stud style, thick black sticker outline, lighting) — create a completely new character.

[DESCRIBE IT: what it is, colours, eyes, accessories, pose]. Built entirely from chunky toy bricks in Roblox stud style. Every brick has small square stud outlines. Bricks stacked in uneven, slightly protruding layers. Colours in several shades with darker recesses. Glowing eyes. Full body visible, 3/4 front view, centered, studio lighting, glossy plastic, thick black sticker outline, plain black background, no text.
```
Prompt 2 (same chat):
```
Now make a character turnaround sheet of this exact character: front, side, back and 3/4 view side by side, same scale, plain black background.
```

## What "stud style" means here
Characters, mobs and props built like LEGO from chunky bricks with visible studs: uneven stacked layers, a few
shades per colour, darker gaps, glossy plastic. The game's HUD and lobby floor already use studs, so it fits.

## Lessons
- **2026-11-30: The Quarterback Empire football: use the user's own ball, and give a skin model a PrimaryPart.**
  - **His ball:** I started a clean Blender football. The user said "use the football sizes inside" sta2, sta123 and
    Stadium.rbxlx, then "just use that old football i made". Before using any mesh from those files, check who uploaded
    it (`MarketplaceService:GetProductInfo` from Studio) and ask him.
    - His ball is mesh 16418708160, uploaded by LuhhXi. He confirmed that's his account.
    - The RTG "Default" ball texture and the "Nike Football" belong to other creators.
    - His ball's texture carries a Wilson logo and white high-school stripes. He chose to keep them.
  - **Size:** the game ball in Stadium.rbxlx is 1.71 × 1.09 × 1.01 studs.
  - **Pivot bug:** a Model with no PrimaryPart keeps its pivot (WorldPivot) where `PivotTo` last put it, even while
    its welded parts move. QBE's flight copy re-pivots a clone of the skin, so it drew the ball 7 studs away. Set
    `PrimaryPart` and `PivotOffset`, then test the thrown ball, not only the held one.
  - **Measuring a throw:** sample the distance between the skin and the flight copy every frame. To get a still of a
    fast-moving ball, freeze an anchored clone mid-flight and aim the camera from `BindToRenderStep`. Waiting to
    capture by timing fails, because Studio gets minimised.
  - Details are in the repo at `assets/props/football/README.md` (commit 63e3e80 on `launch`).
- **2026-11-29: Wordless screenshots are bug reports (Ap State round 2).** the user sent 7 close-ups without text, and every
  one was a fault:
  - Benches across the tunnel. `FindFirstChild` returned a same-named part from another section, so find parts by name
    AND position.
  - Sheer green wedge sides. Hide slope sides inside buildings or leave flat grass.
  - Canopies through canopies. Push trees apart instead of deleting them.
  - Rocks taller than the wall.
  - Seat standards at segment breaks, drawing dash noise.
  - The `Universal` stud and hole pattern reading as broken studs on light walls.
  
  Details: [[Team stadiums (2026-11-29)]], "Ap State round 2".
- **2026-11-29: Stepped grass reads as bleachers; smooth it (Ap State QA round 1).** A hill made of flat steps looks like
  seating in a stadium. Build it from WedgePart slopes that get flatter toward the top, and give anything standing behind
  a crest a plinth you can see from the field. Mountains look rounder as stacked cylinders in one colour than as striped
  octagons. Place windows only where an overlap test hits nothing but their wall. Check the original map for nearly
  transparent overlays that wash out the paint. Details: [[Team stadiums (2026-11-29)]], "Ap State QA round 1".
- **2026-11-29: Field and wall lettering must look like decals, and photos must be current (Ap State v3).** Pixel-stroke
  letters were rejected next to Michigan's decal-like end zones. Use SurfaceGui text (heavy italic font, outline,
  `MaxDistance` 3000, TextSize 100 + UIScale for big words) and logos built from smooth cylinders and wedges. The north end
  had been built from a 2019 photo; check the photo's season. Details: [[Team stadiums (2026-11-29)]], "Ap State v3 polish".
- **2026-11-29: Build a real place from photos, not from a description (Ap State v1 rejected).** "It doesn't look
  anything like what I see online ... the trees are very low quality ... I don't even know what the red buildings are."
  Open real photos first (aerial, stands view, each building), keep Michigan's light palette and detail level, use the
  lobed trees and pines, a forest mass and rounded dome mountains. Details: [[Team stadiums (2026-11-29)]], "Ap State v2".
- **2026-11-29: One stadium per team (Ap State first).** Each team gets a stud stadium based on its real one, with the
  off-brand name and an original emblem. Text on a stand runs along −s, or it comes out mirrored. Facade letters need
  strokes of 1.6 studs or more with depth. A same-named `AS.model` merges props into one model. Mountains must be
  tall to clear the stands. Full recipe and team list: [[Team stadiums (2026-11-29)]].
- **2026-11-29: Football defenders from the user's old player models (Quarterback Empire).** Full write-up:
  [[Football defenders (2026-11-29)]]. The fully geared players are in `Downloads/Stadium.rbxlx` under
  `ReplicatedStorage.RTGOpening.Players`: R6 rigs with no scripts. Their jersey and helmet textures are opaque and carry
  logos, so for "no logos" clear them and colour the MeshParts instead.
- **2026-11-29 — Field and sign corrections on the stadium (pass 3).** Stripe edges ("creases") go exactly under the
  painted lines. Stud textures start at one corner of each face, so size parts to end on whole studs at the edges you
  can see. Thin sign pixels disappear at distance; merge them into strokes and make the strokes deep. Only the inside
  of a stadium matters, and a cartoon sky reads as childish. Details: [[Stud stadium (2026-11-29)]], "Pass 3".
- **2026-11-29 — Cover facet joints, don't overlap them ("fix stuff like this").** On a curved build made of
  straight 15° facets, the pieces meeting at each joint show clashing studs and jogging stripes. Put a deliberate piece
  on the joint: a pier on walls, a column on buildings, an inlay on floors, and in seating make the joints the aisles.
  Signage letters stay plain Plastic: studs break pixel letters into dashes from a distance. Details:
  [[Stud stadium (2026-11-29)]].
- **2026-11-29 — Studding a whole map made of meshes (the stadium).** Full write-up: [[Stud stadium (2026-11-29)]].
  Measure the original first (here from its handrail meshes, since raycasts hit the meshes' collision boxes), then
  rebuild with Parts on the same footprint. Curves become 15° facets, every part gets a stud MaterialVariant by role,
  and the originals move to ServerStorage. Before moving a folder out, check it for things that aren't the stands:
  the field logos were inside it. Finish with the map audit and an automated coplanar sweep down to 0.
- **2026-10-18 — Build in CHUNKS, never voxel/pixel-by-pixel.** First model (a T-rex from a ChatGPT turnaround
  sheet): I sampled the sheet into a voxel grid and laid one brick per pixel. It matched the silhouette and colours
  but looked like a pixelated picture ("holy fuck this shit is ass ... you are legit building it one block by
  block"). The method is the skill's: each body part is its own chunky MASS (`box()` shells of wall-like bricks of
  random length, rows ~1.4 units, protruding 0.03–0.35, several shades), and the features are separate pieces:
  brow ridges, black eye sockets with Neon eyes, teeth as separate white blocks WITH GAPS, a red mouth, a hinged jaw,
  claws, spikes. Target look = the developer's friend's models (scarecrow, three-headed red dog, fire wolf):
  `Media/stud-target-look.png` in the vault. Use the reference sheet for proportions and colours, not as pixels.
