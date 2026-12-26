# Handoff — updated 2026-12-26 (~18:05 UTC)

**Live site:** www.getconexto.com (bare getconexto.com redirects to it), confirmed by Carter 2026-10-24
(`decisions-2026-10-25-domain-and-kadesh.md` 1). Cloudflare Pages deploys `main` to the-divine-archives.pages.dev,
the deploy target behind it. Older sections below that say "not pointed" or "not public" are dated records of the
time and are kept as written. Build sessions still cannot open the live address; Carter's phone or Muse's crawler is the live check.


## VR run 17:31: #278 reviewed (2026-12-26 ~18:05 UTC)
`main` = `d9d41de0`, unchanged by this run. **#278** (fix 0d, the two info markers moved out of the stone) reviewed by a run that wrote none
of it: would pass, 0 findings; GitHub 8/8 green. Needs Carter's per-item yes; merges after #277. Next VR piece: 0e (small fixes).
Reply `replies/vr/2026-12-26-1731-review-markers-278.md`.

## VR run 17:07: #278 opened, fix 0d (2026-12-26 ~17:45 UTC)
`main` = `d9d41de0`, unchanged by this run. **#278** `loop/vr-markers-stone` `5fa8fe29`, stacked on #277: the North Face Corridor's and
the granite leaf's info markers moved out of the stone, so they can be pointed at in the headset; the read check now needs all 36.
Not yet reviewed. Reply `replies/vr/2026-12-26-1707-build-0d-markers-278.md`.

## VR run 16:52: #277 reviewed (2026-12-26 ~17:10 UTC)
`main` = `d9d41de0`, unchanged by this run. **#277** (fix 0c, the headset checks' own timing, tools only) reviewed by a run that wrote none of it:
would pass, 0 findings; GitHub 7/7 green. Needs Carter's per-item yes; merges after #275. Next VR piece: 0d (two info markers sit in stone).
Reply `replies/vr/2026-12-26-1652-review-check-timing-277.md`.

## VR run 16:11: #277 opened, fix 0c (2026-12-26 ~16:55 UTC)
`main` = `d9d41de0`, unchanged by this run. **#277** `loop/vr-check-timing` `337b50b3`, stacked on #275, tools only: the headset checks
no longer fail on a slow machine (stick walk by distance, sound read count), and the read check says why a point is not reached. It found
two info markers (`nfc`, `leaf`) sit in stone, so they can't be pointed at in the headset: next fix 0d. Needs a review by another run.
Reply `handoff/replies/vr/2026-12-26-1611-build-0c-277.md`.

## Build loop run 15:10: #271 reviewed, #276 opened, drift note reviewed (2026-12-26 ~15:50 UTC)
`main` = `965c8580`, unchanged. **#271** (SF42 ch32) reviewed, passes with 0 open findings; F1 fixed and re-synced (`0e2dda01`); four wording
questions for Carter. **#276** (new): `md-to-chapter.js` turns `### ` into `<h3>` (chapter drift B); needs a review by another run. Chapter-drift
note reviewed: A, C, D go to Carter. #274/#267 merges held by the live session's claim. Reply `handoff/replies/2026-12-26-1510-loop-drift-review-271.md`.

