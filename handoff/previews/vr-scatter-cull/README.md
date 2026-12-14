# Preview: VR-STATUS Next 9, plant and stone scatters culled on their own bounds (2026-12-14 VR run, 02:11 schedule)

**Why this is a patch, not a branch:** the commit of this work to `loop/vr-scatter-cull` was refused by the session's safety
check. LOOP.md "Fewer refused steps": never retry a refused step another way; save it as a diff here. Inferred (not stated by
the check): the commit message carried the session's attribution trailer, which names a model, and CLAUDE.md says no model
names in commits. The next run should commit with no model name in the message.

**Apply:** `git worktree add ../wt-cull -b loop/vr-scatter-cull ea457cac` (that is `loop/vr-floors-egypt`, #210, which carries
#212 and #213), then `git apply --index handoff/previews/vr-scatter-cull/scatter-cull.patch` from inside it (path relative to
the staging checkout). 8 files.

**What it changes**
- `docs/museum/world.js`: each scatter InstancedMesh gets `scatterBounds()` instead of `frustumCulled = false`: three.js's
  sphere round the placed instances, widened by the furthest the vertex shader can move a stem (sway at the strongest gust,
  `1.5 * (1 + DAY.GUST) * amp * y^2 * hypot(2, 0.5)`, plus `PART.LEAN` where plants part), times 1.69 (largest axis scale an
  instance gets). Tags `userData.scatter` for the check.
- `docs/museum/app.js`: `__MU.scatterBounds(id)` check hook (independent: uses each instance's real scale, every vertex).
  Cache keys: `world.js?v=14` (app.js and fauna.js, both must match or the module loads twice), `fauna.js?v=17`;
  `docs/museum.html` `app.js?v=79`. These are past #224's 78/13/16, so stacking after #224 is a one-line conflict on each key.
- `tools/ground-check.js` item 6: every scatter culled, no stem at its furthest reaching outside its sphere (0.1 mm float
  tolerance).
- `audits/vr-frame-budget/2026-12-14-*`: base and branch measurements, and the summary `.md`.
- Not touched: creatures (`fauna.js` swarms keep `frustumCulled = false`; #212/#213 change that file, so after they merge),
  the lamp bulbs (`app.js:571`, scene child "109", 92 spheres, 14.7k triangles in both eyes, drawn from the Spine though its
  cell ch06 is not seen).

**Checked on the working tree (base `ea457cac`)**
- Full build order: no diff. verify 19/19. Framework tests 51/51. `review-checks --base origin/main --build` 9/0/0.
- `ground-check.js` 960 px all pass incl. item 6 (Spine, ch02, ch03, corridor, hall; ch05 control); 390 and 360 px all pass
  when run on their own. Run all three widths in one browser, Chromium crashed at 390 px (out of memory, the known creep,
  VR-STATUS Next 8; it happens on `main` too).
- Negative control (widening set to 0, served by route): item 6 FAILS in ch02 (0.481 m out), Spine 0.421, ch03 0.411,
  corridor 0.075; so the widening is needed and the check catches its absence.
- `xr-entry-check.js` 201 ok, 0 FAIL. `xr-portal-check.js` all pass. `museum-baseline.js` 0 script errors; flat draw calls
  hall 35, Bronze Age corridor 80, Egypt 65 (earlier runs 38–40 / 82–84 / 64–65); JS heap 56.8 MB.
- Measurements: `audits/vr-frame-budget/2026-12-14-scatter-cull.md`. Spine: 7 of 8 headings under the 350k line (were 0);
  still over looking along the Spine (401k) and at 240 calls looking back. The frame-budget and Spine ledger runs were taken
  before the check hook and `userData` tag were added (neither affects drawing).

**Not reviewed.** Needs an independent review by a run that wrote none of it, then Carter's per-item yes (new build, VR).
