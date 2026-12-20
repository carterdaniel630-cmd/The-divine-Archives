# Build-side STATUS — running (overwritten at every checkpoint)

**As of:** 2026-12-20 ~17:00 UTC (build loop run 15:41: **#235 and #236 live** (per item), `main` = `51aefd54`; #237 and #238 re-synced; #238 review not finished, page read refused. Reply `replies/2026-12-20-run-1541-merges-235-236-resync-237-238.md`.)

## In progress
- PR #237 **`6fb259ad`** (VR D-A): re-synced run 15:41 (one-line `app.js?v=82`). Waiting on a delta look by another run, ground-check in parts, green incl. Lighthouse, and one more clean merge of main `51aefd54`. Carter's yes on file.
- PR #238 **`bdcae69c`** (ch50 wording, Carter's 2b): re-synced run 15:41. Review open: two Hintze quotes unchecked (page read refused). Then green, then Carter's per-item merge yes.

## Next (value order, `decisions-2026-10-17-priority-by-value.md`; Perfection Standard on every piece)
0ki. **Now (2026-12-20 ~17:00 UTC, run 15:41; folds every open item of 0jt–0kh, now in `handoff/archive/STATUS-to-2026-12-20.md`):** (1) **#237** `6fb259ad` (re-synced run 15:41; `museum.html` takes `app.js?v=82`): delta look at that line by a run that did not write it (not run 15:41; the VR loop fits), `tools/ground-check.js` **one area per command** (the full list overran 10 min), xr-entry, then one more clean merge of main `51aefd54` (ch50 only) so it fast-forwards, green incl. Lighthouse on the merging head, merge per item (Carter's yes on file). (2) **#238** `bdcae69c`: finish the review (a run that wrote none of it; run 15:41 may not re-sync-review its own merge): open https://iranicaonline.org/articles/frasokrti and check the two quoted phrases "exhibit divergent views" and "the deceitful ones" in the source-log note; if absent, the fix is quotation marks off (source log only; the fix-writer then can't review it). Then green incl. Lighthouse; **Carter's per-item merge yes is on file** (`decisions-2026-12-20-carter-yes-4-238-merge-b130-build.md`), so it merges once those hold. (3) **Build batch** (Carter's yeses, `decisions-2026-12-20-carter-a-x7-merges-labels-cemetery-shop.md` 5–7): **B127** strip "pending review" labels site-wide (own PR; site labels, about/methodology, `tools/review-checks.js` pending-banner checks, CLAUDE.md "Publishing Policy" agree; per item; touches ch50, so stack on or wait for #238); **B128** Cemetery flagship Phase 1 (`package-2026-12-15-cemetery-flagship.md` + amendment and correction; stop at end of phase); **B129** shop links out (Gumroad/Printify, Sourcebook `l/dfdvio`; links only). (4) Smaller open items: B027 proofread (Chaac → Chaak in ch29; Buland Darwaza: open the British Library page before touching the ch82 "on it" line, a quotation); source flags contested-first, one chapter per PR (SF22 ch18 flag 21, SF31 ch25 flag 59, SF42 ch32 flag 82, SF30 ch24); B029 exhibit fonts; Grimoire; Oracle Bones "Yinxu" for CUL.52 (goes with that armory round's review). (5) **B130** previous/next chapter doors and homepage podcast door: **build yes** (same decisions file); read BACKLOG B130's source note first, anything beyond the two doors goes to Carter; own PR, per item; joins (3)'s batch.

Older open work (not repeated here): `handoff/replies/BACKLOG.md` (census, P0–P4). Older Next entries: the archive below.

## Parked / on hold (do not build)
- Protection charter D1–D3. Email list. Pythia Pantheon entry. VR beyond the pilot (the pilot runs in `VR-LOOP.md` since 2026-11-15), multilingual, Divine Casualties rebuild, ballgame,
  music (Council 7a). Room eggs (Council 3). Early China pilot. Background sound in videos: closed (Council 7b).
- **Gallery docent** (parked 2026-10-26, operating split 4). **Relic builds originate on the Muse side** (operating split 1):
  the loop only takes in finished armory rounds.
- Stream-engine CUT list (`decisions-2026-10-26-stream-engine.md`): never built.

## Needs Carter
**Open (asked run 15:41):** (1) **Page reads still refused** in this automatically approved run (iranicaonline.org, "not answered in time"), so #238's two Hintze quotes are unchecked. (a) nothing to do; the next run retries (recommended); (b) check the task's approval setting on your phone.
**Answered 2026-12-20 ~16:50:** ~~#238 merge, B130~~ "4" (both yes): `decisions-2026-12-20-carter-yes-4-238-merge-b130-build.md`.
**Answered 2026-12-20 ~14:05:** ~~#236 merge~~ "yes" (live run 15:41); ~~ch50 "burn away" wording~~ "2b" (built as #238): `decisions-2026-12-20-carter-1-yes-2b-ch50.md`.
**Answered 2026-12-20 ~07:30 (was the open batch):**
- **Merge #235** (search-engine data and share text on 25 room and section pages: About, Methodology, the Ages, Themes, Traditions, Symbols, Museum, Vault, Pilgrimage and its open sites, the Rotunda). Reviewed, 0 findings, all checks green; no visible change on the pages. (a) yes, merge after #233 (recommended); (b) hold.
- **Merge #229 and #230** (phone touch sizes: sound button, Save as PDF, homepage pill and sideways scroll; Vault viewer buttons and timeline years). Reviewed, 0 findings; re-synced with main 07:12 (checks re-running; were all green incl. Lighthouse); screenshots `handoff/previews/touch-229-230/`. (a) yes, merge both (recommended); (b) hold.
- **PR #233 (Pilgrimage objects, like Khufu's statuette, show their own model instead of a stand-in; stacked on #232):** reviewed, 0 findings, all checks green; before/after `handoff/previews/relics-v3/statuette-before-after.png`. (a) yes, merge after #232 (recommended); (b) hold.
- **#232 English-panel cache keys:** the review found the Pilgrimage still asks for the old inspector key, so phones that visited a Pilgrimage site may keep the old English panel there. (a) let the loop finish it, re-review, merge by class (b) (recommended); (b) merge as it is; (c) hold.
- **New Muse/atlas files (BACKLOG B127–B130), one batch:** (1) Strip "pending review" labels site-wide? The note cites a Dec 7 ruling not found in `handoff/`, and CLAUDE.md says the tag stays until you clear each chapter. (a) yes, strip and update CLAUDE.md to match; (b) keep the tags (recommended until you confirm). (2) Cemetery flagship: (a) start Phase 1 next; (b) hold. (3) Shop links out to Gumroad/Printify (money rule): (a) build, with the corrected Sourcebook link; (b) hold. (4) Previous/next chapter doors, homepage podcast door: (a) build; (b) hold.
- ~~**Audit fix list (weekly audit 12-20):** (1) ch39 source log: mark old "2013"/"1856" lines superseded; (2) LICENSE: "no copying" covers original material only, 3D scans pointed to their credits; (3) VR plant culling: add the downward lean to the bound and its check; (4) LOOP.md Bulk mode onto main (docs only); (5) bump the English-panel cache number missed in #225. (a) yes as a list, merge by class (b) (recommended); (b) one by one.~~ **"a"**: `decisions-2026-12-20-carter-a-audit-fix-list.md` (folded into Next 0jx (0)). For when convenient (no decision): VR #214/#224 in the headset (VR-STATUS).

**Answered (struck, newest first; last 10, older in the archive)**
- ~~#224 / #228 merge yes; may the VR loop build while merges wait~~ "both" / "your call": `decisions-2026-12-19-carter-vr-224-228-yes-hold.md` (both live).
- ~~Merge what's finished~~ `decisions-2026-12-14-carter-merge-finished.md` (VR stack live 12-19).
- ~~#225 / #226 review needs page reads~~ "a": `decisions-2026-12-14-carter-a-review-225-226.md` (both live).
- ~~Two fixes saved as diffs (quotes, ch33)~~ "a": `decisions-2026-12-13-carter-a-push-quotes-ch33.md` (PR #225, #226).
- ~~Two museum quotes differ from the books~~ "a" (correct both to the books, build yes): `decisions-2026-12-13-carter-a-a-quotes-221.md` 1.
- ~~PR #221 CLAUDE.md pacing~~ "a" (per-item merge yes): same file 2.
- ~~#220 LICENSE~~ merged as is: `decisions-2026-12-13-carter-b-220-as-is.md`.
- ~~Permissions: #219 / LICENSE~~ "a": `decisions-2026-12-13-carter-a-finish-219-license.md`.
- ~~Scheduled runs can save notes but not code (#211, Alexandria start)~~ "a": `decisions-2026-12-13-carter-a-push-211-and-alexandria.md`.
- ~~Weekly audit 2026-12-13 (Newgrange size, LICENSE, audit fix list)~~ "a/a": `decisions-2026-12-13-carter-a-a-newgrange-license.md`, `decisions-2026-12-13-carter-a-audit-item-3.md`.

---
Older text: `handoff/archive/STATUS-to-2026-12-20.md` (Next 0jt–0kh, moved word for word run 15:41) and `handoff/archive/STATUS-to-2026-12-13.md` (moved word for word 2026-12-13 ~23:45 UTC, LOOP.md "Lean handoff files"); the 12-14 Next entries 0jr/0js are in this file's git history (all done).
