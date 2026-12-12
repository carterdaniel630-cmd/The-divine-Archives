# Carter, live, 2026-12-12 ~22:29 UTC: "a" — #210 merges after #217

Given in VR loop session ..01HFWzTnPBL8, answering its one question (push notification of ~22:25 UTC;
`replies/vr/2026-12-12-2215-review-210.md`, VR-STATUS → Needs Carter): "#210 (floors match Egypt) passed its review with
0 problems and every check is green. (a) merge it after #217, the memory fix (recommended); (b) merge it now; (c) not yet."

## Reading
**(a): per-item merge yes for PR #210** (`loop/vr-floors-egypt`), VR, a new build, **on one condition of order: #217 goes
live first.** Then #210 is re-synced onto that `main`, and merges under LOOP.md "Merging" once, on the re-synced head:
- GitHub checks all completed green incl. Lighthouse;
- local checks pass (full build order, verify, tests, `review-checks --base origin/main --build`, `ground-check.js`,
  `xr-entry-check.js`, `museum-baseline.js` with output outside the repo; browser checks one at a time);
- a delta check of the re-sync by a run that did not re-sync it, 0 open findings;
- commits after the candidate touch only `handoff/`.
Carried out by the build loop (or a live session), never by the VR loop.

## Not covered
- **#217 itself:** this answer sets the order, it is **not** Carter's yes to merge #217. #217 still needs its independent
  review (a run that wrote none of it, not ..Tnqb5R), GitHub green (7/7 on `a99ce9d4`) and his own per-item yes.
- If #217 is dropped or stalls, #210 waits; ask Carter again rather than merging #210 first.
