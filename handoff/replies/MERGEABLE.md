# Mergeable items — running list (Item 22)

**Rule (Carter, Item 22):** an item is listed here as mergeable ONLY when it is completed AND up to standard,
meaning Carter's bar and Claude's own. Nothing merges unless it is listed here AND Carter approves that
specific item. Approval is per item, never blanket. Updated at every checkpoint; the build loop keeps it current.

**As of:** 2026-12-13 ~23:45 UTC (build loop run 23:17: trimmed under LOOP.md "Lean handoff files"; no merge; quotes and ch33 fixes built, not committed). Was: 2026-12-13 ~23:25 UTC (#221 MERGED per item, `main` `d9eb92a7`).

## Mergeable now
- **PR #225** museum v54/v82 quotes `b16b8e4c` (class (c), honesty wording, Carter's build yes) and **PR #226** ch33 Temple date `d63cdc64` (class (b), approved audit list fix 4). Independent review done 12-14 ~03:15 by ..WzTkrJBH (built neither; sources re-opened): #225 FIXED (v82 log page "90 or 91", `b16b8e4c`), #226 PASSED, 0 open; review-log `4d10cdf4`. Local checks pass on both heads. STILL MISSING: Lighthouse green on `b16b8e4c` (running 03:15); then fast-forward #225, sync #226 onto it (merge commit), green, fast-forward. Reply `replies/2026-12-14-run-0241-pr225-pr226-independent-review.md`.
- **2026-12-19 ~22:30 UTC (VR loop, wrote none of it): re-sync onto `main` `b16b8e4c` (build loop 20:42) delta-checked, 0 findings; GitHub all green incl. Lighthouse on #212 `cd865e8c`, #213 `b96cd827`, #210 `ae8f1c5e`, #224 `dd0b4e5c`, #228 `5cb49f9c`. Left: the merging run's local checks, then fast-forward in order (reply `replies/vr/2026-12-19-2215-delta-resync-b16b8e4c.md`).** Earlier: VR chain #212 `b1e40169` → #213 `90ef1326` → #210 `ea457cac` (on `main` `057fba52`): delta check DONE, 0 findings; owes Lighthouse + one CLAUDE.md-only re-sync; VR, per item (Carter's yeses on file)** (12-13 ~23:30, chained VR run that wrote none of the re-syncs; reply `replies/vr/2026-12-13-2330-delta-stack-and-224-fix.md`, review-log `75c948a6`). Every re-sync is git's own automatic merge (tree identical), each PR's own change unchanged; local checks on the stack head pass (xr-entry 230 ok, build, verify 19/19, tests 51/51, review-checks --build 9/0/0). STILL MISSING: `main` is now `d9eb92a7` (#221, CLAUDE.md only): merge it in (merge-only; trial merge adds only `CLAUDE.md`), then GitHub green incl. Lighthouse on the new heads (Lighthouse was still running on these heads at 23:30), then fast-forward #212 → #213 → #210 (build loop or live session, never the VR loop).
- **#212 VR animals no longer see-through `5c9b58a4`: was MERGEABLE NOW; re-synced 12-13 ~17:35 as `ff73219b` onto `7ecfc01a`, delta check done 17:25, owes Lighthouse (see #210 entry below), VR per item** (2026-12-13 ~07:20 UTC, VR loop ..WzTkH5,
  which wrote none of it and did not re-sync it). Carter's "a" on file (`decisions-2026-12-13-carter-a-212.md`; covers a
  re-synced head whose delta is only cache lines). Re-sync delta check vs reviewed `eacbeafc`: PASS, 0 findings (only
  `app.js?v=73`, `fauna.js?v=13` differ); local checks all pass (build no diff, verify 19/19, tests 51/51, review-checks 9/0/0
  `--build`, xr-entry, ground-check, baseline 0 errors 39/84/66); GitHub 8/8 green incl. Lighthouse. **Fast-forward `main`
  `f7f0197d` → `5c9b58a4`** (build loop or live session, never the VR loop). Then #213 stacks onto it. (Stacked 2026-12-13 ~10:50 UTC: #213 `de99c586` now contains `5c9b58a4`; #212 still fast-forwards first, unchanged.) Reply
  `replies/vr/2026-12-13-0720-delta-212.md`.

