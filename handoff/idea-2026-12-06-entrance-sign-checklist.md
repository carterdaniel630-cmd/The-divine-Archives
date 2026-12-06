# Outside checklist sent to Carter, 2026-12-06 ~04:20 UTC: "Part 1: The Entrance Sign (fix before promoting)"

Carter: "correction just this" (he withdrew the longer Disney / T-Pain / Musk note he pasted just before; that note is not
recorded as direction). The checklist, in short: (1) a brand domain, getconexto.com redirecting; (2) one name, logo and bio
link on every social and store account; (3) a one-sentence pitch above the fold with buttons Explore the Map / Play the
Arcade / Get the Books; (4) a sitemap submitted to Google Search Console, every chapter, Vault item and Pantheon entry
indexed with unique titles; (5) privacy-safe analytics (Plausible, Umami or Cloudflare Web Analytics).

## Checked on `main` `2783670b`
- (1) Domain: buying and pointing a domain is money, DNS and Cloudflare: Carter only. CLAUDE.md: no domain changes without
  his explicit instruction. Nothing done.
- (2) Social and store handles: his accounts; sessions cannot change them. Nothing done.
- (3) Homepage: title "The Divine Archives", no one-line pitch above the fold; its doors are The Nine Ages · The Vault ·
  The Museum · Play · A chapter at random. No store link anywhere (only Ko-fi). The Shop page (B101) has his build yes (D13 a).
- (4) Sitemap exists (211 addresses) but: every address uses the bare domain and `.html` (the live site is www; inferred
  that each redirects); the Arcade page is missing; canonicals have the same host problem. Unfinished Stonehenge /
  Golgotha / Ararat previews are rightly left out (D14 8). 3 template pages share the title "The Divine Archives"
  (`index.html` plus the old `era.html` and `chapter.html` templates); real chapter pages have unique titles.
  Pantheon figures are sections of one page (`pantheon.html#id`), so Google indexes the page, not each figure. Search
  Console submission needs his Google account (unknown whether it is set up).
- (5) Analytics: Carter ruled 2026-12-06 (D14 1): "skip for now (the footer counter already counts visits)". No analytics
  script on the site. Cloudflare Web Analytics would be switched on in his Cloudflare account: Carter only.
