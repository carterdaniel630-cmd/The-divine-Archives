# Build loop run 14:10 (2026-12-28, scheduled, chained by run 13:50): weak-source fix, ch23

Written 2026-12-28 14:22 UTC (from `date -u`). Batch of one: of the four items researched (ch23, ch58, Copper Scroll V10, ch80 looked at), only ch23 was ready to build correctly.

## Done
- **PR #316** `loop/weak-source-ch23` `853ea11c`: ch23's Poetic Edda / Codex Regius line now cites Bernt Ø. Thorvaldsen, "The dating of eddic poetry", *A Handbook to Eddic Poetry* (CUP 2016) and Frands Herschend, "Codex Regius 2365, 4to" (Lund University journals), instead of New World Encyclopedia. Both opened this run (page reader); quotes in `sources/ch23-norse-paganism.md`. No claim changed. Date difference (chapter "about 1270", Thorvaldsen "around 1275", handrit.is 1260–1280) put to Carter.

## Checked (on `853ea11c`)
- Full build order: no drift beyond the expected files (chapters.js, dates.json, ch23.html, sitemap, registry).
- Every `tools/verify-*.js`: pass. `node --test framework/test/*.test.js`: 51 pass / 0 fail.
- `review-checks.js --base origin/main --build`: 10 passed, 0 failed, 2 warnings (sources-only keeps ch23 cleared; Wikipedia share 37% in ch23's log, unchanged by this PR).
- Headless 390 px: 0 script errors (only the blocked Google Fonts request), no sideways scroll, both new links on the page, the NWE link gone.
- GitHub checks: running at write time (not claimed green).

## Researched, not built
- **Copper Scroll V10** (History Hit could not be opened): replacements opened: Bruce / Gibson, *Encyclopaedia Judaica* "Copper Scroll" (via Encyclopedia.com); Høgenhaven, *Dansk Teologisk Tidsskrift* 79 (2016); Sauter, Biblical Archaeology Society. Not built because `review-checks.js` has no sources-only exception for Vault entries: the swap would need V10 back to pending. To Carter (Needs Carter 6).
- **ch58** Phoenician alphabet: no opened page supports "c. 11th century BCE" (Met: early 2nd millennium BCE invention; EBSCO: 22 consonants, ancestor of Greek; Brown's course page contradicts "no vowels", not to be cited). Needs an epigraphy source opened first.
- ch25 N1 not started: same file as open #315.

## Commit trailers
The commit carries a plain "Claude" co-author line, without a model name (CLAUDE.md: no model names in commits; the stricter rule wins). Earlier loop commits carry a model name in that line: flagged for Carter as a rule conflict.

## loop-reconcile output (from main's `tools/loop-reconcile.js`)
```
sizes: STATUS 25127 / MERGEABLE 16377 / CURRENT 2852 bytes; answered 9; merged bullets 10
#265 open head 6fdf79d8 | checks=success runtime=success verify=success guard=success lighthouse=success test=success links=success runtime=success verify=success run:Lighthouse (mobile performance)=success#1 run:Verify game sourcing=success#1 run:Review checks=success#1 run:Framework=success#1 run:Game runtime checks=success#1 run:Link guard=success#1
#268 closed merged 2026-12-26T18:46:11Z head 86d8b553
#272 closed merged 2026-12-26T18:46:11Z head 3d1cd9ef
#273 closed merged 2026-12-26T18:46:11Z head b0ee5c00
#291 closed merged 2026-12-28T11:01:53Z head 4403e3ff
#295 closed merged 2026-12-28T11:01:54Z head eb5e5d45
#302 closed merged 2026-12-28T11:01:53Z head 8b08321f
#305 closed merged 2026-12-28T11:01:53Z head bd57cbae
#307 closed merged 2026-12-28T13:49:12Z head f827d65f
#308 closed merged 2026-12-28T11:48:00Z head ce54661b
#309 closed merged 2026-12-28T11:41:47Z head a41719d2
#310 closed merged 2026-12-28T12:38:34Z head 96df8ea9
#311 closed merged 2026-12-28T13:04:33Z head 114e78b4
#312 open head 55f3770e | guard=success lighthouse=success checks=success originality=success runtime=success test=success verify=success runtime=success verify=success links=success run:Lighthouse (mobile performance)=success#1 run:Verify game sourcing=success#1 run:Review checks=success#1 run:Originality=success#1 run:Framework=success#1 run:Game runtime checks=success#1 run:Link guard=success#1
#313 closed merged 2026-12-28T14:09:03Z head 24ff3942
#314 open head ecf69dfc | lighthouse=success guard=success checks=success verify=success runtime=success runtime=success verify=success links=success run:Lighthouse (mobile performance)=success#1 run:Review checks=success#1 run:Verify game sourcing=success#1 run:Game runtime checks=success#1 run:Link guard=success#1
#315 open head cfb0461a | guard=success originality=success verify=success lighthouse=success test=success runtime=success checks=success links=success runtime=success verify=success run:Game runtime checks=success#1 run:Review checks=success#1 run:Verify game sourcing=success#1 run:Framework=success#1 run:Originality=success#1 run:Lighthouse (mobile performance)=success#1 run:Link guard=success#1
#316 open head 853ea11c | runtime=success lighthouse=in_progress checks=success originality=success guard=success test=success verify=success links=success verify=success runtime=success run:Review checks=success#1 run:Originality=success#1 run:Lighthouse (mobile performance)=in_progress#1 run:Verify game sourcing=success#1 run:Framework=success#1 run:Game runtime checks=success#1 run:Link guard=success#1
no flags
```

## Merged
Nothing.