## Waiting to qualify (not mergeable, and what is still missing)
- **[Carter's per-item YES 2026-12-19, `decisions-2026-12-19-carter-vr-224-228-yes-hold.md`; still after #210 and every Merging gate] PR #228 VR — plants and stones culled on their own bounds (Next 9; no visible change)** `loop/vr-scatter-cull` **`8b209b5e`** (stacked on #210 `ea457cac`). **VR, per item** (a new build: Carter's per-item yes needed). Built 02:11 run, committed on Carter's "a". **Independent review DONE 12-14 ~03:15** (VR loop run fired 02:54, wrote none of it): would pass, **0 findings**; filed under NEEDS CARTER only because auto-pass is suspended (review-log `c16fa225`, `reviews/2026-12-14-loop-vr-scatter-cull-228.md`). Local checks on `8b209b5e`: build no diff, verify 19/19, tests 51/51, review-checks `--build` 9/0/0, ground-check 390/360/960 one width per browser all pass (41/41/43 ok), a stricter bounds check (with the parting drop) holds everywhere, baseline 0 errors (37/80/64). GitHub 8/8 green incl. Lighthouse. STILL MISSING: #210 live first (and the one-line cache-key re-sync after #224 if that goes first), then Carter's yes. Reply `replies/vr/2026-12-14-0315-review-228.md`.
- **[Carter's per-item YES 2026-12-19, `decisions-2026-12-19-carter-vr-224-228-yes-hold.md`; still after #210 and every Merging gate] PR #224 VR — hold, turn and zoom a copy of a relic in the pilot rooms (D-B)** `loop/vr-relic-grab` **`22b3f355`** (stacked on #210 `ea457cac`, on `main` `057fba52`). **VR, per item** (a new build: Carter's per-item yes needed; his build yes "D-B (a)" 12-12 is not a merge yes). Built 17:53 `a6d35f33` (reply `replies/vr/2026-12-13-1755-build-224-relic-grab.md`). Independent review 12-13 ~23:30 (VR loop 21:11 run, wrote none of `a6d35f33`): 1 finding (a held copy drawn from its room's freed buffers after a 48 m walk: GPU leak), **fixed by that run in `aebfb6cf`**; no sensitivity issue found (6 existing renditions, none secret-sacred; the two funerary texts v34/v20 named for Carter if he wants a look). Auto-pass is off, so the verdict is filed under NEEDS CARTER. **Delta check of `aebfb6cf` + re-syncs DONE 12-13 ~23:30 (chained VR run, wrote neither): 0 findings; full `xr-entry-check.js` 230 ok 0 FAIL** (reply `replies/vr/2026-12-13-2330-delta-stack-and-224-fix.md`). STILL MISSING: the CLAUDE.md-only re-sync onto `d9eb92a7`, GitHub green incl. Lighthouse, #210 live first, then Carter's yes with a picture.
- **PR #213 VR — fish stay in the water (Carter's 12-06 evening walk item 3)** `loop/vr-fish-under-water` **`de99c586`**
  (**2026-12-13 ~10:50 UTC, VR loop ..WzToisnV: stacked on #212** (merged `5c9b58a4` in; only the two cache lines conflicted, now
  `app.js?v=75`, `fauna.js?v=15`; `fauna.js` lines = #212's + #213's exactly). Local checks all pass on `de99c586` (build no diff,
  verify 19/19, tests 51/51, review-checks 9/0/0, fish-check 68 ok, xr-entry 201 ok, ground-check 58 ok, baseline 0 errors 37/84/66).
  Reply `replies/vr/2026-12-13-1050-stack-213-on-212.md`.) **2026-12-13 ~11:30 UTC, VR loop ..WzTpYKJk (did not stack, wrote none
  of it): stack delta check PASS, 0 findings**; local checks re-run pass (ground-check crashed once headless, clean on re-run);
  **GitHub 9/9 green incl. Lighthouse on `de99c586`**; review-log `5a267b18`; reply `replies/vr/2026-12-13-1130-delta-213-stack.md`.
  ~~Only missing: Carter's answer to audit item 3.~~ **Carter answered "a" 2026-12-13 ~13:30 UTC** (`decisions-2026-12-13-carter-a-audit-item-3.md`); PR note already corrected, `CLR 0.015` in the head. **MERGEABLE NOW, VR per item (Carter's "b" for #213 + audit list "a"): fast-forward `5c9b58a4` → `de99c586` right after #212** (build loop or live session, never the VR loop). Earlier `8108518f`
  (**2026-12-13 ~07:00 UTC, VR loop (scheduled; wrote none of #213, did not re-sync): re-sync onto `main` `f7f0197d` delta check
  PASS, 0 findings** — diff is the reviewed `6ca3b349` diff plus cache numbers (`app.js?v=74`, `fauna.js?v=14`) and the audit's
  `CLR 0.015` fix in `tools/fish-check.js`; local checks pass (build no diff, verify 18/18, tests 51/51, review-checks 9/0/0
  `--build`, fish-check, xr-entry, ground-check all pass, baseline 0 errors 40/84/65); GitHub 7/7 green incl. Lighthouse. Carter's
  per-item yes on file ("b", `decisions-2026-12-07-carter-b-fish-213.md`). **Still open:** Carter's answer to the weekly audit's
  fix list (item 3, covers this `CLR` fix and the PR-note correction; his "b" predates them). Same cache lines as #212 on the same
  base: whichever merges second re-syncs (suggested: #212 first, stack #213 on it). Reply `replies/vr/2026-12-13-0700-delta-213.md`.)
  Was `6ca3b349`
  (on `main` `7c9d01c9`). **VR, per item.** Bug fix in `docs/museum/fauna.js` `fishSchool` (schools sized to their water,
  fins kept under the surface, leaps land only in water) + checks-only hook `__MU.fish` in `app.js` + new
  `tools/fish-check.js`; cache `app.js?v=68`, `fauna.js?v=10`. Local checks pass (build no diff, verify 18/18, tests 51/51,
  review-checks 9/0 `--build`, fish-check 11 areas, xr-entry, react, ground (ran cleanly), baseline 0 errors, draw calls
  unchanged). **GitHub 7/7 green incl. Lighthouse on `6ca3b349`** (2026-12-07 00:31 UTC); no merge conflict. **Still
  missing:** ~~independent review~~ **done 2026-12-07 ~01:45 UTC by build loop ..01HFWzTozD2U: fix sound, 0 open findings
  after correcting this entry** (`replies/2026-12-07-run-0037-pr213-independent-review.md`; local checks re-run, every one
  of the 32 rooms with fish keeps its fish). **Correction for Carter: the fish get smaller in more places than the PR says**
  (cm, main → #213): Age corridors trout 24–36 → 13–18; ch11/ch12 trout 25–35 → 16–20; **ch25 koi 39–50 → 16–19**; **pond
  koi in ch09, ch20, ch24, ch52 34–50 → 27–33**; hall/ch34 koi 36–50 → 36–43; the rest about the same. Still missing:
  re-sync onto `main` `fccf4f77` (no shared files) with fresh checks, Carter's per-item yes. Overlaps #212 only in cache version lines. Reply `replies/vr/2026-12-07-0015-fish-in-water.md`.
- **PR #212 VR — animals no longer see-through (Carter's 12-06 evening walk item 4)** `loop/vr-fauna-winding` **`eacbeafc`**
  (**Moved to Mergeable now 2026-12-13 ~07:20 UTC as `5c9b58a4`** (re-synced onto `f7f0197d`, delta check PASS 0, GitHub 8/8,
  Carter's "a"). Earlier: **2026-12-13 ~04:00 UTC, VR loop ..WzTnGCt3 (did not re-sync): delta check of `eacbeafc` PASS, 0 findings; local checks
  re-run all pass incl. xr-entry and ground-check; GitHub all green incl. Lighthouse. Reply `replies/vr/2026-12-13-0400-delta-212.md`,
  filed on review-log. ONLY Carter's per-item yes is missing. If #217 lands first: re-sync onto it (cache highest + 1) and a new
  delta check by a non-re-syncer.** Earlier, 2026-12-13 ~03:10 UTC, VR loop ..WzTpEQYv: E-1 done, stray `baseline.json` out (`56481528`); re-synced onto `main` `ce2e3d20` by a
  plain merge, no conflicts; diff is the 4 intended files; local checks pass on `eacbeafc` (build no diff, verify 19/19, tests 51/51,
  review-checks 9/0/0 `--build`, xr-entry-check all passed, baseline 0 errors 40/84/65); ground-check out of memory mid-run here
  and on `main` alike. Reply `replies/vr/2026-12-13-0310-e1-resync-212.md`. Was `73d4156f` on `main` `7c9d01c9`.) **VR, per item.** One-line winding fix in `docs/museum/fauna.js` + new
  `tools/verify-fauna-winding.js`; cache bumps. Local checks pass (build no diff, every verify, tests 51/51, review-checks
  9/0 `--build`, xr-entry-check 12/12, baseline 0 errors); `ground-check.js` crashed headless Chromium on `main` too in
  that session. **Independent review done 2026-12-07 00:55 UTC (build loop, `replies/2026-12-07-run-0015-pr212-independent-review.md`): fix sound, ground-check re-run all pass, 1 open finding — stray `baseline.json` at repo root to drop.** **Still missing:** drop `baseline.json`, re-sync onto `fccf4f77` + delta check by a non-re-syncer, Carter's yes. **GitHub 9/9 green incl. Lighthouse on `73d4156f`** (2026-12-06 23:03 UTC); no merge conflict. Reply `replies/vr/2026-12-06-2315-animals-winding.md`.
- **PR #210 VR — floors match Egypt (Carter's walk item 4; his "a" of 12-06 for the Spine and hall, "a" of 12-07 for the
  hall's stone rim)** `loop/vr-floors-egypt` **`f1866483`** (on `main` `bc31f114`). **VR, per item.** ch03 marsh on its reed
  beds (34 % water, was 82 %); the Spine and the entrance hall at your feet (30 % each; the hall's pool gets a 1.75 m stone rim
  at the floor; ch34's pool untouched); `ground-check.js` covers them; `floor-match.js` measures. Local checks on
  `f1866483`: build no diff, verify 18/18, tests 51/51, review-checks 9/0/0 `--build`, ground-check every route ground ok,
  xr-entry-check (see `replies/vr/2026-12-07-0605-floors-hall.md`). ~~Open crash finding~~ **answered 12-12** (not the floors;
  `main`'s bone-texture leak, fixed in #217; `vr/2026-12-12-2045-crash-finding-bones.md`). **Independent review done 2026-12-12
  ~22:15 UTC by VR loop ..01HFWzTnPBL8 (wrote none of it): would pass, 0 findings** (auto-pass suspended, so filed NEEDS CARTER);
  local checks re-run on `f1866483`; 1 headless out-of-memory crash in 3 ground-check runs here, none on `main` in 1 (a note, see
  `replies/vr/2026-12-12-2215-review-210.md`). **GitHub 8/8 green incl. Lighthouse on `f1866483`.** **Carter's per-item yes given 2026-12-12 ~22:29 UTC: "a", merge after #217**
  (`decisions-2026-12-12-carter-a-210-after-217.md`). **Re-synced 2026-12-13 ~13:30 UTC (VR loop ..WzTopbpE) onto `main`
  `f7f0197d` (#217 + #214 live) → head `f5cde6ab`**: cache numbers only (app 76, world 13, fauna 16, above #212/#213); reviewed diff
  byte-identical; local checks pass (ground-check 390/360 all pass, 960 every pilot room ok then a headless out-of-memory crash
  at the ch05 control, **same crash on `main` at 960**); **GitHub 8/8 green incl. Lighthouse on `f5cde6ab`**. Reply
  `replies/vr/2026-12-13-1430-resync-210.md`. **Still missing:** `main` moved to `70000ded` (#211, no museum file) and #212/#213
  go first: stack #210 on #213's synced head (cache numbers already highest), GitHub green, then a delta check by a run that did
  not re-sync or stack.
  ~~those three~~ **Done 2026-12-13 ~16:50 UTC (VR loop, scheduled; did not stack or re-sync, wrote none of #210/#212/#213):
  stack head `d30218fb`** (= #213 `de99c586` + `main` `70000ded` merged into `f5cde6ab`, plus the stacker's fix restoring #213's
  `__MU.fish` hook). **Stack delta check PASS, 0 findings**: this run rebuilt the stack itself from the reviewed heads, tree
  byte-identical to `d30218fb`. Local checks pass (build no diff, verify 19/19, tests 51/51, review-checks 9/0/0 `--build`,
  xr-entry 201 ok, ground-check 109 ok at 960/390/360, fish-check 68 ok, baseline 0 errors 38/82/64). **GitHub 7/7 green incl.
  Lighthouse** (Link guard green on `09ce32d5`; not triggered by `d30218fb`). Reply `replies/vr/2026-12-13-1650-delta-210-stack.md`.
  ~~**Still missing:** re-sync onto `fd2b66a4`.~~ **Re-synced 2026-12-13 ~17:35 UTC (VR loop ..WzTpWsFC) onto `main` `7ecfc01a`**
  (#218 and #219: Pilgrimage/Newgrange/registry files only): #212 `ff73219b`, #213 `41fef70d`, #210 `d2992f75`; clean merges,
  build no diff, verify 19/19, tests 51/51, review-checks 9/0/0. **Still missing:** delta check by a run that did not re-sync
  (the change over `5c9b58a4`/`de99c586`/`d30218fb` must be `main`'s only), GitHub green incl. Lighthouse on the three heads;
  then fast-forward #212 → #213 → #210 in order (build loop or live session, never the VR loop).
  The PR description's "open finding" line is stale.

## Merged
- **#221 CLAUDE.md pacing (bulk work, one piece per branch and PR)** `d9eb92a7`: merged 2026-12-13 ~23:10 UTC per item (Carter's "a", `decisions-2026-12-13-carter-a-a-quotes-221.md` 2) by build loop run 22:41 after a delta check PASS 0; deploy green.
- **#223 ch01/ch02 source logs match the published lists** `057fba52`: merged 2026-12-13 ~22:25 UTC by class (b) (audit fix list, `decisions-2026-12-13-carter-a-audit-item-3.md` 1) by the 21:41 build loop run, which wrote none of it. Stacked on #222 (merge adds only #222's reviewed diff); review PASS 0 (`replies/2026-12-13-run-2141-pr222-pr223-independent-review.md`, `review-log` `3c7a577d`); GitHub 7/7 green (Lighthouse path-filtered, no page change); local 18/18, 51/51, 9/0/0; deploy green.
- **#222 Journal: phone camera shows the tomb ceiling** `25e1697a`: merged 2026-12-13 ~22:00 UTC by class (b) (audit fix list item 2, same decision) by the 21:41 build loop run, which wrote none of it. Review PASS 0 with an independent headless check (phone tomb camera 108 → 84, ceiling at 96 now on screen; open air and desktop unchanged); GitHub all green incl. Lighthouse; local 18/18, 51/51, 9/0/0; deploy green.
- **#220 LICENSE: third-party files keep their own licences** `d6a1e289`: merged 2026-12-13 ~17:30 UTC per item (Carter's "a", `decisions-2026-12-13-carter-a-a-newgrange-license.md` 2; his "B: merge as it is" on the review's one point, `decisions-2026-12-13-carter-b-220-as-is.md`) by live session ..WzTmJcDe, which wrote none of it; GitHub 3/3 green (Lighthouse not triggered, no `docs/` change); local checks pass; deploy green.
- **#219 Pilgrimage Newgrange: mound about 79 to 85 m across (oval), 76 m a lower figure** `7ecfc01a`: merged 2026-12-13 ~17:00 UTC per item (Carter's "a", `decisions-2026-12-13-carter-a-a-newgrange-license.md` 1; "a" to finish, `decisions-2026-12-13-carter-a-finish-219-license.md`) by live session ..WzTkj9Ke, which wrote none of it; review PASS 0 with newgrange.com re-opened (`replies/2026-12-13-live-1652-pr219-independent-review.md`, `review-log` `1d75ee30`); GitHub 10/10 green incl. Lighthouse; local checks pass; deploy green, live page checked.
- **#218 Pilgrimage: Library of Alexandria section I starts on the paved walk (B042 P-1)** `fd2b66a4`: merged 2026-12-13 ~14:41 UTC per item (Carter's "a", `decisions-2026-12-13-carter-a-218-and-merge-ready.md`) by live session ..WzTkMSrQ, which wrote none of the site change; independent review PASS 0, re-sync delta check PASS 0 by an independent reviewer agent (not the re-syncer), GitHub 9/9 green incl. Lighthouse, local checks pass; deploy 332 green.
- **#211 ch39 dates** `70000ded`: merged 2026-12-13 ~13:50 UTC per item (Carter's ch39 re-clear and his "b", `decisions-2026-12-13-carter-b-211-merge-recommended.md`) by build loop ..WzTooPeT, which wrote none of it; independent review PASS 0 (`replies/2026-12-13-run-1338-pr211-independent-review.md`), GitHub 10/10 green incl. Lighthouse; deploy 331 green.
- **#202 VR teleport at a pilot archway** `249a4077`: merged 2026-12-06 ~14:00 UTC per item (Carter's yes, `decisions-2026-12-06-carter-yes-merge-202.md`) by build loop ..01HFWzTNdtqv, which wrote none of it; re-sync delta PASS 0, GitHub 8/8 green incl. Lighthouse, local checks pass; deploy 324 green. Reply `replies/2026-12-06-run-1243-merge-202.md`.
- **#207 Search fix** `54504247`: merged 2026-12-06 07:55 UTC per item (Carter's 1a) by the build loop after an independent review PASS 0; deploy 323 green.
- **#201 VR golden arch leaves VR** `2783670b`: merged per item 2026-12-06 ~02:52 UTC (Carter's yes, `decisions-2026-12-05-carter-vr-201-archways-and-darkness.md` 1), deploy 322 green. Reply `replies/2026-12-06-run-0242-merge-201.md`.

## Not ready (in progress or waiting on a ruling)
- Treaty of Kadesh tablet (relic 1 of 4): rebuilt 2026-10-19 as a preview in `handoff/previews/treaty-of-kadesh/`
  (`2026-10-19-treaty-of-kadesh-rebuilt.md`). Not a site change yet; a museum placement is a new exhibit and needs
  Carter's yes, then a `loop/*` branch, independent review and checks.
- Small defects part 2 (Bagh-chal board fixed 2026-10-18; zodiac `dispose()`, Oracle Bones, exhibit fonts, Grimoire remain): all in `handoff/`
  drafts and previews, not on the live site, so not part of batch B. Next loop item.
- Protection charter: D1–D3 PARKED by Carter (Item 26); D4 is approved only once it is up to standard (Item 23). The draft is `handoff/protection-charter-DRAFT.md`.
- 900 Theses room: hold LIFTED (Council 14b, 2026-10-20); spec work queued, nothing built yet.

---
Older text: `handoff/archive/MERGEABLE-to-2026-12-13.md` (moved word for word 2026-12-13 ~23:45 UTC, LOOP.md "Lean handoff files").
