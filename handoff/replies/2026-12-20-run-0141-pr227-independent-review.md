Batch: ch39 Strube Sources entry, audit fix 3 / B005 (PR #227)
Reviewed: 2026-12-20
Auto-pass: SUSPENDED (no baseline test batch yet)
Covers: loop/ch39-strube-entry@d7910c1b
Summary: 1 passed, 0 fixed, 0 need you.

Reviewer: scheduled build loop run 01:41 UTC. It wrote none of #227 (built by another session on 12-14; re-sync
merges by the 12-19 20:41 and 22:18 runs, which were git's own merges of already-reviewed work).

Automatic checks: full build order ran, output matches what is committed; 18/18 verify scripts ok; 51/51 framework
tests; review-checks --base origin/main --build: 9 passed, 0 failed, 2 warnings (ch39 "sources only, stays cleared";
Wikipedia share 50% in sources/ch39-satanism.md, already known, not changed by this PR). GitHub on d7910c1b: all
checks completed green, Lighthouse included. Headless phone check (390 px) of chapters/ch39.html: no script errors,
page 390 px wide, new entry present and readable.

PASSED   (1)
  - site:pr227: the ch39 Sources entry for Strube now says only what Strube says; every quoted phrase and page
    number checks against the PDF. Chapter body unchanged; pending status unchanged (sources only).

FIXED    (0)

NEEDS CARTER (0)

Checklist (ch39, changed text only)
  - ch39/1 accuracy: pass (spot-checks below).
  - ch39/2 lens balance: pass (body unchanged).
  - ch39/3 evidence tiers: pass (body unchanged; no "proof" language added).
  - ch39/4 contested claims: pass (entry narrowed; no side picked).
  - ch39/5 tone: pass (descriptive).
  - ch39/6 sensitivity: pass (no images, sacred objects or sites touched).
  - ch39/7 games and 3D: not applicable.

Accuracy spot-checks (PDF https://pure.uva.nl/ws/files/11865179/39_138_1_PB.pdf, read verbatim pp. 38 to about 64,
2026-12-20; the fetch tool's own end-summary wrongly said pp. 48-51 were missing, so only the verbatim text was used)
  - site:pr227 | idol in the form of a head "described by various sources throughout the centuries" (p. 50) | supports (p. 50)
  - site:pr227 | "in light of the more recent quarrels about Neo-Templarism" (p. 50) | supports (p. 50)
  - site:pr227 | Nicolai (1782) questioned the Templar legend, held the Templars "Gnostic" | supports (p. 51: "questioned the authenticity of the Templar legend"; Versuch "of 1782"; "convinced of the 'Gnostic' beliefs")
  - site:pr227 | Barruel (1797) traced a Masonic plot back through the Templars | supports (p. 51: Mémoires "from 1797"; "Masonic complot" traced to "the Templars, the Cathars, the Gnostics")
  - site:pr227 | Hammer-Purgstall (1818) wrote on "Baphomet" as a Templar mystery | supports (p. 49 and n. 43: "Mysterium baphometis revelatum", Mines de l'Orient, Vienna 1818)
  - site:pr227 | Lévi's history: some Templars worshipped the "monstrous idol of Baphomet" (p. 48) | supports (p. 48; Strube's narration of Lévi, n. 39 cites Lévi's Histoire)
  - site:pr227 | old wording "that Lévi reworked" / Nicolai as accuser | correctly dropped: neither appears in the verbatim text
  - site:pr227 | "a symbolization of the equilibrium of opposites" (unchanged phrase) | supports (p. 38)
  Note for the log (not a finding): the UvA record lists 2017 as its publication date; the article itself is Correspondences 4 (2016), as cited.

Merge class: (b), approved audit fix list (decisions-2026-11-28-carter-census-first-1a-2a-3a.md 2a, fix "ch39 Strube").

Needs your decision
  - Nothing needed.
