# Delta review: PR #312 closing headings, F1/F2 fix (build loop run 13:24)

Reviewer: build loop run 13:24 (wrote none of the fix; the fix is run 13:17's, the build run 12:50's).
Covers: loop/closing-headings@55f3770e, delta ee8a7378..55f3770e (fix fb5c554c, re-sync merge 01453039 of main
114e78b4, pictures 55f3770e). The re-sync brings in only #311 (ch02 drafting note), already live and reviewed.
Auto-pass: SUSPENDED (reviews/status.json, 2026-12-20).

## Findings from run 13:11
- **F1 (ch22 "Genuinely open" box in the not-supported colour): closed.** `tools/md-to-chapter.js` now picks each
  box's class from its heading words (`evidenceClass`), falling back to position. Checked independently: converted
  all 84 chapter files in `eras/` and `themes/` with main's converter and the branch's; the only difference in the
  whole output is ch22's box classes (supported, unsupported, open -> supported, open, faith); no other HTML differs.
  Phone 390 px: ch22 boxes measured green / amber / ivory (`rgb(126,158,92)`, `rgb(194,149,78)`,
  `rgb(230,218,191)`). The new `.ev.faith` rule uses existing colour variables (`--parchment`, `--ink-dim`). The
  methodology page's new paragraph (claims of faith set apart, not counted as "not supported") matches it.
- **F2 (ch28 "Genuinely open" opening with a claim the chapter calls false): closed.** The Dark Ages sentence moved
  word for word to the end of "Not supported (as history)"; the open box keeps only the Duhem sentence, heading now
  "Genuinely open: a claim worth limiting". No sentence's wording changed (diff checked). Phone 390 px: boxes green /
  red / amber.

## New findings
None.

Note (not a finding): ch28's open box now begins "But the opposite overclaim … also overreaches", which leans on the
Dark Ages sentence just above it (now the last line of the previous box). On the page the two sit next to each other,
so it reads; a later wording polish could drop the "But", which is a sentence change and so outside this fix.

Note: the heading matcher would read a heading such as "Not well supported" as "well supported". No chapter has
such a heading today (all 84 checked); worth knowing if new headings are written.

## Checklist (REVIEWER.md section 4) for the delta
1 accuracy: pass (no claim text changed). 2 lenses: pass (unchanged). 3 evidence tiers: pass (this is the fix).
4 contested claims: pass (Duhem thesis still named as debated). 5 tone: pass. 6 sensitivity: pass (no sensitive
item touched). 7 games/3D: not touched.

## Local checks on 55f3770e
Full build order: no drift. review-checks --base origin/main --build: 10 passed, 0 failed, 0 warnings. 19/19 verify
scripts. framework tests 51 pass, 0 fail. Headless phone 390: ch22, ch28 0 script errors (only the blocked web-font
request of this sandbox), no sideways scroll.

## GitHub checks on 55f3770e (at 13:27 UTC)
guard, checks, links, originality, test, verify x2, runtime x2: success. Lighthouse: in progress (not yet green).

## Verdict
0 open findings. Mergeable once Lighthouse is green, on Carter's per-item yes (a new site-wide converter change and
chapter edits: per item, not by class).
