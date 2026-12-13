# Loop run 2026-11-29 ~22:15 UTC — games call 3 recorded; call 4 (plain plinths) built

**#191:** already re-synced, delta-checked (PASS 0) and merged by the 21:43Z run before this one started
(`main` `b923d65a`, deploy 317 green). Nothing left to do on it.

**Call 3 = A** recorded: `handoff/decisions-2026-11-29-games-call-3-chess-arcade-only.md`.

**Call 4 built** (ruled 2026-11-22, never folded into Next): every Arcade cabinet now stands on one plain stone
plinth (the kerb stone), not on its old chapter's floor. Files: `docs/pilgrimage/sites/arcade/hall.js`,
`site.js` (settings and notes removed, site version 3 → 4 so phones fetch the new hall), `arcade.html` (welcome
line no longer says "a piece of its chapter"). Props by the cabinets (lamps, brazier, bricks, green screen,
brass ring) stay: the ruling said the Arcade keeps its look.

Checks on the branch head: full build order no extra diff; verify 18/18; tests 51/51; review-checks
`--base origin/main --build` 9/0/0; headless phone 390×844: arcade before/after, 0 script errors, 13 draw calls
both. Pictures: `handoff/previews/arcade-plain-plinths/`.
The frontend-design skill is not installed in this session (CLAUDE.md quality bar asks for it on visual passes).

**Still needed before merge:** independent review by a session that wrote none of it; GitHub green incl.
Lighthouse; Carter's per-item yes.

**Open question for Carter:** the chess marquee and card still read "Egypt" (the chapter its facts come from).
