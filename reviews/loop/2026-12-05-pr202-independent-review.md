# VR loop run 2026-12-05 ~21:55–22:35 UTC: independent review of PR #202 — 1 finding, returned for a fix

Scheduled VR run (session ..01HFWzTpUS9TR3oAGo1Agn9N), chained from the run that built #202 (session ..01HFWzTm3BHGYAMynLMUfgyC).
This run wrote none of #202. No HALT, no VR-HALT, no VR-LOCK held: lock taken `5120fe72`. The two `CLAIM-*` files are
days old (stale) and name other branches. The `reviewer` skill was not loadable in this session: `reviews/REVIEWER.md`
§3–§4 followed directly.

## Candidate
PR #202 `loop/vr-arch-teleport` @ `75d1a440`, on #201 `8f4e128b`, on `main` `228ac964`. Reviewed: `8f4e128b..75d1a440`
(#202's own commit; #201 had its own review, `vr/2026-12-05-2150-review-201.md`): `docs/museum/xr-arches.js` (new),
`xr-move.js`, `app.js`, `museum.html` (app.js v=65), `tools/xr-entry-check.js` section 11.

## Automatic checks (this run, in a worktree of `75d1a440`)
- Full build order: no diff. Every `tools/verify-*.js`: 18/18. Framework tests 51/51.
- `review-checks.js --base origin/main --build`: 9 passed, 0 failed, 0 warnings; no rebuilt or untracked files.
- `tools/xr-entry-check.js` (alone, port 8791): all pass, section 11 included.
- `tools/museum-baseline.js` flat phone: 0 script errors (flat museum unchanged).
- GitHub on `75d1a440`: 7/7 green (guard, checks, runtime ×2, test, links, Lighthouse).
- Frame-budget comparison: **not re-run.** The diff draws nothing new (`xr-arches.js` builds no mesh; `xr-move.js` changes
  only where the marker goes), and the finding below sends #202 back for a change, so the comparison belongs to the fixed head.

## Checklist (§4)
1–5 (sources, lenses, evidence tiers, contested claims, tone): not applicable, no content changed.
6. Sensitivity: pass. No image, model, object or site added; movement only, in the three pilot rooms and their halls.
7. 3D: pass on render (0 errors, CI runtime green). **One behaviour finding:**

### Finding 1 (fixable, not self-fixed: the reviewer must write none of the candidate)
**Aiming at the floor through a nearby archway no longer lands where you aim: it always lands 1.2 m inside.**
The PR says "pointing at the floor is the ordinary teleport, unchanged (a ray aimed down meets the floor before any
archway)". That holds only when the floor spot is on the near side of the arch. When the spot is beyond it, the
controller's straight ray crosses the opening above the floor before it reaches the floor, so `xr-arches.js` `hit()` takes
the archway and the marker snaps to 1.2 m inside, whatever the aim. (The arc's own landing is even closer than the straight
ray's floor point, so every ordinary teleport through a pilot arch is affected.)

Reproduced in the stand-in headset (a probe copy of section 11, not committed):
- in the Rotunda 2.5 m from the north arch, aimed at the Spine floor 5 m past it → marker at 1.2 m past (z −27.2, not −31);
- 2.5 m from the Wing II door, aimed at the floor 6 m beyond → 1.2 m past;
- in the corridor 2 m from the ch02 door, aimed 4 m into the room → 1.2 m inside.
Section 11's "ordinary teleport unchanged" check aims at the floor 2.4 m short of an arch 19 m away, so it does not catch this.

Why it matters: in the headset, every teleport through a pilot doorway becomes a short hop, so going into a room or down the
corridor takes an extra teleport. Carter's ruling was for a **distant** archway ("pointing the teleport at a distant archway
or door sign carries the visitor to just inside it", `decisions-2026-12-05-carter-vr-201-archways-and-darkness.md` 2).

Suggested fix (the fixing run decides): work out the ordinary arc first; take the archway only when that arc would not land
validly within the ordinary 8 m (for example aimed above the floor's reach, at a far opening, or at a door sign). Add a check
to section 11 that aims at the floor a few metres past a near arch and expects the ordinary landing.

### Not findings (for the fixing run)
- `xrPlace()` on `window.__MU` is a checks-only hook, like the others there.
- Landing direction unchanged by a jump (the comfort rule): already noted in the build reply for Carter's headset check.

## Verdict
**Not passed: 1 finding (fixable).** Filed on `review-log` as NEEDS CARTER per the auto-pass suspension, with the finding
open. #202 goes back to the build side: a VR run fixes it on `loop/vr-arch-teleport` (it may be the session that built it;
it must not be this one), then a run that wrote neither commit does a delta review, and the frame-budget comparison is re-run
on the fixed head. Nothing merged.

## Next
VR-STATUS → Next 1 is now the fix of Finding 1, then the delta review; then the hallway walls glitch.
