# Build-side STATUS — running (overwritten at every checkpoint)

**As of:** 2026-12-25 ~04:40 UTC (build loop run 03:41, scheduled: #239 re-synced and bisected in CI (#246, #247 diagnostic drafts); **#248** Baphomet 1854 and **#249** Museum Shop built; nothing merged; `main` = `ca86668d`).

## In progress
- PR #239 **`8bd58d7b`** (B127 museum part): re-synced onto `99e2840b`, local all pass; Lighthouse Museum red 3 times (70 → 61 on `55163650`). CI bisect running: #246 (directory/CSS half), #247 (`app.js` half). Next run reads the museum lines of all three and fixes the real cause.
- PR #248 **`76c736f9`** Pantheon Baphomet 1854 (D5 a): built, local all pass; needs independent review, re-sync onto `ca86668d`, GitHub green, Carter's per-item yes and his re-clear of the figure (it is `pending: true`).
- PR #249 **`2839b3df`** The Museum Shop (B101/B129): built, local all pass; needs independent review, GitHub green incl. Lighthouse, Carter's yes on the phone preview.

## Next (value order, `decisions-2026-10-17-priority-by-value.md`; Perfection Standard on every piece)
0kp. **Now (2026-12-25 ~04:40 UTC, run 03:41; folds 0ko–0km and the 12-25 rulings; order from `decisions-2026-12-25-carter-reorder-staged-work.md`):** (0) **Weekly audit** (due: last 12-20, the auditor's 12-23 run failed): a run that wrote none of the sampled items. (1) **Review batch:** #248 and #249 (this run wrote both, so another run reviews them; rule 8 of REVIEWER.md §4 applies). (2) **#239**: read the museum Lighthouse lines of #246, #247 and #239 `8bd58d7b`; fix the cause in the half that moves it (no masking); close #246/#247 after (closing only, branches kept); re-review; merge per item (tag-clearing yes on file). (3) **Front door** + **Kit form** (12-06 entrance sign 2; 12-25 Kit "yes"; `front-door-v4-build-order.md`, `order-2026-11-22-kit-form-wiring.md`): pitch, three buttons (one to `shop.html`), Shop/Museum/Arcade in every menu; Kit form keeps the site's own form design, no Kit script if avoidable, stop and ask if a key or account setting is needed; phone preview to Carter. After #249. (4) **Site speed D8** (B062): four PRs, fonts first (218 pages load Google Fonts). (5) Small ruled fixes: D7 Qumran Cave 4 inner doorway; D14.7 museum buttons 48 px (after #239: same files); D10 museum doorways to the Qumran and Alexandria walks (new visual, per item). (6) Source flags (B020) one chapter per PR: SF22 ch18 flag 21, SF31 ch25 flag 59, SF42 ch32 flag 82, SF30 ch24; B027 proofread (Chaac → Chaak ch29; Buland Darwaza); B029 exhibit fonts; Grimoire; Oracle Bones "Yinxu" for CUL.52. (7) Commissioned builds (BACKLOG P4). **Waiting on Muse (do not guess):** B128 cemetery questionnaire files; the four game bundles; the D12 sheet. **Shop extras later:** per-page doors (package step 2); the six Gumroad links that failed to open; covers need image files. Podcast door waits for the show's link. BACKLOG rows overtaken by newer records (D1–D15, B127–B130, VR B008–B012): check and mark.

Older Next entries: `handoff/archive/STATUS-to-2026-12-25.md` (0ko–0km, moved word for word this run).
Older open work (not repeated here): `handoff/replies/BACKLOG.md` (census, P0–P4). Older Next entries: the archive below.

## Parked / on hold (do not build)
- Protection charter D1–D3. Email list. Pythia Pantheon entry. VR beyond the pilot (the pilot runs in `VR-LOOP.md` since 2026-11-15), multilingual, Divine Casualties rebuild, ballgame,
  music (Council 7a). Room eggs (Council 3). Early China pilot. Background sound in videos: closed (Council 7b).
- **Gallery docent** (parked 2026-10-26, operating split 4). **Relic builds originate on the Muse side** (operating split 1):
  the loop only takes in finished armory rounds.
- Stream-engine CUT list (`decisions-2026-10-26-stream-engine.md`): never built.

## Needs Carter
**Answered 2026-12-25 ~04:20:** #249 Museum Shop merge yes, as previewed with pictures (`decisions-2026-12-25-carter-a-shop-live.md`). Review it first, then merge.
**Open:** (none to ask yet. Coming once reviewed and green, as one batch: #249 Museum Shop phone preview + merge yes; #248 Baphomet merge yes + re-clear of the figure. Answered 12-25 in live chat: #243 yes, Kit form yes, reorder, Printify link, store prices 1a, #244 yes, reviewer rule 8 yes: the `decisions-2026-12-25-*` files.)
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
