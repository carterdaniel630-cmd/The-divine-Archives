# Package — shop links: the site gets its doors out (storefront page + per-page doors)

Date: 2026-12-14 (evening)
Ruled by Carter 2026-12-14, twice over: ~21:20 ET "Stage the shop links
for Saturday's lane," and ~21:22 ET clearing the Printify seven by his
word ("printifys 7"). This package executes those rulings. It completes
§b of `fix-2026-12-07-site-audit-gaps.md` (which ordered storefront links
in general, with no URLs and no map) — where the two notes overlap, this
package's map governs, because it carries the actual doors.

## The doctrine (not negotiable in the build)

- **The site stays free.** getconexto.com sells nothing itself, carries
  no ads, and gates nothing. Everything on the site remains free.
- **Doors point outward.** The site links OUT to the shops; copies are
  sold there — **originals are never gated.**
- **One storefront name:** the merch storefront stands as
  **The Archives Collection** (the standing park name; the Printify
  Pop-Up Store already carries it).

## The build

1. **The storefront page — "The Archives Collection."** A new page on
   the site carrying the doors: the Gumroad book doors (Complete Library
   first), the tier bundles and games packs, and the Printify door to
   The Archives Collection Pop-Up Store with its seven products.
2. **Per-page doors**, per the map below: each book door also stands on
   its home ground — the Sourcebooks on the Vault pages, the age-span
   books on the era pages, the tradition singles on their tradition
   pages, the games packs at the Arcade.
3. **Use only the URLs the map supplies.** Where the map says "URL to
   confirm at build," read the product's live URL from the shop itself
   at build time and wire that. If a mapped product is **not** in fact
   live, report it — never wire a dead door, never invent a URL.
4. **The Printify seven are cleared by Carter's word (Dec 14)** — his
   verification governs; link them. Their individual URLs are confirmed
   at build from the store (step 3).
5. **The three blocked back prints stay blocked** (map §4: Keeper,
   Raven, Rosetta Stone). Carter did not clear those. Build no door
   that depends on a blocked print clearing.
6. **Gates:** merge-on-green only (review pass + all checks incl.
   Lighthouse + THE STANDARD), then **deploy verified** — atlas walks
   the live site after deploy and confirms every door opens where the
   map says it opens before this counts as done.

## Sequencing

At the Dec 19 wake: **merges first** (the standing order), then this
package with the other staged work, in ledger order.

---

# THE LINK MAP (the whole of it — this package's second half)

# THE SHOP LINK MAP — every door from getconexto.com to the shops
### Built 2026-12-14, under Carter's ruling of the same evening (~21:20 ET): "Stage the shop links for Saturday's lane."
### Sources: the estate's own records only — `sales-prep/gumroad-era-volumes-INDEX.md` (live verification 2026-11-23), the sellable appraisal (2026-12-14), the merch flagship design (2026-12-01, incl. its closing addendum), the books topic record. **No URL appears in this map unless a record supplies it. Where a record does not supply a URL, the entry says "URL to confirm at build" — nothing here is invented.**

---

## The doctrine on this map's face

- **The site stays free.** getconexto.com sells nothing itself, carries no ads, and gates nothing. Everything on the site remains free to read, walk, and play.
- **Doors point outward.** The site links OUT to the shops. A visitor who wants a copy follows a door; a visitor who doesn't loses nothing.
- **Copies are sold — originals are never gated.** What Gumroad and Printify sell are copies (EPUBs, printed goods). The originals — the chapters, the museum, the Vault — stay free on the site, undiminished.
- **One storefront name.** The merch storefront stands under its standing park name: **The Archives Collection** (the Printify Pop-Up Store already carries this name, store 19847973).

## Coverage at a glance

| Class | Count |
|---|---|
| Mapped — URL in the record, live-verified 2026-11-23 | **12** (the Gumroad storefront root + 11 book products) |
| Cleared by Carter's word, Dec 14 — linkable now; individual URLs to confirm at build | **7** (the Printify products, §3) |
| URL to confirm at build | **6** (4 tier bundles + 2 games packs) — plus one unnamed 18th Gumroad product (see note) |
| Blocked — back-print resolution wall | **3** (Keeper · Raven · Rosetta Stone back prints) |

