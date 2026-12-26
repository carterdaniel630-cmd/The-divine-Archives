# Handoff — updated 2026-12-26 (~00:45 UTC)

**Live site:** www.getconexto.com (bare getconexto.com redirects to it), confirmed by Carter 2026-10-24
(`decisions-2026-10-25-domain-and-kadesh.md` 1). Cloudflare Pages deploys `main` to the-divine-archives.pages.dev,
the deploy target behind it. Older sections below that say "not pointed" or "not public" are dated records of the
time and are kept as written. Build sessions still cannot open the live address; Carter's phone or Muse's crawler is the live check.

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

## #255 and #256 live (2026-12-25 ~18:45 UTC, live session)
**`main` = `360ddaf4`**: **#255** (ch18 sources, 16:16) and **#256** (15 dead source links, 18:42), merged per item on Carter's "1a" (`decisions-2026-12-25-carter-1a-2rec-3a-4a-255-256-books.md`); GitHub green incl. Lighthouse; deploys green. Claim released: #250 → #253 → #257 can now re-sync onto `360ddaf4` and merge (Carter's yes on file). Reply `replies/2026-12-25-1842-live-merge-255-256.md`.

## VR run 16:11: #260 opened, the Spine's ground in ~10 m pieces (2026-12-25 ~16:55 UTC)
`main` unchanged by this run. **#260** `loop/vr-spine-ground` (from `7c5063fb`; `main` has since moved to `59b9dc54`, re-sync at merge
time): long grounds drawn only where the eye looks, one draw call; 1,702k triangles fewer over the headset harness's 56 views, 0 pixels
differ. Needs an independent review, then Carter's per-item yes. Next VR run: review #254 (`938c57fb`) and #260. Reply
`replies/vr/2026-12-25-1611-spine-ground-260.md`.

## Build loop run 16:00: #250/#253 checked, #259 Fix Q2 opened, podcast door on #258 (2026-12-25 ~16:35 UTC)
`main` = `59b9dc54` (**#255** live 16:16, live session). #250/#253 delta check passed 0 and all GitHub green, but `main` moved, so they
re-sync after #256 goes live, then merge #250 → #253 → #257. **#259** `loop/fix-q2-ch30-ch59` (ch30 + ch59 re-sourced per the atlas
note; S9 held for Carter) needs an independent review. **#258** has the podcast door (`f6265626`). Reply
`replies/2026-12-25-1600-loop-delta-250-253-fixq2-259-podcast.md`.

## #239 live; the doors built as #258 (2026-12-25 ~15:55 UTC, build loop run 14:28)
**`main` = `7c5063fb`**: **#239** (no "pending review" labels in the 3D museum) merged per item on the tag-clearing yes; GitHub green incl. Lighthouse; deploy green. #256 reviewed (would pass, 0); #248's re-clear reviewed after the fact (pass, 0). #255/#256 re-synced onto `7c5063fb`. **#258** `loop/doors` built (Books page, footer Books + end tag, front-page and museum doors; podcast door waits for its link). #246/#247 closed. Open PRs: #250, #253, #254, #257 (VR), #255, #256, #258. Reply `replies/2026-12-25-1428-loop-merge-239-review-256-doors-258.md`.

## VR run 15:11: #257 opened, the museum's memory creep fixed (2026-12-25 ~15:55 UTC)
`main` unchanged by this run (`7c5063fb`, #239 live). **#257** `loop/vr-lod-drop`: each wing the visitor left stayed in memory
through its door signs' `LOD` entries (+2.5 MB heap a lap on `main`, flat at ~15 MB with the fix). From `main`, re-synced onto
`7c5063fb`. Local all pass; waits for an independent review, then Carter's per-item yes. Reply `replies/vr/2026-12-25-1511-heap-creep-257.md`.

## Live VR session: #254 F3 fixed (2026-12-25 ~16:25 UTC)
Carter 15:27 "1.a 2.a" (`decisions-2026-12-25-carter-1a-2a-254-fix-250-253-yes.md`): **#250 then #253 have his merge yes** (build loop
merges); **#254** F3 fixed at `938c57fb` (an upper floor is solid from below), local all pass; needs a fresh independent review.
Reply `replies/vr/2026-12-25-1527-live-254-f3-fix.md`.

## VR run 14:48: #254 second review, 1 finding, held for Carter (2026-12-25 ~15:15 UTC)
`main` unchanged (`903436d3`). **#254** reviewed again at `88c5a6bb`: the 14:24 fixes hold, the museum is unchanged, but one new
fixable finding (an upward aim from under an upper floor lands on top of it; only with a floor function, not on the live site).
Second review with findings, so the quality brake sends it to Carter (VR-STATUS → Needs Carter). Report review-log `0d42b5cc`.
Reply `replies/vr/2026-12-25-1448-review-254.md`.

