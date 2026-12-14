---
tags: [pipeline, rules, animation]
---
# R6 animation rules

R6 legs, arms and the head rotate on their own. Clothes must survive that.

1. **Every limb piece needs a COVERED TOP (a lid), like the sleeves.** Keep the limb's top faces in the cloth piece.
   - Gojo v4's trousers dropped them, so the bare leg tops showed when walking.
2. **Seams OVERLAP, never butt.** Lift the lower piece over the upper one by about 0.15–0.2, or drop the upper piece's edge (Gojo jacket `jdrop` 0.14).
3. **No per-leg skirt pieces on characters who wear trousers.** On R6 the halves swing apart, and it "looks kinda like a skirt" (the user's friend, on Gojo).
   - A real robe or skirt ([[Zoro]], [[Ichigo]]'s hakama) is a deliberate design choice.
4. **Close open undersides** (collars, cuffs): a shelf tucked into the body piece, so the camera can't see up inside.
5. **Taper cuffs in at the wrist and ankle**; bell cuffs show skin when swung.

Verify with the posed test in the [[Leak and Clip Checker]] AND in Studio Play, frozen mid-stride ([[Rigging and StarterCharacter]]).
