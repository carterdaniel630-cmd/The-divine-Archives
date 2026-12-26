Batch: Museum Shop, the Doorway door, delta after stacking on #274 (PR #267)
Reviewed: 2026-12-26
Auto-pass: SUSPENDED (audit 2026-12-20: rolling accuracy 80%, below 90%)
Covers: loop/shop-doorway-door@16ab2f84 (delta 09b17c4d..16ab2f84)
Summary: 0 passed, 0 fixed, 1 needs you (would pass, 0 findings).

Who reviewed: build loop run 14:14, which wrote none of #267 or #274 (built runs 02:39 and 09:41; stacked run 13:41).

What changed against #274: one file, docs/shop.html, 4 added lines (one CSS rule, one shop card).
Check by script: the added lines are exactly #267's reviewed lines (33c358e4, review-log 8f22a3f8)
with the store subdomain swapped (clipyield -> thedivinearchives). Nothing else.

Automatic checks: build in full order, no diff; review-checks --base origin/main --build 10 passed, 0 failed,
0 warnings; 19/19 verify scripts pass; framework tests 51 pass, 0 fail.
Phone check (iPhone 13 size, headless): the Doorway card shows "Books / The Doorway / Vol. I · The Vault
Sourcebook · The Pantheon / $12.99 / On Gumroad"; all 14 shop images load; 8 store links, none on the old
address; only console error is the blocked Google Fonts request (this container's network, not the page).
Preview: handoff/previews/storefront-267/doorway-phone-1414.jpg on staging/ready-line.
GitHub on 16ab2f84: guard, runtime x2, checks, links green; Lighthouse still running at 14:25 (must be green
before merge).

NEEDS CARTER (1)
  - site:shop-doorway-door: would pass, 0 findings. Carter's yes is on file (approval-merge-259-267-2026-12-25.md);
    merges right after #274, once Lighthouse is green on 16ab2f84.

Accuracy spot-checks
  - site:shop-doorway-door | Doorway price $12.99 at /l/lidsch on the new address | confirmed run 13:41 (page
    reads refused in this run; not re-opened) | supports (prior run)

Needs your decision
  - #274 first (asked run 13:41); then #267 goes with it on your existing yes. Nothing new needed for #267.
