# Hair

"Hair is the hardest thing to model — anime hair, stylized hair, hair cards." (PyroDev, after
studying stylized hair for two weeks.) You turn a 2D drawing into 3D that must read from every
angle. It looks ugly until it's 90 % done; push through the blockout.

## 1. Pick the method
| Method | Best for | Source | Pros | Cons |
|---|---|---|---|---|
| **Poly strands** (extrude tubes/triangles) | Short-to-medium anime hair, spiky hair, bangs (Sasuke) | PyroDev | Full vertex control, one clean connected surface, lowest tris | Slow (2–3 h), needs judgement |
| **Curve strands** (path + triangle bevel) | Long hair where each strand is visible (Gyro Zeppeli), many similar locks | Chefo | Fast to place and re-flow, thin all strands at once via the profile | Must convert and stitch afterwards; easy to over-tri |
| **Curve spikes** | Wild manga spikes (Sukuna), fur ruffs | ScopedOrel | Very fast for many spikes | Many loose pieces; tri count; less "one surface" |
| **Flat neon** (any of the above + black Neon in Roblox) | Very dark hair, flat-shaded look | PyroDev | No texture needed | Only works for near-black hair |

Industry standard for anime/stylized hair is one **connected** surface (PyroDev): curves alone give
loose strands that "can't connect to each other" — so curve methods end with convert + stitch.

## 2. Universal rules
1. **Two base shapes only:** a **triangle** (3 verts — most strands) and a **tube** (5 verts — puffy
   strands). Extrude them along the strand, attach to the top, then fix the top.
2. **Overall shape is round**, not flat or tall. Side bangs never go straight back — they slope
   down, then rotate toward the back.
3. **The centre line of each strand controls its flow** (its spine). Curve that line first.
4. **Everything grows from the crown** (top-back of the head) and gravity pulls it. All bangs meet at
   one connection point at the crown.
5. **Bangs first** — the front view carries the character; the back is easier.
6. **Plan the hairline early.** Moving it at the end ruins the shape.
7. **Taper big → small** along a strand; never small → big → small.
8. **Middle strand thickest** in a bang group. Give strands real thickness (extrude the back faces,
   merge) so the side view isn't paper.
9. **Back of head: larger strands.** Many small strands look messy. Pattern: one centre strand, one
   side strand, repeat. Bottom strands get smaller. Transition top→bottom: pointing up → straightening
   → bending down.
10. **Don't start many strands from the exact same point** — it reads as a fan.
11. **Leave a separation gap between bangs** — it adds a lot of structure.
12. **Break symmetry at the end:** apply Mirror, then move individual strands, make one side longer,
    swirl a big strand. (Chefo: make some strands different on each side — "creates an illusion".)
13. **Adapt to Roblox:** fit the fat Roblox head, raise/shorten hair that would stab the shoulders or
    clip the shirt's back. Hide the top under a hat if there is one (Chefo).
14. **No Subdivision Surface during the blockout** — fewer verts = more control (PyroDev). Subdivide
    by hand only where a curve needs more loops at the end.

## 3. Poly-strand workflow (PyroDev, ~2–3 h)
1. Isolate the head (/), MatCap shading, snapping to vertex on, Mirror modifier with clipping.
2. **Rough blockout of the bangs** from triangles/tubes: duplicate a strand, S/G/R it, extrude down,
   S 0 for the tip, GG slide, merge At Center/At Last to connect to the neighbour.
3. Change views constantly; fix shape as you go. Check the side view often (Roblox heads are wide).
4. Exaggerate signature forms (forehead bulge, a strand almost inside the face).
5. **Side bangs** next: slope, then rotate back; clean transition into the main mass.
6. **Back strands:** duplicate a bang row (Shift+D, P to separate), extrude up to the crown, magnet/
   snap to connect. Either fill a smooth base cap and extrude spikes out of it, or build the back
   entirely from spikes (easier for spiky hair). Strands at the ear: push back, keep a bit of puff.
7. **Fill the gaps**: merge by distance, F to fill, connect triangles. "It's like a puzzle."
8. **Bottom ring**: small strands around the nape (5-vert pieces, S Z 0 to flatten, duplicate around).
9. **Refine** (the transformation from "Lego" to good): subdivide the bang strands once, make them
   thin, flatten one side, bevel edges that need roundness, scale on Y so it isn't bulky.
10. Backup collection, **apply Mirror**, merge by distance, then **de-symmetrize**.
11. **Cap the inside:** fill only what a player can see looking up under the hair (forehead area,
    sides); for the back, select the bottom ring, extrude, scale to 0 to close.
12. Sculpt mode → Move brush for last tweaks. Then 30 minutes of compare-and-nudge.
13. Shade Auto Smooth (or Smooth + sharp), check in flat shading from every side.
Budget: PyroDev's Sasuke hair ≈ 1.1–1.3k tris.

## 4. Curve-strand workflow (Chefo, long hair)
1. Add → Mesh → Circle, **Vertices 3** (a triangle). Apply transforms. Convert to Curve.
2. Add → Curve → Path. Path → Geometry → Bevel → **Object** → pick the triangle → triangular strand.
3. Scale the triangle profile = every strand thins at once.
4. Mirror modifier on the path (mirror object = head).
5. Delete path points you don't need (fewer points = easier control, fewer tris) but keep enough to curve.
6. Curve shortcuts: select two points, **S then 0** to pinch to a point; Alt+S on points changes radius
   (taper).
7. Study the reference: how hair lays on the back, connects to the head, how each strand overlaps
   the last. Place strands close; leave small gaps (filled later).
8. Make strands different on each side.
9. Lower each curve's **resolution to 4–6** (5 is typical).
10. Convert all curves to mesh, remove mirrors for now, join, merge vertices that touch, dissolve
    unneeded edges, align edge loops with neighbouring strands, fill gaps.
11. Hide the top under the hat.
Script equivalent:
```python
prof = rc.profile_curve("HairProfile", sides=3, radius=0.2)
s = rc.hair_strand([(0,0.05,5.25), (0.4,0.3,5.1), (0.8,0.5,4.4)], profile=prof, taper=(1,0), name="Head_Strand1")
# ... more strands ...
hair = rc.curves_to_mesh(strands, join_name="Head_Hair")[0]   # joined + merged by distance
```
Use `sides=5` for puffy tube strands.

## 5. Spiky manga hair (ScopedOrel)
Curves + Mirror following the reference, many thin tapered spikes in layers; vertex paint for quick
colour (white strands, red tips/under-layer on Kokushibo). Sculpt pass optional for clumping.
Texture: paint strand highlights and dark roots in Substance.

## 6. Hair texturing quick guide
- Flat black Neon (only very dark hair).
- Anime shading = the same as clothes (see `character-texturing.md`): base colour, a hard-edged shadow band
  under each strand overlap and at the roots, a few highlight strokes following strand flow, darker
  underside.
- Gradient tips (white → red) via a vertical gradient fill + mask in Substance, or vertex colours.

## 7. Hair checklist
- [ ] Reads as the character from front and side in a silhouette check.
- [ ] Crown point clear; strands flow from it; bangs separated.
- [ ] No fan of strands from one point; back uses large strands.
- [ ] De-symmetrized; one side longer somewhere.
- [ ] Inside capped where visible; no holes when viewed from below at gameplay angle.
- [ ] Doesn't clip through hat/shoulders in idle and walk.
- [ ] ≤ 2k tris for normal hair.
