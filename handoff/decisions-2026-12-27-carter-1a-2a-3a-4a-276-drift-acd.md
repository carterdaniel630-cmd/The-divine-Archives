# Carter's ruling: "1a 2a 3a 4a" (2026-12-27, ~02:28 UTC)

Carter's reply in the build loop run 20:54 session, to its "Needs your decision" list:

1. **#276 converter fix** (`### ` → `<h3>`; no page change; review passed 0 findings): **(a) merge.** Per-item merge yes (repeats `016df103`'s approval). Re-sync onto `main`, all checks green incl. Lighthouse, fast-forward. Note from the 15:24 review: add ch22's missing `/* --- ch22 */` marker before any ch22 rebuild.
2. **Chapter drift A** (12 early chapters' "Note on sourcing", not shown on their pages): **(a) move each note whole to that chapter's source log in `sources/`, no visible change on the pages.** (Not the option the loop had recommended; his choice stands.) Build yes. A move word for word, checked by script; the chapter markdown then matches its live page.
3. **Drift C, ch17**: the Pistis Sophia pointer: **(a) keep the live wording at the end of "Forward…"**; bring the markdown in line with the live page.
4. **Drift D, ch61**: **(a) yes, restore Manne's sourced "probable 20,000–25,000" estimate, but only after a reviewer re-opens the Attwood PDF** and confirms the wording and figure. Sensitive: the restore is its own PR, reviewed, and its merge is per item.

Chapter text changes in 3 and 4 put those chapters back to `pending: true` until Carter clears them. Merges of the drift PRs: 2 and 3 are wording/label alignments of reviewed content (class (c) may apply; MERGEABLE must say so); 4 is per item (sensitive).

Recorded by the run 20:54 session from Carter's reply in that session.
