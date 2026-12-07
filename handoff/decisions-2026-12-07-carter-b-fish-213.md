# Carter's decision — 2026-12-07 ~01:30 UTC, live: "b" (PR #213, fish sizes)

Question put to him (STATUS → Needs Carter, 2026-12-07; review `replies/2026-12-07-run-0037-pr213-independent-review.md`):
the fish fix makes each school fit its water, so fish in shallow water get smaller (ch25 koi ~45 → ~17 cm; pond koi in
ch09, ch20, ch24, ch52 ~42 → ~30 cm; hallway trout ~30 → ~16 cm).
**a** merge with the smaller fish · **b** merge, then have the VR loop dig those beds deeper so the bigger fish come back · **c** hold.

**Carter: "b".**

Actions:
1. **PR #213: Carter's per-item yes (VR).** Merge once the usual conditions hold (re-sync onto `main`, delta check by a
   non-re-syncer, GitHub green incl. Lighthouse, local checks on the exact head).
2. **Follow-up for the VR loop (new item, his yes to build; merge per item, look change):** deepen the water where the
   fish were shrunk, so they come back to their natural sizes while staying fully under water: the brook bed (nine Age
   corridors, ch11, ch12, ch25), and the pond bed (ch09, ch20, ch24, ch52); hall/ch34 pool if cheap. Show before/after
   pictures; `tools/fish-check.js` must still pass, and it should report the restored lengths. Visitors' feet / VR
   walk-in water (cor:02 brook at your feet) must stay safe to stand in: check `ground-check.js`.
