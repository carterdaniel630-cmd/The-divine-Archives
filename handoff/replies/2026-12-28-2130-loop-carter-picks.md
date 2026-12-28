# Build loop run 20:07, live with Carter — #319 live, #320 built (2026-12-28 21:30 UTC, from `date -u`)

Carter answered the batch live: "11a 9b 8b 5c 6b 4a" (`handoff/decisions-2026-12-28-carter-11a-9b-8b-5c-6b-4a.md`), then "Re-clear them" and "1928, as I said".

- **#319 live** 2026-12-28 21:21:04 UTC: main fast-forwarded `9f5850dd` → `1aea0702`. Conditions (LOOP.md "Merging"): listed in MERGEABLE; Carter's per-item yes (11a); independent delta review by this run, which wrote none of it, 0 open findings; all 10 GitHub checks green incl. Lighthouse; local checks green on `1aea0702`; nothing after the candidate. Deploy to Cloudflare Pages on `1aea0702`: success.
- **#320 built** (`loop/carter-picks-ch58-ch80-ch23` `512822a3`): ch58 Ugarit "found 1928, excavated from 1929" (Met "Ugarit" essay now cited); ch80 Abbas "remembered as killed trying to …" (two places); ch23 Codex Regius "between about 1260 and 1280" (handrit.is record re-opened this run: "GKS 2365 4to | Eddukvæði | Iceland | 1260-1280"); Carter's re-clears of ch29, ch58, ch80, ch23 in `reviews/cleared.json`; ch29 `pending: false`. One PR because all four re-clears append to `cleared.json`. Local: build no drift; review-checks --build 10/0/1 warn (ch23 log 35% Wikipedia, older entries); verify 19/19; 51/0; phone 390 ch58, ch80, ch23, ch29: 0 script errors, no sideways scroll. GitHub at 21:30: 9 of 10 passed, Lighthouse running. Needs an independent review.
- **6b:** `review-checks.js` on main already keeps a sources-only Vault change cleared (flagged as a warning); only the Copper Scroll swap itself is left, queued.
- **Atlas's note** `handoff/atlas-decisions-2026-12-28-pm.md` (arrived 21:12): #314 chapters as built (agrees with 4a, stands); ch58 "keep 1929" put to Carter, who confirmed 1928 (his 9b).
- **Fixed in passing:** #320's first commit carried a model name in its co-author line; amended before push.
- Reconcile (main's `tools/loop-reconcile.js`): sizes STATUS 19 KB, MERGEABLE 18 KB, CURRENT 2 KB; after rewording #320's lines (they said "green" while Lighthouse ran), no flags.
- Next: review #320 (another run), Copper Scroll swap. Chained.
