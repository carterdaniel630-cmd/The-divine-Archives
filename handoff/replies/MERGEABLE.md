# Mergeable items — running list (Item 22)

**Rule (Carter, Item 22):** an item is listed here as mergeable ONLY when it is completed AND up to standard,
meaning Carter's bar and Claude's own. Nothing merges unless it is listed here AND Carter approves that
specific item. Approval is per item, never blanket. Updated at every checkpoint; the build loop keeps it current.

**As of:** 2026-12-20 ~17:00 UTC (build loop run 15:41: #235 and #236 live per item; #237 re-synced to `6fb259ad`, #238 re-synced to `bdcae69c`). Carter's per-item yes on file and not yet used: #237 (`decisions-2026-12-20-carter-a-237-merge-yes.md`).

## Mergeable now
(none)

## Waiting to qualify (not mergeable, and what is still missing)

- **PR #237 VR D-A: ground at your feet in all nine Age corridors** `loop/vr-ground-corridors` **`6fb259ad`** (was `85cbd528`; run 15:41 merged main `d33818c6`, one conflict resolved: `docs/museum.html` takes `app.js?v=82`, never on main; merged `app.js` has main's `inspect.js?v=12` and this branch's world v=16, fauna v=19). **VR, per item**; Carter's yes on file. Reviewed VR loop run 11:11 (0 findings). Local on `6fb259ad`: full build no diff, 9/0/0, 19/19, 51/51, museum headless 0 errors; ground-check not completed (ran past the time limit). Still missing: delta look at the v=82 line by a run that did not write it (not run 15:41), ground-check in parts, xr-entry, a clean merge of main `51aefd54` (ch50 only), green incl. Lighthouse on the merging head.
- **PR #238 ch50: "purify or punish the wicked (the texts differ)"** `loop/ch50-wicked-wording` **`bdcae69c`** (re-synced run 15:41 onto main `51aefd54`; local 9/0/0, 19/19, 51/51, ch50 headless 0 errors). Per item (chapter text, religious subject). Review by run 15:41 **not finished**: two phrases quoted as Hintze's words in the source-log note are unchecked (page read refused); review-log `reviews/2026-12-20-loop-review-238-blocked.md`. Still missing: that check, green incl. Lighthouse on the head, Carter's merge yes.

## Merged
- **#236 ch50 End of Days: re-source flags 118–119 (SF51)** `51aefd54`: merged 2026-12-20 ~16:39 UTC per item (Carter's yes, `decisions-2026-12-20-carter-1-yes-2b-ch50.md` 1) by build loop run 15:41, which wrote none of it; review 0 findings (run 13:41); re-sync by run 15:41 a clean merge, diff line-for-line the reviewed change; GitHub all green incl. Lighthouse; local 9/0/0, 19/19, 51/51, ch50 headless 0 errors; fast-forward from `d33818c6`; deploy green. Pending tag kept.
- **#235 Structured data and share text on the room and section pages** `d33818c6`: merged 2026-12-20 ~16:09 UTC per item (Carter's yes, `decisions-2026-12-20-carter-a-x7-merges-labels-cemetery-shop.md` 3) by build loop run 15:41, which wrote none of it; review 0 (run 06:55), re-sync delta 0 (run 14:00); GitHub all green incl. Lighthouse; local 9/0/0, 19/19, 51/51, 28 pages at phone size 0 errors; fast-forward from `d02281ed`; deploy green.
- **#233 Pilgrimage: a site's own objects show their model** `d02281ed` and **#232 Audit fix 5: English panel cache keys** `252fa2e5`: merged 2026-12-20 ~14:20 UTC by build loop run 14:00 (#233 per item, #232 by class (b)); delta look 0 (`review-log` `294bc594`); deploy green on `d02281ed`. Run 14:00 wrote no reply; recorded by run 15:41.
- **#230 Vault viewer and exhibit controls at touch size** `8b26c460`: merged 2026-12-20 ~13:52 UTC per item (Carter's yes, `decisions-2026-12-20-carter-a-x7-merges-labels-cemetery-shop.md` 1) by build loop run 13:41, which wrote none of it; review 0 findings (run 02:20); GitHub all green incl. Lighthouse; local 9/0/0, 19/19, 51/51, phone headless 0 errors; fast-forward from `82983a0e`; deploy green.
- **#229 Phone touch sizes and homepage fixes** `82983a0e`: merged 2026-12-20 ~13:50 UTC per item (same decision) by build loop run 13:41, which wrote none of it; review 0 findings (run 02:20); GitHub all green incl. Lighthouse; local 9/0/0, 19/19, 51/51, phone headless 0 errors; fast-forward from `d00be46f`; deploy green.
- **#234 VR: plant culling bound includes the parting drop (audit fix 3)** `d00be46f`: merged 2026-12-20 ~07:22 UTC by **class (b)** (a fix from the audit list Carter approved, `decisions-2026-12-20-carter-a-audit-fix-list.md` 3) by build loop run 07:12, which wrote none of it; independent review 0 findings (run 06:55, review-log `reviews/2026-12-20-loop-vr-parting-drop-234.md`); GitHub 7/7 green incl. Lighthouse; local re-run 07:12: review-checks --build 9/0/0, tests 51/51, verify 19/19; fast-forward from `180bd08a`; deploy green.
- **#231 Audit fixes 1, 2, 4: ch39 source log, LICENSE wording, LOOP.md onto main** `180bd08a`: merged 2026-12-20 ~02:58 UTC by class (b) (fixes from the audit list Carter approved, `decisions-2026-12-20-carter-a-audit-fix-list.md` 1, 2, 4) by build loop run 02:36, which wrote none of it; review 0 findings (would pass; auto-pass off, as for #227) `replies/2026-12-20-run-0236-review-231-232.md`; GitHub all green (Lighthouse not triggered, no page change); local 9/0/1 (warning pre-existing), 51/51, every verify; deploy green.
- **#227 ch39 Sources: Strube entry says only what Strube says** `d7910c1b`: merged 2026-12-20 ~02:00 UTC by class (b) (audit fix list, B005) by build loop run 01:41; review PASS 0; main = `d7910c1b`. (Its "Mergeable now" entry, moved here by run 02:07: - **PR #227 ch39 Sources: Strube entry says only what Strube says** `loop/ch39-strube-entry` **`d7910c1b`** (contains `main` `c8d2a36f`, fast-forward). **By class (b):** a fix from the audit list Carter approved (`decisions-2026-11-28-carter-census-first-1a-2a-3a.md` 2a, "ch39 Strube"; BACKLOG B005). Sources list and source log only; chapter body unchanged, so ch39 stays cleared (no tag change). I …)
- **#226 ch33 source log: Temple 1976 date in Ortiz de Montellano p. 39** (stack head `c8d2a36f`): merged 2026-12-20 ~00:00 UTC by class (b) (audit fix list, fix 4) by build loop run 22:18 (12-19), which wrote none of it; review PASS 0 (`replies/2026-12-14-run-0241-pr225-pr226-independent-review.md`); deploy green. Written up late by run 01:41 (run 22:18 stopped before its write-back).
- **#228 VR plants and stones culled on their own bounds** `984560ab`: merged 2026-12-19 ~23:03 UTC per item (Carter's yes, `decisions-2026-12-19-carter-vr-224-228-yes-hold.md` 2) by build loop run 22:18; delta checks PASS 0 (VR loop, `replies/vr/2026-12-19-2215-delta-resync-b16b8e4c.md`, `replies/vr/2026-12-19-2315-postmerge-delta-984560ab.md`); deploy green.
- **#224 VR hold, turn and zoom a copy of a relic (D-B)** `dd0b4e5c`: merged 2026-12-19 ~22:42 UTC per item (same decision; also `decisions-2026-12-14-carter-merge-finished.md`) by build loop run 22:18; deploy green.
- **#212 animals not see-through, #213 fish in the water, #210 floors match Egypt** (fast-forwards to `ae8f1c5e`): merged 2026-12-19 ~22:13 UTC per item (Carter's yeses on file; `decisions-2026-12-14-carter-merge-finished.md`) by build loop runs 20:41/22:18; re-sync delta PASS 0 by the VR loop; GitHub green incl. Lighthouse; deploy green.
- **#225 museum v54/v82 quotes match the books** `b16b8e4c`: merged 2026-12-14 ~03:19 UTC by class (c) (honesty wording; Carter's build yes) after review FIXED/0 open; deploy green.
- Older merged entries (#219, #218, #211, #202, #207, #201): `handoff/archive/MERGEABLE-to-2026-12-20.md`.

## Not ready (in progress or waiting on a ruling)
- Treaty of Kadesh tablet (relic 1 of 4): rebuilt 2026-10-19 as a preview in `handoff/previews/treaty-of-kadesh/`
  (`2026-10-19-treaty-of-kadesh-rebuilt.md`). Not a site change yet; a museum placement is a new exhibit and needs
  Carter's yes, then a `loop/*` branch, independent review and checks.
- Small defects part 2 (Bagh-chal board fixed 2026-10-18; zodiac `dispose()` and Oracle Bones wording fixed 2026-12-20 run 02:44, reviewed run 06:41 (Oracle Bones: 2 more wording fixes, "Yinxu" for CUL.52 open); exhibit fonts, Grimoire remain): all in `handoff/`
  drafts and previews, not on the live site, so not part of batch B. Next loop item.
- Protection charter: D1–D3 PARKED by Carter (Item 26); D4 is approved only once it is up to standard (Item 23). The draft is `handoff/protection-charter-DRAFT.md`.
- 900 Theses room: hold LIFTED (Council 14b, 2026-10-20); spec work queued, nothing built yet.

---
Older text: `handoff/archive/MERGEABLE-to-2026-12-20.md` (moved word for word 2026-12-20 ~02:10 UTC) and `handoff/archive/MERGEABLE-to-2026-12-13.md` (moved word for word 2026-12-13 ~23:45 UTC, LOOP.md "Lean handoff files").
