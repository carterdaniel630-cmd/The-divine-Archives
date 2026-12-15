# NOTE — C3: the schema / sharing-metadata pattern (34 + 13 + 12 pages)

Date: 2026-12-14. Class: routine staging note under Carter's fix-note
class ruling (2026-12-14, ruling 5). Prepared by atlas so the Dec 19
wake opens on work, not waiting. Source of record: the Room Audit of
2026-12-10 (`~/workspace/your_files/room-audit-2026-12-10.md`) and the
Backlog Class Re-Count (2026-12-14), class C3.

## The finding

Every JSON-LD block on the site parses valid; the failures are
absences, and they cluster on the "room" pages:

- **34 pages have no JSON-LD at all** — the museum, the vault and
  pilgrimage indexes, **all 11 pilgrimage sites**, the 4 rotunda
  pages, traditions, themes, eras index, symbols, about, methodology,
  the 10 compare views, and random.
- **13 pages have no og:image** (they preview blank when shared) —
  the museum, 8 of the 11 pilgrimage sites, the rotunda index and
  the 3 rotunda figure pages.
- **12 pages have no og:title / og:description** — the same
  pilgrimage/rotunda set, minus the museum.
- 1 page (random) has no canonical; 1 vault entry (Tjurunga) falls
  short of the house Article + BreadcrumbList pattern.

The house pattern already exists: 174 pages carry Article +
BreadcrumbList, the homepage carries WebSite + Organization, the
pantheon an ItemList. The room pages simply never got theirs.

## The work (one motion, stamped per page-type)

Apply the house pattern per page-type — a handful of patterns,
stamped 34 times: JSON-LD in the established shapes, og:image /
og:title / og:description filled from each page's own material, the
one canonical, and Tjurunga brought to the Article + BreadcrumbList
pattern. No new schema design is needed or wanted; the pattern is
the house's own.

## Sequencing and final step

Merges first at the Dec 19 wake (standing order), then the class
order: C1 → C2 → **C3**. **Final step: the pattern merged to main
and verified live** — a re-crawl of the 34 pages showing JSON-LD
present and parsing, og tags present, against the audit's page set.
