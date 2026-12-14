# How to model (stud style)

How we build brick/stud-style models for Dimensions. Taught by you on 2026-10-18 from your friend's workflow and
skill. Full method: [[SKILL]] (in `Skill - stud models`, translated from your friend's Polish original).
Lessons as you correct Claude: [[Modeling — start here]].

## What "stud style" is
Characters, mobs and props built like LEGO from chunky toy bricks with visible studs: uneven stacked layers that stick
out a little, a few shades per colour with darker gaps between bricks, glossy plastic, glowing eyes, a thick black
outline in the art. The bricks themselves are the detail, not smooth meshes or plain parts. The game's HUD and lobby
floor already use studs, so it fits Dimensions.

## The 5 steps
1. **You: the concept image in ChatGPT.** Attach a screenshot of an existing stud model as the style reference and
   paste Prompt 1 with your description.
2. **You: the turnaround sheet**, in the same ChatGPT chat with Prompt 2 (front, side, back, 3/4). Send both images
   to Claude.
3. **Claude: build it in stud style** in Roblox Studio, 1:1 with the images (your friend: use Opus 5.5 at medium effort
   or higher).
4. **Animation:** send Claude an animation reference video and ask for animations like it. Then have Claude save what
   it learned as a new skill (e.g. "stud skill").
5. **Repeat:** make more and more models, and correct every mistake. The quality gets good through corrections. Every
   correction goes into [[Modeling — start here]].

## Prompts
**Prompt 1: concept** (attach a stud-style image as the style reference)
```
Use the attached image only as a style reference (same chunky brick/stud style, thick black sticker outline, lighting) — create a completely new character.

[DESCRIBE IT: what it is, colours, eyes, accessories, pose]. Built entirely from chunky toy bricks in Roblox stud style. Every brick has small square stud outlines. Bricks stacked in uneven, slightly protruding layers. Colours in several shades with darker recesses. Glowing eyes. Full body visible, 3/4 front view, centered, studio lighting, glossy plastic, thick black sticker outline, plain black background, no text.
```
**Prompt 2: turnaround** (same chat)
```
Now make a character turnaround sheet of this exact character: front, side, back and 3/4 view side by side, same scale, plain black background.
```
Your friend's example (T-rex): "A T-rex dinosaur built entirely from chunky toy bricks in Roblox stud style. Every
brick has small square stud outlines. Bricks stacked in uneven, slightly protruding layers. Body in saturated orange in
several shades with bold dark brown tiger-like stripes across the back, tail, head and thighs, and a cream-yellow belly
and throat made of horizontal brick plates. Big blocky head with a wide open jaw full of crooked cream-white blocky
teeth, a dark red tongue, glowing yellow eyes under angry brick brow ridges, and small nostril holes. Tiny two-fingered
arms with dark claws, powerful thick legs with three big dark claws on each foot, a long heavy tail with stripes reaching
toward the ground. A row of small dark brown blocky spikes running down the spine from the head to the tail tip.
Standing in a powerful roaring pose, leaning slightly forward. Full body visible including the whole tail, 3/4 front
view, centered, studio lighting, glossy plastic, thick black sticker outline, plain black background, no text."
Don't recreate known characters from games or films.

## What Claude does in step 3 (the method, short)
- **Analyse the reference**: proportions from the turnaround, details and colours from the concept. Videos are cut into
  frame grids to see what moves.
- **Build in bricks**: every shape is a shell of real bricks (wall pattern, random lengths, each sticking out
  0.03–0.3), with the stud texture `rbxassetid://7447638591` on each brick's outer face, tinted ~0.5× the brick colour
  so it shows. Colours are calibrated to the game's lighting by measuring a test ramp.
- **Recipes**: angry brows, black eye sockets with Neon eyes (never BillboardGuis, never PointLights in characters),
  teeth with gaps, a separate jaw on a hinge, ears that sink into the skull, collars with spikes, tails as jointed
  segments, skeletons, swords and shields, round shapes like pumpkins and hats.
- **1:1 comparison loop**: screenshot from the reference's angle, put it side by side with the reference, list the
  differences, fix them, repeat. Check the side and the back too. Show you the comparison at the end.
- **Nothing floats**: a test proves every part touches the rest of the model as one connected piece; during
  animations the joints (shoulder, elbow, weapon, jaw, hips) are checked every 0.1 s.
- **Safety**: back up to ServerStorage (`Name_v1`, `_v2`…) before a rebuild; don't touch lighting unless asked;
  insert Creator Store models only into ServerStorage and remove any scripts in them; when you say delete, move it to
  ServerStorage instead.

## Animation (step 4)
- A client script moves the whole model every frame (anchored parts, one bulk move), only near the camera.
- **Idle**: sway, breathing, looking around on a spring, jaw snaps, flickering Neon, waving capes, the head tracking the
  nearest player.
- **Actions**: keyframed (overhead slash, sword windmill, shield bash, laugh, roar, howl with sparks, sniffing,
  stretch…) picked at random with weights.
- **Calm tails** (a gentle wave root to tip, about 2° per joint); jaws open at most ~38° or they look torn off;
  multi-headed creatures roar one head at a time.
- Test switches `DbgAction` / `DbgT` freeze an action frame for screenshots; removed after testing.

## For Dimensions specifically
- Playtests save to your real save: Claude never grants anything to test.
- The game's mobs run on its own mob pipeline (MobAI, MobPoses, the mcpack rigs). A stud model is a display piece
  (lobby, cutscene, showcase) unless you say it should become a playable mob.
- Use the game's colours, measured under its lighting (day lobby and night waves look different).
