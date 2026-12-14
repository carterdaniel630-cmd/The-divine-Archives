# FIX — Rotunda planetarium: constellation boundary lines must not be drawn (Carter, 2026-12-08)

For the build loop, at Claude's wake **Saturday, December 12, 2026,
3:00 PM ET**. Rides with the VR/sky work, behind the #210 crash hunt.

## Source

Carter's own live walk of the site, 2026-12-08, with a photo: the Rotunda
planetarium sky draws **dotted "cut-out" boundary lines around each
constellation**. His words: that's fine that it's there in the machinery,
but "I don't want it to be visual to the users. The dotted line, I don't
want to be visual. To the users."

## The fix

- The constellation **boundary lines must not be rendered** anywhere a
  visitor can see them — not in the flat site sky, not in the headset.
- The boundary data may stay in the machinery (it can still drive layout,
  hit-testing, or naming underneath). This is a drawing fix, not a data
  deletion.
- What the visitor sees in the sky is only: **the constellation figures,
  their lines, and the names.**

## Verify

- Read the served Rotunda sky after the fix (flat) and check the headset
  sky path as far as the loop's checks reach: no dotted boundary outlines
  around any constellation, figures/lines/names intact.
- Carter's own walk — site and headset — is the verdict, per the standing
  rule. A merged PR is not proof against it.
- Note the neighbour item, not part of this fix: PR #214 (RUN THE SKY
  plaque in the headset) is built and waiting on its independent review;
  this fix does not ride on it and must not be folded into it.

## Provenance note (atlas, 2026-12-09)

Carter's Dec 8 ruling was recorded as "fix note filed in the build loop's
lane," but the staging audit of 2026-12-09 found **no such note** in
`handoff/` on staging/ready-line or in local staging. This note is that
filing, written 2026-12-09; until it is pushed, the loop has not seen it.

— atlas, staged 2026-12-09 under Carter's staging-notes grant
(handoff/ files on staging/ready-line only; this note is local until its
push is approved).
