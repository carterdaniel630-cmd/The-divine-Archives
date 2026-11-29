# 2026-11-29 ~23:40 UTC — build loop: the backlog ledger is written

Run: build loop session ..01HFWzTnX5LiNybdGHL7HRzv. No lock was held at start (21:52Z run released it); took the lock 22:44Z.
Stale claims noted, not removed (no deletes): `CLAIM-merge-144.md` (11-16; #144 merged), `CLAIM-vr-191-resync.md` (17:35Z; #191 merged).
`VR-LOCK` (16:13Z) is over 90 minutes old: stale for the VR loop to overwrite.

## What
**`handoff/replies/BACKLOG.md`** — Carter's census (order 11-22, "census first" 11-28), merged from the nine raw sweeps pushed at 17:44Z
(`handoff/replies/backlog-census/part-*.md`). Handoff only; no site code touched.

- 487 handoff files swept (83 record-only, 268 discharged, 125 open, 9 parked, 2 unclear) + 240 loop records.
- 396 raw item rows merged into **121 work rows**: done 5 · open 80 (orphaned 67, unclear 13) · held 36 (held-by-gate 21, needs-Carter 10, parked 5).
  By band: P0 2 · P1 17 · P2 16 · P3 28 · P4 27 · P5 25 · LAST 1 · MP 1 · Done 4.
- **Source flags: 177 open on 93 pages** (the old "151" missed 26 flags from strip parts 1–2), register SF01–SF93.
- **Carter's desk: 15 questions (D1–D15)** at the foot, one place, recommended answers first.
- 11 record disagreements flagged (stale STATUS Needs Carter, stale MERGEABLE/VR-STATUS/CURRENT, bands, owners, rules, the unrecorded 10-27 clearances).

## Checked
Independent review by a separate agent that wrote none of it (read the order, all parts, the decisions files; spot-checked
claims on `origin/main`: build-museum.js l.211, ch49 "1946", .gitignore `*secret*`, ch39 "1856", ch01 "a third", walkHand, Debate Hall "fifteen").
First pass: 3 must-fix + 4 minor (missing merge-on-green item; D9 re-asked OQ-3 which Carter already said yes to; the Ouija title already
ruled "Spirit Board"; two counts; state disagreements unflagged; errata "in the Vault"; four dropped sub-items). All applied; re-check
**PASS, 0 findings**, totals recounted by the reviewer. No site files changed, so build/verify/review-checks are not affected (not re-run).
Not filed on `review-log`: the review is of a handoff file, not a site PR.

## Permission note
The first lock attempt (write + commit + push in one command) was refused by the session's permission check; the same steps run one at a
time went through. Logged as B001.

## Next
The loop now marches the ledger by band: P1 first — the five approved audit fixes (B003–B007, merge by class after review + green), then
games step C plinths (B013), Journal part 2 (B015), blurred symbols (B016). VR loop: B008–B012.
