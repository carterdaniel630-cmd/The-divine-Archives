# Build loop run 20:41 (scheduled), 2026-12-27: the 12 dead links unlinked (Carter's 2a)

**Item:** STATUS Next 0lz+/0mb (1), `handoff/decisions-2026-12-27-carter-2a-12-dead-links-unlink-note.md`. One item, two PRs
(the sacred-object page apart, as Carter asked). Lock taken 20:43; the VR loop's VR-LOCK (review of #291 delta, #295) left alone.

## Re-checked first
The weekly link check from GitHub, dispatched on `loop/dead-links-unlink` at `main` `c595eae9` (run 52168686265): 14 broken =
the 12 of Carter's list, all still dead (404 or host gone), plus the 2 ch02 Giza Project links (not part of this; Monday).
None came back, so all 12 are unlinked.

## Built
| PR | Branch @ head | What |
|---|---|---|
| **#296** | `loop/dead-links-unlink` `38f804b0` | ch43, ch46, ch68, V03, V30, V31, V49, V59, V62 (Khipu Database), V66: link removed, citation kept, "page no longer online (checked 27 Dec 2026)" |
| **#297** | `loop/dead-links-unlink-v76` `13e535a3` | V76 Báb's Star Tablet (sacred object): the bicentenary article and BL *Discovering Sacred Texts* unlinked the same way; the bicentenary article was also one of the page's two further-viewing links (`vault-data.js` `study.external`), that entry removed (the World News Service link stays) |

Each source log keeps the old address and says what was done. No sentence or claim changed. Also in #296: ch43's body picks up
the converter's `id="evidence"` on its evidence box (54 other chapters already have it; nothing visible); disclosed in the PR.

## Checks (each head on its own)
Full build order; every `tools/verify-*.js`; `node --test framework/test/*.test.js` 51 pass; `review-checks.js --base origin/main --build`
10 passed, 0 failed (sources-only: every page stays cleared; Wikipedia-share warning as before, nothing from Wikipedia added); changed
pages opened headless at 390 px one at a time: the note shows (once per link), 0 script errors, no sideways scroll; no dead address
left in `docs/`. GitHub: every PR check green on both heads, Lighthouse included. A second link check on #296's head (run 52169912638)
finds 4 broken, none of #296's: V76's two (fixed by #297) and the two Giza links; said once on #296.

## Not done
No review yet (a run that wrote none of #296/#297 must review them; file on `review-log`). Nothing merged. Merges are per item on
Carter's yes, #297 knowingly as a sacred object. No CLAUDE.md change: this checkout's CLAUDE.md copy on `staging/ready-line` still
describes the old visible "pending review" tag, which Carter's 2026-12-20 ruling (item 5) replaced; `main` has the newer text (noted, no action).
