# Build loop run 17:43 — flag B and flag C built; #276 review folded; #245 ruling already met

Lock: the 15:24 run's lock was stale (2h18m); taken over. That run filed its review of #276 on `review-log`
(`515d4acb`) but never wrote back; this run folds it. Claim `loop/CLAIM-merge-274-267.md` (15:06Z) still under 3 hours
at start: #267's branch left alone (nothing pushed to it).

## State found
- `main` = `d9d41de0`: **#274 is live** (merged by the live session; deploy green, GitHub run "Deploy to Cloudflare Pages"
  on `d9d41de0` success). MERGEABLE still listed it as waiting: moved to Merged.
- #267 open at `741982a8` (re-synced onto #274 by the live session, 15:09); still under its claim.

## Batch (2 build items; the review backlog was empty: #276 already reviewed by run 15:24, #271 reviewed run 15:10)
1. **PR #279 flag B** `loop/books-single-volumes` `a4a6f5df`: five $9.99 single-volume doors for Vols. I–V on the
   Books page (Prehistory /l/xgubta, The Bronze Age /l/hqgqhc, The Early Iron Age /l/xnhytr, The Axial Age /l/zqznhw,
   Late Antiquity /l/jwpsvp, as Carter's ruling names them), and the line "Vols. I to V are not sold one by one…"
   removed. Off `main` `d9d41de0`; `docs/books.html` only.
2. **PR #280 flag C** `loop/games-asset-pack-door` `1cd016a0`: a plain door on the Museum Shop's games shelf ("the Games room" of the
   shop commission) to Game-Asset Pack One, $19.99 Personal, Multi-Title $59.99, /l/enyblg. **Stacked on #267**
   `741982a8` (both edit shop.html; uses #267's `sh-plain` style). `docs/shop.html` only, +3 lines.
   Open point: Carter's 03:05 UTC ruling named /l/vpxfsg on the games shelf; atlas's later flag C note (06:14 UTC)
   names /l/enyblg. Built on the later one (newest ruling wins); asked in Needs Carter.

## Checks (each head on its own)
Full build order (no other file changed), `tools/verify-*.js` 19/19, framework tests 51 pass 0 fail,
`review-checks.js --base origin/main --build` 10 passed 0 failed 0 warnings, both heads. Headless phone (390 px) and
desktop check of the changed shelf, one at a time: no sideways overflow, no script errors (the only console errors are
the sandbox's blocked Google Fonts host). Screenshots: `handoff/previews/books-single-volumes/`,
`handoff/previews/games-asset-door/`.
**Not checked:** none of the seven Gumroad product pages could be opened (page reads refused: unanswered permission
prompt in an unattended run). The reviewer or Carter should open them before merge.
The frontend-design skill is not installed in this session; both doors copy the existing door markup exactly.

## #245 after-the-fact review (Carter's "a", `ruling-review-245-posthoc-2026-12-26.md`)
Already done before the ruling was staged: run 04:09 on 2026-12-25 reviewed #245 after the fact, **would pass, 0
findings** (`review-log`: `reviews/loop/2026-12-25-loop-run-0409-review-245.md`, index
`reviews/2026-12-25-loop-reviewer-rule-8-245.md`, runs.md line 2026-12-25 05:10). The gap the audit found is closed; no
new review needed.

## Merged
Nothing.
