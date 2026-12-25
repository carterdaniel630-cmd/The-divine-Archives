# Review after the fact: #248 re-clear commit `dfa16178` (Pantheon figure Baphomet)

**Reviewer:** build loop run 14:28 (wrote none of it; the commit is the live chat session's). Live on `main` `903436d3`.
**Verdict: pass, 0 findings.**

- Diff: `docs/assets/pantheon-data.js` drops `pending: true` from `baphomet` only; the figure's text is unchanged.
  `reviews/cleared.json` gains one entry (id `baphomet`, 2026-12-25), still valid JSON.
- Authority: Carter's "2a" (`handoff/decisions-2026-12-25-carter-1a-2a-3a-shop-baphomet-245.md` 2: merge yes and re-clear).
- Accuracy: the figure's "first printed in 1854" matches ch39 (`eras/09-modern/ch39-satanism-modern.md` line 56,
  sourced to Strube, *Correspondences* 4, 2016), which is what the cleared.json note says.
- Build: a fresh full build of `main` (plus #239, run 14:28) leaves no diff, so `docs/pantheon.html` carries the change;
  `pantheon.html` shows "first printed in 1854" once.
