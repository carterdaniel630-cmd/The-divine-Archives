Batch: VR, flocks, fish schools, insects and fireflies drawn once when their area is, then culled (PR #253, swarm-prime)
Reviewed: 2026-12-25
Auto-pass: SUSPENDED (audit 2026-12-20: 17 of 20 agreed (85%); rolling accuracy over the last 3 counted runs 39/49 = 80%, below 90%)
Covers: loop/vr-swarm-prime@e4638f1f
Summary: 0 passed, 0 fixed, 1 needs you (would pass: 0 open findings; it needs only your merge yes).

Automatic checks: pass (review-checks 9/0/0 with --build; build no diff; verify 19/19; framework 51/51; GitHub green incl. Lighthouse on e4638f1f). Headless: swarm-cull-check 36/36; xr-entry-check section 14 alone 20 of 20 clean (0 swarm uploads during a hold, 0 "a copy is lifted" failures); full xr-entry-check 230 ok, 0 fail; museum-baseline 0 errors, 36/66/59 draw calls

PASSED   (0)

FIXED    (0)

NEEDS CARTER (1)
  - site:pr253: would pass. loop/vr-swarm-prime@e4638f1f; each swarm's first draw is unculled (fauna.js primeDraw), so it is uploaded with its area, not mid-walk; checked against the vendored three.js (onAfterRender only after a real draw). The builder's 2-in-21 "a copy is lifted" failures judged harness timing (the read can land on frame 7 of a 6-frame lift; xr-grab.js untouched), not reproduced in 20 runs. Listed here only because auto-pass is suspended; the merge is your per-item yes anyway. Report reviews/loop/2026-12-25-vr-run-0811-review-253.md

Accuracy spot-checks
  - site:pr253 | no swarm is uploaded mid-walk the first time it comes into view | xr-entry-check section 14 alone, 20 runs on e4638f1f (buffer-count lines) | supports
  - site:pr253 | onAfterRender fires only after the object is drawn, never when culled, hidden or in the shadow pass | docs/assets/vendor/three/three.module.min.js (renderObject / shadow map) | supports
  - site:pr253 | every swarm stays inside its culling sphere and is primed | tools/swarm-cull-check.js 20 s, 9 areas | supports

Needs your decision
  - #253 merge yes (after #250)? a) yes (recommended) b) wait.
