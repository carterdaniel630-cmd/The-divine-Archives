# Addendum to run 03:41 (2026-12-25 ~04:15 UTC): #239 museum Lighthouse bisect results

Written after the run's write-back, from the same session (run 04:09 holds the lock; this file touches nothing else).

| Head | What it carries | Museum (base → PR, median) | Runs |
|---|---|---|---|
| #239 `8bd58d7b` | the whole museum part, re-synced on `99e2840b` | 70 → 77, **pass** | base [69,72,70], pr [64,77,88] (no confirm round triggered) |
| #247 `828c4e0c` | only `app.js` / ritual-player / key | 84 → 94, **pass** | base [95,78,84], pr [94,76,94] |
| #246 `f46e58a4` | only `museum.html` directory + `archive.css` + keeper / kit-bench + `build-museum.js` | 68 → 60, **FAIL** | base [65,71,68,67,69,73,65,72,65], pr [51,60,51,66,51,60,61,51,63] |

Reading (inferred, not proven):
- The `app.js` half is cleared: it does not lower the score.
- The drop follows the **directory/CSS half**, confirmed over 9 runs each. keeper.html and kit-bench.html are not loaded by museum.html, so the
  suspects are the `docs/museum.html` directory (badge spans removed) and the two rules removed from `docs/assets/archive.css`.
- #239's own pass this time came on only 3 noisy runs (PR 64–88), so it is **not** a clean bill: one green run on a page that scored
  red three times before is not enough. Treat #239 as still unexplained until the half is narrowed and fixed.
- Next step: split #246 once more (museum.html directory alone vs archive.css alone, two drafts or one draft at a time), find the cause,
  fix it in #239, then close #246/#247 (closing only; branches kept).
