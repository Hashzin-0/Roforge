# ChatGPT prompts: R6 arm sculpt reference + height maps

Attach the style image (a sculpted R6 arm block) with prompt 1. Wait for the image, then send prompt 2 in the same chat so the maps match.
Only the RIGHT arm is generated; the left arm is a mirror copy. The sheet has 4 panels (prep_heightmap.py must expect 4: front, back, outer, inner).

R6 arm block = 1 wide x 2 tall x 1 deep studs. Landmark heights, measured from the TOP of the block:
deltoid cap 0-30%, biceps / triceps 25-52%, elbow 52-58%, forearm 58-92%, wrist band 92-100%.

## Prompt 1: clay reference

Create a reference sheet for a 3D sculpt that matches the attached image's style: ONE stylized anime muscular RIGHT ARM ONLY, shaped like a Roblox R6 arm block: a rounded rectangular box exactly 1 unit wide, 2 units tall and 1 unit deep (square cross-section). No hand, no fingers, no torso: flat cut faces at the top and bottom. Grey clay material, sculpting-viewport look, soft studio light, orthographic camera.

Four views side by side on a flat dark grey background. Every view is the same height and scale, sits on the same baseline and is exactly half as wide as it is tall: FRONT view (palm side facing the camera), BACK view, OUTER side view (the side away from the body), INNER side view (the side that faces the torso).

Muscle heights must be exact, measured from the top of the block: the deltoid cap covers the top 30% and wraps over the top edge and onto the front, outer and back faces with a clear front, side and rear head; the biceps (front) and the three-headed triceps horseshoe (back) sit from 25% to 52%; the elbow is a narrow soft band at 52-58% with the elbow point on the back; the forearm runs from 58% to 92%: brachioradialis and wrist extensors thick at the top, tapering toward the wrist, with the flexor group on the front and inner side; the wrist band is the bottom 8%, slimmer and calm. The brachialis peeks out on the outer side between the biceps and triceps.

The muscles must read as ONE continuous sculpted arm, not shapes stacked on a box. Raise them from and carve them into the box like a high relief, with soft rounded muscle bellies and gentle grooves, nothing sharp or pinched. The outline must stay a rounded box (bulges no more than about 8% of the width). The inner side is calmer and flatter than the outer side. No text, no labels, no watermark.

## Prompt 2: height maps (same chat)

Now convert exactly these four views into grayscale HEIGHT MAPS (displacement maps) for 3D: pure white = most raised, 50% grey = the flat box surface, black = the deepest grooves. Keep the exact same layout, size, proportions, landmark heights and alignment as the reference. No lighting, no shadows, no shading, no ambient occlusion, no outlines: only height. Background outside the arm pure black, with clear black gaps between the four views. Broad smooth gradients over the muscle bellies (wide rounded crests, not pointed peaks), soft darker lines in the creases.
