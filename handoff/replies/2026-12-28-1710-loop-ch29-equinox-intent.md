# Build loop run 17:04 (2026-12-28, scheduled): ch29 equinox intent fix built (#319)

**Times from `date -u`:** lock 17:04, PR opened 17:08, write-back 17:10 UTC.

## Checks at start
- No `handoff/HALT`; no lock (run 16:54 released it at 17:02). `CLAIM-merge-315.md` (14:29, live session) still under 3 hours: #315's branch, `main` and #315's lines left alone.
- No Carter ruling or MetaMuse note committed since STATUS (17:02).
- Open loop PRs: #312, #314, #315, #316, #317, #318, all reviewed, so a build batch, not a review batch.
- ch02's drafting note (0mz a) is already off `main` (`b571775d`): nothing to do.
- `tools/loop-reconcile.js` is not on this branch: reconcile not run.
- graphify CLI present; `graphify update .` run.

## Batch: one item
The ch08/ch29/ch42 honesty fixes all touch `docs/assets/data.js` and `content/chapters.js`, so only one fits a batch (Bulk mode: no shared files).

**#319, ch29 equinox intent** (`loop/ch29-equinox-intent` `4532971f`). Line 47 said the Castillo "is built so that, on the equinoxes" the serpent appears. Now: the effect is described the same way; "Whether the builders designed that effect is contested", with both views. Pages opened this run (quotes in `sources/ch29-maya.md`):
- Šprajc and Sánchez Nava, *Arqueología Mexicana* (issue 149 from the file name only), full text: "es prudente dudar de la deliberación del juego de luz y sombra en Chichén Itzá"; 15 days of photos, 15–29 March 2017; "pueden observarse durante varias semanas".
- Milligan, HeritageDaily, 30 April 2026, reporting Casares Contreras et al. (*Arqueología Mexicana*, INAH): "a broader, carefully structured sequence tied to the sun's yearly path"; "the Maya may have paid attention to a sequence of visual cues". The study itself was not opened: flagged for the reviewer.
- Slayman, *Archaeology* 49:4 (1996): "scholars have wondered whether the Castillo's architects actually had Kukulcán's annual appearance in mind".
- Šprajc and Sánchez Nava 2013 (*Anthropological Notebooks*): only half read verbatim; abstract quoted, not relied on for the Chichén point. Exploratorium page opened, not cited (no author or date).
Self-check before commit: a first draft said "deliberate, year-long sequence", stronger than the report's words; changed to the report's own wording.
ch29 set to `pending: true` (internal; nothing shows on the site) for Carter to re-clear.

Verified on `4532971f`'s tree: full build order, no drift; `review-checks.js --base origin/main --build` 10 passed, 0 failed, 1 warning (ch29's log is 36% Wikipedia from older entries); verify 19/19; framework tests 51/0; headless 390 px: 0 script errors (only the sandbox blocking Google Fonts), no sideways scroll, no public label. frontend-design skill not installed (no visual design change).

## Merged
Nothing.

## Next
Review #319 (a run that wrote none of it); then ch08 omphalos, then ch42 backfill; merges on Carter's yes. Chaining.
