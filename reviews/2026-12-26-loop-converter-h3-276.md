Batch: build loop, chapter converter `###` sub-headings (PR #276, chapter drift group B)
Reviewed: 2026-12-26
Auto-pass: SUSPENDED (audit 2026-12-20)
Covers: loop/md-to-chapter-h3@cc728e76 (contains main 965c8580)
Summary: 1 passed, 0 fixed, 0 need you.

Automatic checks: pass (review-checks 10/0/0 with --build on cc728e76, no build diff; verify 19/19; framework 51/0; GitHub guard/checks/links/runtime green, Lighthouse path-filtered out)

PASSED   (1)
  - site:pr276: loop/md-to-chapter-h3@cc728e76. tools/md-to-chapter.js only; converter output changes for ch22 alone of 84 chapters and now equals ch22's live body (bar id="evidence", added by build-chapters). 0 findings. Observation: ch22's block lacks the writeBlock marker, so a future --write would append a duplicate (pre-existing). Report reviews/loop/2026-12-26-loop-run-1524-review-276.md

FIXED    (0)

NEEDS CARTER (0)

Accuracy spot-checks
  - site:pr276 | ch22 converted output vs stored body | content/chapters.js ch22 | matches (tags and text)
  - site:pr276 | only chapters with "### " lines | eras/, themes/ | ch22 only

Needs your decision
  - #276: merge yes (per item; tool fix, no page change).
