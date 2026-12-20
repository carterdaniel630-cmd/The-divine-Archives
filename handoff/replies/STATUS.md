# Build-side STATUS — running (overwritten at every checkpoint)

**As of:** 2026-12-20 ~17:45 UTC (build loop run 16:53: #238 review **passed** (0), but the push to `main` waited for approval twice and did not run, so #238 is **not live**; #239 B127 built, Lighthouse red on the museum; B128 blocked. `main` = `51aefd54`. Reply `replies/2026-12-20-run-1653-review-238-b127-built.md`. Chaining refused (fire_trigger blocked by the approval check); the hourly run carries on.)

## In progress
- PR #238 **`bdcae69c`** (ch50 wording): **ready to merge**: review PASSED 0 (run 16:53, review-log `4eadd1fe`), GitHub all green incl. Lighthouse, local 9/0/0, 19/19, 51/51, ch50 headless 0 errors, fast-forwards `51aefd54`, Carter's per-item yes on file. Only the push itself is left (two attempts run 16:53 waited for approval, not answered).
- PR #237 **`6fb259ad`** (VR D-A): delta look at `app.js?v=82` done by run 16:53 (0: key unique, never on main; fauna imports world v=16). GitHub all green incl. Lighthouse. Ground-check in parts, run 16:53: ch02, ch03, cor:02, spine, hall, cor:01 pass (exit 0); the rest unfinished at write-back (see the reply). Still: the remaining areas + ch05 + xr-entry, then a clean merge of main once #238 is live, green again, merge per item (Carter's yes on file).
- PR #239 **`474a98cb`** (B127 strip "pending review" labels; built run 16:53 by a builder, reviewed by nobody yet): local full build no diff, 9/0/0, 19/19, 51/51; rendered-text matches 372 → 0 over 223 pages. **Lighthouse red twice: Museum mobile 73 → 51, then 68 → 61.** Root cause not found (museum diff is small). Overlaps #237 (app.js, pilgrimage site files) and #238 (ch50.html, rebuild). Quality brake: one failed verification.

## Next (value order, `decisions-2026-10-17-priority-by-value.md`; Perfection Standard on every piece)
0kj. **Now (2026-12-20 ~17:45 UTC, run 16:53; folds every open item of 0ki):** (1) **#238**: push `bdcae69c` to `main` (fast-forward; every gate met, see In progress), watch deploy, then MERGEABLE/CURRENT. (2) **#237**: finish `tools/ground-check.js` one area per command for cor:03…cor:09 and ch05, `tools/xr-entry-check.js`, then merge main (after #238), re-check, green, merge per item. (3) **#239**: find the museum Lighthouse cause (`tools/museum-baseline.js` on main vs `474a98cb`, one browser at a time; suspects: the directory/CSS change moving the LCP element, `ritual-player.js?v=4`); fix the real cause, not the measure; then independent review by a run that did not write it (not run 16:53), headless pages per the PR body, re-sync after #238/#237. Per item. (4) **B129** shop links (build yes; touches build-pages/Vault/era pages, so after #239 or its own files only), **B130** prev/next doors (build yes; chapter pages, so after #239; podcast URL not in the note, find it in `handoff/` or ask). (5) B128: blocked, see Needs Carter. (6) Smaller open items: B027 proofread (Chaac → Chaak ch29; Buland Darwaza: open the British Library page first); source flags one chapter per PR (SF22 ch18 flag 21, SF31 ch25 flag 59, SF42 ch32 flag 82, SF30 ch24); B029 exhibit fonts; Grimoire; Oracle Bones "Yinxu" for CUL.52.

Older open work (not repeated here): `handoff/replies/BACKLOG.md` (census, P0–P4). Older Next entries: the archive below.

## Parked / on hold (do not build)
- Protection charter D1–D3. Email list. Pythia Pantheon entry. VR beyond the pilot (the pilot runs in `VR-LOOP.md` since 2026-11-15), multilingual, Divine Casualties rebuild, ballgame,
  music (Council 7a). Room eggs (Council 3). Early China pilot. Background sound in videos: closed (Council 7b).
- **Gallery docent** (parked 2026-10-26, operating split 4). **Relic builds originate on the Muse side** (operating split 1):
  the loop only takes in finished armory rounds.
- Stream-engine CUT list (`decisions-2026-10-26-stream-engine.md`): never built.

## Needs Carter
**Open (asked run 16:53):** (1) **Putting #238 live**: every check passed, your yes is on file, but the push to the live site waited for approval twice and timed out. (a) nothing to do, the next run tries again (recommended); (b) check the task's approval setting on your phone. (2) **Cemetery Phase 1 (B128) can't start from what's in the repo**: the questionnaire (`cemetery-questionnaire-v1.md`) and the full spec are not in it, and the family record vault needs new private storage on Cloudflare, which only you can set up. (a) have the chat side add the questionnaire and spec, and the loop builds the questionnaire page with no storage yet (recommended); (b) also plan the storage for your yes; (c) hold.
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
