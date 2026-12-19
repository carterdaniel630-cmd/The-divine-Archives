# Plant and stone scatters culled on their own bounds (VR-STATUS Next 9), 2026-12-14

Measured in the stand-in headset (`tools/xr-standin.js`, simulated Quest 2, floor tier), headless SwiftShader. Counts only:
frame time is never certified here. Base: `loop/vr-floors-egypt` `ea457cac` (#210, which this branch is built on).
Triangles are per frame, both eyes; calls are stereo-submitted. Quest 2 lines: 350,000 triangles, 160 calls.

## `tools/vr-frame-budget.js` (JSON beside this file)
| Place | Triangles per heading, base → branch (8 headings, 45° apart) | Worst calls |
|---|---|---|
| Rotunda, arrival | 260716 260608 255224 166088 166482 169666 258034 259800 → 260116 260008 227984 87608 88002 91186 230794 259200 | 152 → 148 |
| Rotunda, centre | 269640 260256 254364 172320 175822 175846 262996 269284 → 269040 259656 253764 93840 97342 97366 262396 268684 | 146 → 138 |
| ch02 Egypt, doorway | worst 316678 → 316678; others up to 3,600 fewer | 144 → 144 |
| ch02 Egypt, mid-room | worst 314150 → 313038; others up to 3,600 fewer | 128 → 126 |
| ch03, doorway | worst 353022 → 353022 (over Q2, unchanged); others up to 3,600 fewer | 110 → 110 |
| ch03, mid-room | worst 351358 → 347758: **now within the Q2 line** | 102 → 104 (a 2-triangle splash ring from a leaping fish; not culling) |
| Wing II corridor | 733992 704084 702812 697760 652824 696636 693720 694084 → 733992 687620 559196 548528 440144 623972 626672 630636 | 192 → 188 |

## `tools/vr-draw-ledger.js` at the Spine ("@rotunda+30")
Base: 405412 379428 379392 381944 374242 372814 382652 382688 triangles; calls 140 116 108 166 256 210 94 102.
Branch: 401092 316068 316032 318584 263794 262366 335564 335600; calls 138 108 100 158 240 194 86 94.
Seven of eight headings are now under the 350k line. **Still over:** heading 0° (looking along the Spine, 401k) and the
draw calls at 180°/225° (240/194). Looking along a 155 m hall, every scatter is in view, so culling cannot help there; that
needs fewer far plants or fewer pieces (Next 10 and a look question), not bounds.

## Why the sphere is widened, and the proof it is needed
The vertex shader moves stems after culling (sway at the strongest gust; plants parting at your feet). Without widening,
the bounds check (`tools/ground-check.js` item 6) fails: stems reach up to 0.48 m outside (ch02 0.481, Spine 0.421, ch03
0.411, corridor 0.075; negative control run with the widening set to 0). With it, every stem at its furthest stays inside.

Not measured: the culling cost on the CPU (one sphere test per scatter per eye, about 20 meshes in view).
