# Carter, live, 2026-12-07 ~04:28 UTC: "a" — entrance hall: keep the pool, stone rim at the floor

Given in VR loop session ..01HFWzTm2veL, answering its one question (`replies/vr/2026-12-07-0300-floors-spine.md`, and
the push notification of ~04:25 UTC): "Entrance hall floor: its ground is a pool, so with Egypt's treatment you'd stand
over water almost everywhere (89 %; Egypt 28 %). (a) keep the pool but give it a stone rim at floor level, pool in the
middle, about a third water (recommended); (b) open water at your feet; (c) leave the hall under glass."

## Reading
**(a): build yes**, for the floors piece only (PR #210, one PR for the piece): the entrance hall gets ENV `feet` like
Egypt and the Spine, and its `pool` ground is reshaped so the walked floor is a stone (lime) rim at floor level with the
pool in the middle, about a third of the floor water. Same checks as the other grounds (`tools/ground-check.js`: land at
the floor and never above it, a shallow bed, water just below the floor, its koi in the water, water share ≤ 40 %);
move `hall` from ground-check's OUTSIDE list to its PILOT list. Keep ch05 as the under-glass control.
Note: the `pool` biome is also used by other rooms (check `ENV` for `ground: "pool"`, e.g. ch34): change the hall only
(a hall-only biome or a `like: "pool"` variant), so no other room's look changes.
Measure before/after (draws and triangles at "@hall", `vr-draw-ledger.js`), shots flat and headset stand-in.

## Unchanged
- VR, per item: #210 merges only on Carter's yes for that PR, under LOOP.md "Merging" (independent review by a run that
  wrote none of it, GitHub green incl. Lighthouse, local checks). This answer is not a merge yes.
- No other VR feature (no `day`, no new creatures) comes to the hall with it.

## For the VR loop
Whoever holds VR-LOCK on Next 2 (at the time of writing ..01HFWzTkbyDh, lock 04:15Z) folds this into #210 with the
re-sync onto `main` `b5e2b62e`. VR-STATUS → Needs Carter: the hall question is answered.
