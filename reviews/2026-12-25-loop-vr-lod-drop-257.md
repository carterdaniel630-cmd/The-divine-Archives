Batch: VR, a dropped wing's door-sign entries go with it, so the museum's memory no longer grows a little every lap (PR #257, lod-drop)
Reviewed: 2026-12-25
Auto-pass: SUSPENDED (audit 2026-12-20: 17 of 20 agreed (85%); rolling accuracy over the last 3 counted runs 39/49 = 80%, below 90%)
Covers: loop/vr-lod-drop@b11a465a
Summary: 0 passed, 0 fixed, 1 needs you (would pass: 0 open findings; it needs only your merge yes).

Automatic checks: pass (review-checks 9/0/0 with --build; build no diff; verify 19/19; framework 51/51; GitHub 7/7 green incl. Lighthouse on b11a465a). Headless: xr-entry-check 230 ok, 0 fail; museum-baseline 0 errors, 35/74/65 draw calls; heap probe 5 laps flat on #257, +2.5 MB a lap on main

PASSED   (0)

FIXED    (0)

NEEDS CARTER (1)
  - site:pr257: would pass. loop/vr-lod-drop@b11a465a; dropWing now removes the dropped wing's door-sign LOD entries, which were the only path keeping each dropped wing alive (manageZones dropped only parentless signs). Read against every LOD use in docs/museum; no visible change. Listed here only because auto-pass is suspended; the merge is your per-item yes anyway. Report reviews/loop/2026-12-25-vr-run-1552-review-257.md

Accuracy spot-checks
  - site:pr257 | the museum's memory stops growing each lap of the pilot route | heap probe rerun by the reviewer, 5 laps: #257 13.8→15.1 MB, main 15.9→25.8 MB | supports
  - site:pr257 | nothing else changes for the visitor (flat screen and phones) | museum-baseline 0 errors, xr-entry-check 230 ok incl. 360/390 px | supports
  - site:pr257 | only wing door signs are removed from LOD | docs/museum/app.js lines 605-606, 865, 970-986, 1035-1039, 1060 | supports

Needs your decision
  - #257 merge yes? a) yes (recommended) b) wait.
