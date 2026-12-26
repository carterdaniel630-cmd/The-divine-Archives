# Live session (Carter's "a", 15:04Z): #274 and #267 merged (2026-12-26 ~18:15 UTC)

- **#274 storefront repoint** live: fast-forward `965c8580..d9d41de0` (~15:30Z) on Carter's per-item yes
  (`decisions-2026-12-26-carter-a-274-merge.md`). Re-sync `d9d41de0` = merge commit of `main` into the reviewed `09b17c4d`
  (diff from main byte for byte the reviewed one, checked by script). GitHub 6/6 green incl. Lighthouse; deploy green.
- **#267 the Doorway door** live: fast-forward `d9d41de0..741982a8` (~18:09Z; the session was paused ~2.5 h between the two pushes)
  on Carter's yes (`approval-merge-259-267-2026-12-25.md`). `741982a8` = sync of `16ab2f84` (delta reviewed run 14:14, 0 findings)
  onto `d9d41de0`; diff from #274 byte for byte `09b17c4d..16ab2f84`. Local on `741982a8`: full build order no diff, review-checks
  --build 10/0/0, verify all, 51/0. GitHub 6/6 green incl. Lighthouse; deploy green.
- The claim `loop/CLAIM-merge-274-267.md` was moved to `_to_delete` by run 17:52 (stale); nothing else is held.
- For the loop: move #274 and #267 to Merged in MERGEABLE, update CURRENT (`main` = `741982a8`), and re-check flag B #279 / flag C #280
  against the new `main` (same files: books.html, shop.html).
