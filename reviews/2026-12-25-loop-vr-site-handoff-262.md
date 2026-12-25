Batch: VR, the golden arch in the headset opens the Great Pyramid with the session kept (PR #262, site-handoff, D-C c)
Reviewed: 2026-12-25
Auto-pass: SUSPENDED (audit 2026-12-20: 17 of 20 agreed (85%); rolling accuracy 39/49 = 80%, below 90%)
Covers: loop/vr-site-handoff@83f1b198
Summary: 0 passed, 0 fixed, 1 needs you (1 fixable finding F1, not fixed; a builder run fixes it, then a fresh review).

Automatic checks: pass (build no diff; review-checks 9/0/0 with --build; verify 19/19; framework 51/51; xr-site-check all passed; xr-entry-check all passed 230 ok; xr-portal-check all passed; hosted-site-check all passed 109 ok vs base ecedb345; xr-floor-check all pass; museum-baseline 0 errors, 34/67/62; GitHub 8 success incl. Lighthouse, guard skipped)

PASSED   (0)

FIXED    (0)

NEEDS CARTER (1)
  - site:pr262: loop/vr-site-handoff@83f1b198, 1 fixable finding. F1: if the engine fails to download in the headset, the hand-back switches stick walking off while the walking setting still says on (a.walk starts false; own probe reproduces). 3 advisories. A holy site's new VR page is NEEDS CARTER at review: asked with the merge yes after the fix. Report reviews/loop/2026-12-25-vr-run-2134-review-262.md

Accuracy spot-checks
  - site:pr262 | session kept across the arch and back | xr-site-check 1, 3 | supports
  - site:pr262 | dark until the first section is built | xr-site-check sampler | supports
  - site:pr262 | no teleport through stone | xr-site-check 2b | supports
  - site:pr262 | a failed engine download hands back with nothing lost | own probe (engine.js aborted) | does not support
  - site:pr262 | flat screen and phones unchanged | xr-entry-check, hosted-site-check B, museum-baseline | supports

Needs your decision
  - none yet: #262 waits for F1 to be fixed by a builder run and a fresh review.