**A count note, stated plainly:** the estate sweep counts **18 products live on Gumroad**. The records name **17** individually (11 book products + 4 tier bundles + 2 games packs). The 18th is not named in any record this map rests on — it is **to be identified and confirmed at build** from the live storefront, never guessed here.

---

## 1. THE GUMROAD DOORS — books (mapped, live-verified 2026-11-23)

Storefront root: **https://clipyield.gumroad.com** — HTTP 200, live, carries the house
branding and the byline "Daniel Carter — Independent researcher."

| # | Product (price per record) | Gumroad URL | Door stands on |
|---|---|---|---|
| 1 | The Vault Sourcebook ($9.99) | https://clipyield.gumroad.com/l/rjfnl | The Vault pages + the storefront page |
| 2 | The Vault Sourcebook, Vol. II ($9.99) | https://clipyield.gumroad.com/l/qkxyyq | The Vault pages + the storefront page |
| 3 | The First Ages ($9.99) | https://clipyield.gumroad.com/l/ubvpc | The era pages (First Ages span) + the storefront page |
| 4 | The Turning Ages ($9.99) | https://clipyield.gumroad.com/l/yyjsod | The era pages (Turning Ages span) + the storefront page |
| 5 | The Later Ages ($9.99) | https://clipyield.gumroad.com/l/wzbjpz | The era pages (Later Ages span) + the storefront page |
| 6 | Norse ($4.99) | https://clipyield.gumroad.com/l/qhgns | The Norse tradition pages + the storefront page |
| 7 | Egypt ($4.99) | https://clipyield.gumroad.com/l/pwgws | The Egypt tradition pages + the storefront page |
| 8 | Hinduism ($4.99) | https://clipyield.gumroad.com/l/iohxkw | The Hinduism tradition pages + the storefront page |
| 9 | Greek ($4.99) | https://clipyield.gumroad.com/l/quxkb | The Greek tradition pages + the storefront page |
| 10 | Buddhism ($4.99) | https://clipyield.gumroad.com/l/oowf | The Buddhism tradition pages + the storefront page |
| 11 | The Complete Library — all 11 Archives books + the Pantheon Expanded register as its bonus ($49) | https://clipyield.gumroad.com/l/cilvdt | The storefront page, first among the book doors |

**Verification basis:** every URL above was fetched live on 2026-11-23 (HTTP 200,
title/price/byline matched the record) per `gumroad-era-volumes-INDEX.md`. The
nine era volumes (Vols. I–IX) are sold **as the three age-span books** (First /
Turning / Later Ages) plus the five tradition singles and the two Sourcebooks —
that is the form the shop actually carries, and the map follows the shop, not
the manuscript list.

## 2. URL TO CONFIRM AT BUILD (listed per the records; no individual URL on file)

| # | Product (price per record) | State on the record | Door stands on |
|---|---|---|---|
| 12 | The First Ages Bundle — Vols. I–III ($24.99) | Storefront-listed 2026-11-21 | The storefront page |
| 13 | The Turning Ages Bundle — Vols. IV–VI ($24.99) | Storefront-listed 2026-11-21 | The storefront page |
| 14 | The Later Ages Bundle — Vols. VII–IX ($24.99) | Storefront-listed 2026-11-21 | The storefront page |
| 15 | The Tradition Singles Bundle — Norse · Egypt · Hinduism · Greek · Buddhism ($19.99) | Storefront-listed 2026-11-21 | The storefront page |
| 16 | Games of the Ancients — Pack One (Hnefatafl · Mancala · Royal Game of Ur) | Listing prepared (`sales-prep/gumroad-pack-01`); the appraisal records a Games Pack at $15 standing on Gumroad per the sweep | The Arcade + the storefront page |
| 17 | Games of the Ancients — Pack Two (Bagh-Chal · Fanorona · Pachisi) | Listing prepared (`sales-prep/gumroad-pack-02`); live state not individually recorded | The Arcade + the storefront page |

