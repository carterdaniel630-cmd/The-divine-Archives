# PR #220 LICENSE — independent review and per-item merge (2026-12-13 ~17:30 UTC)

**Session:** ..WzTmJcDe (scheduled build-loop run 16:58, then live with Carter). Wrote none of #220 (built by ..WzTkj9Ke).
**Candidate:** `loop/license-third-party` `d6a1e289` on `main` `7ecfc01a`. Diff: LICENSE +2 lines only.

## Review (REVIEWER.md §3–§4)
- Diff adds: "Third-party files keep their own licences (see the licence files beside them)."
- Checked every third-party file in the tree for a licence beside it: `art-source/fonts/` (15 OFL texts for 15 fonts),
  `tools/data/fonts/` (OFL Cinzel, Cormorant Garamond), `docs/assets/vendor/{fonts,openseadragon,three}/`,
  `docs/assets/rotunda/lib/` (MIT), `tools/data/d3-celestial/LICENSE`: all present.
- **One point:** the four statue meshes in `docs/assets/rotunda/` (shiva.glb Boris3D Studio CC BY 3.0; socrates.glb head
  SMK/Scan the World via Kvant_64ru CC BY; isis.glb face Mount Holyoke / Laura Shea / 3DWP CC BY 4.0; zeus.glb SMK CC0)
  have no licence file beside them; their credits are on `docs/rotunda/*.html` and in `docs/museum/statues.js`.
  Put to Carter: A) add "or, for the four statue scans, the credit on each statue's page"; B) merge as is.
  **Carter: "B: merge as it is"** (`decisions-2026-12-13-carter-b-220-as-is.md`). Decided, not open.

## Checks on `d6a1e289`
- GitHub: Review checks, Game runtime checks ×2 — all completed success. Lighthouse not triggered (path filter `docs/**`).
- Local (worktree at the candidate): `review-checks.js --base origin/main --build` PASSED 9/0/0; 18/18 `tools/verify-*.js`;
  `node --test framework/test/*.test.js` 51 pass, 0 fail. No page changes, so no headless check needed.

## Merge
`main` `7ecfc01a` → `d6a1e289` by fast-forward; PR #220 closed as merged; deploy (Cloudflare Pages) completed success.
Not filed to `review-log` this time (the review's point went to Carter and he ruled; this file is the record).

Note: the scheduled run's first staging push (the LOCK) was refused by the session's safety check; this live session
pushed after Carter's reply. No lock was held.
