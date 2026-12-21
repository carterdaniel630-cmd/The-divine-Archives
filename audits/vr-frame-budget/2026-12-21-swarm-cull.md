# Swarm culling (VR-STATUS Next 7): frame budget before and after

Measured 2026-12-21 with `tools/vr-frame-budget.js` (stand-in Quest 2, SwiftShader; counts, not frame time). Base: `loop/vr-deeper-water` `62fcf0f4` (#242). Head: `loop/vr-swarm-cull`. JSON: `2026-12-21-base-62fcf0f4.json`, `2026-12-21-swarm-cull.json`.

Per view: draw calls and triangles (both eyes) saved, at the eight headings 0°…315°. Worst view per place in the first columns.

| Place | worst calls | worst triangles | saved per heading (calls / k triangles) |
|---|---|---|---|
| Rotunda — arrival | 148 → 146 | 260116 → 234736 | 0°: 2/25, 45°: 2/25, 90°: 6/56, 135°: 4/31, 180°: 4/31, 225°: 4/31, 270°: 6/56, 315°: 2/25 |
| Rotunda — centre | 138 → 134 | 269040 → 243660 | 0°: 2/25, 45°: 2/25, 90°: 4/44, 135°: 4/31, 180°: 4/31, 225°: 4/31, 270°: 4/44, 315°: 2/25 |
| ch02 Egypt — doorway | 144 → 144 | 316678 → 316678 | 0°: 0/0, 45°: 0/0, 90°: 2/6, 135°: 4/31, 180°: 4/31, 225°: 4/31, 270°: 4/31, 315°: 0/0 |
| ch02 Egypt — mid-room | 126 → 126 | 313038 → 313038 | 0°: 0/0, 45°: 0/0, 90°: 0/0, 135°: 0/0, 180°: 4/6, 225°: 2/6, 270°: 0/0, 315°: 0/0 |
| ch03 Mesopotamia — doorway | 110 → 110 | 353022 → 353022 | 0°: 0/0, 45°: 0/0, 90°: 4/31, 135°: 4/31, 180°: 4/31, 225°: 4/31, 270°: 2/6, 315°: 0/0 |
| ch03 Mesopotamia — mid-room | 102 → 104 | 347758 → 347758 | 0°: 0/0, 45°: 0/0, 90°: -2/0, 135°: -2/0, 180°: 0/0, 225°: 2/6, 270°: 2/6, 315°: 0/0 |
| Wing II corridor (sightline into ch02/ch03) | 188 → 186 | 733992 → 727920 | 0°: 2/6, 45°: 6/32, 90°: 6/32, 135°: 12/76, 180°: 14/77, 225°: 14/77, 270°: 6/32, 315°: 6/32 |

Over all 56 views: 164 draw calls and 1187k triangles fewer in total.

**Noise:** creatures move at random, so a swarm can be in view in one run and not in the next. A second run of the head (`head2`, not committed) differed from the first by ±2 calls and ±6k triangles (one swarm) at 11 of 56 views, up to ±18k in the corridor. The two views where the head drew 2 calls more than the base (ch03 mid-room, 90° and 135°) are this noise: the triangles there were equal.

**Worst views are unchanged** (they see the whole room, swarms included). The Wing II corridor is still the known hard fail (734k → 728k triangles); its fix is the ground, not the creatures (VR-STATUS Next 8).

0 script errors in both runs.
