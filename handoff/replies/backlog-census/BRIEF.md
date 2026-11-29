# Backlog census — brief for one slice (read fully)

Repo: /home/claude/the-divine-archives (branch staging/ready-line, checked out; `origin/main` = fd9e6a0a is the live site).
Project: THE DIVINE ARCHIVES (comparative religion reference site). Carter = founder, phone-only. "atlas"/"Muse" = chat
sessions that write orders into `handoff/`. The build loop = scheduled runs that do the work. Live state: only one PR
is open (#191 VR plaque press, being merged by a live session now). Everything merged is in `git log origin/main`.

Carter's order (handoff/order-2026-11-22-backlog-census.md): every note under handoff/ is either DISCHARGED (its work
merged/done — say by which commit or PR) or still OPEN. No note is skipped. Your job: one slice of files.

HARD RULES: read-only. Do NOT edit, commit or push anything in the repo. NEVER open any file named KEY.md (skip it,
note "skipped KEY.md"). Do not write model names. Write ONLY your output file (path given in your prompt).

How to judge discharged vs open — evidence, not assumption:
- `git log origin/main --oneline --grep=<term>` and `git log origin/main -- <path>` for the files/feature a note asks for;
- check that the thing exists on main (`git show origin/main:<path>`, `git grep -n <term> origin/main -- docs`);
- `handoff/replies/MERGEABLE.md` ("Merged" section), `handoff/CURRENT.md`, `handoff/replies/STATUS.md` (big; grep it);
- a later Carter decision (`handoff/decisions-*.md`) that cancels/parks/supersedes an item → state "done (cancelled by …)"
  or "parked (…)".
If you cannot tell, say "unclear" and why — never guess "done". Where two records disagree, say so in the row.

Output file format (markdown), exactly two sections:

## Files
One line per file in your slice: `- <path> — <record-only | discharged | open (N items) | parked | unclear> — <≤20 words, evidence e.g. PR #/commit>`
("record-only" = a report/log/spec/standard that asks for no work by itself.)

## Items
One table row per OPEN, HELD, PARKED or UNCLEAR owed item (do NOT list discharged ones here; they're in Files):
| What (plain words) | Source (path, date) | State | Gate or owner | Band | Notes/evidence |
State ∈ built-awaiting-gates / in progress / held-by-gate / needs-Carter's-verdict / orphaned / parked / unclear.
Gate or owner: exactly what it waits on; if orphaned, propose owner (loop, atlas, or Carter).
Band: P0 save fix (session permissions to push/save) · P1 Carter's yes already given · P2 honesty/source fixes ·
P3 site & museum build-out · P4 commissioned builds (give commission date) · P5 everything else · LAST the Flood (film) ·
multiplayer = held until atlas stages design.
Merge duplicates inside your slice into one row naming all sources. Keep rows short. Aim for completeness over prose.
End with one line: `TOTALS: files=<n> record-only=<a> discharged=<b> open=<c> parked=<d> unclear=<e>; item rows=<r>`.
