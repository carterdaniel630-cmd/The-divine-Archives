# Live session 2026-12-07 — No Wikisource, part 1 (PR #215)

Session ..01HFWzTpAfa3bg85F4wK9aAL, Carter "continue". `main` = `fccf4f77`.

**Built:** PR #215 `loop/no-wikisource` `b5e2b62e`: 3 of the 7 served Wikisource links swapped for other homes of the
same texts, each opened 2026-12-07: ch78 Rawlinson Herodotus → MIT Internet Classics Archive; V88 Catholic Encyclopedia
"Archdiocese of Aix" → New Advent `01237e`; museum `english.js` v78 Malleus heading → sacred-texts `mm01_01a` (exact).
Local: review-checks 9/0/1 (ch78 sources-only warn), verify 18/18, tests 51/51, headless ch78 + V88 + museum 0 errors.
Merge class (c) after an independent review (not ..TpAfa3) + GitHub green.

**Left (4), with the exact problem:**
- v33 Japji: sacred-texts `skh/tsr1/tsr121.htm` has the sentence but no semicolon after "self-existent" (our quote has one).
- v54 Behistun: archive.org `sculpturesinscri00brituoft` is the 1907 book; its text did not open (permission timed out).
- v80 Sepher Yetzirah: sacred-texts `jud/yetzirah.htm` did not open (client error).
- v82 Tibetan Book of the Dead: archive.org `in.gov.ignca.16167` (OUP, Third Edition) has "…to seek the Path [in reality]."
  — the editor's bracket is missing from our quote; edition line in the OCR needs checking.
Note for V88: the page's "no trace before the mid-eleventh century" rests on the 1910 "St. Mary Magdalen" article
(New Advent 09761a, not re-opened); the Aix article's words are narrower. Recorded in `sources/v88`.
