# FIX NOTE — Vault Sourcebook Gumroad slug: dead door l/rjfnl → live door l/dfdvio (2026-12-16)

**Status: PREPARED, NOT PUSHED.** Filed in the staging lane format as the third
note in the Friday Dec 18 push run, alongside
`correction-2026-12-15-cemetery-figure-standard.md` and
`note-2026-12-14-shop-links-amendment.md` (the discovery-doors note was
already pushed 2026-12-15). Pushes only through the
standing approval flow (handoff files on `staging/ready-line` only, each write
on its own approval card; never main, never merge).
Class: fix note executing an existing fact — a published link is dead and its
correct target is verified live.

## Findings (verified live 2026-12-16 by atlas)

1. **The recorded slug is dead.** `https://clipyield.gumroad.com/l/rjfnl`
   returns HTTP 404. Verified 2026-12-16 twice: curl returned
   `404` with the page title "Page not found (404) - Gumroad", and a page
   fetch of the same URL was rejected as HTTP 404.
2. **The product lives at a different slug, at the recorded price.**
   `https://clipyield.gumroad.com/l/dfdvio` returns HTTP 200. The page it
   serves is titled "The Vault Sourcebook — The Divine Archives", by
   Daniel carter, priced **$9.99** (page body "$9.99"; structured data
   `"price": 9.99`, `priceCurrency: USD`, EPUB format). This is the Vault
   Sourcebook product — not a different book.
3. **Site-side occurrences found in the live site: NONE.** On 2026-12-16
   atlas fetched the live sitemap (`https://www.getconexto.com/sitemap.xml`,
   211 URLs) and fetched every one of those 211 pages: **0 pages contain
   `rjfnl`, 0 contain `dfdvio`, and 0 contain any Gumroad link at all.**
   So at this writing the dead slug is not live on getconexto.com — the
   shop-links doors have not landed on the live site yet. There is no live
   site page to patch by name; the risk is the *source* the doors will be
   built from, which is finding 4.
4. **The one Claude-lane source occurrence: the shop-links package.**
   `package-2026-12-14-shop-links.md` (atlas-side copy in
   `~/workspace/handoff-staging/`, pushed to the loop 2026-12-14) carried,
   at its product table row 1:
   "The Vault Sourcebook ($9.99) | https://clipyield.gumroad.com/l/rjfnl |
   The Vault pages + the storefront page".
   That is the instruction the Vault-page and storefront-page doors would
   be built from. The atlas-side copy was corrected to `l/dfdvio` on
   2026-12-16 and read back verified. Any copy of that package already in
   the loop / on `staging/ready-line`, and any draft build made from it,
   still carries the dead slug unless swapped — that swap is this note's ask.
5. **Published-surface sweep result (atlas-side, done 2026-12-16).**
   Every atlas-owned surface that hands this link out was swept for
   `rjfnl` and corrected to `l/dfdvio`, with read-back verification:
   - `~/workspace/your_files/shop-link-map-2026-12-14.md` line 34 (row 1) — corrected.
   - `~/workspace/your_files/channel-doors-execution-pack-2026-12-15.md` line 12 — corrected.
   - `~/workspace/handoff-staging/package-2026-12-14-shop-links.md` line 88 — corrected (see finding 4).
   - Continuity pack, both copies
     (`~/workspace/your_files/continuity-pack.md` and
     `~/workspace/saturday-stage-push/handoff/continuity-pack.md`): swept —
     **0 occurrences** in either copy; nothing to correct.
   - Wave sheets (`~/workspace/your_files/wave-8` … `wave-18`): swept —
     **0 occurrences**.
   Historical records that mention `rjfnl` as what was true / what was
   found (the 2026-12-15 familiarization pass and its §4 part file, and
   archived conversation/memory copies) were **not** rewritten — they are
   the record of the discovery, not doors.
6. **Coordinate — one live published occurrence outside the site (not
   Claude's lane, do not duplicate site-side).** The YouTube channel
   description for The Divine Archives was verified live on 2026-12-15
   carrying "A good place to start is the Vault Sourcebook ($9.99):
   https://clipyield.gumroad.com/l/rjfnl" (recorded in the familiarization
   pass). That surface is corrected through the channel/browser lane, not
   by this note; it is named here only so the dead slug is not thought
   fully cleared until that description is also repointed.

## Asks (in order)

1. **Swap the slug everywhere it appears in the repo / loop lane:**
   search the production repo and the `staging/ready-line` lane for
   `rjfnl` (code, pages, templates, data files, and any copy of
   `package-2026-12-14-shop-links.md`) and replace every occurrence with
   `dfdvio`, so the full URL reads
   `https://clipyield.gumroad.com/l/dfdvio`. No other part of any URL,
   price ($9.99), product name, or door placement changes.
2. **Build the shop-links doors with the correct slug.** When the Vault
   pages + storefront page doors from the shop-links package are built,
   row 1 (The Vault Sourcebook) must go live pointing at `l/dfdvio`,
   never `l/rjfnl`.
3. **Read-back verification (required, not optional):** after the swap,
   re-search the repo/lane for `rjfnl` and report the result (expected:
   zero occurrences outside dated historical notes that document the
   dead slug), and fetch the built pages that carry the Sourcebook door
   and confirm the href is `https://clipyield.gumroad.com/l/dfdvio`.
   Also confirm that target itself still returns HTTP 200 in the same run.
4. **Report back** the files changed (path + line), the zero-`rjfnl`
   read-back result, and the live-page href confirmation, in the build
   record for this note.

## Not in this note

- The YouTube About/description repoint (finding 6) — browser/channel
  lane, not the site build.
- Any other Gumroad product slug — the sweep covered `rjfnl` only; all
  other rows of the shop-link map stand as written.
- Rewriting dated historical records that document the dead slug — they
  stay as the record.
