# Fix note — "pending review" labels are site-wide; methodology defends them

Date: 2026-12-14 (evening, after the full-estate sweep)
Class: routine fix executing Carter's existing Dec 7, 2026 ruling (labels
stripped). No new ruling needed. Amends and widens
`fix-2026-12-07-site-audit-gaps.md` §c, which covered the homepage only.

## Evidence (live site, read 2026-12-14; full record in
## ~/workspace/your_files/estate-sweep-2026-12-14.md §4.1–4.2)

- The label is live site-wide, not homepage-only: homepage teasers,
  traditions (16 entries tagged), themes (4 of 6), museum page
  (21 matches on one page), pilgrimage (all 11 open sites), every
  sampled chapter, vault entry, and rotunda page.
- methodology.html publicly defends the tag as standing policy
  ("removed only when the chapter has been cleared") — the opposite
  of the Dec 7 ruling.
- about.html claims a pending chapter's "text is withheld from the
  public library until it has cleared review," while Egypt and
  Confucianism & Daoism carry the tag AND publish full text. The
  About claim is false as the site stands.

## The fix

1. Strip the "pending review" label everywhere it renders — one
   shared component/pattern if that is how it is emitted; no page
   keeps it. Internal flags inside entries stay (desk ruling 16,
   2026-11-30: flags stay inside entries; the public face carries
   no alarm).
2. methodology.html: remove/rewrite the passage defending the tag
   so the page states the actual policy — chapters publish when
   they meet the standard; review state is internal.
3. about.html: correct the withheld-text claim to match reality.
4. Verify after deploy: crawl the main pages + a sample of
   chapters/vault/pilgrimage and confirm zero "pending review"
   matches in rendered text; report the count.

## Sequencing

Merges first at the Dec 19 wake (standing order), then this with
the other fix notes. The money-door links (Gumroad/Printify) are
already carried by fix-2026-12-07-site-audit-gaps.md — not
duplicated here.
