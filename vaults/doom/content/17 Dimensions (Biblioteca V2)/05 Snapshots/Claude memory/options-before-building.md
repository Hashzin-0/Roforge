---
name: options-before-building
description: "For any visual change (icons, UI looks), show the developer options A, B, C first and build only the one they pick"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 6f86ea1b-75c1-443a-802b-90d5f4776364
  modified: 2026-10-23T17:31:01.587Z
---

For a visual change, show options A, B and C (on the canvas, labelled) and wait for the developer's pick; then build
that one. Don't pick for them and ship it.

**Why:** 2026-10-23, after I swapped the left grid's five tile icons straight in: "can you do multiple options you were
suppose to do A,B,C and then put in the one I would like". The Roll screen (A/B mock, they picked A) and the Roll button
(three options, they mixed 1's plate with 2's sparks) went this way and they liked it.

It worked: shown three full grids plus a per-tile A/B/C board, they picked "the design of B but ... the Mobs icon of C"
- mixing across sets is normal, so always letter each item separately.

**How to apply:** per item (each tile, each screen), three real options rendered the way they'll look in game (retrofied
icons on their tile, Studio captures where possible), lettered A/B/C, on the canvas ([[canvas-sync]]); ask which they
want, mixing allowed; implement only the picks. Related: [[ui-redesign-feedback]], [[icons-retrofy]].
