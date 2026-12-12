# VR loop, 2026-12-12 ~20:15–22:30 UTC: Next 1, #210's crash finding → PR #217 (bone textures freed)

Run ..01HFWzTnqb5R (hourly backstop). Took the 12-07 06:13Z VR-LOCK, which was 5 days old and so stale. No new Carter ruling
on VR since 12-07, and no HALT or VR-HALT file.

## The finding, measured
Script (kept outside the repo): one page, the pilot route of hall → Spine (4 steps) → Wing II corridor → ch02 → ch03, three
laps, headless SwiftShader at 390 px. At every stop it sampled RSS for each Chromium process, the JS heap and `renderer.info`.
I ran one browser at a time, alternating `main` `bc31f114` and #210 `f1866483`, three runs each.

| Run | Crashed | Renderer peak | Live textures at ch03 after laps 1/2/3 |
|---|---|---|---|
| main ×3 | 0 / 3 | 2.4 / 2.7 / 3.1 GB | 67/82/97, 58/75/90, 67/82/97 |
| #210 ×3 | 0 / 3 | 2.3 / 2.6 / 2.2 GB | 65/82/97, 67/82/97, 60/75/90 |

- **#210 does not hold more memory than `main`.** At every stop it was the same or lower. In these 18 laps (each one
  through the hall and the Spine) neither build crashed. The 12-07 count of 7 crashes in 13 runs did not repeat. This
  run cannot say why; the 12-07 note says browser checks were run side by side then, which is one known crash trigger.
- **Both leak textures, lap after lap.** A WebGL trace (create, bind, upload and delete, each new texture tagged by its
  source) showed the textures left behind were 8×8 and 12×12 float textures, refreshed every frame. Those are three.js
  bone textures. `world.js` `dropPit` never called `skeleton.dispose()` on fauna.js's jointed creatures. This was
  already on `main`; #210 did not cause it.
- **Most of the renderer's headless growth is garbage that hasn't been collected yet, not a leak.** With GC forced at
  every stop, the renderer sits at 0.85–1.9 GB instead of 1.5–3.1 GB. The JS heap after GC still creeps about 10 MB a
  lap (52 → 64 → 72 MB). That is small and not yet traced (see Next).

## Built: PR #217 `loop/vr-free-creature-bones` `a99ce9d4` (from `main` `bc31f114`)
- `dropPit` also disposes each SkinnedMesh's Skeleton (each creature has its own; none is shared or cached).
  Cache-bust: `world.js` v12, `fauna.js` v12 (it imports world.js), `app.js` v71, past every open VR PR's numbers.
- After the fix, live textures at ch03 were 57 / 55 / 57: flat. Nothing visible changes.
- Checks: full build order, no diff. verify 18/18. Tests 51/51. `review-checks --base origin/main --build` 9/0/0.
  `xr-entry-check.js` run alone: all passed, VR entry hidden without WebXR, 0 script errors. `museum-baseline.js`
  (output written outside the repo): 0 errors; draws hall 40, corridor 84, Egypt 65, the same as `main`.
- Waits on: independent review by a run that wrote none of it (not ..Tnqb5R), GitHub green including Lighthouse,
  and Carter's yes (VR, per item).

## What this means for #210
Its open finding is answered as far as headless testing can go: in 6 runs, with the browser checks run one at a time,
the crash rate did not differ from `main`, and #210 used no more memory. The one real leak found is on `main` and is fixed
in #217. #210 can now go to its independent review (a run that wrote none of it: not ..TotNHe, ..TnDFn, ..Tm2veL or
..TkbyDh). This run wrote none of #210, but it is the run that cleared the finding, so it leaves the review to another run.
