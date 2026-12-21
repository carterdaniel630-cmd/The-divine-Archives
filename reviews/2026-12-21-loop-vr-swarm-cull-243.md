Batch: VR, fish, birds, insects and fireflies culled on their own bounds (PR #243)
Reviewed: 2026-12-21
Auto-pass: SUSPENDED (audit 2026-12-20: rolling accuracy 80%, below 90%)
Covers: loop/vr-swarm-cull@99e2840b
Summary: 0 passed, 1 fixed, 1 need Carter (would pass, 0 open findings; auto-pass suspended; new build, per-item merge yes).

Automatic checks: pass (review-checks 9/0/0 with --build; verify 19/19; framework 51/51; GitHub all green incl. Lighthouse on 7eec3e07)

PASSED   (0)

FIXED    (1)
  - site:pr243/7: fauna.js comment named the wrong check (ground-check.js); now swarm-cull-check.js; commit 99e2840b

NEEDS CARTER (1)
  - site:pr243: loop/vr-swarm-cull@99e2840b; would pass, 0 open findings; auto-pass off; new build; report reviews/loop/2026-12-21-vr-run-0311-review-243.md

Accuracy spot-checks
  - site:pr243 | every swarm stays inside its culling sphere | re-measured by tools/swarm-cull-check.js on this head, 10 areas + negative control | supports
  - site:pr243 | plaque cost under Quest 2's 160 draw calls | re-measured by tools/xr-entry-check.js (92 at most) | supports

Needs your decision
  - Put #243 (creatures not drawn when out of view; nothing looks different) live?
