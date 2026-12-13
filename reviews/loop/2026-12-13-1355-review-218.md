# Build loop run 2026-12-13 13:55 UTC — PR #218 (B042 P-1) independent review PASS 0; re-synced onto `70000ded`

Scheduled run (session ..WzTkMSrQ), chained from ..WzTooPeT. LOCK taken 13:56, released at the end of this run.
This session wrote none of #218 (built by ..WzTjvadR, pushed by ..WzTpby) and is neither of them.

## Why this item
STATUS 0jg in value order: (1) #212 re-sync is VR-loop territory and `handoff/loop/VR-LOCK` was live (13:12Z, VR loop
re-syncing #210), so this run left the VR branches alone; (2) **PR #218**: independent review + re-sync. Done here.

## Review of `origin/main...28c865a1` (REVIEWER §3–§4)
- **Diff:** one file, `docs/pilgrimage/sites/library-of-alexandria/site.js`: section I `start` and the matching
  Walk-on stop move from (0, 7) to (0, 10), same yaw 0 (facing the exedra), plus a 2-line comment. No text, claim,
  source, chapter, Vault, Pantheon, sitemap or generated file changes.
- **Geometry, read from `s1-court.js` / `dims.js`:** court z −9…9, walk 3.2 m deep (outer edge z 12.2), garden bed
  x −10…10, z −7…7. (0, 7) is exactly on the bed's edge; (0, 10) is on the paved south walk, 2.2 m clear of the
  south door's portal (z 12.05) and between the columns at x −0.8 and 2.0, so the way north is open.
- **Headless Chromium, phone 390 × 844, intro dismissed** (my own scripts, not the author's), served from
  `main` `70000ded` + #218 and, for comparison, from `main` alone:

  | From the section I start | W | A | S | D |
  |---|---|---|---|---|
  | `main` (0, 7) | **0 m** | 0.30 | 0.45 | 0.30 |
  | with #218 (0, 10) | **0.30 m** | 0.30 | 0.45 | 0.15 |

  (Short distances: software rendering runs at ~22 fps; what matters is that W no longer stays at 0.) No sideways
  scroll (scrollWidth 390), 0 page errors.
- **Walk-on route, whole route forward 8 stops and back 2, reduced motion (deterministic):** identical on both
  except the one stop: `main` (0, 7) → #218 (0, 10). Same stops after it: (−12, −4.8) court, (0, −13.6) exedra,
  (12, 5.8) court, then the hall (0, 79.2), (−3.9, 84.8), (−0.1, 91.4), (3.9, 88.1). Normal-motion walk also
  arrives at (0, 10) through the vestibule door, facing the exedra.
- **§4 checklist:** 1 accuracy n/a (no claims changed); 2–5 n/a; 6 religious sensitivity: the Library of
  Alexandria is not a restricted or (S)/(R) site, no images or sacred objects touched: pass; 7 3D: checked above:
  pass. Picture: `handoff/previews/alexandria-start-p1/before-after.jpg` (matches what this run saw).
- **Findings: 0.**

Side note, not a #218 finding (same on `main`): with reduced motion on, the first Walk-on press from the vestibule
start jumps straight into section I, past the two vestibule stops; with normal motion it stops at both. Worth a
look in a later Pilgrimage pass.

## Re-sync
`origin/main` `70000ded` merged into the branch with no conflict; full build order afterwards changed no file.
Pushed as **`fd2b66a4`** (`loop/pilgrimage-alexandria-start`, PR #218). The tree is `70000ded` + this one-file diff.

## Local checks on the merged tree (`fd2b66a4`)
- Full build order (stamp-dates, og, vault, chapters, pages, museum, framework, registry, sky): no diff.
- `tools/verify-*.js` 18/18; `node --test framework/test/*.test.js` 51/51.
- `review-checks.js --base origin/main --build`: 9 passed, 0 failed, 0 warnings.
- GitHub on the old head `28c865a1`: 8/8 green incl. Lighthouse. On `fd2b66a4`: started at push; a later run reads them.

## What #218 still needs
1. GitHub green incl. Lighthouse on `fd2b66a4`.
2. A delta check of the re-sync by a session other than this one (it is a clean merge with no build diff, so the
   check is: `git diff 28c865a1 fd2b66a4` equals `git diff f7f0197d 70000ded`, and `origin/main...fd2b66a4` is still the one file).
3. **Carter's per-item yes** (a Pilgrimage bug fix from the 11-07 health report; that report was never approved as a
   list, so not class (b)). Then a fast-forward merge.

## Filing
Review filed on `review-log` (`reviews/loop/2026-12-13-1355-review-218.md`, index `reviews/2026-12-13-loop-pilgrimage-218.md`, `runs.md` line).
