Batch: loop-reconcile matching fix (PR #306)
Reviewed: 2026-12-28
Auto-pass: SUSPENDED (audit 2026-12-20: rolling accuracy 80%, below 90%)
Covers: loop/reconcile-match@9bc65cbb
Summary: 0 passed, 0 fixed, 0 need you (1 open finding, fixable by a builder run).

OPEN (1)
  - site:pr306 | loop/reconcile-match@9bc65cbb | saysStillRunning matches the check name as a substring ("test" in "latest", "guard" in "safeguard"), so a running check can be wrongly excused from a "green" line; needs word-boundary match and tests | reviews/loop/2026-12-28-loop-run-0346-review-306.md
