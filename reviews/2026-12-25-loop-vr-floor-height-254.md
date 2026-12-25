Batch: VR, teleport and stick walking on floors that slope and stack (PR #254, floor-height, D-C a)
Reviewed: 2026-12-25
Auto-pass: SUSPENDED (audit 2026-12-20: 17 of 20 agreed (85%); rolling accuracy over the last 3 counted runs 39/49 = 80%, below 90%)
Covers: loop/vr-floor-height@e59529a3
Summary: 0 passed, 1 fixed, 0 need you (2 fixable findings, fixed on the branch at 88c5a6bb by the reviewing run; a fresh review by another run is owed).

Automatic checks: pass (review-checks 9/0/0 with --build; build no diff; verify all pass; framework 51/51; GitHub 7/7 green incl. Lighthouse on e59529a3). Headless on 88c5a6bb: xr-floor-check 20/20; xr-entry-check 230 ok, 0 fail; xr-portal-check pass; museum-baseline 0 errors, 35/67/59 draw calls

PASSED   (0)

FIXED    (1)
  - site:pr254: loop/vr-floor-height@e59529a3, 2 findings, fixed at 88c5a6bb. F1 with floorAt and nowhere to land, NO WAY drawn at the arc's 3 s point (probe: y -52.9, 18.6 m off, beyond RANGE); now on the visitor's floor within RANGE. F2 a dip with a callback left the floor height stale (probe: all walking blocked, next teleport rig.y -1.5); now re-read under the head. Museum path (no floorAt) unchanged. Negative control 4 FAIL without the fix. Report reviews/loop/2026-12-25-vr-run-1424-review-254.md

NEEDS CARTER (0)

Accuracy spot-checks
  - site:pr254 | with floorAt = 0 the new solver lands where the flat code does | tools/xr-floor-check.js (15 aims, worst 0.00 mm) | supports
  - site:pr254 | the invalid marker shows where the visitor can see it | probe of a pit, marker y -52.9 at e59529a3 | contradicts (fixed)
  - site:pr254 | the rig follows the floor's change on every move | probe of dip(cb) then walk and teleport at e59529a3 | contradicts (fixed)

Needs your decision
  - none yet: #254 waits for a fresh independent review at 88c5a6bb, then your merge yes (after #250 and #253).

---
Batch: VR, #254 fresh independent review after the 14:24 fixes (VR run 14:48)
Reviewed: 2026-12-25
Auto-pass: SUSPENDED (unchanged)
Covers: loop/vr-floor-height@88c5a6bb
Summary: 0 passed, 0 fixed, 1 needs you (1 fixable finding F3, not fixed: second review of #254 with findings, so the quality brake sends it to Carter).

Automatic checks: pass (review-checks 9/0/0 with --build, no diff; verify all pass; framework 51/51; xr-floor-check 20/20; xr-entry-check 230 ok 0 fail; xr-portal-check pass; museum-baseline 0 errors, 37/67/57; GitHub 6 success + guard skipped on 88c5a6bb)

PASSED   (0)

FIXED    (0)

NEEDS CARTER (1)
  - site:pr254: loop/vr-floor-height@88c5a6bb, 1 finding. F3 an upward aim from under an upper floor rises through it and lands on its top (probe: upper floor top 2.2 m, pitch 0.8 → lands y 2.2, rig raised 2.2 m). Fixable; held by the quality brake (2nd review with findings). The 14:24 fixes F1, F2 checked correct; museum path unchanged. Report reviews/loop/2026-12-25-vr-run-1448-review-254.md

Accuracy spot-checks
  - site:pr254 | the arc lands on the lower floor when it passes under an upper one | probe, upper top 2.2 m, pitch 0.8 | contradicts
  - site:pr254 | NO WAY in a pit sits on the visitor's floor within RANGE (14:24 fix) | xr-floor-check + probe | supports
  - site:pr254 | the museum's flat path is unchanged | diff read line by line; xr-entry-check 230 ok | supports

Needs your decision
  - #254: let the loop fix F3 and review it again (recommended), or pause the pyramid-in-the-headset work.

---
Batch: VR, #254 fresh independent review of the F3 fix (VR run 18:13)
Reviewed: 2026-12-25
Auto-pass: SUSPENDED (audit 2026-12-20: 17 of 20 agreed (85%); rolling accuracy 39/49 = 80%, below 90%)
Covers: loop/vr-floor-height@938c57fb
Summary: 0 passed, 0 fixed, 1 needs you (would pass, 0 findings; auto-pass suspended).

Automatic checks: pass (review-checks 9/0/0 with --build, no diff; verify 19/19; framework 51/51; xr-floor-check 23/23; xr-entry-check 230 ok, 0 fail; xr-portal-check pass; museum-baseline 0 errors, 35/69/60; flat 360/390 px 0 script errors, Enter VR hidden; GitHub 5 success + guard skipped on 938c57fb)

PASSED   (0)

FIXED    (0)

NEEDS CARTER (1)
  - site:pr254: loop/vr-floor-height@938c57fb, would pass, 0 findings. F3 fixed: an arc that rises through an upper floor from under it now has nowhere to land (NO WAY). Probe of 6 floor layouts x 42 aims vs 88c5a6bb: only aims that rose through a floor changed; no aim with no floor overhead changed; museum path unchanged. Report reviews/loop/2026-12-25-vr-run-1813-review-254.md

Accuracy spot-checks
  - site:pr254 | an upward aim from under an upper floor no longer lands on top of it | probe, 3 overhead layouts incl. a sloping one, 42 aims each | supports
  - site:pr254 | the first new check fails on 88c5a6bb's code | probe with 88c5a6bb's xr-move.js, same geometry: lands y 2.2 at pitch 0.7-0.9 | supports
  - site:pr254 | the museum's flat path is unchanged | diff read; new lines only under floorAt; xr-entry-check 230 ok | supports

Needs your decision
  - Merge #254 (floors that slope and stack, for the pyramid in the headset) after #250 and #253? yes / wait.
