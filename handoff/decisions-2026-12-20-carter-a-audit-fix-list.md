# Carter 2026-12-20 (live reply in the 01:51 build-loop session): "a"

Question (weekly audit 2026-12-20, `reviews/2026-12-20-audit.md` on `review-log`; STATUS → Needs Carter, 02:35 UTC):
five small fixes, (a) yes as a list, merged by class (b); (b) one by one.

**Answer: "a".** This is an approved audit fix list (LOOP.md "Merging" 0, class (b): "a fix from an audit list Carter
already approved"). Each fix still needs its own branch/PR (or one PR for the docs-only items), an independent review
with zero open findings, all checks green incl. Lighthouse, and MERGEABLE naming class (b).

1. `sources/ch39-satanism.md:11-12`: mark the old "The Satanic Temple (2013)" and "Lévi's 1856 creation" lines as
   superseded (point to the correction log). Source log only; the page is already right.
2. `LICENSE`: say the "No part of this repository may be copied…" line covers original material only, and point the two
   3D scans (CC0 Zeus, CC BY 3.0 Shiva) to their credits in `docs/museum/statues.js`. Suggested wording in the audit report.
3. VR plant culling (#228): add the parting drop (0.9·lean², scaled by the instance's y scale) to the `scatterBounds`
   bound in `docs/museum/world.js` and to `tools/ground-check.js` item 6 / the `__MU.scatterBounds` hook. VR item: the VR
   loop may build it instead; whichever loop takes it says so in its STATUS.
4. Put LOOP.md's "Bulk mode" (and the rest of the current `handoff/LOOP.md`) onto `main`, docs only, so CLAUDE.md's
   pointer resolves there.
5. Bump `english.js?v=2` in `docs/museum/inspect.js:19` (and inspect.js's own key where it is imported), missed in #225.

Not covered: anything beyond these five; any finding a review of these fixes raises goes back to Carter.
