# Carter's answers, 2026-12-20 ~14:05 UTC (live reply in the session of build loop run 13:41)

Asked (end of run 13:41, STATUS → Needs Carter, one notification):
1. Merge #236 (ch50 End of Days: sources for the Zoroastrian and Islamic end-times passages; Sources list only)?
   (a) yes (recommended); (b) hold.
2. ch50 says the molten metal "will burn away the wicked"; the sources say the wicked suffer in it, one text says all
   come out pure, and the texts differ. (a) leave it; (b) change to "purify or punish the wicked (the texts differ)"
   (recommended).

Carter's words, verbatim: "1. yes" / "2b"

## Ruling
- **#236 `loop/resource-ch50`: Carter's per-item merge yes.** Every LOOP.md "Merging" gate still applies on the head that
  merges (review done run 13:41, 0 findings; re-sync onto the newer `main` with checks re-run; green incl. Lighthouse;
  fast-forward). Carried out by the build loop, not while another run holds the lock.
- **ch50 wording (2b): build yes, per item.** One sentence in the Zoroastrian passage of `themes/ch50-apocalypse.md`:
  "will burn away the wicked" → wording that says the ordeal purifies or punishes the wicked and that the texts differ.
  Own branch `loop/ch50-wicked-wording`, stacked on `loop/resource-ch50` (same files); pending tag stays; independent
  review by a run that did not write it; then merge needs Carter's per-item yes (asked as part of the next batch).

## Done in the same session (~14:20 UTC)
- Wording built as **PR #238** `loop/ch50-wicked-wording` `a037ba46`, stacked on #236: one sentence in ch50 plus a dated source-log note; pending tag kept. Local: build order, review-checks --build 9/0/0, 19/19 verify, 51/51 tests, ch50 headless 0 errors. Needs: independent review (not this session), green incl. Lighthouse, and a merge yes per item (Carter's 2b was the build yes; the merge is asked in the next batch).
- #236 merge: left to the build loop (run 14:00 held the lock).
