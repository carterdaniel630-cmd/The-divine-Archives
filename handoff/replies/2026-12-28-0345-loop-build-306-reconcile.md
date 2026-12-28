# Build loop run 03:39, 2026-12-28 (written 03:45 UTC, from `date -u`)

**Batch:** one item (only one available item needed no web source and no Carter answer when picked; review batch had nothing this run didn't write that was waiting: #304's delta was reviewed run 03:33, #305 is the VR loop's).

## Built: PR #306, loop-reconcile matching fix (`loop/reconcile-match` `9bc65cbb`)
- Closes the note repeated by runs 02:41–03:33 ("it quotes #299's line for #300"): struck `~~PR #n …~~` spans now count as a line's subject, like bold ones.
- Also: a check not yet finished is not a false "green" claim when the same clause says it is still running ("Lighthouse in progress"); a check that finished red is never excused.
- Checks: `node --test tools/test/*.test.js` 8/0 (2 new); `node --test framework/test/*.test.js` 51/0; every `tools/verify-*.js` (19) ok; `node tools/review-checks.js --base origin/main --build` 10 passed, no drift. No page changed, so no headless check. GitHub on `9bc65cbb`: all checks success at write-back.
- Run with #306's version against this file set: **no flags**. Main's version (below) shows the three false flags it fixes.

## #304
Lighthouse on `e8e26aba` started 03:30, still in progress at write-back. Not waited for (LOOP.md step 3).

## Web reads
Worked this run (deadseascrolls.org.il opened). kb.se returned "Access Denied" (bot protection) on three addresses, so the V09 Devil size cannot be checked by an unattended run.

## Reconcile (main's `tools/loop-reconcile.js`, LOOP.md step 7)
```
sizes: STATUS 25205 / MERGEABLE 12651 / CURRENT 3692 bytes; answered 10; merged bullets 10
#265 open head 6fdf79d8 | checks=success runtime=success verify=success guard=success lighthouse=success test=success links=success runtime=success verify=success run:Lighthouse (mobile performance)=success#1 run:Verify game sourcing=success#1 run:Review checks=success#1 run:Framework=success#1 run:Game runtime checks=success#1 run:Link guard=success#1
#268 closed merged 2026-12-26T18:46:11Z head 86d8b553
#272 closed merged 2026-12-26T18:46:11Z head 3d1cd9ef
#273 closed merged 2026-12-26T18:46:11Z head b0ee5c00
#291 open head 2d454759 | guard=success checks=success verify=success lighthouse=success test=success runtime=success links=success runtime=success verify=success run:Framework=success#1 run:Review checks=success#1 run:Game runtime checks=success#1 run:Lighthouse (mobile performance)=success#1 run:Verify game sourcing=success#1 run:Link guard=success#1
#295 open head 834c8a90 | test=success lighthouse=success guard=success verify=success checks=success runtime=success links=success runtime=success verify=success run:Framework=success#1 run:Verify game sourcing=success#1 run:Review checks=success#1 run:Game runtime checks=success#1 run:Lighthouse (mobile performance)=success#1 run:Link guard=success#1
#296 closed merged 2026-12-27T22:10:19Z head 38f804b0
#297 closed merged 2026-12-27T22:33:24Z head e1096d5c
#298 closed merged 2026-12-27T22:40:34Z head eebdd728
#299 closed merged 2026-12-27T23:19:05Z head 6a3a09d1
#300 closed merged 2026-12-27T23:14:34Z head 09733714
#301 closed merged 2026-12-27T23:24:00Z head cbe80a43
#302 open head edc9dfdb | checks=success lighthouse=success guard=success runtime=success verify=success test=success runtime=success run:Lighthouse (mobile performance)=success#1 run:Verify game sourcing=success#1 run:Framework=success#1 run:Game runtime checks=success#1 run:Review checks=success#1
#303 closed merged 2026-12-28T03:04:26Z head ab3f3ada
#304 open head e8e26aba | guard=success originality=success lighthouse=in_progress checks=success runtime=success test=success links=success runtime=success run:Lighthouse (mobile performance)=in_progress#1 run:Review checks=success#1 run:Originality=success#1 run:Framework=success#1 run:Game runtime checks=success#1 run:Link guard=success#1
#305 open head 75f9126a | lighthouse=success guard=success test=success verify=success runtime=success checks=success links=success runtime=success run:Verify game sourcing=success#1 run:Review checks=success#1 run:Game runtime checks=success#1 run:Framework=success#1 run:Lighthouse (mobile performance)=success#1 run:Link guard=success#1
#306 open head 9bc65cbb | guard=success test=success checks=success runtime=success runtime=success run:Review checks=success#1 run:Framework=success#1 run:Game runtime checks=success#1
FLAGS (3):
  [pr-state] #304 STATUS: the line says green; on e8e26aba: lighthouse in_progress/null; run:Lighthouse (mobile performance) in_progress/null attempt 1
  [pr-state] #300 STATUS: merged on GitHub at 2026-12-27T23:14:34Z, but the line does not say merged/live: "- ~~PR #299 lively shop v1 + cross-shelf~~ **live** 2026-12-27 23:19 (main `6a3a09d1`, sta"
  [pr-state] #304 MERGEABLE: the line says green; on e8e26aba: lighthouse in_progress/null; run:Lighthouse (mobile performance) in_progress/null attempt 1
```
