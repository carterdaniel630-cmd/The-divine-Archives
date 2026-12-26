Batch: VR, info points read in the headset inside the Great Pyramid (PR #265, D-C (c) follow-up (i))
Reviewed: 2026-12-26
Auto-pass: SUSPENDED (audit 2026-12-20: 17 of 20 agreed (85%); rolling accuracy 39/49 = 80%, below 90%)
Covers: loop/vr-site-cards@8cef0386
Summary: 0 passed, 0 fixed, 1 needs you (would pass, 0 findings; the merge yes goes to Carter).

Automatic checks: pass (review-checks 9/0/0 with --build, no build diff; verify all pass; framework 51/0; xr-site-read-check 33 ok, xr-entry-check 230 ok, xr-site-check 41 ok, xr-portal-check 25 ok, baseline 0 errors 34/66/59 calls; GitHub 7/7 success incl. Lighthouse)

PASSED   (0)

FIXED    (0)

NEEDS CARTER (1)
  - site:pr265: loop/vr-site-cards@8cef0386, would pass, 0 findings. In the headset inside the Great Pyramid, a pointed hand and a tap open a marker's reading on a plaque that fits the passage; text is the flat card's own (refactor checked line for line); the museum's reading is unchanged; the site's plaque is freed on leaving. Advisories: flat relic inspector never shows its honesty flags (pre-existing; comment at engine.js ~785 wrong); a load-order race at app.js ~2082 (narrow); nfc and leaf untested; headset legibility needs Carter. Report reviews/loop/2026-12-26-vr-run-0215-review-265.md

Accuracy spot-checks
  - site:pr265 | flat card text unchanged | engine.js openCard (main) vs cardBody (branch) | supports
  - site:pr265 | relic inspector text unchanged | engine.js openRelic (main) vs relicBody/relicNote | supports
  - site:pr265 | museum reading unchanged without room | xr-read.js setY/open/close | supports
  - site:pr265 | site plaque freed on leaving | engine.js stop(), xr-read.js dispose(); check 153→153 geometries | supports
  - site:pr265 | plaque fits stone, 34 of 36 points | tools/xr-site-read-check.js re-run | supports

Needs your decision
  - #265 (info points read in the headset inside the Great Pyramid): merge it? Yes / no.
