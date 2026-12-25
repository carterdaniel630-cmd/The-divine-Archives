Batch: The Museum Shop page (PR #249)
Reviewed: 2026-12-25
Auto-pass: SUSPENDED (audit 2026-12-20: rolling accuracy 80%, below 90%)
Covers: loop/shop-page@e0f64933
Summary: 0 passed, 0 fixed, 1 need Carter (would pass, 0 open findings; auto-pass suspended; new page, links out to stores).

Automatic checks: pass (review-checks 9/0/0 with --build; verify all; framework 51/51; GitHub Lighthouse green on e0f64933). Rule 8 search: 9.99, 44.99, 24.99, gumroad, printify, clipyield, Ages; prices appear only in shop.html; all 16 pointers open

PASSED   (0)

FIXED    (0)

NEEDS CARTER (1)
  - site:pr249: would pass, 0 open findings; auto-pass off; new page; money rule; report reviews/loop/2026-12-25-loop-run-0409-review-249.md

Accuracy spot-checks
  - site:pr249 | seven Gumroad prices and URLs | decisions-2026-12-25-carter-reorder-staged-work.md (read live in chat 03:22); this run's fetch refused | supports the record; not re-read this run
  - site:pr249 | seven Printify prices and URLs | decisions-2026-12-25-carter-printify-store-link.md + 1a ruling | supports the record
  - site:pr249 | each Ages set's three books | the cover pictures in docs/assets/shop/ (volumes I-IX) | supports

Needs your decision
  - Put the Museum Shop page (#249) live, after looking at the phone preview?
