Batch: delta review of #307 (Vault V02 Dead Sea Scrolls jar viewer), F1 wording fix; build loop run 12:50
Reviewed: 2026-12-28
Auto-pass: SUSPENDED (no baseline test batch yet)
Covers: loop/relic-dead-sea-scrolls@1beb26d7
Summary: 0 passed, 0 fixed, 1 needs Carter (would pass: 0 open findings; NEEDS CARTER by the sensitivity rule and auto-pass suspended).

This run wrote none of #307 (built run 11:09, fix run 12:20; this is a fresh session).

Delta reviewed: 306d4f4c..1beb26d7. Own commits a085c57a (wording) and 1beb26d7 (Vault page rebuild); 62488af2 is the re-sync merge of main 96df8ea9 (no conflict). The PR's diff against main (origin/main...1beb26d7) touches only V02 files, its viewer, the wings/registry/sitemap build output, the PASS1 note, previews and the V02 source log, as before.

Automatic checks (on 1beb26d7, local): full build order no drift; review-checks --base origin/main --build 10 passed, 0 failed, 0 warnings (V02 log Wikipedia 15%); verify 19/19; framework tests 51/0. Headless phone 390: viewer 0 script errors, renders the jar, no sideways scroll; Vault page 0 errors bar two web-font requests the session's network refuses (not the page's fault). GitHub: all checks green on 1beb26d7 except Lighthouse, still running at 12:52.

F1 (run 11:54: the jar's shape and colour do not match the Cave 1 jars; the line "in the manner of the tall clay jars" claimed a likeness the picture does not show): CLOSED by the review's own fallback ("drop 'in the manner of' for a plainer line"). Checked by search of the head: "of the kind found in" and "in the manner of the tall clay jars" no longer appear on the viewer or the Vault page. The title line, meta description, plaque, Vault link and model card now say the jar "stands in for" the Cave 1 jars and that its shape and colour are the modeller's; the model card adds that they were not checked against photographs and should not be read as a picture of the real jars. The code comment no longer calls the profile "documented". No claim about the scrolls changed; the plaque's history sentence is unchanged and matches V02.
Note (not a finding): the reshape against published photographs is still open; the page is now honest that the model is not a likeness. Carter can choose to wait for it.

PASSED (0)
FIXED (0)
NEEDS CARTER (1)
  - site:pr307 | loop/relic-dead-sea-scrolls@1beb26d7 | would pass, 0 open findings | sensitivity by rule (scripture of living traditions; Hebrew-like marks that are not text, stated on the page) and a new viewer is always per item.

Accuracy spot-checks
  - pr307 | wording no longer claims a likeness | docs/vault/dead-sea-scrolls-viewer.html, docs/vault/dead-sea-scrolls.html, docs/assets/vault-data.js at 1beb26d7 | supports
  - pr307 | plaque history sentence | vault/v02-dead-sea-scrolls.md (unchanged since the 11:54 review, which matched it line by line) | supports
  - No web page opened this run (unattended; page reads need an approval).

Needs your decision
  - #307, the Dead Sea Scrolls jar to turn (Vault V02): put it live as it is, saying the jar is the modeller's, not a likeness? Or hold it for a reshape against real photographs?
