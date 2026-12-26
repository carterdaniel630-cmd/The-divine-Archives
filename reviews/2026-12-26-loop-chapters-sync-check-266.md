Batch: tool fix, review-checks chapter-sync check and md-to-chapter --write (PR #266)
Reviewed: 2026-12-26
Auto-pass: SUSPENDED (audit 2026-12-20: 17 of 20 agreed (85%); rolling accuracy 39/49 = 80%, below 90%)
Covers: loop/chapters-sync-check@420710ec
Summary: 0 passed, 0 fixed, 1 needs you (would pass, 0 findings; the merge yes goes to Carter).

Automatic checks: pass (review-checks 10/0/0 with --build, no build diff; verify 19/19; framework 51/0; GitHub 5/5 success; Lighthouse not triggered, no docs change)

PASSED   (0)

FIXED    (0)

NEEDS CARTER (1)
  - site:pr266: loop/chapters-sync-check@420710ec, would pass, 0 findings. New check fails a changed chapter whose page text no longer matches its markdown; --write puts the converted block into content/chapters.js. Tested: round trip byte-identical, planted md edit fails, body-only edit fails, new id added, drift list 15. Note: on the 15 drifting chapters the fix hint (--write) would overwrite page text; settle which version is right first. Report reviews/loop/2026-12-26-loop-run-0239-review-266.md

Accuracy spot-checks
  - site:pr266 | --write round trip | ch02 re-written, git diff empty | supports
  - site:pr266 | catches markdown-only fix | planted ch02 edit → FAIL | supports
  - site:pr266 | catches body-only edit | planted ch01 body edit → FAIL | supports
  - site:pr266 | adds a new chapter block | ch99 --write, file loads, 85 ids | supports
  - site:pr266 | drift census | --chapter-drift on main, 15 chapters | supports

Needs your decision
  - #266 (the chapter-sync check): merge it? Yes / no.
