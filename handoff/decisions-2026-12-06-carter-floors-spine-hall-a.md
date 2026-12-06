# Carter, live, 2026-12-06 ~14:05 UTC: "a" — floors: Spine and entrance hall get Egypt's ground at your feet

Given in VR loop session ..01HFWzTotNHes3D5yyH6u5Kb, answering its one question (`replies/vr/2026-12-06-1405-floor-match.md`,
VR-STATUS → Needs Carter): "Egypt's ground-at-your-feet covers the pilot rooms. Carry it to the Spine and the entrance hall
too? (a) yes, both (recommended: they are the walk to the pilot rooms); (b) Spine only; (c) leave them under glass. The
Rotunda keeps its planetarium floor either way."

## Reading
**(a): build yes** to give the **Spine** and the **entrance hall** the same treatment as Egypt (ch02): ENV `feet` in
`docs/museum/world.js` (ground raised to the floor, water just below it, no glass), with the same checks as the pilot
grounds (`tools/ground-check.js`: land at the floor and never above it, a shallow bed, no creature left below, the
water-share rule from `loop/vr-floors-match-egypt`). This widens the floors work, and only the floors work, to those two
spaces; it brings no other VR feature to them. The Rotunda keeps its planetarium floor. Every other room stays under glass.

## Unchanged
- VR, per item: the floors PR (#210, with the ch03 marsh fix folded in) merges only on Carter's yes for that PR, under
  LOOP.md "Merging" (independent review PASS 0 by a run that wrote none of it, GitHub green incl. Lighthouse, local checks).
- Measure before and after: draw calls and triangles in the Spine and the hall (`vr-draw-ledger.js`, `vr-frame-budget.js`),
  before/after shots flat and headset stand-in, floor-match table re-run. If the Spine's long ground (≈ 60 m) breaks the
  headset budget, surface it rather than trimming the look.

## For the VR loop
Fold into VR-STATUS → Next 2: after the marsh fix is folded into #210, add `feet: true` for `spine` and `hall` on the same
branch (one PR for the floors piece), extend `ground-check.js`'s list to them, and leave a room outside the route (ch05)
as the under-glass control.
