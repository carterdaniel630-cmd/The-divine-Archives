# Chapter drift: live page vs markdown, per chapter (run 14:25, 2026-12-26)

STATUS Next 0lk (7): "a diff per chapter, reviewed before any build". This is that diff, prepared only: **nothing on
any page or markdown file was changed.** Made from `origin/main` `965c8580` by a sentence-level diff of each chapter's
visible text in `content/chapters.js` (the live page) against a fresh `md-to-chapter.js` conversion of its markdown
(the same comparison as `node tools/review-checks.js --chapter-drift`). One `.diff` per chapter; `-` lines are only on
the live page, `+` lines only in the markdown. Table: `summary-table.md`.

## What the 15 chapters fall into (read from the diffs; which side is "right" is inferred, not settled)

**A. Drafting notes left in the markdown (12 chapters: ch01, ch03, ch04, ch05, ch06, ch07, ch09, ch10, ch13, ch14,
ch15, ch16).** The only difference is 3–4 closing lines in the markdown that the live page does not show, e.g. "This draft
relies on web research…", "Reviewer: the George Smith 'undressing' anecdote is traditional…", "Reviewer note: dates follow
conventional (middle) chronology… I'll revise in place." These are notes to a reviewer, not reader text. The live page is
likely the intended version; running `--write` on these would put the notes on the live site. Suggested fix: move each
note word for word into that chapter's source log, then the markdown matches the page. (A markdown change, so it goes
through review; no reader-visible change.)

**B. ch22, a converter gap, not real drift.** The markdown has `### The canon` and the live page has `<h3>The canon</h3>`:
same text. `md-to-chapter.js` does not turn `###` into a heading, so a fresh conversion prints "### The canon" literally.
Suggested fix: teach the converter `###` (a tool fix), then ch22 matches.

**C. ch17, a sentence moved.** The markdown puts the Pistis Sophia pointer (Chapter 45) next to the Gospel of Judas
paragraph and words it "A special place belongs to…"; the live page has it at the end of the "Forward…" paragraph as
"The fullest Gnostic scripture of all…". Same claim, different place and wording. Also the 3 drafting-note lines as in A.
Needs a choice of one version.

**D. ch61, a sourced figure the live page lacks (pending chapter).** The markdown adds Manne's estimate ("probable" that
20,000–25,000 Aboriginal children were separated from their families, 1910–1970) and a matching Sources line. The source
log records it removed on 2026-10-10 (no source then) and **restored 2026-10-11 with a source** (Attwood's review in
*Aboriginal History* 25, 2001, p. 164, read at kooriweb.org), but the live page was never rebuilt with it. The markdown
looks like the intended version. It is a reader-visible content change on a sensitive subject (the Stolen Generations),
so it is Carter's call, after a reviewer re-opens the Attwood PDF.

## Not done here
No build, no `--write`, no review of the wording. The next step is a review of this note by a run that wrote none of it,
then per-group fixes (A and B could be one PR each; C and D go to Carter).
