# Build loop — independent review of PR #213 (fish stay in the water), 2026-12-07 ~01:45 UTC

Session ..01HFWzTozD2U (scheduled build loop run). Wrote none of #213 (author: VR loop session ..cfd6aa3a).
Lock taken 00:37Z, released with this commit.

## The answer
The fix works and the code is sound: fish now stay whole under the water and never get stranded on a bank, in every
room that has fish. **One finding, about what Carter is told, not about the code:** the PR's note says "other waters
keep their sizes", but they don't all. Koi in four pond rooms and one brook room, and the trout in two brook rooms,
also get smaller (table below). I have corrected the MERGEABLE entry so Carter's yes is on the real change. With that
correction there are **0 open findings**. It still needs Carter's per-item yes (VR) and a re-sync onto `main`
`fccf4f77`.

## What I reviewed
`origin/main...6ca3b349` (4 files): `docs/museum/fauna.js` `fishSchool`, the checks-only hook `__MU.fish` in `app.js`,
cache bumps (`app.js?v=68`, `fauna.js?v=10`), new `tools/fish-check.js`.

Code reading (REVIEWER.md §4 item 7, games and 3D):
- **Strandings are now impossible by construction.** A fish's position changes only when the next point passes `ok()`
  (deep enough over a circle of half the largest fish's length), at start, while swimming, while shying away and during
  a leap. So a leap always lands where the fish already was in water. The take-off check (`clear`) samples the whole
  leap path too, so leaps that would be cut short are mostly not started.
- **Depth fit.** The school's size is settled from the geometry's own height (fins, tail) plus the swim pitch, against
  the 24th-deepest sampled point; a school is dropped only if under 6 cm would fit. Swimming height is clamped every
  frame between "1.5 cm under the surface" and "1.5 cm over the bed".
- **Only `fauna.js` is imported by `app.js`** (the only importer), and the new `__MU.fish` hook is used only by the tool.
- Note, no change needed: the pitch allowance assumes the fish reaches half its length behind its centre; the forked
  tail actually reaches about 0.68 of its length. At the 0.08 rad swim pitch that is at most about 7 mm on the largest
  koi, inside the 1.5 cm clearance (measured worst: 1.5 cm under the surface).

## Checks I ran myself (on `6ca3b349`)
- Full build order (stamp-dates → build-sky): **no diff**.
- Every `tools/verify-*.js`: **18/18 pass**. Framework tests **51/51**. `review-checks.js --base origin/main --build`:
  **9 passed, 0 failed, 0 warnings**.
- `tools/fish-check.js docs 90`: all 12 areas pass (11 with fish, ch54 none as expected), 0 script errors. Two areas
  (cor:02, ch16) first crashed headless Chromium (cor:02 because I ran a second browser alongside it; ch16 on its own,
  as the author also saw once); both re-run alone and passed.
- **Every room with fish, main vs branch (my own scratch count, not in the PR):** all 32 areas that list fish in
  `world.js` `ENV`. Every one that has a school on `main` still has one on the branch; ch54 and ch71 (zen pool) have
  none on either, as the PR says. 0 script errors.
- GitHub on `6ca3b349`: **7/7 green incl. Lighthouse** (runtime ×2, lighthouse, guard, test, checks, links).

## The finding: sizes change in more rooms than the note says (fish length in cm, main → #213)
| Where | Fish | main | #213 |
|---|---|---|---|
| Nine Age corridors (brook) | trout | 24–36 | 13–18 |
| ch11, ch12 (brook rooms) | trout | 25–35 | 16–20 |
| **ch25 (brook room)** | **koi** | **39–50** | **16–19** |
| **ch09, ch20, ch24, ch52 (pond rooms)** | **koi** | **34–50** | **27–33** |
| hall pool, ch34 pool | koi | 36–50 | 36–43 |
| ch05, ch16, ch30 | tilapia | 21–30 | 20–25 |
| ch02, ch03, ch04, ch08, ch43, ch56, ch58, ch63, Spine | others | — | about the same |

Why: each school is now sized to fit its water, and those ponds and the brook are shallow. ch25's koi at 16–19 cm will
look more like goldfish. If Carter wants the bigger fish back, the pond and brook beds can be dug deeper (a look change,
VR loop).

## Not done
- Re-sync onto `main` `fccf4f77` (main moved by #206; no shared files, so a merge-only re-sync with fresh checks).
- Carter's per-item yes (VR).
