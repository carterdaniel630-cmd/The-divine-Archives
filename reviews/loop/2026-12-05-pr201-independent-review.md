Batch: VR loop independent review, PR #201 (the golden Pilgrimage arch leaves VR; Carter's walk item 1)
Reviewed: 2026-12-05
Auto-pass: SUSPENDED (reviews/status.json, audit 2026-11-28: rolling accuracy 72%, below 90%)
Covers: loop/vr-arch-exit@8f4e128b
Summary: 0 passed, 0 fixed, 1 needs you (would pass: 0 findings).

Who reviewed: a scheduled VR loop run (session ..01HFWzTmKpemTUQ2aA6SetSD). It wrote, re-synced and committed none of
#201 (built by ..01HFWzTogXQ63cKGkaoEWEry). LOOP.md "Merging" 1. The reviewer skill was not loadable in this session;
the review follows reviews/REVIEWER.md §3–§4 directly.

What changed (origin/main 228ac964 ... 8f4e128b, 3 files):
- docs/museum/app.js portalTick: in a VR headset, stepping into the golden arch (same zone as the flat museum:
  |x| < 0.62, within 0.22 m of its plane) now asks the teleport's dip-to-dark to run a callback at its darkest point;
  the callback ends the VR session, then calls the flat step-through (gold fade, then the Pilgrimage page). If a dip is
  already running (e.g. the teleport that landed in the arch), the dip is refused and the next frame tries again; the
  arch is marked fired only once a dip is accepted. Flat path unchanged (the same two statements as before, now inside
  the `!xr` branch).
- docs/museum.html: app.js cache key v=62 -> v=64.
- tools/xr-entry-check.js: new section 10 (walk in, teleport in, standing in front does nothing, the session ends once
  before the page changes, flat step-through still works).

Automatic checks (run by this reviewer on 8f4e128b):
- Full build order (stamp-dates, og, vault, chapters, pages, museum, framework, entity registry, sky): no diff.
- tools/verify-*.js: 18/18 pass. framework tests: 51 pass, 0 fail.
- review-checks.js --base origin/main --build: 9 passed, 0 failed, 0 warnings.
- xr-entry-check.js: all 147 pass. With main's app.js and museum.html put back (test file unchanged): 4 FAIL, exactly
  the four headset outcomes (walk-in leaves VR; dip seen; teleport-in leaves VR; session ends once). So the new tests
  test the change.
- xr-portal-check.js: all pass (culling unaffected). vr-perf-overlay-check.js: all pass.
- museum-baseline.js (flat phone): 0 errors; hall 37, corridor 84, Egypt 66 draw calls (builder reported 40 / 84 / 65 on
  the same head; the flat code path is byte-identical in behaviour, so the hall/Egypt difference is run-to-run timing of
  the hall's exhibits loading — inferred, not measured against main in this run).
- GitHub on 8f4e128b at review time: test, guard, checks, links, runtime x2 green; Lighthouse still running.

Code read (REVIEWER.md §4.7, games and 3D):
- dip(cb) (xr-move.js 239) returns false while aiming or dipping, true when accepted; the cb runs once at FADE_OUT
  (update(), fade.moved guard). So the session-end + page change happens once per accepted dip. Checked.
- xr.exit() (xr.js 137) returns a promise and swallows an already-ended session; app.js wraps it in Promise.resolve and
  .catch, then always steps through. Checked.
- Re-fire after return: pageshow (app.js 1561) sets portalFx.fired = true, as before. Unchanged.
- Minor, not a finding: once the session ends mid-dip, xr-move's fade object is left half-run (no more headset frames).
  If the visitor comes back with the browser's Back and enters VR again, the leftover dip finishes as a ~0.1 s fade-in.
  Harmless; noted for whoever next touches xr-move.js.

Checklist (REVIEWER.md §4):
1 Accuracy: no factual claims changed (code and a test). n/a.
2 Lens balance, 3 evidence tiers, 4 contested claims, 5 tone: no prose changed. n/a.
6 Religious sensitivity: no image, model, site or sacred object added; no Pilgrimage site in VR; the arch only leaves VR
  and opens the existing flat page. Pass.
7 Games and 3D: renders, 0 script errors in every headless case (stand-in Quest 2 and flat desktop/phone). Pass.

PASSED   (0)

FIXED    (0)

NEEDS CARTER (1)
  - site:pr201: would pass, 0 findings (auto-pass suspended, so it is listed here). It is a VR piece: merges only on
    Carter's per-item yes, after Lighthouse is green on the exact head; if #197 lands first, a re-sync (cache key, keep
    v=64) and a delta check by a run that did not re-sync.

Accuracy spot-checks
  - none (no factual claims in the diff).

Needs your decision
  - #201: may the golden arch leave VR and open the Pilgrimage page flat (merge once Lighthouse is green)?
