# Build-side STATUS — running (overwritten at every checkpoint)

**As of:** 2026-12-25 ~16:05 UTC (build loop run 15:34: #258 reviewed, 1 open finding (5 Gumroad prices unconfirmed), Lighthouse re-run queued; #250 re-synced `f10e1f3c`, #253 re-synced `6862e592`; #255/#256 all green incl. Lighthouse; merged nothing).

## In progress
- PR #255 **`59b9dc54`** ch18 flag 21: reviewed would pass 0; **all GitHub checks green incl. Lighthouse**. Waits only for Carter's yes (asked run 14:28).
- PR #256 **`2bb6272f`** 15 dead source links: reviewed would pass 0; **all GitHub checks green incl. Lighthouse**. Waits only for Carter's yes (asked).
- PR #258 **`dab7c14d`** the doors: reviewed run 15:34, **1 open finding** (site:pr258/1: The Doorway and Vols. VI–IX prices/titles not confirmed by anyone on file; this session could not open Gumroad). Lighthouse failed first run (Pantheon 77 → 71), re-run queued 15:53. Waits: confirmation of the five prices (Carter, or a session that can open them), Lighthouse green, Carter's yes. At its re-sync after #250/#253 it must bump `museum/app.js?v=` above 90.
- PR #250 **`f10e1f3c`** and #253 **`6862e592`** (VR culling): re-synced run 15:34 (this run). Carter's per-item yes on file. Wait: a delta check by a run that did not re-sync them; GitHub green incl. Lighthouse on both heads (running at 16:00); then merge #250, then #253.
- PR #254/#257: VR loop (#254 claim `CLAIM-vr-floor-height-f3.md`).

**What a visitor can click once #258 is live (the doors note asks for this, page by page):**
- Every page with the site footer (200 pages: home, About, Methodology, the Ages, Traditions, Themes, Symbols, Pantheon, Vault and its entries, chapters, Pilgrimage list, Shop, Books…): a "Books" link in the footer, and the closing line "The past is still speaking."
- Front page: "The Archive to Keep" door (above the candle): "The books →" (books.html) and "The Museum Shop →" (shop.html).
- Books page: 10 cards, each opening that book's own Gumroad page: The Complete Library $49, The First / Turning / Later Ages $14.99, The Doorway $12.99, Vols. VI–IX $9.99 each, The Vault Sourcebook $9.99 (`dfdvio`); a link to the Museum Shop.
- Museum (museum.html): the directory's "entrance hall" entry lists "Shop: The Museum Shop · The books"; the Room guide's "Beyond the halls" has both.
- Not yet: the podcast door (no address on file; Needs Carter 2); a walk-in Shop door inside the 3D hall; the end tag on the 25 full-screen pages with no footer (Pilgrimage sites, 3D museum, Rotunda figures, arcade and redirect shells).

## Next (value order, `decisions-2026-10-17-priority-by-value.md`; Perfection Standard on every piece)
0ky. **Now (2026-12-25 ~16:05 UTC, run 15:34; folds 0kx and `decisions-2026-12-25-carter-1a-2a-254-fix-250-253-yes.md` 2):** (1) **#250 then #253:** delta check of the run-15:34 re-syncs (`f10e1f3c`, `6862e592`) by a run that did not do them; confirm GitHub green incl. Lighthouse on both; merge #250 then #253 per item (Carter's yes on file); watch deploys. (2) **#255 and #256:** all green; merge each on Carter's yes (asked). (3) **#258:** Lighthouse re-run result (re-run once more if Pantheon drops again with no cause; else find the cause); the five Gumroad prices confirmed by Carter or a session that can open the pages; then re-sync after #250/#253 with `app.js?v=` above 90 and a delta check. (4) **Fix Q2** (`handoff/fix-q2-resource-bhakti-slavic-baltic-2026-12-25.md`, atlas on Carter's direction, committed 15:41): re-source ch30 Bhakti and ch59 Slavic & Baltic from the note's packet (build yes on staging; merge per item); it covers ch30's two dead links (iasscore, theiashub), so take those out of the dead-link list. Then the other 19 dead links and source flags SF22/SF31/SF42 (need pages opened; this scheduled session could not). (5) D8 fonts and Pantheon search box after #258. (6) Podcast door when Carter sends the link. (7) VR #254/#257 with the VR loop.
0kx. (run 15:34) #258 reviewed (1 open finding); #255/#256 green; #250/#253 re-synced. Rest carried into 0ky.
0kw. (done run 14:28) #248 live; re-clear reviewed after the fact (pass 0); #239 live; #256 reviewed; the doors built (#258); Kit form settled (none).

Older Next entries: `handoff/archive/STATUS-to-2026-12-25.md` (0kt–0kp moved word for word run 14:08; 0ko–0km run 03:41); 0kw–0ku moved word for word run 14:28.
Older open work (not repeated here): `handoff/replies/BACKLOG.md` (census, P0–P4). Older Next entries: the archive below.

## Parked / on hold (do not build)
- Protection charter D1–D3. Email list. Pythia Pantheon entry. VR beyond the pilot (the pilot runs in `VR-LOOP.md` since 2026-11-15), multilingual, Divine Casualties rebuild, ballgame,
  music (Council 7a). Room eggs (Council 3). Early China pilot. Background sound in videos: closed (Council 7b).
- **Gallery docent** (parked 2026-10-26, operating split 4). **Relic builds originate on the Muse side** (operating split 1):
  the loop only takes in finished armory rounds.
- Stream-engine CUT list (`decisions-2026-10-26-stream-engine.md`): never built.

## Needs Carter
**Open (sent run 15:34, one batch):** (1) **Merges:** #255 ch18 sources and #256 15 dead source links, both reviewed 0 findings and all checks green. Put both live? (a) yes, both (recommended); (b) hold. (2) **Books page prices:** do these five read right? The Doorway $12.99 (clipyield.gumroad.com/l/lidsch); Vol. VI The Early Medieval (l/vcckrh), Vol. VII The High Medieval (l/rdbdby), Vol. VIII The Early Modern (l/yrudlz), Vol. IX The Modern Age (l/rcklbx), $9.99 each. (a) yes, all right; (b) some are wrong (say which). (3) **The podcast door:** send the show's Spotify link, or (b) leave it out for now. (4) **Vols. I–V:** no single-book pages on the storefront; the Books page says so. (a) fine as is (recommended); (b) you'll add them. (#250/#253: your yes is on file; they go live once their re-sync is checked and green.)
**Answered 2026-12-25 (through atlas, `decisions-2026-12-25-kit-form-settled.md`):** ~~Kit form vs the doors note~~: no Kit form anywhere; the doors only.
**Answered 2026-12-25 ~06:12 (01:12 ET):** #251 and #252 merge yes (`decisions-2026-12-25-merge-251-252.md`); both live run 13:41.
**Answered 2026-12-25 ~04:20:** #249 Museum Shop merge yes, as previewed with pictures (`decisions-2026-12-25-carter-a-shop-live.md`). Review it first, then merge.
**Answered 2026-12-25 ~04:51:** "1a 2a 3a" (`decisions-2026-12-25-carter-1a-2a-3a-shop-baphomet-245.md`): #249 live (done), #248 yes + re-clear (chat session merging), #245 reviewed after the fact (review-log 05:10).
**Was open (sent 05:10), now answered:** (1) #249 Museum Shop: put live after the phone preview? (a) yes (recommended); (b) hold. (2) #248 Baphomet: put live and re-clear the figure, once GitHub is green on `57a076b9`? (a) yes (recommended); (b) hold. (3) #245 (reviewer rule 8) went live with no review on file: (a) the loop reviews it after the fact (recommended); (b) leave it. (Earlier: Answered 12-25 in live chat: #243 yes, Kit form yes, reorder, Printify link, store prices 1a, #244 yes, reviewer rule 8 yes: the `decisions-2026-12-25-*` files.)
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
