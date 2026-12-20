# Build loop run 02:20 (2026-12-20): independent review of PR #229 and PR #230

Batch: room audit 2026-12-10 touch sizes and homepage fixes (PR #229, PR #230)
Reviewed: 2026-12-20
Auto-pass: SUSPENDED (audit 2026-12-20: 17 of 20 agreed, rolling 80% below 90%; back only after a fresh scored test batch)
Covers: loop/touch-size-buttons@1e12841a
Covers: loop/vault-viewer-touch@18d85eef
Summary: 0 passed, 0 fixed, 2 need you (both "would pass", 0 findings; listed under NEEDS CARTER only because auto-pass is off).

This run wrote none of either PR (they were built by run 02:07). Reviewed against `reviews/REVIEWER.md` §3–§4.

Automatic checks (each head on its own, in its own worktree):
- full build order (stamp-dates, og, vault, chapters, pages, museum, framework, entity registry, sky): reproduces the commit, no file changes;
- `node --test framework/test/*.test.js`: 51 pass, 0 fail;
- every `tools/verify-*.js`: pass;
- `review-checks.js --base origin/main --build`: 9 passed, 0 failed, 0 warnings;
- GitHub checks: checks, guard, links, runtime ×2, test, verify all green on both heads; **Lighthouse still running** at 02:25 UTC on both (started 02:13 and 02:19). Not merge-ready until it is green.

NEEDS CARTER (2) — would pass
  - site:pr229 loop/touch-size-buttons@1e12841a, 0 findings. Sound button 44×44 on phones (was 34), Save as PDF 44 px tall
    (was 22), Simple version pill moved above the title on phones and tucks while scrolling down, homepage sideways scroll
    gone. `ambient.js` cache number bumped everywhere it is loaded (no `?v=2` left on the branch).
  - site:pr230 loop/vault-viewer-touch@18d85eef (delta on #229), 0 findings. Vault study viewer buttons, exhibit controls
    and timeline year labels at 44 px tall; inline tappable words left small (WCAG 2.5.8 inline exemption, reasonable).
    `vault.css` 4→5, `relic.css` 20→21 in every Vault page and the builder (no old numbers left).

Checklist (§4): 1 accuracy — no factual text changed; 2–5 — no chapter text changed; 6 sensitivity — no image, model or
sacred-object change (tjurunga page diff is the stylesheet cache number only); 7 3D/games — not touched.

Headless phone checks (Galaxy S9+, 320 px wide, one at a time), each head:
| check | #229 head | #230 head |
|---|---|---|
| homepage sideways scroll (whole page scrolled) | none (320 = 320) | none |
| sound button | 44×44 | 44×44 |
| Simple version pill | 111×44 at top-left, over empty header band, not over text; tucks on scroll down, returns on scroll up | same |
| chapter Save as PDF | 103×44 | 103×44 |
| Shroud timeline year labels | 21×18 (unchanged, as expected) | ≥44 tall; every label's top and bottom edge hits itself, not clipped |
| Vault viewer buttons under 44 px | 2–3 per page | none |
| script errors | none (only blocked web-font requests, a sandbox network limit) | none |
Desktop (1366 px): homepage pill stays bottom-left; no sideways scroll; no script errors.

Notes (not findings):
- On desktop the Save as PDF box is now taller than the "Recently added · pending review" label beside it. The label is not
  a button, so it needn't grow; it looks slightly uneven. A polish pass could match them if Carter prefers.
- The pill sits close above the "Est. in the keeping of the record" line on small phones; it does not cover it.
- The frontend-design skill is not installed in this session (CLAUDE.md visual-pass rule): said here as required.

Needs your decision
  - Merge #229 (phone touch sizes, homepage fixes) once Lighthouse is green? (per item: not on an approved audit list)
  - Merge #230 (Vault viewer touch sizes, stacked on #229) once Lighthouse is green? (per item)
