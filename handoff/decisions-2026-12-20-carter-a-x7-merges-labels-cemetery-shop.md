# Carter's answers, 2026-12-20 ~07:30 UTC (live reply in the session of build loop run 07:12)

Carter replied to the "Needs your decision" batch at the end of build loop run 07:12. His words, verbatim:
"1.a 2.a 3.a 4.a 5.a 6.a 7.a"

The numbering is the order of that list (the same batch as STATUS → Needs Carter, 2026-12-20 ~07:45 UTC):

1. **#229 and #230** (phone touch sizes; Vault viewer controls), **"a": merge both.** Per-item merge yes for #229 and #230.
   Still bound by LOOP.md "Merging": all GitHub checks green incl. Lighthouse on the current heads (`82983a0e`, `8b26c460`,
   Lighthouse was running at 07:29), local checks, then fast-forward #229 and then #230.
2. **#233** (Pilgrimage objects show their own model), **"a": merge after #232.** Per-item merge yes for #233, once #232 is
   live and #233 is re-synced, green and its delta checked.
3. **#235** (structured data and share text on 25 pages), **"a": merge after #233.** Per-item merge yes for #235, same terms.
4. **#232** (English-panel cache keys), **"a": let the loop finish it.** Finish fix 5 (`docs/pilgrimage/engine.js` import →
   `../museum/inspect.js?v=12`, engine's own key bumped, pages rebuilt), independent re-review by a run that did not write the
   completion (including run 07:12's `app.js?v=81` bump), then merge by class (b) (`decisions-2026-12-20-carter-a-audit-fix-list.md` 5).
5. **"Pending review" labels (B127), "a": strip them site-wide and update CLAUDE.md to match.** This is Carter's ruling now,
   whatever the cited Dec 7 ruling was. Build it on its own branch and PR: remove the labels from the site, update the
   about/methodology wording, `tools/review-checks.js` pending-banner checks and CLAUDE.md "Publishing Policy" so they agree.
   The answer to this question is his yes to clear the tags; the PR is still reviewed independently and green before it merges,
   and is listed per item in MERGEABLE (not by class).
6. **Cemetery flagship (B128), "a": start Phase 1 next.** Build yes for Phase 1 only (`package-2026-12-15-cemetery-flagship.md`
   with its 12-15 amendment and correction). Stop for Carter at the end of the phase (CLAUDE.md "Multi-phase plans"); merge per item.
7. **Shop links (B129), "a": build, with the corrected Sourcebook link** (`l/dfdvio`, `fix-2026-12-16-vault-sourcebook-gumroad-slug.md`).
   Build yes; it touches no accounts or payments (links out only). Merge per item.

**Not answered:** item 8, previous/next chapter doors and the homepage podcast door (B130). It stays in Needs Carter.
