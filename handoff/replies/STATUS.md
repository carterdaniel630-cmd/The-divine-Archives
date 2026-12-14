# Build-side STATUS — running (overwritten at every checkpoint)

**As of:** 2026-12-14 ~03:05 UTC (build loop run 02:41, scheduled: review of #225/#226 **blocked**: the three source pages could not be opened (page reads need an approval nobody is there to give at a scheduled run). Local checks and GitHub all pass on both heads. No merge, not chained. Reply `replies/2026-12-14-run-0241-review-225-226-sources-blocked.md`.)

## In progress
- **PR #225** `loop/museum-quotes-books` `688e7cca` (museum v54/v82 quotes, class (c)) and **PR #226** `loop/ch33-temple-date` `d63cdc64` (ch33 log, class (b)): built and verified by run 23:17; need an independent review by a session other than ..01HFWzToNFnvHdSmLtkrv7Q1 (re-open both archive.org scans / the Skeptical Inquirer PDF), GitHub green.
- VR loop PRs open: #212 → #213 → #210 stack and #224 (VR-STATUS, MERGEABLE).

## Next (value order, `decisions-2026-10-17-priority-by-value.md`; Perfection Standard on every piece)
0jt. **Now (2026-12-14 ~03:05 UTC):** `main` = `d9eb92a7`. (1) **Finish the #225/#226 review**: a session that built neither and can open web pages (archive.org ×2, cdn.centerforinquiry.org PDF). Everything else is done and passing (reply above). Scheduled runs are refused those page reads, so this waits on Carter's answer (Needs Carter 1). (2) B005 ch39 Strube: claimed by the live session (CLAIM 02:42); leave it alone. (3) VR stack #212 → #213 → #210 and #224 (VR loop). (4) Build batch from BACKLOG P1/P4 once #225/#226 are reviewed (LOOP.md Bulk mode: review before building more); a no-web candidate is B018 (Debate Hall spec 'fifteen' → 16).
0js. **Now (2026-12-13 ~23:55 UTC):** `main` = `d9eb92a7`. In value order: (1) **review batch: PR #225 and PR #226** by a session that built neither (not ..01HFWzToNFnvHdSmLtkrv7Q1), GitHub green, merge by class (c) / (b); (2) B005 ch39 Strube (read pp. 51–58 for Barruel first); (3) VR stack #212 → #213 → #210 and #224 (VR loop; #224 needs Carter's per-item yes); (4) build batch from BACKLOG P1/P4. Chain call refused by the safety check at ~23:58; the hourly schedule (:41) picks this up.
0jr. **Now (2026-12-13 ~23:40 UTC, build loop run 23:17):** `main` = `d9eb92a7`. Scheduled runs could not commit code at 22:41 or 23:17, so the loop is **not chained**. In value order, for any session that can commit: (1) **museum quotes fix**: apply `handoff/previews/museum-quotes-books/v54-v82-full.diff` on `loop/museum-quotes-books` off `d9eb92a7` (build already in the diff), verify, PR, independent review by a session other than the 22:41 and 23:17 runs (re-open both archive.org scans), merge by class (c); (2) **B006 ch33 Temple date**: apply `handoff/previews/ch33-temple-date/ch33-log.diff` on `loop/ch33-temple-date`, PR, review (re-open the Skeptical Inquirer PDF p. 39), class (b); (3) file the #221 delta review on `review-log` (text: `replies/2026-12-13-run-2241-pr221-merge-quotes-prepared.md` (1)); (4) B005 ch39 Strube: read Strube pp. 51–58 for Barruel before editing; (5) VR stack #212 → #213 → #210 and #224 (VR loop).

Older open work (not repeated here): `handoff/replies/BACKLOG.md` (census, P0–P4). Older Next entries: the archive below.

## Parked / on hold (do not build)
- Protection charter D1–D3. Email list. Pythia Pantheon entry. VR beyond the pilot (the pilot runs in `VR-LOOP.md` since 2026-11-15), multilingual, Divine Casualties rebuild, ballgame,
  music (Council 7a). Room eggs (Council 3). Early China pilot. Background sound in videos: closed (Council 7b).
- **Gallery docent** (parked 2026-10-26, operating split 4). **Relic builds originate on the Muse side** (operating split 1):
  the loop only takes in finished armory rounds.
- Stream-engine CUT list (`decisions-2026-10-26-stream-engine.md`): never built.

## Needs Carter
Tidied 2026-12-13 ~18:00 UTC by the build loop on Carter's "a" (`decisions-2026-12-13-carter-a-bulk-builds.md` 1). Open questions only;
the answered ones are listed below with their decision files. Full earlier text, incl. the dated progress lines that sat here: this file's git history before this run's commit.

**Open (2026-12-14 ~03:05 UTC):**
1. **#225 / #226 review needs page reads.** Scheduled runs can't open new sites without someone approving. (a) **Recommended:** open a new Claude Code chat on this repo, say "review PR 225 and 226 per STATUS", and tap allow when it asks to open archive.org and centerforinquiry.org. (b) Wait: leave them until a run can open the pages.

**Answered (struck, newest first; last 10, older in the archive)**
- ~~Two fixes saved as diffs (quotes, ch33)~~ "a": `decisions-2026-12-13-carter-a-push-quotes-ch33.md` (PR #225, #226).
- ~~Two museum quotes differ from the books~~ "a" (correct both to the books, build yes): `decisions-2026-12-13-carter-a-a-quotes-221.md` 1.
- ~~PR #221 CLAUDE.md pacing~~ "a" (per-item merge yes): same file 2.
- ~~#220 LICENSE~~ merged as is: `decisions-2026-12-13-carter-b-220-as-is.md`.
- ~~Permissions: #219 / LICENSE~~ "a": `decisions-2026-12-13-carter-a-finish-219-license.md`.
- ~~Scheduled runs can save notes but not code (#211, Alexandria start)~~ "a": `decisions-2026-12-13-carter-a-push-211-and-alexandria.md`
  (both pushed; #211 and #218 merged). This run's branch pushes were accepted.
- ~~Weekly audit 2026-12-13 (Newgrange size, LICENSE, audit fix list)~~ "a/a": `decisions-2026-12-13-carter-a-a-newgrange-license.md`,
  "a" to item 3: `decisions-2026-12-13-carter-a-audit-item-3.md` (#219, #220 merged; fixes 1, 2 → PR #223, #222; fix 4 filed).
- ~~#215 No Wikisource part 1~~ yes: `decisions-2026-12-07-carter-yes-merge-215.md` (merged).
- ~~Fish sizes, #213~~ "b": `decisions-2026-12-07-carter-b-fish-213.md`.
- ~~ch39 re-clear~~ "a": `decisions-2026-12-06-carter-ch39-reclear-and-finish-206-208.md` (#211 merged).

---
Older text: `handoff/archive/STATUS-to-2026-12-13.md` (moved word for word 2026-12-13 ~23:45 UTC, LOOP.md "Lean handoff files").
