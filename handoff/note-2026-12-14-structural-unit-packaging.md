# STAGING PRACTICE — Structural-Unit Packaging
### Prepared by atlas 2026-12-14 · status: LIVE as of 2026-12-14
### Authority: Carter's rulings 1, 3, and 5, 2026-12-14 13:45 ET (foundation track; template-ready gate; fix-note class ruling)

From this date, hand-offs to the build loop travel as **structural
units**, not as streams of single files.

## What a structural unit is

One complete, self-contained piece of the template, internally
consistent and source-checked before it is packaged. Examples of the
size intended:

- One museum hall **with** its rooms, its linked chapters, and the
  vault objects in that wing.
- One full chapter **with** its museum presence, its vault entries,
  and its source list.
- One format exemplar set (see the template-ready gate note) packaged
  as a single unit.

## How a unit travels

1. The unit's notes travel as **one bundle under a single cover note**
   on `staging/ready-line`, in the `handoff/` lane, as today. The cover
   note names the unit, lists every note in the bundle, states the
   build order inside the unit, and carries the unit's Fact Packet
   reference (no packet, no build — ruling 2).
2. Every note in the bundle carries a staleness header — live /
   partly-overtaken / dead, with a date — stamped when the bundle is
   assembled. A note older than one wake cycle is re-checked for
   staleness before it can be presented as live again.
3. Pushes ride the **fix-note class ruling** (Carter, 2026-12-14):
   routine staging notes that execute rulings Carter already made may
   be pushed by atlas without a per-file desk ask; **every push is
   reported**. Notes that carry new content, rule changes, or anything
   yes-gated keep their individual gates, unchanged.
4. The coder's work on a unit is implementation and integration of an
   already-consistent package. If a bundle arrives internally
   inconsistent or missing its Fact Packet, that is a defect in the
   bundle — it comes back named, it is not repaired silently mid-build.

## What this replaces

The single-note-as-unit flow. Individual fix notes still exist inside
bundles; what ends is the file-at-a-time stream, and the week-long
waits it caused.
