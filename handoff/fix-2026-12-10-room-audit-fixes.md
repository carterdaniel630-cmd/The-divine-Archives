# Site fixes from the Dec 10 room audit — for Claude's loop

Source of record: ~/workspace/your_files/room-audit-2026-12-10.md (221 pages audited Dec 10: fresh fetch + headless mobile pass at a Galaxy viewport, screenshot of every page, vision pass over flagged areas). All findings below are from that audit. Do not rebuild working routes — /vault and /museum resolve (200) and /arcade forwards to the homepage games anchor per Carter's Dec 6 decision (settled by the Dec 9 crawl).

## 1. Two shared template buttons fail mobile site-wide (the label blocker)
- The floating music toggle renders 34×34px — on 205 pages.
- The "Save as PDF" button renders 22px tall — on 175 pages.
95 rooms (all 84 chapters, all 9 era pages, 2 vault entries) pass links AND schema and fail ONLY on these two buttons. Fix both to a proper touch size in the shared template and those 95 rooms become label-ready with no other work.

## 2. Vault viewer controls
Viewer controls render at 37–38px across 89 vault entries. Bring them to touch size in the viewer template; this clears most of what remains after fix 1.

## 3. Schema gaps
- 34 room/index pages carry no JSON-LD at all: museum, vault index, pilgrimage index + all 11 pilgrimage sites, rotunda ×4, and the section pages. Add the correct structured data per page type.
- 13 pages lack og:image (same 13 as the Dec 9 crawl), 12 lack og:title/description, 1 lacks a canonical. Fill from each page's own content.

## 4. Homepage defects (vision-confirmed in screenshots)
- 7px horizontal overflow on mobile.
- The fixed "Simple version" pill overlaps the first door card's link text.

## 5. Labels
120 of 221 pages currently show a visitor a label (the keeper's-review disclaimer on 20 chapters, all 11 pilgrimage sites, all 4 rotunda pages; "(beta)" in the museum's name on all 84 chapter pages). Per Carter's Dec 7 ruling the labels come OFF — sequence it after fixes 1–3 land per room group, so a label only drops where the audit then passes. The audit's per-room table is the checklist.
