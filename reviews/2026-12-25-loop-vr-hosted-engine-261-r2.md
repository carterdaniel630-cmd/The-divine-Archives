Batch: VR, the Pilgrimage engine's hosted mode, fresh review of the F1 fix (PR #261, hosted-engine, D-C b)
Reviewed: 2026-12-25
Auto-pass: SUSPENDED (audit 2026-12-20: 17 of 20 agreed (85%); rolling accuracy 39/49 = 80%, below 90%)
Covers: loop/vr-hosted-engine@ecedb345
Summary: 0 passed, 0 fixed, 1 needs you (would pass, 0 findings; auto-pass is off, so Carter's per-item yes decides).

Automatic checks: pass (build no diff; review-checks 9/0/0 with --build; verify 19/19; framework 51/51; hosted-site-check all passed 109 ok incl. site page vs base 938c57fb; xr-entry-check all passed 230 ok; xr-portal-check all passed on re-run (first run: 1 negative-control draw-call FAIL, not in #261's code); museum-baseline 0 errors, 37/66/59; GitHub 8 success incl. Lighthouse, guard skipped)

PASSED   (0)

FIXED    (0)

NEEDS CARTER (1)
  - site:pr261: loop/vr-hosted-engine@ecedb345, would pass, 0 findings. F1 (19:24) closed: a leave during the engine download or during host() now ends the visit with nothing hosted, built or held, the museum's look and frame loop back, and later visits open. 2 advisories (infoById reads the global S.site, reachable only by an async site build; a comment's "uncached" wording). Merge is Carter's per-item yes, after #254. Report reviews/loop/2026-12-25-vr-run-2018-review-261.md

Accuracy spot-checks
  - site:pr261 | a leave while the visit starts leaves nothing hosted or built | hosted-site-check C (5 windows) + own probe 0-900 ms | supports
  - site:pr261 | leave then visit again at once opens cleanly | own probe, 7 delays | supports
  - site:pr261 | a second visit while one is starting is refused | own probe, 7 delays | supports
  - site:pr261 | GPU memory and the museum's look back after the leave | own probe: geometries 116->116, look [1.3,4,"srgb"] | supports
  - site:pr261 | the site's own page unchanged | hosted-site-check B vs base 938c57fb | supports

Needs your decision
  - #261 (the engine runs a Pilgrimage site inside the museum page, flat, not yet reachable by visitors): merge yes, after #254?
