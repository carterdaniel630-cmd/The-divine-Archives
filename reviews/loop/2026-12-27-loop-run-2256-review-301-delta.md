Batch: loop review, the loop-reconcile tool (PR #301), delta after F1
Reviewed: 2026-12-27 22:59 UTC (build loop run 22:56, chained from run 22:49; this run wrote none of #301; times from `date -u`)
Auto-pass: SUSPENDED (reviews/status.json: "no baseline test batch yet")
Covers: loop/loop-reconcile@585263f9 (delta d9e06184..585263f9; d9e06184 itself reviewed run 22:49)
Summary: 1 passed, 0 fixed, 0 need Carter; 0 open findings.

What changed since the last review: the tool's "this line already says the PR is merged" test (F1). It now
counts only a real done-statement about that PR ("merged 2026-12-26", "**live**", "live `sha`", "closed
unmerged"), not the bare words, so "the live session" or "not merged" no longer hides a merge. Its tests
now also run on GitHub (framework.yml). Nothing on the live site changes.

Checks (on 585263f9, clean worktree):
- node --test tools/test/*.test.js framework/test/*.test.js: 57 pass, 0 fail.
- tools/verify-*.js: 19 of 19 pass.
- review-checks --base origin/main --build: PASSED 10, 0 failed, 0 warnings; no files left changed.
- GitHub on 585263f9: checks, test, guard, runtime, runtime all completed + success (attempt 1 each).
  The Framework run's job log shows the new step "Run the tools tests": success. No Lighthouse run (no
  site page changed; the path filter skips it, as for #276).
- F1 re-tested on the real files: with every PR in today's STATUS and MERGEABLE faked as merged, the tool
  flags every open-work line (#299, #300, #301, #291, #265, #295 ...); the only lines it accepts as already
  done are the ones that really are (#296/#297/#298 "live", #268/#272/#273 "merged 2026-12-26").
- A real run against staging/ready-line at 2026-12-27 22:59: 3 flags, all true (Needs Carter keeps 11 answered
  paragraphs, cap 10; MERGEABLE's #299 and #300 lines name older heads than GitHub's 6a3a09d1 / 09733714,
  those entries are under the live session's claim).

FINDINGS (0)

Notes (not findings)
- N5: phrasing that states a future or denied merge with a date or SHA ("will be merged `abc1234`",
  "not merged 2026-12-27", "goes live on main once ...") would still be read as done. Searched STATUS,
  MERGEABLE and their archives: no such phrasing occurs. Worth a negative-lookbehind later; not blocking.
- N6: run 22:49 wrote "As of 23:00 UTC, from `date -u`" but committed at 22:55: a time ahead of the
  clock (F-time). Corrected in this run's write-back.
- N2-N4 from run 22:49 stand as notes.

Accuracy spot-checks: none (no factual claims; tools-only change).
Religious sensitivity: none touched.

Verdict: PASSED. #301 now meets LOOP.md Merging 0-4 (Carter's per-item yes on file,
decisions-2026-12-27-carter-a-a-relic-pass1-loop-301-merge.md). Not merged this run: the live session's
claim CLAIM-merge-300-299.md (22:41Z) names `main`, so no run pushes to `main` until it is gone or stale
(01:41Z). The next run merges #301 by fast-forward then, re-checking after any `main` move.

Needs your decision
- Nothing needed.
