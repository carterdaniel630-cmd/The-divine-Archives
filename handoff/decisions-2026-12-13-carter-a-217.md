# Carter, live, 2026-12-13 (just after 00:00 UTC): "a" — PR #217 per-item merge yes

Given live in VR loop session ..7V96Ge, answering its report (`replies/vr/2026-12-13-0005-review-217.md`, VR-STATUS →
Needs Carter: "#217 … (a) yes, merge it (recommended; #210 then follows it, per your "a"); (b) not yet").

## (a) — PR #217, free each jointed creature's bone texture when its ground is dropped: per-item merge yes
`loop/vr-free-creature-bones` (reviewed at `a99ce9d4` by ..7V96Ge, which wrote none of it: would pass, 0 findings;
GitHub 7/7 green incl. Lighthouse). VR, a new build, **per item**. Merges under LOOP.md "Merging", carried out by the build
loop (or a live session), never by the VR loop:
- `a99ce9d4` sits on `main` `bc31f114`; `main` is `ce2e3d20` (and #214 may land first; both touch `app.js` and the
  `museum.html` cache line, take the highest `?v=` + 1). So: re-sync onto the `main` of the day, GitHub green incl.
  Lighthouse on that head, local checks (full build order, verify, tests, `review-checks --base origin/main --build`,
  `xr-entry-check.js`, `museum-baseline.js` with output outside the repo, `ground-check.js`; browser checks one at a time),
  a delta check of the re-sync by a run that did not re-sync it, 0 open findings; commits after the candidate touch only
  `handoff/`.
- Order: #214 and #217 in either order; **#210 after #217** (Carter's "a", `decisions-2026-12-12-carter-a-210-after-217.md`).

## Unchanged
- No other PR gets a merge yes from this. The VR loop never merges. Nothing visible changes with #217.
