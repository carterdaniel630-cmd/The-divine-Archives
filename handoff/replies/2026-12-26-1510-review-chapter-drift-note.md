# Review: the chapter-drift note (run 15:10, 2026-12-26)

**Reviewed:** `handoff/previews/chapter-drift/README.md`, `summary-table.md` and the 15 `.diff` files, written by run 14:25 (this run wrote none of them). Checked against `origin/main` `965c8580`.
**Verdict: 1 finding (F1), goes to Carter. Groups B, C, D confirmed as described.**

## What I re-ran
- `node tools/review-checks.js --chapter-drift` on a fresh `origin/main` worktree: the same 15 chapters (ch01, 03, 04, 05, 06, 07, 09, 10, 13, 14, 15, 16, 17, 22, 61). The table matches.
- Read the markdown tails of ch01, ch03, ch10 and ch22's `### The canon`; ch61's source log lines 29–30; grepped `content/chapters.js` for `class="source-note"`.

## F1. Group A is not only "drafting notes": most of it is the site's reader-facing "Note on sourcing"
Each of the 12 chapters' extra lines sits in a `*Note on sourcing:*` paragraph at the end of its Sources list. The converter turns that into a public `<p class="source-note">`. Ten other live chapters already show the very same kind of sentence to readers (e.g. `content/chapters.js` lines 352, 1268, 1701, 1876, 2678: "Researched from … rather than memory alone, per the project standard. …"). In these 12 early chapters the live page never had one (`git log -S` finds the ch03 sentence in no version of `content/chapters.js`), so the page and the markdown went apart at the start, not later.
So the note's "notes to a reviewer, not reader text" holds only for some sentences: "Reviewer: the George Smith 'undressing' anecdote…" (ch01), "Reviewer note: dates follow conventional (middle) chronology … I'll revise in place" (ch03) and the like. The "Researched from…" and "flags the dispute rather than resolving it" sentences match what readers see on later chapters.
That makes group A a content choice, not a no-visible-change fix:
- **(a)** move the whole note word for word to each source log (no visible change; the 12 pages keep no sourcing note, unlike later chapters);
- **(b)** move only the reviewer-addressed sentences to the source logs and let the "Researched from…" sentences show as the source note, as on later chapters (a small visible addition to 12 pages; they would go through review).
Recommendation: (b), for consistency with the rest of the site. Either way it is Carter's call, so A is **not built** this run.

## Confirmed
- **B (ch22):** only ch22's markdown has a `###` line; `md-to-chapter.js` on main has no `###` handling; the live page's `<h3>The canon</h3>` (line 3152) is the same text. A tool fix is right. Built this run as PR #276 (by this run, so a different run reviews it).
- **C (ch17):** the diff shows exactly the move and rewording described. Carter picks.
- **D (ch61):** the source log records the removal (2026-10-10) and the restoration with Attwood p. 164 and the kooriweb PDF (2026-10-11); the live body still has the shorter sentence. Sensitive; Carter's call. I did not re-open the Attwood PDF.
- The note's "the same comparison as `review-checks.js --chapter-drift`" is right for `main` (the flag is missing only on the stale `staging/ready-line` copy of the tools).
