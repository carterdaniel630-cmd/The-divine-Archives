# 2026-12-05 ~20:47–21:15 UTC — build loop scheduled run: barred-source leftovers (PR #200)

Order followed: `order-2026-12-01-claude-wake-order.md`.

## Merges — not done
#197, #198 and #199 each meet every LOOP.md "Merging" condition (reviews in `2026-12-05-wake-order-run.md` and
`2026-12-05-pr199-independent-review.md`; this run wrote none of them; main still `228ac964`). This run's first step
toward the merges (the lock commit naming them) was refused by the session's own safety check, as the wake-order
session's push to `main` was. Not retried or worked around. Put to Carter.

## Item: wake order item 1 leftovers → PR #200 (`loop/barred-source-pilgrimage` `12b5f2c6`)
- Newgrange `dims.js`: 12 m height comment no longer names the barred source; WorldHistory.org (opened, source log 5) gives 12 m.
- Chichén Itzá: replacement for the "pyramid inside" card's barred credit checked. Tejero-Andrade et al., JAS 90 (2018)
  supports most of it but differs (earlier phase 800–900 vs card 600–800; no 1935; no cinnabar/jade; no cavity size).
  Sourcing rule: never rewrite a claim to a stronger source; flagged for Carter. Findings in `sources/pilgrimage-chichen-itza.md`.
  Britannica story and Sci. Rep. 2018 paper NOT OPENED.
- Checks on `12b5f2c6`: full build order; every verify-*.js pass; framework 51/51; review-checks --base origin/main --build 9/9;
  headless 390×844 load of newgrange and chichen-itza pages, no script errors (only external fetches blocked by sandbox).
- Needs: independent review by another run; GitHub green incl. Lighthouse. Class (c).

## Noted
Many chapter pages (ch02–ch20 and others) still link the barred source in their source lists — B020's register, next in the wake order.
Graph: `graphify update .` ran at start.
