# The Spine's ground in ~10 m pieces (VR-STATUS Next 7): frame budget before and after

Measured 2026-12-25 in the stand-in headset (`tools/xr-standin.js`, simulated Quest 2, floor tier), headless SwiftShader.
Counts only: frame time is never certified here. Base: `main` `7c5063fb`. Head: `loop/vr-spine-ground`.
Triangles are per frame, both eyes; calls are stereo-submitted. Quest 2 lines: 350,000 triangles, 160 calls.

## What changed
A ground longer than 15 m (the Spine, 155 m; the nine Age corridors, 51 m) keeps its one mesh and its one draw call per
eye, but its triangles are sorted into pieces about 10 m long, and each eye draws only from the first to the last piece its
frustum touches (`world.js` `groundPieces`, `groundSpan`). The vertices are not touched. The pilot rooms (11.6 m) and the
entrance hall (8 m) are not cut.

## Why one mesh, not one mesh per piece (measured)
The first build made each piece its own mesh. At the Spine (`tools/vr-draw-ledger.js`, "@rotunda+30") that cost **34 more
draw calls looking along the Spine (134 → 168, over the 160 line)** and up to 34 more at 45° and 315°, because every piece in
view is a draw per eye. JSON kept: `audits/vr-draw-ledger/2026-12-25-spine-separate-meshes-tried.json`. The one-mesh build
keeps the calls where they were. Its range runs from the first to the last piece in view, gaps included, so it could in
principle draw a little more ground than separate meshes; measured again, it does not here: at 135°, 180° and 225° the
one-mesh head draws exactly what the separate-mesh build drew (161,664, 119,382 and 117,954 triangles). An earlier version of
this report said "at 180°, 138k triangles against 119k"; that 18k was a creature mesh in view in this PR's first head run,
not the ground (correction from the review of #260, VR run 2026-12-25 18:13, `reviews/loop/2026-12-25-vr-run-1813-review-260.md`
on `review-log`).

## `tools/vr-draw-ledger.js` at the Spine ("@rotunda+30")
| Heading | base calls / triangles | head calls / triangles |
|---|---|---|
| 0° (along the Spine) | 134 / 386,712 | 134 / 368,188 |
| 45° | 102 / 297,368 | 102 / 236,488 |
| 90° | 92 / 279,116 | 94 / 208,772 |
| 135° | 146 / 256,628 | 148 / 179,880 \* (146 / 161,664) |
| 180° (back) | 234 / 202,422 | 236 / 137,598 \* (234 / 119,382) |
| 225° | 188 / 200,994 | 190 / 136,170 \* (188 / 117,954) |
| 270° | 82 / 299,228 | 84 / 222,460 \* (82 / 204,244) |
| 315° | 92 / 317,480 | 92 / 256,600 |

\* The head column at these four headings includes a `MeshPhongMaterial` mesh in the Spine, 18,216 triangles in 2 calls (one
per eye), that was in view in this PR's head run only (it is in `audits/vr-draw-ledger/2026-12-25-spine-ground-pieces.json`;
the ground is `MeshBasicMaterial`). In brackets: the same heading re-measured on the same head (`2939c456`) by the review's
run (VR run 2026-12-25 18:13), without that mesh: 2 calls and 18,216 triangles fewer, the calls equal to the base. The review
lists 135°, 180° and 225° in full and gives all four headings as 2 calls and 18,216 triangles fewer than this table; the
bracketed 270° figure is computed from that.

Every heading draws 18k–77k fewer triangles (with the re-measured figures, 83k–95k fewer at the four starred headings). **Still over:** looking along the Spine, 368k (line 350k): with the whole Spine
in view, the ground cannot be culled; what is left there is mostly plants (a look question for Carter, Next 7's note).
Calls: +2 calls at 90° and at the four starred headings are creature noise (a creature in view in one run and not the
other; ±2 calls between runs is the known noise level, `2026-12-21-swarm-cull.md`); at the starred four it is the mesh
above, and re-measured the calls equal the base. The ground itself is still one call per eye. 180°/225° stay over 160 calls (234 and 188, as
in the base): those are not the ground.

## `tools/vr-frame-budget.js` (JSON: `2026-12-25-base-7c5063fb.json`, `2026-12-25-ground-pieces.json`)
Saved per heading (calls / k triangles), headings 0°…315°:

| Place | worst calls | worst triangles | saved per heading |
|---|---|---|---|
| Rotunda — arrival | 146 → 146 | 229136 → 212496 | 0/17, 0/78, 0/89, 0/0, 0/0, 0/0, 0/89, 0/78 |
| Rotunda — centre | 134 → 134 | 238060 → 221420 | 0/17, 0/72, 0/89, 0/0, 0/0, 0/0, 0/89, 0/72 |
| ch02 Egypt — doorway | 144 → 144 | 304518 → 288502 | 0/16, 0/16, 0/13, 0/13, 0/13, 0/0, 2/0, -2/10 |
| ch02 Egypt — mid-room | 122 → 122 | 298318 → 293618 | 0/16, 0/16, 2/22, 2/19, 2/16, 2/6, 0/3, 0/16 |
| ch03 Mesopotamia — doorway | 110 → 110 | 340862 → 324846 | 0/16, 0/16, 0/0, 0/0, 0/13, 0/13, 2/19, 0/16 |
| ch03 Mesopotamia — mid-room | 100 → 98 | 333038 → 325674 | 0/16, 2/22, 2/9, 2/6, 0/10, 2/19, 2/22, 0/16 |
| Wing II corridor (sightline into ch02/ch03) | 186 → 184 | 704416 → 609784 | 2/95, 0/95, 0/33, 0/33, 0/88, 0/82, 0/88, 0/95 |

Over all 56 views: 22 calls and 1,702k triangles fewer. The rooms gain from the corridor grounds behind their doors. **The
Wing II corridor is still the known hard fail** (705k → 610k; hard line 500k). 0 script errors in both runs.

## Invisible (`tools/ground-pieces-check.js`)
At five views where a cut ground is on screen, the museum's last frame is drawn twice in the page with nothing moving in
between, once with the pieces and once with each ground drawn whole: **0 of 576,000 pixels differ** at every view. A
negative control (only each ground's first piece) changes 3,700–75,000 pixels, so the comparison can fail. Screenshots
taken seconds apart cannot be compared (the flames flicker and creatures move): a first try that way differed everywhere,
including ch02, which is not cut.