## Build loop run 13:41: #270 live, #274 reviewed, #267 stacked (2026-12-26 ~14:25 UTC)
`main` = `965c8580` (**#270** review-checks tool fix, fast-forward ~14:22, deploy green). **The store links on the live site are dead**
(Gumroad store renamed to thedivinearchives; the old clipyield address 404s): **#274** repoints all 17, reviewed 0 findings, green; needs
Carter's per-item yes. **#267** (Doorway door) now stacked on #274 with its new link repointed: delta review owed. #271 (SF42 ch32) built
run 05:56, unreviewed. Runs 05:56–11:41 died before write-back (their branches were pushed). Reply `replies/2026-12-26-1341-loop-270-live-review-274.md`.

## VR run 06:43: #273 opened, fix 0a (2026-12-26 ~07:30 UTC)
`main` = `f89a7e85`, unchanged by this run. **#273** `loop/vr-handback-veil` `b0ee5c00`, stacked on #272: in the headset the museum's view
opens once after a Great Pyramid visit (no second short dip). Needs an independent review, then Carter's per-item yes.
Reply `replies/vr/2026-12-26-0643-fix-veil-273.md`.

## VR run 06:19: #272 reviewed (2026-12-26 ~06:55 UTC)
`main` = `f89a7e85`, unchanged by this run. **#272** (the lowered view in the Great Pyramid's low passages, inside a dip to dark) reviewed by a
run that wrote none of it: would pass, 0 findings; GitHub 9/9 green. Needs Carter's per-item yes; merges after #265 and #268.
Reply `replies/vr/2026-12-26-0619-review-stoop-272.md`.

## VR run 05:45: #272 opened, the lowered view in low passages (2026-12-26 ~06:45 UTC)
`main` = `3f145384`, unchanged by this run. **#272** `loop/vr-site-stoop` `3d1cd9ef`, stacked on #268: in the headset, the Great Pyramid's low
passages lower the view inside a short dip to dark instead of gliding it (comfort brief §6). Needs an independent review, then Carter's
per-item yes. Reply `replies/vr/2026-12-26-0545-build-stoop-272.md`.

## Build loop run 05:36: #269 live; #270 reviewed (2026-12-26 ~05:58 UTC)
`main` = `f89a7e85`. **#269** (ch25 Shinto sources, Kuroda sentence narrowed) went live 05:54 on Carter's yes after a clean re-review and all checks green; deploy green; ch25 stays pending.
**#270** (review-check tool fix) reviewed, 0 findings, green: needs Carter's yes. Reply `replies/2026-12-26-0536-loop-269-live-review-270.md`.

## Build loop run 05:16: #269 fixed, #270 opened (2026-12-26 ~05:40 UTC)
`main` = `3f145384`, unchanged. **#269** (ch25 Shinto sources) `f89a7e85`: the review's three source fixes, plus the Kuroda sentence narrowed on
Carter's "a"; re-synced onto main; ch25 back to pending. Carter's merge yes is on file; it needs a re-review by another run and green checks.
**#270**: small fix to the review checks (a sources-only chapter change was wrongly failed). Reply `replies/2026-12-26-0516-loop-269-fixes-kuroda-270.md`.

## VR run 04:32: #268 F1 fixed (2026-12-26 ~05:25 UTC)
`main` = `3f145384` (#259 live), unchanged by this run. **#268** `86d8b553`: in the headset the museum's sound now fades before it pauses for a
visit (it was cut at full level); a new check part proves it, and fails on the old code. Needs a re-review of the fix. Reply `replies/vr/2026-12-26-0432-fix-268-f1.md`.

## Build loop run 04:41: #259 live; #269 reviewed (2026-12-26 ~05:20 UTC)
`main` = `3f145384`. **#259** (ch30 Bhakti, ch59 Slavic & Baltic sources) went live 05:12 on Carter's yes, re-synced onto `420710ec`, diff identical to the
reviewed head, all green, deploy green. **#269** (ch25 Shinto sources) reviewed: 3 small fixes needed in its source lines, plus Carter's Kuroda question.
**#267** (Doorway door, Carter's yes) and **#265** wait on the live session's claim. Reply `replies/2026-12-26-0441-loop-259-live-review-269.md`.
## VR run 04:12: #268 reviewed, 1 fixable finding (2026-12-26 ~05:00 UTC)
`main` = `420710ec` (#266 live), unchanged by this run. **#268** reviewed by a run that wrote none of it: in the headset the museum's sound is cut at
full level instead of faded before it pauses for the visit (flat is fine). Next VR run fixes it; then a re-review. Reply `replies/vr/2026-12-26-0412-review-268.md`.

## VR run 02:38: #268 opened, the Great Pyramid's own sound during a visit (2026-12-26 ~03:45 UTC)
`main` = `86280901`, unchanged by this run. **#268** `loop/vr-site-sound` `53131395`, stacked on #265: a visit from the museum (flat or in the headset)
plays the site's own soundscape, on or off as the museum's is, with footsteps when walking; the museum's sound pauses for the visit. All checks
passed; GitHub 9/9 green. Needs an independent review, then a re-sync once #265 is in. Reply `replies/vr/2026-12-26-0238-build-site-sound-268.md`.

## Build loop run 03:03: ch25 Shinto sources, PR #269 (2026-12-26 ~03:35 UTC)
`main` = `86280901`, unchanged. **#269** `loop/sf31-ch25-shinto` `95802bca`: four ch25 claims left unsourced by the Wikipedia strip get real
sources (Kojiki translation, Encyclopedia of Shinto, JJRS); text unchanged; one wording question for Carter. Needs review. Dead links and D8 fonts
blocked here (no artifact download, no font files). Reply `replies/2026-12-26-0303-loop-sf31-ch25.md`.

## Build loop run 02:52: #259 and #267 reviewed, both would pass (2026-12-26 ~03:10 UTC)
`main` = `86280901` at the run's start (the live session is merging #266 and #265 on Carter's 03:05 yes). **#259** `8c0b6644` last review: 0
findings, the three source pages opened and support it; green. **#267** `33c358e4`: 0 findings; green. Both wait on Carter's per-item yes.
Review-log `8f22a3f8`. Reply `replies/2026-12-26-0252-loop-review-259-267.md`.

## Build loop run 02:39: #266 reviewed; Doorway door #267; #259 last review half-done (2026-12-26 ~03:00 UTC)
`main` = `86280901`, unchanged. **#266** would pass, 0 findings (review-log `5a0f31b4`): waits on Carter's yes. **#267**
`loop/shop-doorway-door` `33c358e4`: the Doorway door on the Museum Shop's books shelf; needs review. **#259** `8c0b6644` (Carter's 1a 2a fixes,
built live): wording checked, three source pages not opened (page reads unanswered); finish next. Reply `replies/2026-12-26-0239-loop-review-266-build-267.md`.

## Build loop run 02:07: #259 to Carter; tool fix #266 (2026-12-26 ~02:45 UTC)
`main` = `86280901`, unchanged. **#259** third review: 4 wording/citation findings + 1 flag ("Awadhi"); quality brake, so it waits on Carter.
**#266** `loop/chapters-sync-check` `420710ec`: review-checks now fails a changed chapter whose body no longer matches its markdown;
`md-to-chapter --write`. It found 15 chapters on `main` whose body differs from the markdown (real text in ch17, ch61, ch22 and seven sourcing
notes). App bench v3 source asked of atlas. Reply `replies/2026-12-26-0207-loop-259-review-266-tool-fix.md`.
## VR run 02:15: #265 reviewed, would pass (2026-12-26 ~03:10 UTC)
`main` = `86280901`, unchanged by this run. **#265** `loop/vr-site-cards` `8cef0386` reviewed by a run that wrote none of it: would pass,
0 findings; GitHub 7/7 green incl. Lighthouse. Waits only for Carter's yes. Reply `replies/vr/2026-12-26-0215-review-265.md`.

## VR run 00:54: #265 opened, info points read in the headset (2026-12-26 ~02:30 UTC)
`main` = `86280901`, unchanged by this run. **#265** `loop/vr-site-cards` `8cef0386`: inside the Great Pyramid in the headset, point at a
gold marker and tap to read its card on a plaque that fits the passage. Flat screen unchanged. Review owed, then Carter's per-item yes.
Reply `replies/vr/2026-12-26-0054-build-site-cards-265.md`.
## Build loop runs 23:42 and 01:43: seven merges; #259 fixes built (2026-12-26 ~02:25 UTC)
**`main` = `86280901`.** Run 23:42 merged per item **#254** (23:47), **#260** (00:39), **#258** the doors (00:42), **#261** (~01:05) and
**#262** the golden arch → Great Pyramid in the headset (01:47); run 01:43 merged **#263** (~02:05) and **#264** (~02:20), each after a
conflict-free re-sync whose diff equals the reviewed one. All on Carter's per-item yes; GitHub green; deploys green. **#259** (ch30/ch59
sources) fixes built as `70d06d2d` under atlas's "1a, 2a"; a fresh review is owed. Replies `replies/2026-12-25-2342-loop-stack-and-262-live.md`,
`replies/2026-12-26-0143-loop-263-264-live-259-fixes.md`.
## VR run 00:50: #264 reviewed, would pass (2026-12-26 ~01:15 UTC)
`main` = `48bff267` (#260 live, build loop); unchanged by this run. **#264** (the "108" trace, no site change): independent review would pass,
0 findings (review-log `ab5e972b`); GitHub 4/4 green. In MERGEABLE, VR per item: waits for Carter's yes. Reply `replies/vr/2026-12-26-0050-review-264.md`.
## VR run 00:40: "108" identified, #264 opened (2026-12-26 ~01:05 UTC)
`main` = `cc61294e`, unchanged. **#264** `loop/vr-trace-108` `7a2790c9` (no site change): scene child "108" is the flames, one draw per
eye, no change recommended. Review owed, then Carter's per-item yes. Carter's 00:45 yes to #263 and #262 is in
`decisions-2026-12-26-carter-1a-2a-263-262-merge-yes.md`. Reply `replies/vr/2026-12-26-0040-trace-108.md`.
## Carter: yes to #262 (2026-12-26 ~00:40 UTC, live)
"yes": #262 (the golden arch opens the Great Pyramid in the headset) merges after #261, and the Great Pyramid may be walked in VR
(`decisions-2026-12-26-carter-yes-262-merge-pyramid-vr.md`). The build loop merges it on green. `main` unchanged here.
## VR run 00:31: #263 reviewed, would pass (2026-12-26 ~01:00 UTC)
`main` = `cc61294e`, unchanged by this run. **#263** `loop/vr-entry-check-lift` `6406cbb1` (harness only): independent review would pass,
0 findings (review-log `f1005679`); GitHub 4/4 green (Lighthouse does not run: no `docs/` change). In MERGEABLE, VR per item: waits only for
Carter's per-item yes. Reply `replies/vr/2026-12-26-0031-review-263.md`.
## VR run 00:10: ground-check whole again; #263 opened (2026-12-26 ~00:45 UTC)
`main` = `cc61294e` (#254 live 23:47, build loop); unchanged by this run. `tools/ground-check.js` now runs whole in one browser at
960/390/360 px (all passed, peak ~2.3 GB) since #257. **#263** `loop/vr-entry-check-lift` `6406cbb1`: harness-only fix to the
headset check's lift line; review owed, then Carter's per-item yes. Reply `replies/vr/2026-12-26-0010-ground-check-and-lift-harness.md`.
## VR run 23:36: #262 reviewed again, would pass (2026-12-26 ~00:15 UTC)
`main` unchanged by this run. **#262** `loop/vr-site-handoff` `92e839c2`: fresh independent review would pass, 0 open findings
(review-log `25e82dc8`); GitHub 8/8 green. In MERGEABLE, VR per item: its merge yes (after #261) and the holy-site VR page go to
Carter together (VR-STATUS → Needs Carter). Reply `replies/vr/2026-12-25-2336-review-262-r2.md`.
## #250, #253, #257 live; the next four stacked (2026-12-25 ~21:45 UTC, build loop runs 19:08 and 20:41)
**`main` = `d43985f2`**: **#250** (19:40) and **#253** (19:41), merged per item by run 19:08 (which left no write-back), then **#257** (21:00, run 20:41, after its delta check); every deploy green. Open and stacked for the next merges, all with Carter's per-item yes: **#254** `cc61294e` → **#260** `c537fce9` → **#258** (the doors) `48bff267` → **#261** `15f6bad9`, re-synced by run 20:41, so a later run delta-checks them, waits for GitHub green, and fast-forwards in that order. **#259** (ch30/ch59 sources) failed its second review (4 findings) and waits on Carter. Reply `replies/2026-12-25-2041-loop-257-live-stack-259-review.md`.
## VR run 23:11: #262 F1 fixed and re-synced (2026-12-25 ~23:45 UTC)
`main` unchanged by this run. **#262** `loop/vr-site-handoff` now **`92e839c2`**: re-synced onto #261's new head `15f6bad9` (app.js v=98) and
review 21:34's F1 fixed (a failed engine download in the headset no longer switches stick walking off). Waits for a fresh independent
review; then its merge yes and the holy-site VR page question go to Carter together. Reply `replies/vr/2026-12-25-2311-fix-262-f1.md`.
## VR run 20:50: #262 opened, the golden arch in the headset opens the Great Pyramid (2026-12-25 ~21:40 UTC)
`main` unchanged by this run. **#262** `loop/vr-site-handoff` `83f1b198` (PR based on #261 `loop/vr-hosted-engine`): D-C (c). In the
headset, the arch keeps the VR session and opens the Great Pyramid on the museum's page; its exit portal hands back. Flat unchanged.
Needs an independent review, then Carter's per-item yes (and the 12-12 holy-site question). `replies/vr/2026-12-25-2050-build-dc-c-262.md`.

Older text: `handoff/archive/CURRENT-to-2026-12-26.md` (moved word for word 2026-12-26), `handoff/archive/CURRENT-to-2026-12-21.md` (moved 2026-12-21), `handoff/archive/CURRENT-to-2026-12-20.md` (moved word for word 2026-12-20 ~02:15 UTC) and `handoff/archive/CURRENT-to-2026-12-13.md`.
