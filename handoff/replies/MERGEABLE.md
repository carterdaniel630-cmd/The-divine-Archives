# Mergeable items — running list (Item 22)

**Rule (Carter, Item 22):** an item is listed here as mergeable ONLY when it is completed AND up to standard,
meaning Carter's bar and Claude's own. Nothing merges unless it is listed here AND Carter approves that
specific item. Approval is per item, never blanket. Updated at every checkpoint; the build loop keeps it current.

**As of:** 2026-12-20 ~03:00 UTC (build loop run 02:36: #231 merged by class (b); #232 1 review finding → Carter; #229/#230 synced with main, waiting on re-run checks and Carter's per-item yes).

## Mergeable now
- Nothing (2026-12-20 ~02:45 UTC).

## Waiting to qualify (not mergeable, and what is still missing)
- **PR #229 Phone touch sizes and homepage fixes** `loop/touch-size-buttons` **`edbaebc5`** (was `1e12841a`; synced with main `180bd08a` run 02:36, merge adds only #231's reviewed docs diff) (room audit 2026-12-10 items 1 and 4: sound button and Save as PDF at 44 px; homepage sideways scroll and the Simple version pill). Built 2026-12-20 by build loop run 02:07. **Reviewed** 2026-12-20 run 02:20 (wrote none of it): 0 findings, local checks green, phone checks done (`replies/2026-12-20-run-0220-review-229-230.md`, review-log `reviews/2026-12-20-loop-touch-size-229-230.md`). Lighthouse green on `1e12841a`; still missing: GitHub checks on the synced head; **Carter's per-item yes** (asked run 02:36) (the room audit is not an audit list he approved in a decisions file, so no class applies).
- **PR #230 Vault viewer and exhibit controls at touch size** `loop/vault-viewer-touch` **`b508537e`** (was `18d85eef`, Lighthouse green there; synced run 02:36), **stacked on #229** (room audit item 2). Built 2026-12-20 by run 02:07. **Reviewed** run 02:20: 0 findings (same report). Still missing: GitHub checks on the synced head; Carter's per-item yes; merges after #229.

- **PR #232 Audit fix 5: English panel cache keys** `loop/english-cache-key` `95e60e3c`. Built run 02:27; local checks green, phone museum load clean. Class (b) once ready (same decision, fix 5). **Reviewed** run 02:36: 1 finding (`docs/pilgrimage/engine.js:441` still imports `../museum/inspect.js?v=11`; review-log `reviews/2026-12-20-loop-audit-fixes-231-232.md`). Per Carter's decision a finding goes back to him (asked run 02:36). Still missing: his answer, the completed fix, a re-review, Lighthouse.

## Merged
- **#231 Audit fixes 1, 2, 4: ch39 source log, LICENSE wording, LOOP.md onto main** `180bd08a`: merged 2026-12-20 ~02:58 UTC by class (b) (fixes from the audit list Carter approved, `decisions-2026-12-20-carter-a-audit-fix-list.md` 1, 2, 4) by build loop run 02:36, which wrote none of it; review 0 findings (would pass; auto-pass off, as for #227) `replies/2026-12-20-run-0236-review-231-232.md`; GitHub all green (Lighthouse not triggered, no page change); local 9/0/1 (warning pre-existing), 51/51, every verify; deploy green.
- **#227 ch39 Sources: Strube entry says only what Strube says** `d7910c1b`: merged 2026-12-20 ~02:00 UTC by class (b) (audit fix list, B005) by build loop run 01:41; review PASS 0; main = `d7910c1b`. (Its "Mergeable now" entry, moved here by run 02:07: - **PR #227 ch39 Sources: Strube entry says only what Strube says** `loop/ch39-strube-entry` **`d7910c1b`** (contains `main` `c8d2a36f`, fast-forward). **By class (b):** a fix from the audit list Carter approved (`decisions-2026-11-28-carter-census-first-1a-2a-3a.md` 2a, "ch39 Strube"; BACKLOG B005). Sources list and source log only; chapter body unchanged, so ch39 stays cleared (no tag change). I …)
- **#226 ch33 source log: Temple 1976 date in Ortiz de Montellano p. 39** (stack head `c8d2a36f`): merged 2026-12-20 ~00:00 UTC by class (b) (audit fix list, fix 4) by build loop run 22:18 (12-19), which wrote none of it; review PASS 0 (`replies/2026-12-14-run-0241-pr225-pr226-independent-review.md`); deploy green. Written up late by run 01:41 (run 22:18 stopped before its write-back).
- **#228 VR plants and stones culled on their own bounds** `984560ab`: merged 2026-12-19 ~23:03 UTC per item (Carter's yes, `decisions-2026-12-19-carter-vr-224-228-yes-hold.md` 2) by build loop run 22:18; delta checks PASS 0 (VR loop, `replies/vr/2026-12-19-2215-delta-resync-b16b8e4c.md`, `replies/vr/2026-12-19-2315-postmerge-delta-984560ab.md`); deploy green.
- **#224 VR hold, turn and zoom a copy of a relic (D-B)** `dd0b4e5c`: merged 2026-12-19 ~22:42 UTC per item (same decision; also `decisions-2026-12-14-carter-merge-finished.md`) by build loop run 22:18; deploy green.
- **#212 animals not see-through, #213 fish in the water, #210 floors match Egypt** (fast-forwards to `ae8f1c5e`): merged 2026-12-19 ~22:13 UTC per item (Carter's yeses on file; `decisions-2026-12-14-carter-merge-finished.md`) by build loop runs 20:41/22:18; re-sync delta PASS 0 by the VR loop; GitHub green incl. Lighthouse; deploy green.
- **#225 museum v54/v82 quotes match the books** `b16b8e4c`: merged 2026-12-14 ~03:19 UTC by class (c) (honesty wording; Carter's build yes) after review FIXED/0 open; deploy green.
- **#221 CLAUDE.md pacing (bulk work, one piece per branch and PR)** `d9eb92a7`: merged 2026-12-13 ~23:10 UTC per item (Carter's "a", `decisions-2026-12-13-carter-a-a-quotes-221.md` 2) by build loop run 22:41 after a delta check PASS 0; deploy green.
- **#223 ch01/ch02 source logs match the published lists** `057fba52`: merged 2026-12-13 ~22:25 UTC by class (b) (audit fix list, `decisions-2026-12-13-carter-a-audit-item-3.md` 1) by the 21:41 build loop run, which wrote none of it. Stacked on #222 (merge adds only #222's reviewed diff); review PASS 0 (`replies/2026-12-13-run-2141-pr222-pr223-independent-review.md`, `review-log` `3c7a577d`); GitHub 7/7 green (Lighthouse path-filtered, no page change); local 18/18, 51/51, 9/0/0; deploy green.
- **#222 Journal: phone camera shows the tomb ceiling** `25e1697a`: merged 2026-12-13 ~22:00 UTC by class (b) (audit fix list item 2, same decision) by the 21:41 build loop run, which wrote none of it. Review PASS 0 with an independent headless check (phone tomb camera 108 → 84, ceiling at 96 now on screen; open air and desktop unchanged); GitHub all green incl. Lighthouse; local 18/18, 51/51, 9/0/0; deploy green.
- **#220 LICENSE: third-party files keep their own licences** `d6a1e289`: merged 2026-12-13 ~17:30 UTC per item (Carter's "a", `decisions-2026-12-13-carter-a-a-newgrange-license.md` 2; his "B: merge as it is" on the review's one point, `decisions-2026-12-13-carter-b-220-as-is.md`) by live session ..WzTmJcDe, which wrote none of it; GitHub 3/3 green (Lighthouse not triggered, no `docs/` change); local checks pass; deploy green.
- **#219 Pilgrimage Newgrange: mound about 79 to 85 m across (oval), 76 m a lower figure** `7ecfc01a`: merged 2026-12-13 ~17:00 UTC per item (Carter's "a", `decisions-2026-12-13-carter-a-a-newgrange-license.md` 1; "a" to finish, `decisions-2026-12-13-carter-a-finish-219-license.md`) by live session ..WzTkj9Ke, which wrote none of it; review PASS 0 with newgrange.com re-opened (`replies/2026-12-13-live-1652-pr219-independent-review.md`, `review-log` `1d75ee30`); GitHub 10/10 green incl. Lighthouse; local checks pass; deploy green, live page checked.
- Older merged entries (#218, #211, #202, #207, #201): `handoff/archive/MERGEABLE-to-2026-12-20.md`.

## Not ready (in progress or waiting on a ruling)
- Treaty of Kadesh tablet (relic 1 of 4): rebuilt 2026-10-19 as a preview in `handoff/previews/treaty-of-kadesh/`
  (`2026-10-19-treaty-of-kadesh-rebuilt.md`). Not a site change yet; a museum placement is a new exhibit and needs
  Carter's yes, then a `loop/*` branch, independent review and checks.
- Small defects part 2 (Bagh-chal board fixed 2026-10-18; zodiac `dispose()`, Oracle Bones, exhibit fonts, Grimoire remain): all in `handoff/`
  drafts and previews, not on the live site, so not part of batch B. Next loop item.
- Protection charter: D1–D3 PARKED by Carter (Item 26); D4 is approved only once it is up to standard (Item 23). The draft is `handoff/protection-charter-DRAFT.md`.
- 900 Theses room: hold LIFTED (Council 14b, 2026-10-20); spec work queued, nothing built yet.

---
Older text: `handoff/archive/MERGEABLE-to-2026-12-20.md` (moved word for word 2026-12-20 ~02:10 UTC) and `handoff/archive/MERGEABLE-to-2026-12-13.md` (moved word for word 2026-12-13 ~23:45 UTC, LOOP.md "Lean handoff files").
