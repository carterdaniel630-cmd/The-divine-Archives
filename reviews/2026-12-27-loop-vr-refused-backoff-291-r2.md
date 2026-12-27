# Loop review 2026-12-27: VR #291, second review (a refused section is retried with a wait)

Batch: VR, fix 0e: a refused Pilgrimage section module is asked for again with a wait (PR #291), second independent review
Reviewed: 2026-12-27
Auto-pass: SUSPENDED (status.json autoPass false)
Covers: loop/vr-refused-backoff@7f762938
Summary: 0 passed, 0 fixed, 1 need you (1 finding F1 in xr-site-check 6b: its lower bound passes with walking retries turned off).

## PASSED

## FIXED

## NEEDS CARTER
- site:pr291 loop/vr-refused-backoff@7f762938 — would not pass yet, 1 finding (F1: 6b counts the warm-up's one direct ask, so a
  build that never retries by walking still passes; own negative control). Engine change correct. Fix on the branch, then re-review.
  Report: reviews/loop/2026-12-27-vr-run-1911-review-291.md
