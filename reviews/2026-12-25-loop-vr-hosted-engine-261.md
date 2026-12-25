Batch: VR, the Pilgrimage engine's hosted mode on the museum's renderer, flat first (PR #261, hosted-engine, D-C b)
Reviewed: 2026-12-25
Auto-pass: SUSPENDED (audit 2026-12-20: 17 of 20 agreed (85%); rolling accuracy 39/49 = 80%, below 90%)
Covers: loop/vr-hosted-engine@50208d2a
Summary: 0 passed, 0 fixed, 1 needs you (1 fixable finding F1, not fixed; a builder run fixes it, then a fresh review).

Automatic checks: pass (build no diff; review-checks 9/0/0 with --build; verify 19/19; framework 51/51; hosted-site-check all passed incl. site page vs base; xr-entry-check all passed; xr-portal-check all passed; museum-baseline 0 errors, 35/65/61; flat 360/390 px 0 script errors, Enter VR hidden; GitHub 8 success + guard skipped on 50208d2a)

PASSED   (0)

FIXED    (0)

NEEDS CARTER (1)
  - site:pr261: loop/vr-hosted-engine@50208d2a, 1 fixable finding. F1 leaveSite() while the visit is still starting (before host() returns) never stops the engine: it stays hosted with its listeners, built section and memory (geometries 31 -> 103), the renderer keeps the site's exposure (1.15, museum 1.3), the keys can walk the hidden site, every later visitSite() fails ("a site is already hosted"), and a leave during the engine's own download throws a TypeError. Reproduced at 0 ms (warm) and 10 ms (cold); the check's 30 ms case lands after host() returns, so it never tests the window. Reachable only by the test hook today; D-C (c) will reach it. Report reviews/loop/2026-12-25-vr-run-1924-review-261.md

Accuracy spot-checks
  - site:pr261 | a visit stopped while loading leaves nothing built and nothing held | probe: leaveSite at 0/10/40 ms | does not support
  - site:pr261 | renderer settings restored after a visit | hosted-site-check + probe at 30+ ms: [1.3,4,"srgb"] both sides | supports
  - site:pr261 | every engine listener removed | DevTools listener count 34 before, 34 after | supports
  - site:pr261 | the site's own page unchanged | hosted-site-check B: 6 views and 4 route stops equal to base 938c57fb | supports

Needs your decision
  - none yet: #261 waits for F1 to be fixed by a builder run and a fresh review.
