# Carter's answers, 2026-12-19 ~20:25 UTC (live, VR loop session ..01HFWzTmdW2bUoWVBn3woxR5)

Asked (VR-STATUS → Needs Carter, run 20:11):
- Q2: may the VR loop build new pieces while approved work waits to merge (merges-first, `order-2026-12-14-merges-first-wake-order.md`)?
- Q3: per-item yes for #224 (relic grab, D-B) and #228 (plant and stone culling)?

Carter's words: "2. your call" / "3. both".

## Rulings
1. **Q2, left to the loop: the VR loop holds new building while anything mergeable waits** (the recommendation he was given,
   option a). Review and delta-check work is not new building and goes on. The VR loop builds again once the mergeable list is
   empty, or if Carter says otherwise.
2. **#224 `loop/vr-relic-grab` and #228 `loop/vr-scatter-cull`: Carter's per-item merge yes.** Order unchanged: after #210 is
   live; one-line cache-key re-sync between them, whichever goes second. Every other gate still applies (LOOP.md Merging:
   independent review 0 open findings, all GitHub checks green incl. Lighthouse on the merged head, local checks, a
   non-re-syncer delta check of any re-sync onto `main` `b16b8e4c`). Merges carried out by the build loop or a live session,
   never the VR loop.
