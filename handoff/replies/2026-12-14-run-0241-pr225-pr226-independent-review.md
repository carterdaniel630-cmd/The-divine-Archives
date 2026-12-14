# Independent review — PR #225 (museum v54/v82 quotes) and PR #226 (ch33 Temple date), 2026-12-14

Reviewer: session ..01HFWzTkrJBHUto9XYumL6ui (build loop run 02:41, finished live on Carter's "a",
`decisions-2026-12-14-carter-a-review-225-226.md`). It wrote none of either PR's site changes. Both were built by
..01HFWzToNFnvHdSmLtkrv7Q1. Checked against `reviews/REVIEWER.md` §3–§4.

## site:pr225 — `loop/museum-quotes-books` `688e7cca` → FIXED (1 finding, fixed in `b16b8e4c`); 0 open
Sources re-opened (Internet Archive "Full Text" OCR, read verbatim):
- https://archive.org/stream/sculpturesinscri00brituoft/sculpturesinscri00brituoft_djvu.txt: Column I §1, first page
  of "I. The Persian Text": "I am Darius, the great king, the king of kings, the king of Persia, the king of the
  provinces, the son of Hystaspes, the grandson of Arsames, the Achaemenian." Matches the panel word for word; p. 1 fits.
- https://archive.org/stream/in.gov.ignca.16167/16167_djvu.txt: Oxford University Press, London, 1957, third edition
  (as the log says). "O nobly-bom [OCR for born] (so and so by name), the time hath now come for thee to seek the Path
  [in reality]." Matches the panel, bracket and full stop included.
- **Finding 1 (fixed):** the v82 source log said p. 90. The OCR running heads are garbled: "90 BARDO OF THE DYING"
  precedes the passage, and "PART I] THE DEATH PROCESS 9?" sits directly before it, which points to p. 91. Log now says "p. 90
  or 91" with the reason (`sources/v82-bardo-thodol.md` only; the panel itself names no page for v82).
Also checked: Carter's "a" asked for exactly these wordings and book links, with no Wikisource, and the change honours
that; the panel says "first published 1927" and the log names the 1957 copy honestly; nothing religiously sensitive
beyond the existing renditions. `/museum/*` is served `max-age=0, must-revalidate`, so the unchanged `english.js?v=2`
import does not serve stale quotes (earlier english.js fixes didn't bump it either). Headless at 390×844: both panels
render the new text and links; the only console error is Google Fonts blocked by this sandbox's network (not the site).
Local on `b16b8e4c`: review-checks `--base origin/main --build` 9/0/1 (the existing Wikipedia-share warning), verify 18/18
(on `688e7cca`; the fix is a source log only), tests 51/0.

## site:pr226 — `loop/ch33-temple-date` `d63cdc64` → PASSED, 0 findings
- https://cdn.centerforinquiry.org/wp-content/uploads/sites/29/1996/11/22165027/p39.pdf (pp. 39–42): p. 39 "In 1976 Robert
  Temple published The Sirius Mystery"; p. 42 reference "Temple, R G. 1976. The Sirius Mptery London: Sidwick and
  Jackson." (OCR garbles, as the log says); p. 40 fieldwork "from 1931 to 1952" (as the existing log says).
- Diff is 4 lines in `sources/ch33-african-traditional-religion.md`; no page text changed; the chapter's 1976 stands.
Local on `d63cdc64`: review-checks 9/0/1, verify 18/18, tests 51/0. GitHub all green.

## Merge eligibility
#225 by class (c) (honesty wording, Carter's build yes), #226 by class (b) (approved audit list item 4). Neither is a
new build, a pending-tag clear, or sensitive. Merge once GitHub is green on the final heads (incl. Lighthouse on #225).