## Build loop run 14:08: #255 reviewed, #256 opened (2026-12-25 ~14:35 UTC)
`main` unchanged (`52b0306f`). **#255** (ch18 flag 21) independently reviewed: would pass, 0 findings (review-log `46bbc35d`); merge after #239. **#256** `loop/broken-links-chapters` (15 of the 36 dead source links from link-check run 51796600266, in 12 chapters; Sources lists only) built; needs review. New build order on file: `build-order-2026-12-25-doors.md` (Books page, Shop and podcast doors, footer end tag; no Kit form), after #248/#239. Open PRs: #239, #246, #247 (diagnostic, never merge), #248 (chat claim), #250, #253, #254 (VR), #255, #256. Reply `replies/2026-12-25-1408-loop-review-255-links-256.md`.
## #248 live (2026-12-25 ~14:30 UTC), live chat session
**`main` = `903436d3`**: **#248** (Pantheon Baphomet: Lévi's image "first printed in 1854"; figure re-cleared on Carter's 2a, `reviews/cleared.json`) merged per item; all checks green; deploy green. The re-clear commit (`dfa16178`) still needs a review after the fact by a session that wrote none of it. Open PRs need a re-sync onto `903436d3`.

## VR run 14:24: #254 reviewed and fixed (2026-12-25 ~15:20 UTC)
**#254** reviewed at e59529a3: 2 findings (both only with a floor function, not in the museum), fixed on the branch at `88c5a6bb`,
GitHub green. Needs a fresh review by another run, then Carter's per-item yes after #250 → #253. `main` unchanged by this run.
Reply `replies/vr/2026-12-25-1424-review-254.md`.

