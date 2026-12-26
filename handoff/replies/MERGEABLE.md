# Mergeable items — running list (Item 22)

**Rule (Carter, Item 22):** an item is listed here as mergeable ONLY when it is completed AND up to standard,
meaning Carter's bar and Claude's own. Nothing merges unless it is listed here AND Carter approves that
specific item. Approval is per item, never blanket. Updated at every checkpoint; the build loop keeps it current.

**As of:** 2026-12-26 ~02:45 UTC (build loop run 02:07: #259 third review 4 findings → Carter; #266 tool fix built, review owed). `main` = `86280901`.

## Mergeable now
- (none at 02:25)

## Waiting to qualify (not mergeable, and what is still missing)
- **PR #265 VR D-C (c) follow-up (i): info points read in the headset inside the Great Pyramid** `loop/vr-site-cards` **`8cef0386`** (code `296eef58`, synced onto `main` `86280901`, no conflict). **VR, per item** (new build). Built VR run 00:54 (`replies/vr/2026-12-26-0054-build-site-cards-265.md`). Local: xr-site-read-check all passed (33), flat cards byte-identical, xr-site-check, xr-entry-check, xr-portal-check, hosted-site-check all passed, baseline in budget, 9/0/0 --build, 19/19, 51/0. **Reviewed** VR run 02:15 (wrote none of it): would pass, 0 findings (`review-log` `reviews/2026-12-26-loop-vr-site-cards-265.md`). GitHub 7/7 green incl. Lighthouse on `8cef0386`; mergeable clean. **Still missing:** only Carter's per-item yes (asked 12-26 ~03:10).
- **PR #266 Tool fix: chapter-sync check, md-to-chapter --write** `loop/chapters-sync-check` **`420710ec`** (tools/ and one CLAUDE.md line; no site change). **Per item** (a new check, not a typo/label fix). Missing: independent review by a run that wrote none of it (not run 02:07); all GitHub checks green on the head (5/5 so far); Carter's yes.
- **PR #259**: head now **`8c0b6644`** (Carter's "1a 2a" on the third review, built ~03:40; `replies/2026-12-26-0320-259-fixes-carter-1a-2a.md`). Missing: one last review by a run that wrote none of the fixes; GitHub green incl. Lighthouse; Carter's per-item yes. Older detail below.
- **PR #259 Fix Q2: re-source ch30 Bhakti and ch59 Slavic & Baltic** `loop/fix-q2-ch30-ch59` **`70d06d2d`** (re-synced onto `main` `92e839c2`, no conflict). **Per item.** Atlas's "1a, 2a" under Carter's delegation (`decisions-2026-12-25-atlas-259-second-review-ruling.md`) built run 01:43: the second review's exact wording/log fixes; the four Britannica-only claims softened to opened sources (S9 tree-felling death penalty removed; Chaitanya 1486–1533; "Bible of North India" removed; "last pagan state in Europe" → Lithuania's rulers 1387, Samogitia later). Local: 9/0/0 --build, 19/19, 51/51, ch30/ch59/home iPhone 13 0 script errors. **Still missing:** a fresh independent review (not run 01:43); re-sync if `main` moved (only `tools/`/`audits/` since); GitHub green incl. Lighthouse; Carter's per-item yes.

## Merged
- **#264 VR trace: scene child "108" is the flames** `86280901`: merged 2026-12-26 ~02:20 UTC per item (Carter's "a", `decisions-2026-12-26-carter-a-264-merge-yes.md`) by build loop run 01:43, which wrote none of it; review would pass 0 (VR run 00:50, review-log `ab5e972b`); re-synced by merge commit onto `8bc88efa` (diff from `main` byte for byte the reviewed `cc61294e..7a2790c9`); GitHub 4/4 green; local build no diff, 9/0/0 --build, 19/19, 51/51; fast-forward from `8bc88efa`.
- **#263 VR harness: the lift check reads its phase with the frame count** `8bc88efa`: merged 2026-12-26 ~02:05 UTC per item (Carter's "1.a", `decisions-2026-12-26-carter-1a-2a-263-262-merge-yes.md` 1) by build loop run 01:43, which wrote none of it; review would pass 0 (VR run 00:31, review-log `f1005679`); re-synced by merge commit onto `92e839c2` (no conflict; hunk text identical to the reviewed diff, one-line offset); GitHub 6/6 green; local build no diff, 9/0/0, 19/19, 51/51, xr-entry-check 230 ok on the merged head; fast-forward from `92e839c2`; deploy green.
- **#262 VR D-C (c): the golden arch in the headset opens the Great Pyramid** `92e839c2`: merged 2026-12-26 01:47 UTC per item (Carter's yes, `decisions-2026-12-26-carter-yes-262-merge-pyramid-vr.md`, `decisions-2026-12-26-carter-1a-2a-263-262-merge-yes.md` 2) by build loop run 23:42; no re-sync needed (head contained `15f6bad9`); deploy green. Details: `handoff/replies/2026-12-25-2342-loop-stack-and-262-live.md`.
- **#261** `15f6bad9` (~01:05), **#258 the doors** `48bff267` (00:42), **#260** `c537fce9` (00:39), **#254** `cc61294e` (23:47): merged per item (Carter's yes on each) by build loop run 23:42 after its delta check of run 20:41's re-syncs (each diff line for line the reviewed one apart from cache-key lines); GitHub green incl. Lighthouse on each; deploys green. Same reply.
- **#257 VR: a dropped wing's door-sign entries go with it** `d43985f2`: merged 2026-12-25 ~21:00 UTC per item (Carter's yes) by build loop run 20:41, after its delta check; deploy green.
- **#253 VR: swarm-prime** `5e338b0a`: merged 2026-12-25 19:41 UTC per item by build loop run 19:08 (that run left no write-back; recorded run 20:41 from GitHub); deploy green.
- **#250 VR: walking animals culled on bounds refitted from their bones** `7682abdd`: merged 2026-12-25 19:40 UTC per item by build loop run 19:08 (recorded run 20:41 from GitHub); deploy green.
- **#256 Sources: 15 dead links in 12 chapters** `360ddaf4`: merged 2026-12-25 ~18:42 UTC per item (Carter's "1a", `decisions-2026-12-25-carter-1a-2rec-3a-4a-255-256-books.md` 1) by the live session holding `CLAIM-merge-255-256.md`, which wrote none of it; review would pass, 0 findings (run 14:28, review-log `6da6f207`); re-synced onto `59b9dc54` (conflicts only in built files, rebuilt; chapter, source and page content line-for-line the reviewed diff); GitHub 10/10 green incl. Lighthouse on `360ddaf4`; local 9/0/2 warn (pre-existing Wikipedia share) --build, verify all, 51/51, ch49/ch72/ch83 phone 0 errors; fast-forward from `59b9dc54`; deploy green.
- **#255 ch18: re-source the dying-and-rising god debate (flag 21, SF22)** `59b9dc54`: merged 2026-12-25 ~16:16 UTC per item (same decision) by the live session, which wrote none of it; review would pass, 0 (run 14:08, review-log `46bbc35d`); GitHub 10/10 green incl. Lighthouse; local 9/0/0 --build, 51/51, ch18 phone 0 errors; fast-forward from `7c5063fb`; deploy green.
- **#239 B127 (museum part): no public "pending review" labels in the 3D museum** `7c5063fb`: merged 2026-12-25 ~15:25 UTC per item (tag-clearing yes, `decisions-2026-12-20-carter-a-x7-merges-labels-cemetery-shop.md` 5) by build loop run 14:28, which wrote none of the site change; delta review of the earlier re-sync PASSED 0 (run 04:50, review-log `db8a87e3`); re-synced by merge commit onto `903436d3` (no conflict; the merge adds only #248, already reviewed; rebuild no diff); GitHub 8/8 green incl. Lighthouse on `7c5063fb`; local 9/0/0 --build, 19/19, 51/51, museum + keeper + home at phone size 0 script errors, no label text; fast-forward from `903436d3`; deploy green. #246/#247 (diagnostic) closed, branches kept.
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

Older merged entries (moved word for word 2026-12-21): `handoff/archive/MERGEABLE-to-2026-12-21.md`.
Older merged entries (moved word for word 2026-12-26): `handoff/archive/MERGEABLE-to-2026-12-26.md`.
