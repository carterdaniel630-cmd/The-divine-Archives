Batch: VR, walking animals culled on bounds refitted from their bones, fresh review after the fix (PR #250)
Reviewed: 2026-12-25
Auto-pass: SUSPENDED (audit 2026-12-20: rolling accuracy 80%, below 90%)
Covers: loop/vr-walker-cull@2165bb10
Summary: 1 passed, 0 fixed, 0 need Carter (0 open findings in #250; 1 pre-existing problem on main filed as a new piece).

Automatic checks: pass (review-checks 9/0/0 with --build; build no diff; verify 19/19; framework 51/51; GitHub 7/7 green incl. Lighthouse on 2165bb10). Headless: walker-cull-check all pass, NEG=1 fails as it must; xr-portal-check all pass; museum-baseline 0 errors; xr-entry-check section 14 alone 18 of 21 pass, the 3 fails are a flock of birds (pre-existing on main, 1 of 15 there), not a walker

PASSED   (1)
  - site:pr250: loop/vr-walker-cull@2165bb10; the first review's finding site:pr250/7 is fixed: instrumented section 14 (first-draw log) shows no walker uploaded during a relic hold in 15 runs, every walker already drawn at the grab. Item 8 found the same first-view upload in the flocks and fish schools (swarmBounds, from #243), already on main: filed as new piece "swarm-prime", not held against #250. Report reviews/loop/2026-12-25-vr-run-0544-review-250.md

FIXED    (0)

NEEDS CARTER (0)

Accuracy spot-checks
  - site:pr250 | no walker is uploaded mid-walk the first time it comes into view | instrumented xr-entry-check section 14 on 2165bb10, 15 runs (onBeforeRender first-draw log) | supports
  - site:pr250 | every skinned vertex stays inside the sphere the walker is culled on | tools/walker-cull-check.js 20 s in 11 areas + NEG=1 control | supports
  - site:pr250 | the remaining section-14 failures are not from #250 | the same instrumented run on main e0f64933: 1 fail of 15, same flock upload | supports

Needs your decision
  - #250 merge yes? a) yes (recommended) b) wait and merge it with the flocks' fix.
