# PR #216 — independent review and merge (2026-12-07)

**Session:** ..01HFWzTpa9wX (scheduled build loop run at 04:43 UTC, then live with Carter). Wrote none of #216
(built by ..TpAfa3).
**Candidate:** `loop/no-wikisource` `bc31f114`, fast-forwards from `main` `b5e2b62e`.
**Verdict:** PASS, 0 open findings.

## Diff
One line in `docs/museum/english.js`: v33 (Kartarpur Bir) source link moves from Wikisource
(`The_Sikh_Religion/Volume_1/Japji`) to the Internet Archive scan `archive.org/details/sikhreligionitsg01unse`,
labelled "Macauliffe, The Sikh Religion, vol. 1 (Oxford, 1909), Japji, p. 195 (scan, Internet Archive)". Quoted text
and "by" line unchanged.

## Source re-opened
- Item page: title "The Sikh religion, its gurus, sacred writings and authors", Macauliffe tr., v.1, Oxford, Clarendon
  Press, 1909 (Princeton Theological Seminary copy). Matches the label.
- Full text (`sikhreligionitsg01unse_djvu.txt`, the item's FULL TEXT link), p. 195, heading THE JAPJI (OCR "JAPJP"):
  "There is but one God whose name is true, the Creator, devoid of fear and enmity, immortal, unborn,
  self-existent ; by the favour of the Guru." Same words and order as our quote; only footnote marks and a space
  before the semicolon differ. Page fixed by sequence (followed by "196 THE SIKH RELIGION").
- Note, not a finding: the same line also appears on p. 35 in a variant ending "great, and bountiful" with
  "by the Guru's favour" only in a footnote, and on p. 218 (Asa ki War). Our quote and page match the Japji
  section, so the citation is right.
- Read via OCR text, not the page images.

## Checks on `bc31f114`
- `node tools/review-checks.js --base origin/main --build`: 9 passed, 0 failed, 0 warnings (build no diff).
- `tools/verify-*.js`: 18/18 pass. `node --test framework/test/*.test.js`: 51 pass, 0 fail.
- `english.js` imports cleanly; v33 source resolves to the new label and URL.
- GitHub: guard, checks, lighthouse, runtime ×2 — 5/5 completed success; PR mergeable state "clean".
- Not done: headless open of the museum inspector (one-line data change; module import checked instead).

## Merge
Class (c) (label / honesty-wording fix, MERGEABLE names the class), plus Carter's live "a" (2026-12-07, this
session): `decisions-2026-12-07-carter-a-file-and-merge-216.md`. Fast-forward `b5e2b62e` → `bc31f114`.
