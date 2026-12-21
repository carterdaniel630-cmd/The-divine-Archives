# Build-side STATUS — running (overwritten at every checkpoint)

**As of:** 2026-12-21 ~00:10 UTC (build loop run 23:41, scheduled: took the stale 21:41 lock; **#241 merged** per item (`main` `fed32751`), deploy queued at write-back; run 21:41 had reviewed #241 (0 findings, review-log `35b86657`) but stopped before writing back.)

## In progress
- **Deploy of `fed32751`** (#241): green (confirmed 00:40).
- PR #239 **`474a98cb`** (B127 labels): now **the museum part only**, held (Lighthouse Museum red 3 times, 77 → 54). #241 has landed, so now: rebase onto main (only museum files left), next `app.js` key after v=82, find the cause of the museum score, re-review.

## Next (value order, `decisions-2026-10-17-priority-by-value.md`; Perfection Standard on every piece)
0ko. **Now (2026-12-21 ~00:10 UTC, run 23:41; folds 0kn):** (1) ~~**#241**~~ **live** (`fed32751`, per item, run 23:41 wrote none of it); confirm deploy green. (2) **#239** museum part: rebase onto `fed32751` (only museum files left), next `app.js` key after v=82, find the real cause of the Lighthouse Museum score (no masking), re-verify, independent review, merge per item (tag-clearing yes on file). Highest-value open build item, needs no Carter answer. (3) **#242**: Carter's per-item yes 00:10 (`decisions-2026-12-21-carter-a-242-merge-yes.md`): **re-synced 01:00 by merge commit `41130ed4`** (main `fed32751` merged in, no history rewrite; tree identical to a rebase whose patch-id equals the reviewed `62fcf0f4`); local on `41130ed4`: full build, review-checks 9/0/0, 19/19, 51/51, museum phone-size headless 0 errors (fish-check too heavy for this session's memory, ran out twice; GitHub runtime checks cover it). **Waiting: Lighthouse on `41130ed4`** (in progress 01:11; all other checks green). Then fast-forward (build loop only). (4) **B129** shop links: page reads only in a live chat where Carter can approve; Printify link from Carter. (5) Podcast door: waits for the show's link. (6) Smaller open items unchanged from 0km (5).
0kn. **Now (2026-12-20 ~21:45 UTC, live session; folds 0km):** (1) ~~**#240**~~ **live**: Lighthouse re-run green (21:23); fast-forwarded to `main` `8497752d` by run 20:58 (which wrote none of it) on Carter's 1.a; deploy green; recorded in MERGEABLE and CURRENT. (2) **#241**: independent review + checks, merge per item. (3) **#239** museum part as above, after #241. (4) **B129**: Carter's 2a: read the Gumroad pages in a live chat where he can approve (retried ~21:40 in run 20:58's live session: all 13 refused again, approval prompt timed out); Printify doors wait for his store link. (5) Podcast door: waits for the show to go live (Carter 21:22). Items (4)–(5) of 0km below otherwise unchanged.
0km. **Now (2026-12-20 ~21:20 UTC, run 20:58; folds every open item of 0kl):** (1) **#240** (B130 doors): reviewed 0 findings; confirm Lighthouse green on `8497752d`, then it waits only on Carter's merge yes (asked). (2) **#239**: wait for Carter's answer (Needs Carter); if "split", move the museum/VR/Pilgrimage-code part to its own PR and send the rest (pages, generators, checks, docs) through review again; re-sync onto `0dbd71f9` either way (`app.js` key after v=82). (3) **B129** shop links (build yes, `decisions-2026-12-20-carter-a-x7-merges-labels-cemetery-shop.md` 7, slug `l/dfdvio`): **blocked run 20:58**: every Gumroad page read was refused (permission not answered, unattended run), and the package (step 3) forbids wiring a door not read live at build; the Printify seven have no URL in any record. Retry when page reads work, or Carter sends the URLs (Needs Carter 3). (4) **B128** (Carter's 2a): waits only for `cemetery-questionnaire-v1.md` and `cemetery-flagship-spec-2026-12-15.md` in `handoff/` (absent at run 20:37). (5) Smaller open items: B027 proofread (Chaac → Chaak ch29; Buland Darwaza: open the British Library page first); source flags one chapter per PR (SF22 ch18 flag 21, SF31 ch25 flag 59, SF42 ch32 flag 82, SF30 ch24); B029 exhibit fonts; Grimoire; Oracle Bones "Yinxu" for CUL.52.

Older open work (not repeated here): `handoff/replies/BACKLOG.md` (census, P0–P4). Older Next entries: the archive below.

## Parked / on hold (do not build)
- Protection charter D1–D3. Email list. Pythia Pantheon entry. VR beyond the pilot (the pilot runs in `VR-LOOP.md` since 2026-11-15), multilingual, Divine Casualties rebuild, ballgame,
  music (Council 7a). Room eggs (Council 3). Early China pilot. Background sound in videos: closed (Council 7b).
- **Gallery docent** (parked 2026-10-26, operating split 4). **Relic builds originate on the Muse side** (operating split 1):
  the loop only takes in finished armory rounds.
- Stream-engine CUT list (`decisions-2026-10-26-stream-engine.md`): never built.

## Needs Carter
**Open:** (none; Carter answered the run 20:37/20:58 batch.)
**Answered 2026-12-20 ~21:20–21:30:** ~~#239 split; podcast link; shop page reads; #240 live~~ "1.a 2. yes send it" and "1.a 2.a 3.a 4.a": `decisions-2026-12-20-carter-1a-2yes-split-239-podcast.md`, `decisions-2026-12-20-carter-1a-2a-3a-4a-240-live-shop-reads.md` (#239 split → #241; podcast link "not ready yet"; B129 page reads in a live chat; #240 live once green).
**Answered 2026-12-20 ~17:50:** ~~putting #238 live; Cemetery Phase 1 inputs~~ "1a 2a": `decisions-2026-12-20-carter-1a-2a-push-238-cemetery-intake.md` (next run retries the #238 push; B128 builds the questionnaire page without storage once the chat side adds the questionnaire and spec to `handoff/`).
**Earlier open (run 15:41), now resolved:** ~~page reads refused~~: the Iranica page opened run 16:53; both Hintze quotes are word for word.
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
