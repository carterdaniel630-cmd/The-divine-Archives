# Carter's answers, 2026-12-28 05:25 UTC (live, in a chat session): "1a 2a"

Asked in that chat's status report (05:22 UTC):

1. **#306** (the loop's own checking tool, no site page): (a) merge (recommended); (b) hold.
   **Ruling 1a: merge yes, per item**, for the reviewed head `08be870a` (`loop/reconcile-match`). Delta review by run 03:57:
   would pass, 0 findings, GitHub 5 of 5 green (review-log `6dbadd19`, `reviews/loop/2026-12-28-loop-run-0357-review-306-delta.md`).
2. **The four approved VR merges** (#291, #295, #302, #305): (a) move them to the front of the build queue (recommended);
   (b) leave the order as is.
   **Ruling 2a: front of the build loop's queue**, ahead of new building. Order: #291 → #295 → #302 → #305.
   This changes the order only. Each one's merge yes was already on file:
   - #291: `decisions-2026-12-27-carter-1a-2a-291-292-293-merge-vr-sites-unparked.md`
   - #295: `decisions-2026-12-27-carter-a-295-merge-yes.md`
   - #302 and #305: `decisions-2026-12-28-carter-a-302-305-merge-yes.md`

Everything is carried out by the build loop under LOOP.md "Merging": each re-synced onto the current `main`, local checks
re-run and every GitHub check green on the new head (Lighthouse where the PR runs it) before each fast-forward. If a re-sync
changes anything beyond `main`'s own content, that delta is reviewed first. No rule is relaxed. #309 is not covered by this.
