Batch: VR loop review batch, PR #224 (hold, turn and zoom a copy of a relic in the pilot rooms, D-B), own diff d2992f75...a6d35f33
Reviewed: 2026-12-13
Auto-pass: SUSPENDED (reviews/status.json)
Covers: loop/vr-relic-grab@a6d35f33 (fix aebfb6cf and re-sync 22b3f355 by this run: owe a delta check by another run)
Summary: 0 passed, 1 fixed, 1 need Carter (1 finding: a held copy drawn from its wing's freed buffers after a 48 m walk, a GPU leak; fixed in aebfb6cf with check step h2; filed under NEEDS CARTER while auto-pass is suspended; new build, Carter's per-item yes needed).

PASSED   (0)

FIXED    (1)
  - site:pr224: loop/vr-relic-grab@a6d35f33; 1 finding fixed in aebfb6cf (dropWing now puts held copies away first); reviews/loop/2026-12-13-2330-review-224.md

NEEDS CARTER (1)
  - site:pr224: loop/vr-relic-grab@22b3f355; new VR build, per-item yes; fix owes a delta check by a run that wrote none of it; reviews/loop/2026-12-13-2330-review-224.md
