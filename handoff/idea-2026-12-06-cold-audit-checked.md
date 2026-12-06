# Outside "cold audit" shared by Carter, 2026-12-06 ~05:20 UTC: checked against `main` `2783670b`

Scores given: first impression 4.5, technical 6.5, content and rigour 8, money 2.5. Its claims, checked:

## Wrong or out of date
- "No structured data on chapter pages": **wrong**. Chapters carry JSON-LD (Article, BreadcrumbList, Organization/WebSite);
  Vault pages too.
- "Service worker present": **wrong**. There is none.
- "Heavy client-side JS": **not borne out**. `archive.js` 1 KB, `ambient.js` 20 KB; every PR passes Lighthouse in the phone budget.
- "No email capture": a sign-up form is on the home page; while no subscriber store is bound it tells visitors "The list
  isn't open just yet" (`functions/api/subscribe.js`). The email list is parked by Carter (D14 3).

## Right, and already in motion
- www vs non-www addresses mixed: **PR #207** (search fix) sets every address to www.
- Two different menus; no one-line pitch: Carter's front-door yes (entrance-sign 2a): pitch, three buttons, one menu.
- No store links: Shop page (B101, D13 a) + "Get the books" button.
- "Pending review" banners on 20 chapters: D2 (clear the pending tags) is approved and queued.

## Right, and new
- The podcast (Spotify / RSS.com) is not linked anywhere on the site (0 links found).
- Addresses end in `.html`. The live site already serves `/vault` and `/vault.html` alike; moving canonicals and links to
  the short form is optional polish.
- Domain/brand mismatch (getconexto.com vs "The Divine Archives"): Carter's call; his 2026-12-06 answer on accounts and
  domain was "not now".
