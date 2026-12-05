# Independent review — PR #200 barred-source leftovers (2026-12-05 ~22:15 UTC)

- **Candidate:** `loop/barred-source-pilgrimage` `12b5f2c6`, parent `main` `228ac964` (fast-forwards).
- **Reviewer:** build loop session ..01HFWzToZsnnCCyExJRn8XmU. Wrote none of it (builder ..01HFWzTkbKH6epC8P5Pv1ULS).
- **Scope:** `origin/main...12b5f2c6`, 4 files: `docs/pilgrimage/sites/newgrange/dims.js` (one code comment),
  `sources/pilgrimage-chichen-itza.md` (a re-sourcing note), and the generated registry (`framework/registry/*`).
- **Verdict: PASS, 0 open findings.** Class (c) candidate (honesty wording: a barred-source credit removed; no page text changed).

## §3 automatic checks (on `12b5f2c6`, this run)
- Full build order (stamp-dates → build-og → vault → chapters → pages → museum → framework → entity-registry → sky): no failures,
  **no diff** afterwards (committed output is current, registry included).
- Every `tools/verify-*.js`: all pass. `node --test framework/test/*.test.js`: 51 pass, 0 fail.
- `review-checks.js --base origin/main --build`: **9 passed, 0 failed, 0 warnings** (Wikipedia share of the changed log 14%, 4/29).
- GitHub on `12b5f2c6`: **9/9 completed success** — guard, checks, test, verify ×2, runtime ×2, originality, **Lighthouse**.
- Headless 390×844: `pilgrimage/newgrange.html` and `pilgrimage/chichen-itza.html` load, titles correct, 0 page errors.

## §4 checklist
1. **Accuracy.** Newgrange: the comment `D.H = 12` now credits WorldHistory.org only; that source was already cited there on
   `main` and is logged as opened with "12 m high" (`sources/pilgrimage-newgrange.md` 5). No claim or number changed — pass.
   Chichén Itzá: no page text or credit changed; the log records what the builder read and labels it (paywalled, read through a
   fetch summary; two sources NOT OPENED). The rule "a stronger source never changes the claim" was followed and the
   disagreement (800–900 vs 600–800 etc.) is put to Carter — pass.
   **Limitation, said plainly:** this unattended run could not re-open WorldHistory.org or the JAS 2018 paper (the fetch tool's
   permission request went unanswered; search returned links only). Nothing on the live site rests on the new log text, and
   the Newgrange credit is an existing, previously logged source, so this is not a finding; a later reader of the log should
   treat the JAS paraphrases as the builder's summary-level reading, as the log already says.
2. Lens balance — n/a (no prose changed). 3. Evidence tiers — n/a. 4. Contested claim flagged, not resolved — pass.
5. Tone — pass. 6. Sensitivity — nothing sensitive touched. 7. 3D — comment-only change; pages render, no errors.

## Note for the B020 register (not a finding against #200; pre-existing, unchanged by it)
- Newgrange's visible card ("figures from 76 to 85 metres are published", `site.js` line 116) and the `dims.js` line 19 comment
  ("sources give 76–85 m") still take their **85 m** upper figure only from the barred source (`sources/pilgrimage-newgrange.md`
  "Where sources differ": 76 m WorldHistory, ~80 m World Heritage Ireland, 85 m Wikipedia). Fixing it changes what the card
  says (or needs a new source for 85 m), so it is for Carter / B020, not a reviewer self-fix.
- Chichén Itzá `dims.js` lines 17, 22, 31, 32 and `site.js` `REF.cas` still name the barred source; that is the open
  "pyramid inside" question already with Carter.