At build, Claude reads each product's live URL from the Gumroad storefront
itself and wires that URL — and reports any product above that is **not** in
fact live, rather than wiring a dead door.

## 3. CLEARED — the Printify seven (The Archives Collection, store 19847973)

**Cleared by Carter's word, Dec 14 (~21:22 ET): "printifys 7" — his
verification governs.** The seven are linkable now. (The history stands on
the record: Printify was dark to the house from 2026-11-24 — sign-in needed
Carter's phone tap — and only 2 of the 7 had ever been verified live one by
one, on 2026-11-22, unnamed. Carter's word tonight supersedes the pending
state; no record here argues with it.) No individual product URL is in any
record, so each product's live URL is **read from the store at build** and
added to this map by amendment — the products are cleared, their URLs are
confirmed at build, and nothing is invented in between.

| # | Product (price per record) | Artwork |
|---|---|---|
| P1 | The Keeper Hoodie ($49.99; larger sizes $52.99) | Keeper back print + Archive Seal chest |
| P2 | The Thermal — long-sleeve, charcoal ($44.99; larger sizes $47.99) | Keeper back print, seal chest, sleeve type |
| P3 | The Golden Mask tee ($29.99 / $31.99) | Medallion #07 |
| P4 | Stonehenge Solstice tee ($29.99 / $31.99) | Medallion #06 |
| P5 | The Winged Scarab tee ($29.99 / $31.99) | Medallion #28 |
| P6 | Cerberus tee ($29.99 / $31.99) | Medallion #26 |
| P7 | Nebra Sky Disc cap ($24.99) | The approved Nov 4 Nebra cap emblem (per the register's pin — **not** medallion #19; the two must never be swapped) |

The storefront page carries the door to the Printify Pop-Up Store
(The Archives Collection) and, per product, the door read from the store at
build.

## 4. BLOCKED — the back-print resolution wall (named; linked when cleared)

Back-print art must be **≥ ~2,200 px wide** to print clean at full back size.
Three prints stand below that wall. They are named here so the block is on
the record; their doors/products are linked when the art clears the wall,
not before. **Carter's Dec 14 clearance (§3) covers the seven Printify
products; it does not clear these three prints — he did not clear those,
and the wall stands.** One root cause: no generation route yet renders natively at
that width (the Keeper v2 re-render is same-size, not a resolution fix).

| # | Blocked print | True size on record | Where it belongs when cleared |
|---|---|---|---|
| B1 | Keeper back print (serves the Keeper Hoodie + the Thermal) | 1376 × 1824 (~115–125 DPI at placed size) | Products P1/P2 above — live today, carrying this named shortfall |
| B2 | Raven jacket back | 1600 × 1600 (~135 DPI at a 12 in panel) | A flagship-tier product, not yet built |
| B3 | Rosetta Stone back (ch02) | 1120 × 2240 (~95–100 DPI) — the softest file in the stock | A product, not yet built; also waits on ch02's own room review |

## 5. What this map does NOT carry

- **The Pips Orchard books (4 titles)** — prepared stock under standing
  holds (artwork unfinished); they are not live products and get no doors
  until the holds clear.
- **The standalone Pantheon** — pulled 2026-11-21; it sells only as the
  Complete Library's bonus (door #11 above). Pantheon Expanded's
  publication was ruled YES at the Dec 14 desk; its door is #11's bonus
  position until a listing of its own exists.
- **Ko-fi** — the site's standing support door, already live on the site;
  untouched by this map.
- **Relics, fleet, game-pack downloads beyond §2, and every other
  sellable class** — appraised, not listed anywhere; no doors exist to map.

---

*Filed 2026-12-14. Companion to the Claude package `package-2026-12-14-shop-links.md`
(staging lane) and the staging ledger entry of the same evening.*
