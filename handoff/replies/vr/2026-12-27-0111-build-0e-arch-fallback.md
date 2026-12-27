# VR run 01:11 (scheduled): fix 0e, #286 opened (2026-12-27 ~03:20 UTC)

## What happened
- VR-LOCK from the 23:29 run was ~1 h 42 min old: stale, taken over (the first lock push was rejected by the build loop's own lock
  push; re-based and pushed at 01:44).
- **#285's Lighthouse finished green** (23:32, on `e01fb0f1`): every GitHub check on #285 is completed and green. #285 is ready for
  Carter's per-item yes (after #284).
- The 23:29 run had already built the next 0e piece, "a check for the arch's 'pyramid not live' fallback": it pushed
  `loop/vr-arch-fallback` `4b76728a` (one commit on #285) but opened no PR and wrote no reply (inferred: it stopped mid-run).
  Not knowing that at first, this run wrote its own stand-alone version (`tools/xr-arch-fallback-check.js`, with a control walk);
  when its push was refused because the branch existed, it dropped its own copy (never pushed) and verified the 23:29 commit
  unchanged instead. The two did the same job; keeping the one inside `xr-entry-check.js`, beside the live-path checks, avoids a
  second file. **Opened #286.**
- `main` moved (#279, #280 live; build loop). #281–#284 are still open, waiting for the build loop's merges (Carter's yes given
  12-26 22:36). Not touched here.

## The piece (#286, tools only)
`tools/xr-entry-check.js` section 10, new part d: the page's own Pilgrimage list is edited so the Great Pyramid is not "live";
walking the stand-in headset into the golden arch must dip the view to dark, start no visit, end the VR session once (on the museum's
page), then open the flat `pilgrimage.html`. No `docs/` change.

## Checks on `4b76728a` (this run)
- Full build order (stamp-dates → build-og → vault → chapters → pages → museum → framework → entity registry → sky): no diff.
- All 19 `tools/verify-*.js` pass. `node --test framework/test/*.test.js`: 51 pass, 0 fail.
- `review-checks.js --base origin/main --build`: 10 passed, 0 failed, 0 warnings.
- `tools/xr-entry-check.js`: all passed (235 ok lines; the 4 new "not live" checks: dip peak 0.83, no visit, one session end on
  museum.html, then /pilgrimage.html), 0 script errors.
- `tools/museum-baseline.js docs` (412×915 phone, 4× CPU throttle): 0 errors, load 961 ms, 2.37 MB at ready. No `docs/` change, so
  the flat museum, phones and the hidden VR entry are as on #285.
- Negative controls on `docs/museum/app.js` (each restored after; an `xr-entry-check` run each):
  - NC1, the arch always opens the visit (status test removed): 3 of the 4 new checks fail (a visit starts, no session end,
    page stays on museum.html).
  - NC2, the fallback opens the list without ending the session: the "session ends, once" check fails (0 ends); the other three
    still pass, as they should (that run was stopped after section 10, its result in).
- GitHub checks on #286 at ~03:25: 6 green, Lighthouse still running (the review run confirms it green; never assumed).

## Next
Review #286 by a run that wrote none of it (not 23:29; this 01:11 run verified it and, following the 23:11/23:20 precedent, does not
review it). Then the rest of the 0e list (VR-STATUS Next).

Merged nothing.
