# Build loop run 21:20 (2026-12-27, scheduled): sky outline fix, census folded, ch43 figure to Carter

**Batch:** 3 items, chosen by value (`decisions-2026-10-17-priority-by-value.md`): all three touch the live site's wording or look (value 1).
No review batch was due: #296 and #297 are reviewed; the VR PRs (#291, #295, #265) are the VR loop's.

## 1. Rotunda sky: dotted constellation outline no longer drawn: PR #298 (built, needs review)
- Note: `handoff/fix-2026-12-09-rotunda-sky-boundary-lines.md` (Carter's own walk, 2026-12-08; MetaMuse census 12-27 item 1).
- Branch `loop/sky-no-boundary` `ef65ca4f`, one file: `docs/museum/sky.js`. The dashed boundary drawing is removed; the
  boundary data stays and still drives tap-to-find. The card's "Outlined in gold: the constellation's official IAU boundary"
  now says the gold lines are the stick figure and the boundary is not drawn. The headset sky uses the same file.
- No cache-number bump: `/museum/*` is `max-age=0, must-revalidate` (`docs/_headers`); this keeps `app.js` and
  `museum.html` untouched, which the open VR PRs #291, #295, #265 all change.
- Checked on the head: full build order (no generated change); every verify script; tests 51/0; review-checks --build 10/0;
  headless phone check of `museum.html` (card for Perseus opens with the new line; no script errors besides the blocked
  Google Fonts request). Before/after: `handoff/previews/sky-no-boundary/sky-before-after.png` (left live, right fix;
  pointer on Camelopardalis) and `after-card-phone.png`; the script is `check.js` beside them.
- The frontend-design skill is not installed in this session (CLAUDE.md asks it be said).
- Performance: not re-measured; the change only removes a line object drawn on highlight.

## 2. MetaMuse census 12-27: its open items folded into STATUS → Next (LOOP.md step 4)
The census (`handoff/metamuse-census-2026-12-27.md`) listed 11 open items; STATUS had not yet given each a line. Now it does
(STATUS Next 0me). Two census checks closed this run:
- **"Eighty-nine objects in the Vault" on the home page is right.** `main` has 90 Vault entries: 89 published, 1 withdrawn
  (V68, the Tjurunga, restricted). The count is built from the published entries (`tools/build-pages.js`
  `homeCountsFragment`) and review-checks --build confirms the page matches. No fix.
- **PR #265** is still open (VR loop's; closing it is Carter's call). Unchanged.

## 3. ch43 "the impossible 80,400": a stronger source disagrees → Carter (no rewrite)
STATUS Next 0md (4) asked for an opened scholarly source for ch43's "80,400 … physically impossible … conquest propaganda"
(lines 25, 39, 59; its only citation, a blog page, is offline and unlinked in #296).
- **Opened:** Michel Graulich (Université Libre de Bruxelles), "L'inauguration du temple principal de Mexico en 1487",
  *Revista Española de Antropología Americana* 21, pp. 121–143 (year printed "199l" in the scan: 1991, to be confirmed).
  https://revistas.ucm.es/index.php/REAA/article/download/REAA9191110121A/24510/25671 (read 2026-12-27; the verbatim text
  covered about 80% of the PDF; quotes below are from that part).
  - The 80,400 is Durán's figure ("avancé par Durán"), which Graulich says agrees with Motolinia, the Anales de Cuauhtitlan,
    the Anales de Tula and Ixtlilxochitl; other sources give 20,000 (Codex Telleriano-Remensis), 56,600 or 80,600
    (Chimalpahin), 72,344 or 60,000 (Torquemada), 64,060 (Clavijero).
  - He rejects both "impossible" and "propaganda": "20.000 est un minimun et 80.400 est possible"; "Ces nombres élevés ne
    sont pas á mettre en doute en raison de contradictions internes ou d'une impossibilité matérielle quelconque"; he calls
    Haberland's "démesurément exagérés" "absolument indéfendable" and Davies's "manifestement impossible" argument invalid,
    while granting the four-day, one-per-minute arithmetic is the "plus sérieuse" objection.
- Also opened: Dave Roos, "Did the Ancient Aztecs Really Perform Human Sacrifice?", HISTORY (2018, updated 2025): "the
  Spanish undoubtedly inflated their figures"; it does not call 80,400 impossible. Not a scholarly source.
- Not opened: NBC News https://www.nbcnews.com/id/wbna6853177 (refused by the fetch tool, robots).
- **So:** the scholarship is split (Davies, Haberland: inflated or impossible; Graulich: possible, 20,000 a minimum), and the
  chapter states one side as fact three times. CLAUDE.md: contested claims are flagged, not resolved; when a stronger source
  disagrees, flag it for Carter, never rewrite. Put to Carter (STATUS → Needs Carter). Nothing built.
- Proposed wording if he says (a), for line 25 (lines 39 and 59 to match): "Durán gives **80,400** killed in four days at
  the temple's rededication in 1487; other sources give from 20,000 upward. Scholars disagree: some call the figure
  impossible and an inflation that served the conquest, while Michel Graulich argued 20,000 is a minimum and 80,400
  possible." The skeptical side would need its own opened source (Davies or Haberland) before it is cited directly; until
  then it is cited through Graulich's account of it.

## Merged
Nothing.