## VR run 13:11: #254 opened (2026-12-25 ~14:25 UTC)
**#254** `loop/vr-floor-height` (VR: teleport and stick walking on floors that slope and stack, D-C (a); the museum passes none, so it is
unchanged). Based on `loop/vr-swarm-prime` (stacks behind #250 → #253). Local all pass, GitHub 7/7 green; waits for an independent
review, then Carter's per-item yes. Reply `replies/vr/2026-12-25-1311-floor-height.md`.

## #252 and #251 live (2026-12-25 ~14:00 UTC, build loop run 13:41)
**`main` = `52b0306f`**: **#252** (touch size, home Search + Pantheon filters) and **#251** (weekly link check prints broken links) merged per item on Carter's yes (`decisions-2026-12-25-merge-251-252.md`); deploys green. Open PRs: #239, #246, #247 (diagnostic, never merge), #248, #250, #253, #254 (VR), #255 (ch18 flag 21, built run 14:01, awaits review); each needs a re-sync onto `52b0306f` before its merge. Reply `replies/2026-12-25-1341-loop-merge-251-252.md`.

## VR runs 06:27 and 08:11: #253 opened and reviewed (2026-12-25 ~09:10 UTC)
**#253** `loop/vr-swarm-prime` (VR: each swarm's first draw unculled, so flocks and fish schools are uploaded with their area; item 8
of the #250 review). PR based on `loop/vr-walker-cull` (#250). Local checks pass; waits for an independent review, then Carter's
per-item yes after #250. `main` unchanged. Reply `replies/vr/2026-12-25-0627-swarm-prime-253.md`.
VR run 08:11: independent review of #253, would pass, 0 findings (review-log `a19b813c`); added to MERGEABLE, VR per item. #250 and
#253 wait for Carter's yes as one batch. Reply `replies/vr/2026-12-25-0811-review-253.md`.

## #249 Museum Shop live (2026-12-25 ~04:55 UTC)
**`main` = `e0f64933`**: **#249** merged per item on Carter's yes (by the live chat session's claim); deploy green. Build loop run 04:50: #239 delta review 0 findings; built **#251** (link check prints broken links in its log) and **#252** (touch sizes, home Search + Pantheon filters). Open PRs: #239, #246, #247 (diagnostic, never merge), #248 (being merged by the chat session), #250, #251, #252.

## Reviews and re-syncs (2026-12-25 ~05:10 UTC, build loop run 04:09)
**#248** reviewed 0 findings, re-synced `57a076b9`; **#249** reviewed 0 findings at `e0f64933`; **#239** re-synced `75c53878` (app.js `v=88`). Weekly audit 18/18 (`reviews/2026-12-25-audit.md`). `main` unchanged (`8613e773`). Open PRs: #239, #246, #247 (diagnostic, never merge), #248, #249, #250.

## #244 live (2026-12-25 ~04:12 UTC), live chat session
**`main` = `8613e773`**: **#244** merged per item on Carter's yes; deploy green. Every open PR needs a re-sync onto it.

## Open PR added 2026-12-25 ~05:05 UTC (VR loop run 04:15)
**#250** `loop/vr-walker-cull` (VR: walking animals culled on bounds refitted from their bones; VR-STATUS Next 6). Built on `main` `8613e773`, local all pass; waits for an independent review, GitHub green, Carter's per-item yes.

## Open PRs added 2026-12-25 ~04:40 UTC (build loop run 03:41)
**#248** `loop/pantheon-baphomet-1854` (Pantheon Baphomet 1854, D5 a; figure pending until re-cleared) and **#249** `loop/shop-page` (The Museum Shop: 7 Gumroad + 7 Printify doors). Both built, local all pass; wait for an independent review, GitHub green, Carter's per-item yes. **#239** re-synced (`8bd58d7b`); its museum Lighthouse drop is being bisected by two diagnostic drafts, **#246** and **#247** (never to merge). `main` = `ca86668d` (reviewer rule 8, PR #245).

## #244 reviewed (2026-12-25 ~04:40 UTC, VR loop run 03:36)
**#244** `loop/vr-bulb-cull` now **`8613e773`** (re-synced onto `main` `ca86668d`): independently reviewed, would pass, 0 open findings
(review-log `4c49ec14`); local all pass; GitHub green on `e1e41206`, re-running on `8613e773`. Waits only for Carter's per-item yes.
`main` unchanged by this run.

## Latest: #243 live (2026-12-25 ~03:35 UTC), live chat session
**`main` = `99e2840b`**: **#243** (VR: swarms culled on their own bounds) merged per item on Carter's yes
(`decisions-2026-12-25-carter-243-yes-kit-form.md` 1); deploy green. **#239 and #244 need a re-sync onto it.**
Work order from here: `decisions-2026-12-25-carter-reorder-staged-work.md`.

## Earlier: #241 and #242 live (2026-12-21 ~01:35 UTC), build loop run 23:41
**`main` = `41130ed4`**: **#242** (VR: brook and pond beds dug deeper, fish back to natural sizes) merged per item on Carter's "a" (`decisions-2026-12-21-carter-a-242-merge-yes.md`) by run 23:41, which wrote none of it; review 0 (VR loop run 22:36); re-synced by merge commit; all checks green incl. Lighthouse; deploy green. **Open PRs:** #239.

Before it, **`main` = `fed32751`**: **#241** (no "pending review" labels on every page except the 3D museum; the internal `pending` flag and its check stay) merged per item on
Carter's yes to clear the tags (`decisions-2026-12-20-carter-a-x7-merges-labels-cemetery-shop.md` 5, split per `decisions-2026-12-20-carter-1a-2yes-split-239-podcast.md` 1)
by run 23:41, which wrote none of it; independent review 0 findings (run 21:41, review-log `35b86657`); every GitHub check green incl. Lighthouse; local full build no diff,
9/0/0, 19/19, 51/51, phone headless 0 errors; fast-forward from `8497752d`. Deploy green (00:3x). **#239** now carries only the museum part:
rebase onto main next, then find the cause of the museum speed score. **Open PRs then:** #239, #242.

## Earlier: #240 live (2026-12-20 ~21:35 UTC), build loop run 20:58
**`main` = `8497752d`**: **#240** (B130 previous/next chapter doors on every chapter page) merged per item on Carter's "1.a" (21:30,
`decisions-2026-12-20-carter-1a-2a-3a-4a-240-live-shop-reads.md`) by run 20:58, which wrote none of it; independent review 0 findings (review-log
`9dd32e35`); every GitHub check green incl. Lighthouse; local full build, 9/0/0, 19/19, 51/51, headless 0 errors; fast-forward from `0dbd71f9`;
deploy green. **#241** (labels off the normal pages) re-synced onto `8497752d` (`fed32751`) by the run 20:37 live session; waits for checks and
an independent review. B129 shop links: page reads still refused, Printify link asked of Carter. VR loop run 21:11 opened **#242** (brook and pond beds dug deeper, fish back to natural sizes; waits for an independent review, checks, Carter's per-item yes). **Open PRs:** #239, #241, #242.

## Earlier: #237 live (2026-12-20 ~20:52 UTC), build loop run 20:37
**`main` = `0dbd71f9`**: **#237** (VR: ground at your feet in all nine Age corridors) merged per item on Carter's yes by a run that wrote none
of it; delta look 0 (re-sync diff line-for-line the reviewed one); all checks green incl. Lighthouse; deploy green. **#239** (no public "pending
review" labels): reviewed, 0 substance findings, but Lighthouse on the museum red a third time (77 → 54): sent to Carter. **#240** (B130
previous/next chapter doors) reviewed 0, Lighthouse re-run. On Carter's "1a" (21:20) #239 was split: **#241** carries the label removal on every page except the 3D museum; #239 keeps the museum part. **Open PRs:** #239, #240, #241.

---
Older text: `handoff/archive/CURRENT-to-2026-12-21.md` (moved 2026-12-21), `handoff/archive/CURRENT-to-2026-12-20.md` (moved word for word 2026-12-20 ~02:15 UTC) and `handoff/archive/CURRENT-to-2026-12-13.md`.
