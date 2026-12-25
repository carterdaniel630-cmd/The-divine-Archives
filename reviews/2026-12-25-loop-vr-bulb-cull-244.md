Batch: VR, lamp bulbs drawn only in the cells the doors show, in the headset (PR #244)
Reviewed: 2026-12-25
Auto-pass: SUSPENDED (audit 2026-12-20: rolling accuracy 80%, below 90%)
Covers: loop/vr-bulb-cull@e1e41206
Summary: 0 passed, 0 fixed, 1 need Carter (would pass, 0 open findings; auto-pass suspended; new build, per-item merge yes).

Automatic checks: pass (review-checks 9/0/0 with --build; verify 19/19; framework 51/51; GitHub all green incl. Lighthouse on e1e41206)

PASSED   (0)

FIXED    (0)

NEEDS CARTER (1)
  - site:pr244: loop/vr-bulb-cull@e1e41206; would pass, 0 open findings; auto-pass off; new build; report reviews/loop/2026-12-25-vr-run-0336-review-244.md

Accuracy spot-checks
  - site:pr244 | bulbs drawn in the headset are exactly those in cells seen or in no cell | re-measured by tools/xr-portal-check.js on this head, 5 spots + negative control | supports
  - site:pr244 | flat screen unchanged | tools/museum-baseline.js, 2 runs on this head and 2 on main; within main's own run-to-run spread | supports

Needs your decision
  - Put #244 (lamp bulbs not drawn when out of view in the headset; nothing looks different) live?
