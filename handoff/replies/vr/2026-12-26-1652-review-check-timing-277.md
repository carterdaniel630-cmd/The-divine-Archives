# VR run 2026-12-26 16:52 (scheduled): independent review of #277 (the headset checks' own timing and reporting, tools only)

Filed on `review-log` `ff052ff1` (`reviews/2026-12-26-loop-vr-check-timing-277.md`, copy in `reviews/loop/2026-12-26-vr-run-1652-review-277.md`). PR comment posted. Next run: fix piece 0d (the two markers in stone).

**Review batch, one PR** (VR-STATUS Next 00b: an unreviewed VR PR was waiting). This run wrote none of #277.
Merged nothing. Verdict: **would PASS, 0 findings** (auto-pass is suspended since the 2026-12-20 audit, so it is listed
under NEEDS CARTER as "would pass"). #277 now needs only Carter's per-item yes, after #265 → #268 → #272 → #273 → #275 merge.

Batch: VR, fix piece 0c: the headset checks' own timing and reporting (PR #277)
Reviewed: 2026-12-26
Auto-pass: SUSPENDED (audit 2026-12-20: rolling accuracy 39/49 = 80%, below 90%)
Covers: loop/vr-check-timing@337b50b3
Summary: 0 passed, 0 fixed, 1 needs you (would pass, 0 findings; Carter's per-item merge yes).

## What was reviewed
`a7a5483b...337b50b3` (the piece alone, over #275's head): `tools/xr-site-check.js` (+10/−4), `tools/xr-site-read-check.js`
(+18/−7), `tools/xr-site-sound-check.js` (+4/−2). No file under `docs/` changed; no cache keys. Read line by line with the
surrounding test code (the descending-passage block b, the A2 fade check, the info-point sweep).

## Automatic checks (worktree on `337b50b3`)
- `tools/verify-*.js`: all passed. `node --test framework/test/*.test.js`: 51 pass / 0 fail.
- `review-checks.js --base origin/main --build`: 9 passed, 0 failed, 0 warnings; the working tree clean after the build.
- GitHub on `337b50b3`: 7 of 7 completed and green, Lighthouse included.

## Browser checks (one at a time, this run)
- `xr-site-check`: all passed. The changed step: "stick held 1.3 s, 24 frames", 1.70 m on, 0.85 m down, on its floor.
- `xr-site-sound-check`: all passed; A2 "5 reads in the 0.9 s" (exactly the old floor of 5, which is the variance the
  change answers).
- `xr-site-read-check`: all passed; 34 of 36 reached, and the two not reached now say why: `nfc` 48 spots, the eyes' line
  first met `block` ≥ 0.97 m short; `leaf` 39 spots, first met `granite` ≥ 0.37 m short. Matches the builder's finding (0d).
- **Negative control (this run's own), A2:** a scratch copy of `docs/` with the museum's `duck()` made a no-op (no fade):
  A2 FAILS ("0.0047 at its last running read" against 0.0108 before; the 15% line is 0.0016), so lowering the read count
  from 5 to 3 did not let a missing fade through. (The builder's own negative control for the stick walk also failed, as it should.)
- Not run: museum-baseline, xr-entry-check, xr-portal-check, phone sizes (no site file changed). Frontend-design: no visual change.

## Checklist (REVIEWER.md §4)
1. Accuracy: no factual or sourced text changed (test code and its comments only). pass.
2–5. Lenses, tiers, contested claims, tone: no content. pass.
6. Sensitivity: nothing shown or added. pass.
7. 3D: no page changed; the checks themselves ran with 0 script errors. pass.

## Code reading (what was confirmed)
- Stick walk: held until the head is 1.0 m on along +z (the facing set by `xrPlace(…, Math.PI, …)`), capped at 20 s; the check
  after still asks > 0.8 m on, a drop of > 0.3 m and the floor under the foot, so a stick that never moves, or a walk that
  leaves the floor, still fails. `d.z` is the same start spot (re-placed at `z0, f0` before the walk).
- Walking speed is no longer implied by this step (1.5 s used to need ~0.5 m/s), but the top speed and the ramp are tested
  directly in `xr-entry-check.js` (c) on the same `xr-move.js`, so no speed check was lost.
- Read check: `NCAND` defaults to 48 (unchanged behaviour); `miss.stone` keeps, per stone name, the least shortfall over the
  spots tried, so "≥ x m short" is a true lower bound. The pass line (`≥ sweep − 2`) is unchanged; 0d tightens it.

## Advisory (not a finding)
- A2 tests only the last running read's level, so a sudden cut to silence before the pause would pass as well as a fade
  (true before this change too). Whoever next edits it: check one read in between is part-way down.

PASSED   (0)
FIXED    (0)
NEEDS CARTER (1)
  - site:pr277: would PASS, 0 findings (1 advisory). loop/vr-check-timing@337b50b3.

Needs your decision
  - #277: merge it after #275, yes or no?
