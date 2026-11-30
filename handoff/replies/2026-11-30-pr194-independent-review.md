# Independent review — PR #194 (Arcade plain-stone plinths, B013, games call 4)

- **Candidate:** `claude/archive-chess-build-loop-y410o9` @ `4162a8b7`, base `main` `b923d65a` (fast-forward; `main` is its parent).
- **Reviewer:** build-loop run session_01HFWzTk6STk6uL1yvFmhmHC, 2026-11-30 ~00:05 UTC. Wrote none of the candidate
  (built by session ..01HFWzTnsST7MtHqjQAn9E2x).
- **Scope:** `origin/main...4162a8b7`, 7 files: `docs/pilgrimage/arcade.html`, `docs/pilgrimage/sites/arcade/hall.js`,
  `docs/pilgrimage/sites/arcade/site.js`, two `handoff/` notes, two preview pictures.
- **Verdict: PASS, 0 findings.**

## §3 automatic checks (run here, on the candidate)
- Full build order (stamp-dates, og, vault, chapters, pages, museum, framework, entity registry, sky): no diff, no new files.
- `tools/verify-*.js`: 18/18 pass (incl. `verify-games-catalog.js`, which reads the arcade's `GAMES` list and `arcade.html`).
- `node --test framework/test/*.test.js`: 51 pass, 0 fail.
- `review-checks.js --base origin/main --build`: 9 passed, 0 failed, 0 warnings.
- GitHub on `4162a8b7`: 9/9 completed and green — lighthouse, guard, checks, runtime ×2, verify ×2, test, links.

## §4 checklist
1. Accuracy: no factual claims added. Text removed (per-cabinet "setting" notes); new wording ("every cabinet on the
   same plain stone, since no game belongs to a room") matches the code. **Pass.**
2–5. Lens, tiers, contested claims, tone: no chapter or prose content touched. **Pass (n/a).**
6. Sensitivity: nothing added; no sacred object, restricted site or held-back sign involved. The ch40 cabinet
   stays on plain stone, as it already was for sensitivity reasons; the note that explained it is gone because
   every cabinet is now plain. **Pass.**
7. Games and 3D: code read — the plinth is one kerb-stone box (5 cm) per cabinet, `cabY` still set so props and
   cabinets sit on it; the removed `SETTINGS`/`setting`/`note` have no other readers (graph query + search);
   `fTri` is still used by the era wedges; site version 3 → 4 busts the hall.js cache. Headless 390×844 here:
   page loads, intro and hall render, walking between cabinets works, plain plinths visible; only console error
   is Google Fonts blocked by this sandbox's proxy (environment, not the page). The builder's before/after
   pictures (`handoff/previews/arcade-plain-plinths/`) match.

## Merge conditions (LOOP.md "Merging")
0. Listed in MERGEABLE; Carter's per-item yes recorded (3a, `decisions-2026-11-30-carter-answers-pr194-and-standing-rule.md`). ✔
1. This independent review, 0 open findings. ✔
2. GitHub 9/9 green incl. Lighthouse on the candidate. ✔
3. Local checks pass (above). ✔
4. Nothing in the site diff needs a separate approval beyond the per-item yes (Carter's own ruling, call 4). ✔
5. No commits after the candidate. ✔

Note: the frontend-design skill is not installed in this session either.
