Batch: VR, the lift line in the XR entry check reads its phase with the frame count (PR #263, entry-check-lift, VR-STATUS Next 1)
Reviewed: 2026-12-26
Auto-pass: SUSPENDED (audit 2026-12-20: 17 of 20 agreed (85%); rolling accuracy 39/49 = 80%, below 90%)
Covers: loop/vr-entry-check-lift@6406cbb1
Summary: 0 passed, 0 fixed, 1 needs you (would pass, 0 findings; the merge yes goes to Carter).

Automatic checks: pass (review-checks 9/0/0 with --build, no build diff; verify 19/19; framework 51/51; xr-entry-check all passed 230 ok; GitHub 4/4 success, Lighthouse not triggered: no docs/ change)

PASSED   (0)

FIXED    (0)

NEEDS CARTER (1)
  - site:pr263: loop/vr-entry-check-lift@6406cbb1, would pass, 0 findings. Harness only (tools/xr-entry-check.js). The rule "hold only after 6 frames" matches the code (stand-in counts one frame per tick; dt capped 0.05 s; LIFT 0.3 s), and the line still fails a broken grab. Per-item merge yes goes to Carter (auto-pass suspended). Report reviews/loop/2026-12-26-vr-run-0031-review-263.md

Accuracy spot-checks
  - site:pr263 | one counted frame is one tick | tools/xr-standin.js L44 | supports
  - site:pr263 | a frame advances the rise at most 0.05 s | docs/museum/app.js L1736, L1740 | supports
  - site:pr263 | "hold" only once t >= 0.3 s | docs/museum/xr-grab.js L29, L230 | supports
  - site:pr263 | lift line passes on the head | xr-entry-check 230 ok | supports

Needs your decision
  - #263 (a test fix, nothing on the site changes): merge it? Yes / no.
