Batch: loop-reconcile matching fix, delta review (PR #306)
Reviewed: 2026-12-28 (build loop run 03:57, scheduled; this run wrote none of #306 or its fix)
Auto-pass: SUSPENDED (audit 2026-12-20: rolling accuracy 80%, below 90%)
Covers: loop/reconcile-match@08be870a
Summary: 0 passed, 0 fixed, 1 needs you (would pass, 0 findings; a merge is your per-item yes).

What changed (9bc65cbb..08be870a, 2 files, +7 -1): tools/loop-reconcile.js saysStillRunning now matches the
check name as a whole word (regex with alphanumeric look-arounds, the name escaped), fixing run 03:46's finding;
tools/test/loop-reconcile.test.js adds that review's probes ("latest" does not excuse `test`, "safeguard" does
not excuse `guard`, the word itself still does).

Automatic checks (on 08be870a, own worktree): node --test tools/test/loop-reconcile.test.js 8 pass 0 fail;
framework tests 51/0; every tools/verify-*.js passes; review-checks --base origin/main --build: 10 passed,
0 failed, 0 warnings, working tree clean afterwards. GitHub on 08be870a: guard, checks, test, runtime x2 all
completed success (5 of 5; this tools-only PR runs no Lighthouse job). Branch contains main ab3f3ada.

Own probes (not in the PR's tests): "game-runtime still running" with check game-runtime -> excused (true);
"runtime still running" with check game-runtime -> not excused (false, correct: whole name only);
"lighthouses" with check lighthouse -> not excused; "c++" escapes without error.

Finding: none.
Note (not a finding, pre-existing, safe direction): the clause split on "(" means "Lighthouse (2) still running"
puts the name and "still running" in different clauses, so that check is flagged, not excused. That errs toward
flagging, which is the safe side; no change needed.

NEEDS CARTER (1)
  - site:pr306: would pass, 0 findings. Tool change only, no site page. Merge is your per-item yes.

Needs your decision
  - Put #306 (the loop's checking tool reads "still running" notes correctly) on main? yes / hold
