Batch: VR, walking animals culled on bounds refitted from their bones (PR #250)
Reviewed: 2026-12-25
Auto-pass: SUSPENDED (audit 2026-12-20: rolling accuracy 80%, below 90%)
Covers: loop/vr-walker-cull@9ce35e7a
Summary: 0 passed, 0 fixed, 1 need Carter (would NOT pass: 1 open finding; back to a build run, then a fresh review).

Automatic checks: pass (review-checks 9/0/0 with --build; verify 19/19; framework 51/51; GitHub 7/7 green incl. Lighthouse on 9ce35e7a). Headless: walker-cull-check 44 ok, NEG=1 fails as it must; xr-portal-check 25/25; museum-baseline 0 errors; xr-entry-check 228 ok, 2 FAIL (section 14, below)

PASSED   (0)

FIXED    (0)

NEEDS CARTER (1)
  - site:pr250: loop/vr-walker-cull@9ce35e7a; would not pass, 1 open finding (site:pr250/7): xr-entry-check section 14 (holding a relic adds no GPU memory) fails in 3 of 7 runs on this head, 0 of 4 on main; caught uploads are a lizard's mesh (8,652 vertices) and its 8x8 bone texture, first sent to the graphics card when it walks into view, now that walkers are culled. Not a leak; the check is red at random. Back to the builder (recommended: upload each walker when its area is built). Report reviews/loop/2026-12-25-vr-run-0435-review-250.md

Accuracy spot-checks
  - site:pr250 | every skinned vertex stays inside the sphere the walker is culled on | re-measured by tools/walker-cull-check.js 20 s in 11 areas (skins every vertex with three.js's getVertexPosition) + NEG=1 control | supports
  - site:pr250 | flat screen unchanged except animals out of view not drawn | tools/museum-baseline.js on this head and on main, 0 errors both | supports
  - site:pr250 | the headset checks still pass | tools/xr-entry-check.js | does not support (section 14, 2 FAIL)

Needs your decision
  - Nothing needed yet: #250 goes back to a build run for the fix; its merge question comes after a fresh review.
