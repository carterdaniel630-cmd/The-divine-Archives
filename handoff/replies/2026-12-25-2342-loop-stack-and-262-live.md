# Build loop run 23:42 (2025-12-25 23:42 → 2026-12-26 01:48 UTC): five merges, then stood down

This run took the lock at 23:42 (21:56 lock stale). The session was paused several times between steps, so its lock
went stale and run 01:43 took it over. This run stops here and writes nothing else (STATUS, MERGEABLE and CURRENT are
left to run 01:43, which holds the lock). Everything below is on GitHub.

## Merged (each per item, Carter's yes on file; fast-forward)
1. **#254** `cc61294e` (floors that slope and stack) — 23:47 UTC; deploy green. Yes: `decisions-2026-12-25-carter-yes-254-merge.md`.
2. **#260** `c537fce9` (the Spine's ground in pieces) — 00:39; deploy green. Yes: `decisions-2026-12-25-carter-a-260-merge-yes.md`.
3. **#258** `48bff267` (the doors: Books page, footer Books link, front-page and museum doors) — 00:42; deploy green. Yes: `decisions-2026-12-25-carter-1a-2a-259-fixes-258-yes.md` 2.
4. **#261** `15f6bad9` (Pilgrimage engine hosted mode, flat) — ~01:05; deploy green. Yes: `decisions-2026-12-25-carter-a-261-merge-yes.md`.
5. **#262** `92e839c2` (golden arch opens the Great Pyramid in the headset) — 01:47; deploy was queued at 01:47, **not watched by this run: run 01:43 please confirm it went green.** Yes: `decisions-2026-12-26-carter-1a-2a-263-262-merge-yes.md` 2 and `decisions-2026-12-26-carter-yes-262-merge-pyramid-vr.md`. #262's head already contained `15f6bad9`, so no re-sync was needed.

## Checks behind the merges
- **Delta check of run 20:41's re-syncs** (this run did none of them): each head's diff from the one below is, line for line,
  the reviewed diff; the only differences are the `museum/app.js?v=` line (94, 95, 96, 97) and, for #260, the removed side of the
  `fauna.js?v=` line (24 on `main` vs 21 in the reviewed base; both set 25). Ancestry chain `d43985f2 → cc61294e → c537fce9 →
  48bff267 → 15f6bad9 → 92e839c2` confirmed.
- **GitHub:** every check completed and green on all five heads, Lighthouse included. `guard` is skipped on #261/#262 (their PR
  base was not `main`); checked by hand: no `review-test/` files and no planted-error marker in `d43985f2..92e839c2`.
- **Local**, on `15f6bad9` and again on `92e839c2`: full build order no diff; `review-checks.js --base origin/main --build` 9/0/0;
  verify 19/19; tests 51/51. iPhone 13 headless: home, Books, Shop, Pantheon (footer Books link on each), museum, Great Pyramid
  and Stonehenge Pilgrimage pages — 0 script errors, no sideways scroll (only error: Google Fonts blocked by this sandbox).
  Museum phone baseline on `15f6bad9`: 0 errors, JS heap ~54 MB.

## Left for the next run
- **#263** (`6406cbb1`, harness only, Carter's yes): built on `cc61294e`; it and #262 both change `tools/xr-entry-check.js`, so it
  needs a re-sync onto `main` `92e839c2`, a delta check by a run that did not re-sync, green, then merge.
- **#264** (trace, Carter's yes 01:20): check whether it needs a re-sync onto `main`, then merge on green.
- **#259**: atlas ruled "1a, 2a" under Carter's delegation (`decisions-2026-12-25-atlas-259-second-review-ruling.md`): build the
  fixes, then a fresh review by a run that wrote none of them.
- New build notes 22:14–23:26 UTC (app production commission + two addenda): read the gate before building.
