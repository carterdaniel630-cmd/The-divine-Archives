Batch: VR, the Spine's ground drawn in ~10 m pieces in one draw call (PR #260, spine-ground, VR-STATUS Next 7)
Reviewed: 2026-12-25
Auto-pass: SUSPENDED (audit 2026-12-20: 17 of 20 agreed (85%); rolling accuracy 39/49 = 80%, below 90%)
Covers: loop/vr-spine-ground@2939c456
Summary: 0 passed, 0 fixed, 1 needs you (1 fixable finding F1 in the PR's audit report, not fixed; site code would pass).

Automatic checks: pass (review-checks 9/0/0 with --build, no diff; verify 19/19; framework 51/51; ground-pieces-check 55 ok 0 fail, 0 of 576,000 pixels differ at 5 views; xr-entry-check 230 ok, 0 fail; xr-portal-check pass; museum-baseline 0 errors, 35/76/63; flat 360/390 px 0 script errors, Enter VR hidden; GitHub 6/6 success on 2939c456)

PASSED   (0)

FIXED    (0)

NEEDS CARTER (1)
  - site:pr260: loop/vr-spine-ground@2939c456, 1 fixable finding. F1 the audit report says the one-mesh range draws ~19k more triangles than separate meshes at 180° (138k vs 119k); re-measured, the head draws 119,382 there, the same as separate meshes; the 18k was a 2-call Phong mesh in the Spine (creature noise), not the ground. Docs only, no site change. Code checked: vertices untouched, per-eye range correct in r186's per-eye rendering, no raycast or shadow pass reads the ground's range. Report reviews/loop/2026-12-25-vr-run-1813-review-260.md

Accuracy spot-checks
  - site:pr260 | base (main 7c5063fb) Spine ledger, 8 headings | vr-draw-ledger re-run on 7c5063fb | supports (identical)
  - site:pr260 | head Spine ledger at 0/45/90/315° | vr-draw-ledger re-run on 2939c456 | supports (identical)
  - site:pr260 | one mesh costs ~19k more triangles than separate meshes at 180° | re-run: 119,382 vs 119,382; PR JSON has an extra 18,216-tri Phong mesh | does not support
  - site:pr260 | the cut is invisible | ground-pieces-check: 0 of 576,000 pixels differ, negative control 3,717-75,407 | supports

Needs your decision
  - none yet: #260 waits for a run to correct its audit report's wording (F1) and a fresh review.
