# Delta review: PR #239 (B127 museum part) re-sync, loop/b127-pending-labels@75c53878

Reviewer: build loop run 04:50 (scheduled). Independence: this run wrote none of #239 (built 12-20, re-synced by run 04:09).
Scope: the re-sync onto main 8613e773 since the last full review (run 20:37 12-20, 0 substance findings) and the
Lighthouse question that held it (#246 advisory drop 68 -> 60).

## What changed since the reviewed head
- `git diff origin/main...8bd58d7b` vs `git diff origin/main...75c53878` (docs, tools, framework, .github): identical
  except museum.html's cache key, `app.js?v=85 -> 86` became `v=87 -> 88`. main carries v=87 (#244), so 88 is the next
  unused key: correct, and needed because both sides changed app.js.
- Everything else between 8bd58d7b and 75c53878 (app.js +30, xr-portal-check.js +21) arrived from main (#244), not from this PR.

## Checks on 75c53878 (this run)
- Full build order: no file changes. review-checks --base origin/main --build 9/0/0. verify 19/19. framework 51/51.
- museum-baseline at 412x915 phone size: 0 script errors (hall, Bronze Age corridor, Egypt room).
- No visitor-facing "pending review" / "recently added" text in docs/museum*: 3 hits, all code comments
  (statues.js L15, app.js L1836, xr-read.js L16).
- GitHub: all 7 checks green on 75c53878, Lighthouse included (completed 05:00:40Z). #246's re-run (f46e58a4) also
  green (05:03:42Z): the earlier 68 -> 60 drop did not repeat, so no cause in that half to fix.
- Rule 8 (same mistake elsewhere): searched docs/museum for the label strings (above); none visible.

## Verdict
PASSED delta, 0 open findings. #239 is per item (Carter's tag-clearing yes, decisions-2026-12-20-carter-a-x7-merges-labels-cemetery-shop.md 5).
Not merged this run: a live chat session holds a claim on main (CLAIM-merge-249-248.md). After #248 merges, #239 needs
a re-sync and fresh checks before its fast-forward.
