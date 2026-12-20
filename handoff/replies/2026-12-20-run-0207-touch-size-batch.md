# Build loop run 02:07 (2026-12-20): touch-size batch, Muse files folded

**Batch (Bulk mode, 2 items, stacked because both regenerate the Vault pages):**
1. **PR #229** `loop/touch-size-buttons` `1e12841a`: room audit 2026-12-10 items 1 and 4. Sound button 44×44 on every page
   (was 34 on phones); Save as PDF 44 px tall (was 22); homepage no longer scrolls sideways on phones (tilted
   not-yet-revealed sections spilled 3–7 px; `.fd-wrap` clips sideways spill below 640 px only); the Simple version pill sits
   above the title on phones and tucks while scrolling down, so it no longer covers "A chapter at random".
   `ambient.js` cache number 2 → 3.
2. **PR #230** `loop/vault-viewer-touch` `18d85eef` (stacked on #229): room audit item 2. Vault study viewer, exhibit
   controls and timeline year labels at 44 px; inline tappable words in quoted text left as they are (WCAG 2.5.8 inline
   exemption). `vault.css` 4 → 5, `relic.css` 20 → 21.

**Checked, on each head:** full build order reproduces the commit; tests 51/51; every `tools/verify-*.js` passes;
`review-checks.js --base origin/main --build` 9/0/0. Headless phone (Galaxy S9+), one at a time: sizes measured before
and after on home, a chapter, an era page, the Vault index and all 91 Vault pages; no script errors; screenshots of the
homepage top, a chapter header, the Aleppo Codex viewer and the Shroud timeline. The frontend-design skill is not
installed in this session.

**Folded:** the Muse/atlas files staged 12-10 → 12-17 are now BACKLOG B123–B134. Four need Carter before any build:
B127 pending-label strip (contradicts CLAUDE.md; the cited Dec 7 ruling is NOT FOUND in `handoff/`), B128 cemetery
flagship (confirm start), B129 shop links (money), B130 discovery doors (new feature).

**Merged:** nothing. MERGEABLE: #227 moved to Merged (it went live in run 01:41); #229, #230 under Waiting.

**Not done:** the review of #229/#230 (needs a run that wrote none of it: the next run).
