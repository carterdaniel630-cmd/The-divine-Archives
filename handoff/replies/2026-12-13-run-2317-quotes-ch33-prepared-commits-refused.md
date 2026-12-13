# Build loop run 2026-12-13 23:17 UTC (scheduled) — two fixes built and verified; commits refused

Lock taken 23:18, released at write-back. `main` unchanged at `d9eb92a7`. Graph: `graphify update .` at start.
Batch (bulk mode): no loop PRs were waiting for review (the four open PRs #210, #212, #213, #224 are the VR loop's), so a build batch.

## (1) Museum quotes to the books (Carter's build yes, `decisions-2026-12-13-carter-a-a-quotes-221.md` 1) — BUILT, NOT COMMITTED
- Applied `handoff/previews/museum-quotes-books/v54-v82.diff` on a worktree of `main`, branch `loop/museum-quotes-books`.
- Added dated source-log notes to `sources/v54-behistun-inscription.md` and `sources/v82-bardo-thodol.md` (new sections at the end; "Sources cited" lists untouched).
- Re-opened both books this run (Internet Archive full-text view): v54 King & Thompson p. 1 opening confirmed to "the king of Persia,"
  (the fetch tool would not quote the rest of the sentence; the 22:41 run read it whole); v82 Evans-Wentz p. 90, third edition
  Oxford 1957, sentence confirmed word for word with "[in reality]".
- Full build order: only `docs/museum/english.js`, the two logs and the generated registry (`framework/registry/index.json`,
  `source.json`: 2 new archive.org source entries) changed. 18/18 verify, 51/51 tests, `review-checks --base origin/main --build`
  9 passed, 0 failed, 1 warning (Wikipedia share of the v54/v82 logs, existing Kind C, B046). Headless 390 px: museum loads, no
  script errors (only Google Fonts blocked by the sandbox), page 390 px wide, `ENGLISH.v54`/`v82` read back the new text and links.
- **The commit was refused by the session's safety check** (same as 22:41). Complete diff saved:
  `handoff/previews/museum-quotes-books/v54-v82-full.diff` (apply on `main` `d9eb92a7`, no rebuild needed).

## (2) Audit fix 4 / B006: ch33 source log, Temple's date — BUILT, NOT COMMITTED
- Ortiz de Montellano, *Skeptical Inquirer* Nov/Dec 1996, PDF re-opened this run: p. 39 "In 1976 Robert Temple published The Sirius
  Mystery"; reference list p. 42 has Temple 1976 (OCR garbled). Log line 29's gap now carries a dated "Closed" note; chapter text
  unchanged (it already says 1976). Class (b), approved audit list (`decisions-2026-11-28-carter-census-first-1a-2a-3a.md` 2a).
- Full build: no generated file changed. 18/18, 51/51, review-checks 9/0/1 (same existing warning). Not visual.
- Commit refused the same way. Diff saved: `handoff/previews/ch33-temple-date/ch33-log.diff`.

## (3) #221 delta review filing on `review-log` — PREPARED, push refused
- Index `reviews/2026-12-13-loop-pr221-stack-delta.md`, copy of the 22:41 reply under `reviews/loop/`, one `runs.md` line.
  The commit to `review-log` was refused too. The text is the 22:41 reply section (1); a session that can commit files it.

## B005 (ch39 Strube entry) — researched, not built
- Strube 2016 PDF opened (first ~40,000 characters verbatim): Nicolai's *Versuch* "of 1782" (p. 51) and Hammer-Purgstall 1818 (p. 49)
  are in Strube; p. 50 says the idol-head charge "had been described by various sources throughout the centuries". **Barruel 1797
  could not be confirmed** in the part read verbatim. The audit's point (credits him with more than he says) may come down to
  Barruel; the next builder should read pp. 51–58 in full before changing the entry.

## Not done
- VR stack and #224 are the VR loop's. No merge this run.

## One-time trim (LOOP.md "Lean handoff files", added by the live session at 23:20 while this run worked)
- STATUS 472 KB → 5 KB, MERGEABLE 222 KB → 18 KB, CURRENT 89 KB → 3 KB. Each old file moved whole, word for word, to
  `handoff/archive/{STATUS,MERGEABLE,CURRENT}-to-2026-12-13.md`, with a pointer at each file's foot. Script check: every line
  removed (973, 530, 559) is in its archive file; 0 missing.
- Kept: STATUS As of (this run), In progress (open only), Next (0jr), Parked, Needs Carter (open + last 10 answered);
  MERGEABLE: entries for the open PRs (#210, #212, #213, #224), the prepared fixes, open Not-ready notes, last 10 merged (#221 added);
  CURRENT: latest 3 entries. Stale claims were already moved aside by the live session.
